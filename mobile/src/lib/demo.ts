/**
 * The family kept on this phone only, used without any login. It answers the same requests as the
 * server (webapp/src/app/api), with the same rules, and saves to one file.
 */
import { File, Paths } from "expo-file-system";
import type { FamilySnapshot } from "@shared/api-types";
import { DEFAULTS_REV, defaultData, normalizeActivities, upgradeActivities } from "@shared/defaults";
import { checkTap, totalStars } from "@shared/rules";
import type { AppData, Entry, Kid, Video } from "@shared/types";
import { uid } from "@shared/uid";
import { RequestError } from "./api";

/** Stored where a session token would be. */
export const DEMO_TOKEN = "demo";

/** `settingsAt`, `syncedAt` and `deleted` are for keeping the big picture online (lib/sync.ts); the daily log never leaves the phone. */
type Data = AppData & { name?: string; videos?: Video[]; features?: { videos: boolean }; settingsAt?: number; syncedAt?: number; deleted?: string[] };

const file = new File(Paths.document, "demo-family.json");
let data: Data | null = null;

function read(): Data {
  if (data) return data;
  if (file.exists) {
    // A damaged file is not silently replaced: the error reaches the screen.
    const d = JSON.parse(file.textSync()) as Data;
    if ((d.defaultsRev ?? 1) < DEFAULTS_REV) {
      d.activities = upgradeActivities(d.activities, d.defaultsRev ?? 1);
      d.defaultsRev = DEFAULTS_REV;
    }
    return (data = d);
  }
  return (data = defaultData());
}

const save = () => file.writeSync(JSON.stringify(data));

const ME = { id: "demo", name: "Parent", phone: "" };

function snapshot(d: Data): FamilySnapshot {
  const { parentPin, ...settings } = d.settings;
  return structuredClone({
    family: { id: "demo", name: d.name ?? "My family" },
    me: ME,
    members: [ME],
    invites: [],
    kids: d.kids,
    activities: d.activities,
    milestones: d.milestones,
    features: { videos: d.features?.videos === true },
    videos: d.features?.videos === true ? (d.videos ?? []) : [],
    entries: d.entries,
    settings: { ...settings, hasParentPin: !!parentPin },
  });
}

/** Remembers removed children until the next sync, so the server removes them too and does not send them back. */
const forget = (d: Data, ids: string[]) => {
  if (ids.length) d.deleted = [...new Set([...(d.deleted ?? []), ...ids])];
};

const fail = (status: number, code: string, message: string): never => {
  throw new RequestError(status, code, message);
};

function findKid(d: Data, id: string) {
  return d.kids.find((k) => k.id === id) ?? fail(404, "not_found", "Child not found.");
}

function addEntry(d: Data, kid: Kid, fields: Omit<Entry, "id" | "kidId" | "at">) {
  const entry: Entry = { id: uid(), kidId: kid.id, at: Date.now(), ...fields };
  if (!entry.byParent) delete entry.byParent;
  d.entries.push(entry);
  const total = totalStars(d.entries.filter((e) => e.kidId === kid.id));
  const unlocked = d.milestones.filter((m) => m.points <= total && !kid.unlocked[m.id]).sort((a, b) => a.points - b.points);
  for (const m of unlocked) kid.unlocked[m.id] = entry.at;
  return { entry: { ...entry }, total, unlocked };
}

type Body = any;

function handle(method: string, path: string, body: Body, pin: string | null | undefined): unknown {
  const d = read();
  const [a, b, c, e] = path.split("/").slice(1);
  const parentOnly = () => {
    if (d.settings.parentPin && pin !== d.settings.parentPin) fail(403, "parent_pin", "Parent PIN required.");
  };

  if (a === "family" && !b) {
    if (method === "PATCH") {
      parentOnly();
      if (body.name) d.name = body.name;
      if (body.activities) d.activities = normalizeActivities(body.activities);
      if (body.milestones) d.milestones = body.milestones;
      if (body.videos) d.videos = body.videos;
      Object.assign(d.settings, body.settings);
      d.settingsAt = Date.now();
    }
    return snapshot(d);
  }

  if (a === "family" && b === "pin") {
    if (c === "verify") return { ok: !!d.settings.parentPin && body.pin === d.settings.parentPin };
    parentOnly();
    d.settings.parentPin = body.pin;
    d.settingsAt = Date.now();
    return { ok: true };
  }

  if (a === "family" && b === "reset") {
    parentOnly();
    d.entries = [];
    if (body.scope === "stars") for (const k of d.kids) Object.assign(k, { unlocked: {}, giftsGiven: {} });
    else {
      const fresh = defaultData();
      forget(d, d.kids.map((k) => k.id));
      d.settingsAt = Date.now();
      Object.assign(d, { kids: [], activities: fresh.activities, milestones: fresh.milestones, settings: fresh.settings, defaultsRev: fresh.defaultsRev });
    }
    return snapshot(d);
  }

  if (a === "family" && b === "export") {
    parentOnly();
    return structuredClone(d);
  }

  if (a === "family" && b === "import") {
    parentOnly();
    const file = body as Partial<AppData> & Pick<AppData, "kids" | "entries" | "activities">;
    const fresh = defaultData();
    const ids = new Set(file.kids.map((k) => k.id));
    forget(d, d.kids.map((k) => k.id).filter((id) => !ids.has(id)));
    d.settingsAt = Date.now();
    Object.assign(d, {
      kids: file.kids.map((k, i) => ({ ...k, unlocked: k.unlocked ?? {}, giftsGiven: k.giftsGiven ?? {}, createdAt: k.createdAt ?? Date.now() + i, updatedAt: Date.now() })),
      entries: file.entries.filter((x) => ids.has(x.kidId)),
      activities: normalizeActivities(upgradeActivities(file.activities, file.defaultsRev ?? 1)),
      milestones: file.milestones ?? fresh.milestones,
      settings: { ...fresh.settings, ...file.settings, parentPin: file.settings?.parentPin ?? d.settings.parentPin },
      defaultsRev: DEFAULTS_REV,
    });
    return snapshot(d);
  }

  if (a === "kids") {
    parentOnly();
    if (!b) d.kids.push({ ...body, id: uid(), unlocked: {}, giftsGiven: {}, createdAt: Date.now(), updatedAt: Date.now() });
    else if (c === "gifts") {
      const kid = findKid(d, b);
      const milestone = decodeURIComponent(e);
      if (body.given) kid.giftsGiven[milestone] = Date.now();
      else delete kid.giftsGiven[milestone];
    } else if (method === "DELETE") {
      findKid(d, b);
      forget(d, [b]);
      d.kids = d.kids.filter((k) => k.id !== b);
      d.entries = d.entries.filter((x) => x.kidId !== b);
    } else Object.assign(findKid(d, b), body, { updatedAt: Date.now() });
    return snapshot(d);
  }

  if (a === "entries" && b === "bonus") {
    parentOnly();
    return { ok: true, ...addEntry(d, findKid(d, body.kidId), { activityId: "bonus", name: "Earned a Bonus", emoji: "🎉", points: body.points, kind: "good", byParent: true }) };
  }

  if (a === "entries" && b) {
    parentOnly();
    const entry = d.entries.find((x) => x.id === b) ?? fail(404, "not_found", "Entry not found.");
    d.entries = d.entries.filter((x) => x.id !== b);
    const kid = d.kids.find((k) => k.id === entry.kidId);
    if (kid) {
      // Treasures opened by that same tap close again, unless the gift was already handed over.
      const total = totalStars(d.entries.filter((x) => x.kidId === kid.id));
      for (const m of d.milestones) if (kid.unlocked[m.id] === entry.at && m.points > total && !kid.giftsGiven[m.id]) delete kid.unlocked[m.id];
    }
    return snapshot(d);
  }

  if (a === "entries") {
    if (body.byParent) parentOnly();
    const activity = d.activities.find((x) => x.id === body.activityId);
    if (!activity || (activity.parentOnly && !body.byParent)) return fail(404, "not_found", "Activity not found.");
    const kid = findKid(d, body.kidId);
    if (!body.byParent) {
      const check = checkTap(d.entries.filter((x) => x.kidId === kid.id), activity, d.settings);
      if (!check.ok) return { ok: false, check };
    }
    return {
      ok: true,
      ...addEntry(d, kid, { activityId: activity.id, name: activity.name, emoji: activity.emoji, points: activity.points, kind: activity.kind, byParent: body.byParent || undefined }),
    };
  }

  return fail(400, "demo", "Sign in to use this.");
}

/** Forgets the family kept on the phone, after it has moved online or the account is deleted. */
export function clearDemo() {
  if (file.exists) file.delete();
  data = null;
}

export async function demoApi<T>(path: string, opts: { method?: string; body?: unknown; pin?: string | null }): Promise<T> {
  const method = opts.method ?? (opts.body === undefined ? "GET" : "POST");
  const res = handle(method, path, opts.body, opts.pin);
  if (method !== "GET") save();
  return res as T;
}

/* ---------------- Keeping the big picture online (see lib/sync.ts) ---------------- */

export type SyncResponse = {
  name?: string;
  kids: Kid[];
  deletedKids?: string[];
  settings: Omit<AppData["settings"], "parentPin">;
  parentPin?: string;
  activities: AppData["activities"];
  milestones: AppData["milestones"];
  settingsAt: number;
  features: { videos: boolean };
  videos: Video[];
};

/** What goes to the server: children's totals and milestones, and the family settings. No daily log. */
export function syncSummary() {
  const d = read();
  return {
    kids: d.kids.map((k) => ({
      id: k.id,
      name: k.name,
      avatar: k.avatar,
      color: k.color,
      birthdate: k.birthdate,
      unlocked: k.unlocked,
      giftsGiven: k.giftsGiven,
      createdAt: k.createdAt,
      totalStars: totalStars(d.entries.filter((e) => e.kidId === k.id)),
      updatedAt: k.updatedAt ?? k.createdAt,
    })),
    deleted: d.deleted ?? [],
    name: d.name,
    settings: { sound: d.settings.sound, voice: d.settings.voice, maxPerDay: d.settings.maxPerDay, sameGapMin: d.settings.sameGapMin, anyGapMin: d.settings.anyGapMin },
    parentPin: d.settings.parentPin,
    activities: d.activities,
    milestones: d.milestones,
    videos: d.videos,
    settingsAt: d.settingsAt ?? 0,
  };
}

/** Takes the server's merged answer: bigger totals become one "stars from another phone" entry, never a rewrite of the log. */
export function applySync(res: SyncResponse, firstOnEmptyPhone: boolean) {
  const d = read();
  const mine = new Map(d.kids.map((k) => [k.id, k]));
  const now = Date.now();
  d.kids = res.kids.map((k, i) => {
    const cur = mine.get(k.id);
    const kid: Kid = { ...k, unlocked: { ...(cur?.unlocked ?? {}), ...k.unlocked }, giftsGiven: { ...(cur?.giftsGiven ?? {}), ...k.giftsGiven }, createdAt: k.createdAt ?? now + i };
    delete kid.totalStars;
    const have = totalStars(d.entries.filter((e) => e.kidId === k.id));
    const want = k.totalStars ?? 0;
    if (want > have) d.entries.push({ id: uid(), kidId: k.id, activityId: "synced", name: "Stars from your other phone", emoji: "⭐", points: want - have, kind: "good", at: now, byParent: true });
    return kid;
  });
  if (res.deletedKids?.length) {
    const gone = new Set(res.deletedKids);
    d.entries = d.entries.filter((e) => !gone.has(e.kidId));
  }
  const takeSettings = firstOnEmptyPhone || res.settingsAt > (d.settingsAt ?? 0);
  if (takeSettings) {
    if (res.name) d.name = res.name;
    d.activities = normalizeActivities(res.activities);
    d.milestones = res.milestones;
    d.settings = { ...d.settings, ...res.settings };
    d.settingsAt = res.settingsAt;
  }
  if (!d.settings.parentPin && res.parentPin) d.settings.parentPin = res.parentPin;
  d.features = res.features;
  d.videos = res.videos;
  d.deleted = [];
  d.syncedAt = now;
  save();
  return snapshot(d);
}

/** First run of an app update for a family that lived online: its data becomes the phone's own. */
export function adoptSnapshot(s: FamilySnapshot) {
  const d = read();
  const { hasParentPin, ...settings } = s.settings;
  void hasParentPin;
  Object.assign(d, {
    name: s.family.name,
    kids: s.kids,
    entries: s.entries,
    activities: normalizeActivities(s.activities),
    milestones: s.milestones,
    videos: s.videos,
    features: s.features,
    settings: { ...d.settings, ...settings, parentPin: d.settings.parentPin ?? null },
    settingsAt: 0,
    deleted: [],
    syncedAt: Date.now(),
  });
  save();
  return snapshot(d);
}

export const syncMeta = () => ({ syncedAt: read().syncedAt ?? 0, hasKids: read().kids.length > 0 });
