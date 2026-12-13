import { makeRng } from "../../shared/random";

/**
 * Size Words (Sizes p2-p19). Two or three of the same thing in different sizes. Tap the one the words ask for.
 * Level 1-3: big/small, tall/short, full/empty. 2 pictures.
 * Level 4-7: also long/short and wide/narrow. 2 pictures.
 * Level 8-10: 3 pictures, ask for the -est one (the longest, the smallest).
 */
export type SizeKind = "big" | "small" | "tall" | "short-tall" | "full" | "empty" | "long" | "short-long" | "wide" | "narrow";
const WORD: Record<SizeKind, [one: string, most: string]> = {
  big: ["big", "biggest"],
  small: ["small", "smallest"],
  tall: ["tall", "tallest"],
  "short-tall": ["short", "shortest"],
  full: ["full", "fullest"],
  empty: ["empty", "emptiest"],
  long: ["long", "longest"],
  "short-long": ["short", "shortest"],
  wide: ["wide", "widest"],
  narrow: ["narrow", "narrowest"],
};
/** Which way the size grows, and what can be drawn that way. */
const AXIS = {
  size: { kinds: ["big", "small"], things: ["elephant", "apple", "ball", "teddy", "fish", "car", "flower", "star"] },
  height: { kinds: ["tall", "short-tall"], things: ["tree", "pine-tree", "candle", "giraffe", "house", "rocket"] },
  fill: { kinds: ["full", "empty"], things: ["glass"] },
  length: { kinds: ["long", "short-long"], things: ["pencil", "snake", "train", "worm", "crayon"] },
  width: { kinds: ["wide", "narrow"], things: ["bus", "door", "bed", "couch"] },
} as const;

export type SizeRound = { kind: SizeKind; axis: keyof typeof AXIS; thing: string; sizes: number[]; answer: number; words: string };

export function generate(seed: number, level: number): { rounds: SizeRound[] } {
  const rng = makeRng(seed);
  const axes = (level <= 3 ? ["size", "height", "fill"] : ["size", "height", "fill", "length", "width"]) as (keyof typeof AXIS)[];
  const n = level <= 7 ? 2 : 3;
  const order = rng.shuffle([...axes, ...axes]);
  return {
    rounds: order.slice(0, 6).map((axis) => {
      const a = AXIS[axis];
      const kind = rng.pick(a.kinds) as SizeKind;
      const sizes = rng.shuffle(n === 2 ? [0.5, 1] : [0.4, 0.7, 1]);
      const wantsMore = !["small", "short-tall", "empty", "short-long", "narrow"].includes(kind);
      const answer = sizes.indexOf(wantsMore ? Math.max(...sizes) : Math.min(...sizes));
      return { kind, axis, thing: rng.pick(a.things), sizes, answer, words: n === 2 ? WORD[kind][0] : WORD[kind][1] };
    }),
  };
}
