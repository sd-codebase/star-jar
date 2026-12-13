import { makeRng } from "../../shared/random";

/** Groups of things that go well together. All are emojis from 2020 or older. */
export const GRAPH_SETS = [
  ["dog", "cat", "rabbit", "mouse"],
  ["cow", "pig", "sheep", "horse"],
  ["apple", "banana", "strawberry", "cookie"],
  ["car", "bus", "truck", "taxi"],
  ["fish", "crab", "octopus", "turtle"],
];

/** kinds: picture ids. counts: how many of each. scene: the pictures, mixed up. most: ask "which has most?" after. */
export type GraphRound = { kinds: string[]; counts: number[]; scene: { kind: number; tilt: number }[]; rows: number; most: boolean };
export type GraphPuzzle = { rounds: GraphRound[] };

/**
 * Count each kind in the picture. Colour the boxes to make a bar for each kind.
 * From "Math Fun With Abby.pdf" (Count and graph how many).
 * Level 1-3: 2 kinds, up to 4. Level 4-7: 3 kinds, up to 6. Level 8-10: 4 kinds, up to 8, then "Which has the most?".
 */
export function generate(seed: number, difficulty: number): GraphPuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const nKinds = d <= 3 ? 2 : d <= 7 ? 3 : 4;
  const rows = d <= 3 ? 4 : d <= 7 ? 6 : 8;
  const sets = rng.shuffle(GRAPH_SETS);
  const rounds = Array.from({ length: 2 }, (_, i): GraphRound => {
    const kinds = rng.sample(sets[i % sets.length], nKinds);
    let counts: number[];
    // Hard levels ask which has the most, so one kind must have the most on its own.
    do counts = kinds.map(() => rng.int(1, rows));
    while (d >= 8 && counts.filter((c) => c === Math.max(...counts)).length > 1);
    const scene = rng.shuffle(counts.flatMap((c, k) => Array.from({ length: c }, () => ({ kind: k, tilt: rng.int(-14, 14) }))));
    return { kinds, counts, scene, rows, most: d >= 8 };
  });
  return { rounds };
}
