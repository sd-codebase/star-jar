/**
 * The family kept on this phone only, used without any login. It answers the same requests as the
 * server (webapp/src/app/api), with the same rules, and saves to one file.
 */
import { File, Paths } from "expo-file-system";
import type { FamilySnapshot } from "@shared/api-types";
import { DEFAULTS_REV, defaultData, normalizeActivities, upgradeActivities } from "@shared/defaults";
import { checkTap, totalStars } from "@shared/rules";
import type { AppData, Entry, Kid } from "@shared/types";
import { uid } from "@shared/uid";
import { RequestError } from "./api";

/** Stored where a session token would be. */
export const DEMO_TOKEN = "demo";

type Data = AppData & { name?: string };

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
    features: { videos: false },
    videos: [],
    entries: d.entries,
    settings: { ...settings, hasParentPin: !!parentPin },
  });
}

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
      Object.assign(d.settings, body.settings);
    }
    return snapshot(d);
  }

  if (a === "family" && b === "pin") {
    if (c === "verify") return { ok: !!d.settings.parentPin && body.pin === d.settings.parentPin };
    parentOnly();
    d.settings.parentPin = body.pin;
    return { ok: true };
  }

  if (a === "family" && b === "reset") {
    parentOnly();
    d.entries = [];
    if (body.scope === "stars") for (const k of d.kids) Object.assign(k, { unlocked: {}, giftsGiven: {} });
    else {
      const fresh = defaultData();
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
    Object.assign(d, {
      kids: file.kids.map((k, i) => ({ ...k, unlocked: k.unlocked ?? {}, giftsGiven: k.giftsGiven ?? {}, createdAt: k.createdAt ?? Date.now() + i })),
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
    if (!b) d.kids.push({ ...body, id: uid(), unlocked: {}, giftsGiven: {}, createdAt: Date.now() });
    else if (c === "gifts") {
      const kid = findKid(d, b);
      const milestone = decodeURIComponent(e);
      if (body.given) kid.giftsGiven[milestone] = Date.now();
      else delete kid.giftsGiven[milestone];
    } else if (method === "DELETE") {
      findKid(d, b);
      d.kids = d.kids.filter((k) => k.id !== b);
      d.entries = d.entries.filter((x) => x.kidId !== b);
    } else Object.assign(findKid(d, b), body);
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
