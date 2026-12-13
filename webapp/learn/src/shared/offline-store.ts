import type { GameResult, Progress } from "./api-types";
import { applyResult, emptyProgress } from "./progress-merge";
import { DEFAULT_FACE } from "./faces";

/**
 * Everything the app keeps lives on this device. There is no account and no server.
 *
 * One device can have many children. Each child has an id made from their name
 * plus 4 random digits, like "krishil-4821". Every child's things are saved under
 * their own id, so two children's progress never mix:
 *
 *   kg_children                      the list: [{ id, name, face }]
 *   kg_child:<id>:progress           stars and favourites
 *   kg_child:<id>:stories_read       stories this child finished
 *   kg_child:<id>:home_view          "all" or "fav" on the home page
 *
 * Who is playing now is kept in sessionStorage. It is forgotten when the app closes,
 * so the next start asks "Who is playing?" again (when there is more than one child).
 *
 * Older versions had one child (and before that a login). The first read moves that
 * child, with their stars and read stories, into the list.
 */

export type Child = { id: string; name: string; face: string };

const CHILDREN_KEY = "kg_children";
const CURRENT_KEY = "kg_current_child";

/** A key for one child's own data. */
export const childKey = (id: string, what: "progress" | "stories_read" | "home_view") => `kg_child:${id}:${what}`;

// Keys from older versions. We only read them, once.
const OLD_NAME_KEY = "kg_child_name";
const OLD_FACE_KEY = "kg_child_face";
const OLD_PROGRESS_KEY = "kg_progress";
const OLD_STORIES_KEY = "kg_stories_read";
const OLD_VIEW_KEY = "kg_home_view";
const OLD_USER_KEY = "kg_user";
const oldUserProgressKey = (userId: string) => `kg_progress:${userId}`;
const oldPendingKey = (userId: string) => `kg_pending:${userId}`;
const oldFavKey = (userId: string) => `kg_fav_pending:${userId}`;

/** The longest name we keep. */
export const MAX_NAME = 30;

function read<T>(key: string, store: Storage | undefined = safeLocal()): T | null {
  try {
    const raw = store?.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown, store: Storage | undefined = safeLocal()): void {
  try {
    if (value === null) store?.removeItem(key);
    else store?.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked. The app still works for this visit.
  }
}

function safeLocal(): Storage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

function safeSession(): Storage | undefined {
  try {
    return globalThis.sessionStorage;
  } catch {
    return undefined;
  }
}

/** Tidy a typed name: no extra spaces, not too long. Empty means "no name". */
export function cleanName(raw: string): string {
  return raw.replace(/\s+/g, " ").trim().slice(0, MAX_NAME).trim();
}

/** Names are unique on a device. "Ravi" and "ravi " count as the same name. */
const same = (a: string, b: string) => cleanName(a).toLowerCase() === cleanName(b).toLowerCase();

/** A new id: the name in small letters, then 4 random digits. Never the same as another child's. */
export function makeChildId(name: string, taken: string[] = []): string {
  const base =
    cleanName(name)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 20) || "child";
  for (;;) {
    const id = `${base}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    if (!taken.includes(id)) return id;
  }
}

// ---------------- The list of children ----------------

/** All children on this device. Moves an older single child into the list the first time. */
export function loadChildren(): Child[] {
  const list = read<Child[]>(CHILDREN_KEY);
  if (Array.isArray(list)) return list.filter((c) => c && typeof c.id === "string" && typeof c.name === "string");
  const moved = moveOldChild();
  write(CHILDREN_KEY, moved);
  return moved;
}

function saveChildren(list: Child[]): void {
  write(CHILDREN_KEY, list);
}

/** True if another child already has this name. */
export function nameTaken(name: string, exceptId?: string): boolean {
  return loadChildren().some((c) => c.id !== exceptId && same(c.name, name));
}

export type ChildError = "empty" | "taken";

/** Adds a child. Returns the new child, or why it could not. */
export function addChild(name: string, face: string): Child | ChildError {
  const clean = cleanName(name);
  if (!clean) return "empty";
  if (nameTaken(clean)) return "taken";
  const list = loadChildren();
  const child: Child = { id: makeChildId(clean, list.map((c) => c.id)), name: clean, face };
  saveChildren([...list, child]);
  return child;
}

/** Changes a child's name or face. The id never changes, so their progress stays. */
export function updateChild(id: string, patch: { name?: string; face?: string }): Child | ChildError {
  const list = loadChildren();
  const now = list.find((c) => c.id === id);
  if (!now) return "empty";
  const next = { ...now };
  if (patch.name !== undefined) {
    const clean = cleanName(patch.name);
    if (!clean) return "empty";
    if (nameTaken(clean, id)) return "taken";
    next.name = clean;
  }
  if (patch.face) next.face = patch.face;
  saveChildren(list.map((c) => (c.id === id ? next : c)));
  return next;
}

/** Removes a child and everything saved for them. */
export function removeChild(id: string): void {
  saveChildren(loadChildren().filter((c) => c.id !== id));
  for (const what of ["progress", "stories_read", "home_view"] as const) write(childKey(id, what), null);
  if (currentChildId() === id) setCurrentChildId(null);
}

/** Adds or refreshes a child whose id comes from Star Jar, so their progress follows them. */
export function putChild(child: Child): void {
  const list = loadChildren();
  saveChildren(list.some((c) => c.id === child.id) ? list.map((c) => (c.id === child.id ? child : c)) : [...list, child]);
}

/**
 * Lists only this family's Star Jar children (ids without "sj-"). Children added inside the games stay.
 * Stars are not deleted, so they come back if that account signs in here again.
 */
export function keepStarJarChildren(ids: string[]): void {
  const keep = new Set(ids.map((id) => `sj-${id}`));
  saveChildren(loadChildren().filter((c) => !c.id.startsWith("sj-") || keep.has(c.id)));
}

// ---------------- Who is playing now ----------------

export function currentChildId(): string | null {
  return read<string>(CURRENT_KEY, safeSession());
}

export function setCurrentChildId(id: string | null): void {
  write(CURRENT_KEY, id, safeSession());
}

// ---------------- One child's own things ----------------

/** This child's stars and favourites. */
export function loadProgress(childId: string): Progress {
  const saved = read<Progress>(childKey(childId, "progress"));
  return saved && typeof saved === "object" && saved.games ? saved : emptyProgress();
}

export function saveProgress(childId: string, p: Progress): void {
  write(childKey(childId, "progress"), p);
}

/** Stories this child has finished. */
export function loadStoriesRead(childId: string): string[] {
  const list = read<string[]>(childKey(childId, "stories_read"));
  return Array.isArray(list) ? list : [];
}

export function saveStoryRead(childId: string, storyId: string): void {
  const now = loadStoriesRead(childId);
  if (!now.includes(storyId)) write(childKey(childId, "stories_read"), [...now, storyId]);
}

export function loadHomeView(childId: string): "all" | "fav" {
  return read<string>(childKey(childId, "home_view")) === "fav" ? "fav" : "all";
}

export function saveHomeView(childId: string, v: "all" | "fav"): void {
  write(childKey(childId, "home_view"), v);
}

// ---------------- Moving data from older versions ----------------

/** Put results that were never sent on top of the stars. */
export function withPending(p: Progress, pending: GameResult[]): Progress {
  return pending.reduce((acc, r) => applyResult(acc, r), p);
}

type OldUser = { id?: string; childName?: string | null };

/** Stars saved by the old login version, for the user saved on this device. */
function oldLoginProgress(): Progress | null {
  const id = read<OldUser>(OLD_USER_KEY)?.id;
  if (!id) return null;
  // The old saved copy already holds the waiting results. Only add them if there is no copy.
  const saved = read<Progress>(oldUserProgressKey(id));
  const pending = read<GameResult[]>(oldPendingKey(id)) ?? [];
  const fav = read<string[]>(oldFavKey(id));
  if (!saved && !pending.length && !fav) return null;
  const base = saved ?? withPending(emptyProgress(), pending);
  return fav ? { ...base, favorites: fav } : base;
}

/** Turns the older single child (if any) into the first child in the list. */
function moveOldChild(): Child[] {
  const rawName = read<string>(OLD_NAME_KEY) ?? read<OldUser>(OLD_USER_KEY)?.childName ?? "";
  const name = typeof rawName === "string" ? cleanName(rawName) : "";
  if (!name) return [];
  const face = read<string>(OLD_FACE_KEY) ?? DEFAULT_FACE;
  const child: Child = { id: makeChildId(name), name, face };

  const progress = read<Progress>(OLD_PROGRESS_KEY) ?? oldLoginProgress();
  if (progress && progress.games) saveProgress(child.id, progress);
  const stories = read<string[]>(OLD_STORIES_KEY);
  if (Array.isArray(stories)) write(childKey(child.id, "stories_read"), stories);
  const view = read<string>(OLD_VIEW_KEY);
  if (view === "fav") saveHomeView(child.id, "fav");

  // The old keys are not needed now.
  for (const k of [OLD_NAME_KEY, OLD_FACE_KEY, OLD_PROGRESS_KEY, OLD_STORIES_KEY, OLD_VIEW_KEY]) write(k, null);
  return [child];
}
