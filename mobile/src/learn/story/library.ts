import { Directory, File, Paths } from "expo-file-system";
import { create } from "zustand";
import { API_URL } from "@/lib/api";
import type { Scene as Actors } from "@learn/stories/data";
import { FILES } from "../generated/story-files";
import BUILT_IN from "../generated/stories.json";

/**
 * The stories on this phone: the ones packed into the app, plus those "Get more stories" brought.
 * A story is only listed once every picture and clip of it is on the phone.
 */

export type Layer =
  | { img: string; x: number; y: number; w: number; h: number }
  | { move: string[]; delay: number; box: number[]; sx: number; sy: number; layers: Layer[] };

export type Picture = { w: number; h: number; layers: Layer[] };

export type Motion = {
  /** Seconds for one cycle. */
  d: number;
  /** Turn and scale around this point of the part's own box, 0..1. */
  origin?: number[];
  ease?: string;
  alternate?: boolean;
  frames: { at: number; x?: number; y?: number; r?: number; sx?: number; sy?: number; skx?: number; o?: number }[];
};

export type Story = {
  id: string;
  title: string;
  pic: string;
  color: string;
  shelf: string;
  cover: Picture | null;
  parts: { text: string; place: string; actors: Actors["actors"]; art: Picture | null }[];
  /** Clip hashes for "Read to me": [part][sentence]. */
  clips: string[][] | null;
};

type Pack = { stories: Story[]; words: Record<string, string>; motions: Record<string, Motion>; pics?: Record<string, string> };

const folder = new Directory(Paths.document, "stories");
const saved = new File(folder, "pack.json");

/**
 * Before the first sync: the stories packed into the app. After it: exactly the server's stories, so a
 * story taken off the server disappears here too (a packed one included).
 */
function merge(more: Pack | null): Pack {
  const built = BUILT_IN as unknown as Pack;
  if (!more) return built;
  return {
    stories: more.stories,
    words: { ...built.words, ...more.words },
    motions: { ...built.motions, ...more.motions },
    pics: more.pics,
  };
}

function load(): Pack | null {
  try {
    return saved.exists ? (JSON.parse(saved.textSync()) as Pack) : null;
  } catch {
    return null;
  }
}

export const useLibrary = create<Pack>(() => merge(load()));

/** Where a picture or clip is: inside the app, or downloaded. */
export function source(hash: string, ext: "webp" | "mp3"): number | { uri: string } {
  return FILES[hash] ?? { uri: new File(folder, `${hash}.${ext}`).uri };
}

function needed(pack: Pack): [string, "webp" | "mp3"][] {
  const images = new Set<string>();
  const clips = new Set<string>(Object.values(pack.words));
  const walk = (layers: Layer[]) => layers.forEach((l) => ("img" in l ? images.add(l.img) : walk(l.layers)));
  for (const s of pack.stories) {
    for (const p of [s.cover, ...s.parts.map((x) => x.art)]) if (p) walk(p.layers);
    s.clips?.flat().forEach((c) => clips.add(c));
  }
  return [...[...images].map((h) => [h, "webp"] as [string, "webp"]), ...[...clips].map((h) => [h, "mp3"] as [string, "mp3"])];
}

const missing = ([hash, ext]: [string, "webp" | "mp3"]) => !FILES[hash] && !new File(folder, `${hash}.${ext}`).exists;

/**
 * Makes the stories on this phone the same as on the server: new ones are downloaded completely (text,
 * pictures and all their sound), removed ones are deleted along with their files. Nothing is downloaded
 * later. Throws if it cannot finish; what it got is kept for next time.
 */
export async function syncStories(onProgress: (done: number, total: number) => void): Promise<{ added: number; removed: number }> {
  const res = await fetch(`${API_URL}/api/stories/pack`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const pack = (await res.json()) as Pack;
  if (!Array.isArray(pack.stories) || !pack.stories.length) throw new Error("No stories");
  folder.create({ idempotent: true, intermediates: true });
  const todo = needed(pack).filter(missing);
  let done = 0;
  onProgress(0, todo.length);
  const next = async () => {
    for (let item = todo.pop(); item; item = todo.pop()) {
      const [hash, ext] = item;
      // Under another name until whole, so a broken download is never taken for a picture or a clip.
      const part = new File(folder, `${hash}.part`);
      await File.downloadFileAsync(`${API_URL}/api/stories/${ext === "mp3" ? "audio" : "image"}/${hash}`, part, { idempotent: true });
      part.moveSync(new File(folder, `${hash}.${ext}`));
      onProgress(++done, done + todo.length);
    }
  };
  const total = todo.length;
  await Promise.all(Array.from({ length: Math.min(6, total) }, next));
  const before = new Set(useLibrary.getState().stories.map((s) => s.id));
  saved.write(JSON.stringify(pack));
  useLibrary.setState(merge(pack), true);
  // Pictures and clips that no story uses any more.
  const keep = new Set(needed(pack).flatMap(([h, e]) => [`${h}.${e}`]));
  for (const f of folder.list()) if (f instanceof File && f.name !== "pack.json" && !keep.has(f.name)) f.delete();
  const now = new Set(pack.stories.map((s) => s.id));
  return { added: pack.stories.filter((s) => !before.has(s.id)).length, removed: [...before].filter((id) => !now.has(id)).length };
}
