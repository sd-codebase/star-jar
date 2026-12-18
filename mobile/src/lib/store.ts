import { create } from "zustand";
import type { FamilySnapshot, LogResult, MeResponse, VerifyOtpResponse } from "@shared/api-types";
import type { Activity, AppData, Entry, Kid, Milestone, Settings, Video } from "@shared/types";
import { adoptSnapshot, DEMO_TOKEN } from "./demo";
import { api, getToken, RequestError, setToken, setUnauthenticatedHandler } from "./api";

export { uid } from "@shared/uid";

export type Status = "loading" | "authed" | "error";
type FamilyPatch = { name?: string; settings?: Partial<Omit<Settings, "parentPin">>; activities?: Activity[]; milestones?: Milestone[]; videos?: Video[] };

interface State {
  status: Status;
  data: FamilySnapshot | null;
  /** Last failed request, shown as a toast. */
  error: string | null;
  /** The child who entered their PIN on Home; the kid screen only opens for them. */
  activeKidId: string | null;
  /** Parent Zone unlocked: the PIN below is held for parent-only requests. */
  parentUnlocked: boolean;
  /** A verified WhatsApp number is linked, so the family's big picture is kept online. */
  signedIn: boolean;
}

export const useStore = create<State>(() => ({ status: "loading", data: null, error: null, activeKidId: null, parentUnlocked: false, signedIn: false }));
export const useData = () => useStore((s) => s.data);
const set = useStore.setState;
const get = useStore.getState;

/** Parent PIN held in memory while the Parent Zone is unlocked; never persisted. */
let parentPin: string | null = null;
/** The PIN held while the Parent Zone is open (for requests that need it). */
export const parentPinOf = () => parentPin;
function setParentPin(pin: string | null) {
  parentPin = pin;
  set({ parentUnlocked: !!pin });
}

setUnauthenticatedHandler(() => {
  set({ signedIn: false });
  report(new RequestError(401, "signed_out", ""), "Your online link expired. Everything is still on this phone. Verify your WhatsApp number again in Parent Zone, More, Family to keep it saved online.");
});

let errorTimer: ReturnType<typeof setTimeout> | undefined;
function report(e: unknown, message?: string) {
  if (!message && e instanceof RequestError && e.status === 401) return;
  const msg = message ?? (e instanceof RequestError ? e.message : "Something went wrong. Please try again.");
  clearTimeout(errorTimer);
  set({ error: msg });
  errorTimer = setTimeout(() => set({ error: null }), message ? 10000 : 5000);
}
export const dismissError = () => set({ error: null });
export const setActiveKid = (id: string | null) => set({ activeKidId: id });

/* ---------------- Loading & auth ---------------- */

let loading: Promise<void> | null = null;

export function load() {
  loading ??= (async () => {
    // The family is kept on the phone, so this never waits for the internet.
    const token = await getToken();
    if (!token) await setToken(DEMO_TOKEN);
    const signedIn = !!token && token !== DEMO_TOKEN;
    try {
      applySnapshot(await api<FamilySnapshot>("/family"));
      set({ signedIn });
    } catch (e) {
      set({ status: "error", error: (e as Error).message });
      return;
    }
    if (signedIn) void migrateAndSync();
  })().finally(() => (loading = null));
  return loading;
}

/** An update from the old app: a family that lived only online is copied onto the phone once (needs the internet), then synced. */
async function migrateAndSync() {
  const { syncMeta } = await import("./demo");
  const { syncNow } = await import("./sync");
  if (!syncMeta().syncedAt) {
    try {
      applySnapshot(adoptSnapshot(await api<FamilySnapshot>("/family", { remote: true })));
    } catch {
      return;
    }
  }
  void syncNow(true);
}

export const sendOtp = (phone: string) => api<{ ok: true }>("/auth/send-otp", { body: { phone } });

/** Checks the WhatsApp code. Only then is anything created online: the phone is linked and the first sync runs. */
export async function verifyOtp(phone: string, otp: string) {
  const res = await api<VerifyOtpResponse>("/auth/verify-otp", { body: { phone, otp } });
  if (!res.token) throw new Error("Login failed. Please try again.");
  await setToken(res.token);
  set({ signedIn: true });
  const { syncNow } = await import("./sync");
  await syncNow(true, { first: true });
}

/** Unlinks this phone. Everything stays on the phone; the copy online is kept. */
export async function logout() {
  await api("/auth/logout", { method: "POST" }).catch(() => {});
  await setToken(DEMO_TOKEN);
  set({ signedIn: false });
}

/** Permanently deletes this parent's account (and the online copy, if they're its only parent). The phone keeps its data. */
export async function deleteAccount() {
  try {
    await api("/me", { method: "DELETE", pin: parentPin });
  } catch (e) {
    report(e);
    return false;
  }
  await setToken(DEMO_TOKEN);
  set({ signedIn: false });
  return true;
}

export const getMe = () => api<MeResponse>("/me");

export async function updateMyName(name: string) {
  try {
    await api("/me", { method: "PATCH", body: { name } });
    return true;
  } catch (e) {
    report(e);
    return false;
  }
}

/** True while no WhatsApp number is linked: nothing of this family is kept online. */
export const useDemo = () => useStore((s) => !s.signedIn);

/* ---------------- Parent PIN ---------------- */

/** Creates the PIN if the family has none yet; otherwise checks it. On success the Parent Zone is unlocked. */
/** Checks the parent PIN (or sets it, the first time). Call `enterParentZone` afterwards to open the zone. */
export async function verifyParentPin(pin: string) {
  try {
    const d = get().data!;
    if (!d.settings.hasParentPin) {
      await api("/family/pin", { method: "PUT", body: { pin } });
      set({ data: { ...d, settings: { ...d.settings, hasParentPin: true } } });
    } else if (!(await checkParentPin(pin))) return false;
    return true;
  } catch (e) {
    report(e);
    return false;
  }
}

export const enterParentZone = (pin: string) => setParentPin(pin);

export const lockParent = () => setParentPin(null);

export async function checkParentPin(pin: string) {
  return (await api<{ ok: boolean }>("/family/pin/verify", { body: { pin } })).ok;
}

export function changeParentPin(pin: string) {
  return run(async () => {
    await api("/family/pin", { method: "PUT", body: { pin }, pin: parentPin });
    setParentPin(pin);
  });
}

/* ---------------- Family edits ---------------- */

/**
 * Inline edits (activity names, settings…) update the screen instantly and are sent
 * after a short pause, so typing doesn't fire a request per keystroke.
 */
let pending: FamilyPatch | null = null;
let flushTimer: ReturnType<typeof setTimeout> | undefined;

function withPending(d: FamilySnapshot): FamilySnapshot {
  if (!pending) return d;
  return {
    ...d,
    family: pending.name ? { ...d.family, name: pending.name } : d.family,
    activities: pending.activities ?? d.activities,
    milestones: pending.milestones ?? d.milestones,
    videos: pending.videos ?? d.videos,
    settings: { ...d.settings, ...pending.settings },
  };
}

function applySnapshot(data: FamilySnapshot) {
  set({ status: "authed", data: withPending(data) });
}

export function patchFamily(patch: FamilyPatch) {
  pending = { ...pending, ...patch, settings: patch.settings || pending?.settings ? { ...pending?.settings, ...patch.settings } : undefined };
  set({ data: withPending(get().data!) });
  clearTimeout(flushTimer);
  flushTimer = setTimeout(() => void flushFamily(), 500);
}

/** Sends unsaved inline edits now (also called when the Parent Zone closes). */
export async function flushFamily() {
  clearTimeout(flushTimer);
  const body = pending;
  if (!body) return;
  try {
    // The response isn't applied: local state already reflects these edits (and possibly newer ones).
    await api("/family", { method: "PATCH", body, pin: parentPin });
    if (pending === body) pending = null;
  } catch (e) {
    pending = null;
    report(e);
    void load();
  }
}

/** Runs a request that returns the whole family; failures become a toast. Resolves true on success. */
async function run(fn: () => Promise<FamilySnapshot | void>) {
  try {
    const data = await fn();
    if (data) applySnapshot(data);
    return true;
  } catch (e) {
    report(e);
    return false;
  }
}

const parent = (path: string, method: string, body?: unknown) => () => api<FamilySnapshot>(path, { method, body, pin: parentPin });

export function saveKid(k: Pick<Kid, "id" | "name" | "avatar" | "color" | "birthdate">, isNew: boolean) {
  const body = { name: k.name, avatar: k.avatar, color: k.color, birthdate: k.birthdate };
  return run(isNew ? parent("/kids", "POST", body) : parent(`/kids/${k.id}`, "PATCH", body));
}

export const deleteKid = (id: string) => run(parent(`/kids/${id}`, "DELETE"));
export const setGiftGiven = (kidId: string, milestoneId: string, given: boolean) =>
  run(parent(`/kids/${kidId}/gifts/${encodeURIComponent(milestoneId)}`, "PUT", { given }));
export const resetFamily = (scope: "stars" | "everything") => run(parent("/family/reset", "POST", { scope }));
/* Co-parents live on the server, so these need the internet and never touch the phone's own copy. */
async function online<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch (e) {
    report(e);
    return null;
  }
}
export const fetchRemote = () => online(() => api<FamilySnapshot>("/family", { remote: true }));
export const inviteParent = (phone: string) => online(parent("/family/invites", "POST", { phone }));
export const revokeInvite = (id: string) => online(parent(`/family/invites/${id}`, "DELETE"));
export const removeMember = (id: string) => online(parent(`/family/members/${id}`, "DELETE"));
export async function acceptInvite(id: string) {
  const ok = await online(() => api<FamilySnapshot>(`/invites/${id}/accept`, { method: "POST" }));
  if (!ok) return null;
  const { syncNow } = await import("./sync");
  await syncNow(true);
  return ok;
}

/** Remove an accidental entry. The kid screen passes the PIN it just asked for; the Parent Zone uses the unlocked one. */
export const removeEntry = (entryId: string, pin = parentPin) => run(() => api<FamilySnapshot>(`/entries/${entryId}`, { method: "DELETE", pin }));

/* ---------------- Stars ---------------- */

function addLocalEntry(entry: Entry, unlocked: Milestone[]) {
  const d = get().data!;
  set({
    data: {
      ...d,
      entries: [...d.entries, entry],
      kids: d.kids.map((k) =>
        k.id === entry.kidId && unlocked.length ? { ...k, unlocked: { ...k.unlocked, ...Object.fromEntries(unlocked.map((m) => [m.id, entry.at])) } } : k,
      ),
    },
  });
}

/** Kid tap (limits enforced by the server) or parent award. Null when the request failed. */
export async function logActivity(kidId: string, activityId: string, byParent = false): Promise<LogResult | null> {
  try {
    const res = await api<LogResult>("/entries", { body: { kidId, activityId, byParent: byParent || undefined }, pin: byParent ? parentPin : undefined });
    if (res.ok) addLocalEntry(res.entry, res.unlocked);
    return res;
  } catch (e) {
    report(e);
    return null;
  }
}

/** Parent-only bonus of any size; works even if the Bonus activity was deleted or renamed. */
export async function giveBonus(kidId: string, points: number) {
  try {
    const res = await api<Extract<LogResult, { ok: true }>>("/entries/bonus", { body: { kidId, points }, pin: parentPin });
    addLocalEntry(res.entry, res.unlocked);
    return res;
  } catch (e) {
    report(e);
    return null;
  }
}

/* ---------------- Backup ---------------- */

export const exportJsonData = () => api<AppData>("/family/export", { pin: parentPin });

/** Checks the text is a backup, replaces the family with it, and returns the parsed file. */
export async function importJsonData(text: string) {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("This file doesn't look like a Star Jar backup.");
  }
  const p = parsed as Partial<AppData> | null;
  if (!Array.isArray(p?.kids) || !Array.isArray(p?.entries) || !Array.isArray(p?.activities)) {
    throw new Error("This file doesn't look like a Star Jar backup.");
  }
  applySnapshot(await api<FamilySnapshot>("/family/import", { body: parsed, pin: parentPin }));
  return parsed as { phone?: unknown };
}
