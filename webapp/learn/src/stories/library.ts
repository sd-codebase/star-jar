import { useSyncExternalStore } from "react";
import { STORIES, type Part, type Story } from "./data";

/**
 * The story list. It comes from the database (/api/stories), so new stories appear with no release.
 * Order of choice: the server's list, else the copy saved on this device, else the stories built in.
 */
export type LibraryStory = Omit<Story, "parts"> & {
  /** `svg` is the drawing as markup. */
  parts: (Part & { svg?: string })[];
  cover?: string | null;
  /** Clip hashes for "Read to me": [part][sentence]. */
  clips?: string[][] | null;
};

type Library = { stories: LibraryStory[]; css: string; pics: Record<string, string>; words: Record<string, string> };

const KEY = "kg_story_library";

/** Inside the phone app the pages are files, so the app tells us where the server is. */
const API = (globalThis as { __STARJAR_API__?: string }).__STARJAR_API__ ?? "";
const BUILT_IN: Library = { stories: STORIES, css: "", pics: {}, words: {} };

const isLibrary = (x: unknown): x is Library => !!x && Array.isArray((x as Library).stories) && (x as Library).stories.length > 0;

function saved(): Library | null {
  try {
    const x: unknown = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return isLibrary(x) ? x : null;
  } catch {
    return null;
  }
}

let library: Library = saved() ?? BUILT_IN;
const listeners = new Set<() => void>();

function apply(next: Library) {
  library = next;
  if (typeof document !== "undefined") {
    const style = document.getElementById("story-css") ?? document.head.appendChild(Object.assign(document.createElement("style"), { id: "story-css" }));
    style.textContent = next.css;
  }
  listeners.forEach((f) => f());
}

// ---------- Clips on this device, so a new story can be heard with no internet ----------

const saveds = new Map<string, string>(); // hash -> blob: URL

function clipStore(): Promise<IDBObjectStore | null> {
  return new Promise((done) => {
    if (typeof indexedDB === "undefined") return done(null);
    const req = indexedDB.open("kg_clips", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("clips");
    req.onsuccess = () => done(req.result.transaction("clips", "readwrite").objectStore("clips"));
    req.onerror = () => done(null);
  });
}

const wait = <T>(req: IDBRequest<T>) =>
  new Promise<T | undefined>((done) => {
    req.onsuccess = () => done(req.result);
    req.onerror = () => done(undefined);
  });

const hashes = (l: Library): string[] => [...new Set([...Object.values(l.words), ...l.stories.flatMap((s) => s.clips?.flat() ?? [])])];

/** Downloads the clips this build does not have. Safe to call again. */
async function keepClips(l: Library): Promise<void> {
  for (const hash of hashes(l)) {
    if (__BUNDLED_CLIPS__[hash] || saveds.has(hash)) continue;
    try {
      const store = await clipStore();
      let blob = store ? ((await wait(store.get(hash))) as Blob | undefined) : undefined;
      if (!blob) {
        const res = await fetch(`${API}/api/stories/audio/${hash}`);
        if (!res.ok) continue;
        blob = await res.blob();
        const again = await clipStore();
        if (again) await wait(again.put(blob, hash));
      }
      saveds.set(hash, URL.createObjectURL(blob));
    } catch {
      // No internet or no room. The clip plays from the server when it can.
    }
  }
}

/** Gets the newest stories. Keeps what we have if it cannot. */
export async function refreshLibrary(): Promise<void> {
  try {
    const res = await fetch(`${API}/api/stories`);
    const next: unknown = res.ok ? await res.json() : null;
    if (!isLibrary(next)) return;
    apply(next);
    void keepClips(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Storage full or blocked. The list still works for this visit.
    }
  } catch {
    // No internet.
  }
}

apply(library);
void keepClips(library);

const subscribe = (f: () => void) => {
  listeners.add(f);
  return () => void listeners.delete(f);
};

export const useStories = (): LibraryStory[] => useSyncExternalStore(subscribe, () => library.stories, () => library.stories);

/** A picture sent with the stories, for one this build does not have. */
export const libraryPic = (id: string): string | undefined => library.pics[id];
export const libraryWordClip = (word: string): string | undefined => {
  const hash = library.words[word];
  return hash ? clipUrl(hash) : undefined;
};
export const clipUrl = (hash: string): string => {
  const bundled = __BUNDLED_CLIPS__[hash];
  return bundled ? `${import.meta.env.BASE_URL}${bundled}` : (saveds.get(hash) ?? `${API}/api/stories/audio/${hash}`);
};
