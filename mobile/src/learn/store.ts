import { File, Paths } from "expo-file-system";
import { create } from "zustand";
import { useStore } from "@/lib/store";
import type { GameResult, Progress } from "@learn/shared/api-types";
import { applyFavorites, applyResult, emptyProgress, toggleFavorite } from "@learn/shared/progress-merge";

/** Stars and favourites of each child, saved on this phone. */
const file = new File(Paths.document, "learn-progress.json");

function load(): Record<string, Progress> {
  try {
    return file.exists ? JSON.parse(file.textSync()) : {};
  } catch {
    return {};
  }
}

const useProgressStore = create<{ all: Record<string, Progress> }>(() => ({ all: load() }));

function change(child: string, next: (p: Progress) => Progress) {
  const all = useProgressStore.getState().all;
  const to = { ...all, [child]: next(all[child] ?? emptyProgress()) };
  useProgressStore.setState({ all: to });
  try {
    file.write(JSON.stringify(to));
  } catch {
    // No room: the stars still show for this visit.
  }
}

// ---------- Children and who is playing ----------

export type Child = { id: string; name: string; emoji: string };

/** Faces a child can pick (web: shared/faces.ts). Animals and bugs only. */
export const FACES = ["🦁", "🐯", "🐼", "🐻", "🐨", "🐶", "🐱", "🐰", "🦊", "🐵", "🐸", "🦄", "🐥", "🦉", "🐧", "🐝", "🐞", "🦋", "🕷️", "🐌", "🐜", "🐛"];
const GUEST: Child = { id: "guest", name: "friend", emoji: "🦁" };

/** Children added here (not Star Jar's), and who was chosen since the app started. */
const childrenFile = new File(Paths.document, "learn-children.json");

function loadAdded(): Child[] {
  try {
    return childrenFile.exists ? JSON.parse(childrenFile.textSync()) : [];
  } catch {
    return [];
  }
}

export const useAdded = create<{ added: Child[]; playing: string | null }>(() => ({ added: loadAdded(), playing: null }));

function saveAdded(added: Child[]) {
  useAdded.setState({ added });
  try {
    childrenFile.write(JSON.stringify(added));
  } catch {
    // No room: kept for this visit.
  }
}

export const play = (id: string) => useAdded.setState({ playing: id });

/** Adds or changes a child. Returns why it could not, or null. */
export function saveChild(name: string, emoji: string, id?: string): string | null {
  const clean = name.replace(/\s+/g, " ").trim().slice(0, 30);
  if (!clean) return "Type a name.";
  const { added } = useAdded.getState();
  const taken = [...added, ...(useStore.getState().data?.kids ?? []).map((k) => ({ id: `sj-${k.id}`, name: k.name }))];
  if (taken.some((c) => c.id !== id && c.name.toLowerCase() === clean.toLowerCase())) return "There is already a child with this name.";
  if (id) saveAdded(added.map((c) => (c.id === id ? { id, name: clean, emoji } : c)));
  else saveAdded([...added, { id: `child-${Date.now()}`, name: clean, emoji }]);
  return null;
}

/** Removes a child added here, with everything saved for them. */
export function removeChild(id: string) {
  saveAdded(useAdded.getState().added.filter((c) => c.id !== id));
  const all = { ...useProgressStore.getState().all };
  delete all[id];
  useProgressStore.setState({ all });
  file.write(JSON.stringify(all));
}

/** The family's Star Jar children, then those added here. */
export function useChildren(): Child[] {
  const kids = useStore((s) => s.data?.kids);
  const added = useAdded((s) => s.added);
  return [...(kids ?? []).map((k) => ({ id: `sj-${k.id}`, name: k.name, emoji: k.avatar })), ...added];
}

/** Who is playing: the one picked here, else the Star Jar child, else the first, else a guest. */
export function useChild(): Child {
  const children = useChildren();
  const playing = useAdded((s) => s.playing);
  const active = useStore((s) => s.activeKidId);
  return children.find((c) => c.id === playing) ?? children.find((c) => c.id === `sj-${active}`) ?? children[0] ?? GUEST;
}

/** What the old web pages saved, moved here once (CarryOver.tsx). */
export function carryOver(old: Record<string, string>) {
  const read = <T,>(key: string): T | undefined => {
    try {
      return old[key] ? (JSON.parse(old[key]) as T) : undefined;
    } catch {
      return undefined;
    }
  };
  const list = read<{ id: string; name: string; face: string }[]>("kg_children") ?? [];
  // The web named its faces; the emoji is what is shown here.
  const names = ["lion", "tiger", "panda", "bear", "koala", "dog", "cat", "rabbit", "fox", "monkey", "frog", "unicorn", "chick", "owl", "penguin", "bee", "ladybug", "butterfly", "spider", "snail", "ant", "bug"];
  const { added } = useAdded.getState();
  const theirs = list.filter((c) => !c.id.startsWith("sj-") && !added.some((a) => a.id === c.id));
  if (theirs.length) saveAdded([...added, ...theirs.map((c) => ({ id: c.id, name: c.name, emoji: FACES[Math.max(0, names.indexOf(c.face))] }))]);

  const all = { ...useProgressStore.getState().all };
  const stories = { ...useReading.getState().read };
  for (const c of list) {
    const progress = read<Progress>(`kg_child:${c.id}:progress`);
    if (progress?.games && !all[c.id]) all[c.id] = progress;
    const done = read<string[]>(`kg_child:${c.id}:stories_read`);
    if (done) stories[c.id] = [...new Set([...(stories[c.id] ?? []), ...done])];
  }
  useProgressStore.setState({ all });
  file.write(JSON.stringify(all));
  const settings = read<{ soundOn?: boolean }>("kg_settings");
  setReading({ read: stories, ...(settings?.soundOn === false ? { sound: false } : {}) });
}

export function useProgress() {
  const child = useChild().id;
  const progress = useProgressStore((s) => s.all[child]) ?? emptyProgress();
  return {
    progress,
    record: (r: GameResult) => change(child, (p) => applyResult(p, r)),
    favorites: progress.favorites ?? [],
    toggle: (id: string) => change(child, (p) => applyFavorites(p, toggleFavorite(p.favorites ?? [], id))),
  };
}

// ---------- Stories read to the end, and how the reader is set ----------

type Reading = { read: Record<string, string[]>; size: number; pics: boolean; speed: number; sound: boolean };
const readingFile = new File(Paths.document, "learn-reading.json");

function loadReading(): Reading {
  const plain: Reading = { read: {}, size: 1.2, pics: true, speed: 1, sound: true };
  try {
    return readingFile.exists ? { ...plain, ...JSON.parse(readingFile.textSync()) } : plain;
  } catch {
    return plain;
  }
}

export const useReading = create<Reading>(() => loadReading());

export function setReading(next: Partial<Reading>) {
  useReading.setState(next);
  try {
    readingFile.write(JSON.stringify(useReading.getState()));
  } catch {
    // No room: kept for this visit.
  }
}

export function markRead(child: string, story: string) {
  const { read } = useReading.getState();
  if (!read[child]?.includes(story)) setReading({ read: { ...read, [child]: [...(read[child] ?? []), story] } });
}

/** Every child's stars, by child id. */
export const useProgressOf = () => useProgressStore((s) => s.all);

// ---------- Backup of what lives only on this phone ----------

export type PhoneBackup = { progress: Record<string, Progress>; children: Child[]; reading: Reading };

export const exportPhoneData = (): PhoneBackup => ({
  progress: useProgressStore.getState().all,
  children: useAdded.getState().added,
  reading: useReading.getState(),
});

/** Puts a backup's play stars, favourites, added children and reader settings back. Ignores anything odd. */
export function importPhoneData(p: Partial<PhoneBackup> | undefined) {
  if (!p || typeof p !== "object") return;
  if (p.progress && typeof p.progress === "object") {
    useProgressStore.setState({ all: p.progress });
    try {
      file.write(JSON.stringify(p.progress));
    } catch {
      // No room: kept for this visit.
    }
  }
  if (Array.isArray(p.children)) saveAdded(p.children.filter((c) => c && typeof c.id === "string" && typeof c.name === "string"));
  if (p.reading && typeof p.reading === "object") setReading({ ...p.reading });
}
