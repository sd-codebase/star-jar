import { makeRng } from "../../shared/random";

export const SCENE_W = 160;
export const SCENE_H = 100;

export type ChangeKind = "remove" | "swap" | "flip" | "recolor" | "resize";

export type SceneItem = {
  id: string;
  x: number;
  y: number;
  size: number;
  flip: boolean;
  /** Hue turn in degrees. 0 = normal colours. */
  hue: number;
  scale: number;
  hidden: boolean;
};

export type Change = { index: number; kind: ChangeKind };

export type SpotPuzzle = {
  sky: string;
  ground: string;
  sunLeft: boolean;
  clouds: { x: number; y: number; s: number }[];
  a: SceneItem[];
  b: SceneItem[];
  changes: Change[];
};

/** What we know about a picture that can go in a scene. */
export type ItemInfo = { id: string; canFlip: boolean; canRecolor: boolean };

const SKIES = [
  { sky: "#bae6fd", ground: "#86efac" },
  { sky: "#c7d2fe", ground: "#bbf7d0" },
  { sky: "#fde68a", ground: "#a3e635" },
  { sky: "#e0f2fe", ground: "#fcd34d" },
];

export function changeCount(difficulty: number): number {
  const d = Math.max(1, Math.min(10, difficulty));
  return 2 + Math.floor((d - 1) / 3);
}

export function itemCount(difficulty: number): number {
  const d = Math.max(1, Math.min(10, difficulty));
  return 6 + Math.floor((d - 1) / 4);
}

export function generate(seed: number, difficulty: number, pool: ItemInfo[]): SpotPuzzle {
  const rng = makeRng(seed);
  const sunLeft = rng.chance(0.5);
  const palette = rng.pick(SKIES);

  // Places for pictures: 3 in the sky (away from the sun) and 5 on the ground.
  const skyXs = sunLeft ? [56, 88, 120] : [40, 72, 104];
  const slots = [...skyXs.map((x) => ({ x, y: 40 })), ...[18, 50, 82, 114, 146].map((x) => ({ x, y: 76 }))];

  const n = Math.min(itemCount(difficulty), slots.length, pool.length);
  const chosenSlots = rng.sample(slots, n);
  const chosen = rng.sample(pool, n);
  const a: SceneItem[] = chosen.map((info, i) => ({
    id: info.id,
    x: chosenSlots[i].x + rng.int(-3, 3),
    y: chosenSlots[i].y + rng.int(-2, 2),
    size: rng.int(24, 28),
    flip: false,
    hue: 0,
    scale: 1,
    hidden: false,
  }));

  const unused = rng.shuffle(pool.filter((p) => !chosen.some((c) => c.id === p.id)).map((p) => p.id));
  const b = a.map((it) => ({ ...it }));
  const changes: Change[] = [];
  const targets = rng.sample(a.map((_, i) => i), Math.min(changeCount(difficulty), a.length));
  for (const index of targets) {
    const info = chosen[index];
    const kinds: ChangeKind[] = ["remove", "resize"];
    if (unused.length) kinds.push("swap", "swap");
    if (info.canFlip) kinds.push("flip");
    if (info.canRecolor) kinds.push("recolor", "recolor");
    const kind = rng.pick(kinds);
    const it = b[index];
    if (kind === "remove") it.hidden = true;
    else if (kind === "swap") it.id = unused.pop()!;
    else if (kind === "flip") it.flip = true;
    else if (kind === "recolor") it.hue = rng.pick([120, 150, 180, 210]);
    else it.scale = rng.pick([0.55, 1.45]);
    changes.push({ index, kind });
  }

  const clouds = Array.from({ length: 2 }, (_, i) => ({ x: (sunLeft ? 70 : 30) + i * 50 + rng.int(-8, 8), y: 12 + rng.int(-3, 5), s: rng.int(8, 12) }));
  return { sky: palette.sky, ground: palette.ground, sunLeft, clouds, a, b, changes };
}

/** How close a tap must be to count for a change. In scene units. */
export function hitRadius(a: SceneItem, b: SceneItem): number {
  return (Math.max(a.size * a.scale, b.size * b.scale) / 2) + 7;
}
