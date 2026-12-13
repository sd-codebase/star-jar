import { makeRng } from "../../shared/random";

export type AbcPuzzle = {
  /** Letters shown in the grid, in order. Upper case. */
  letters: string[];
  /** Letters that are missing. */
  gaps: string[];
  /** The missing letters as tiles, mixed up. */
  tiles: string[];
};

const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/** Level 1-3: A to J. Level 4-6: A to P. Level 7+: A to Z. Gaps go from 3 up to 10. */
export function rangeFor(difficulty: number): number {
  if (difficulty <= 3) return 10;
  if (difficulty <= 6) return 16;
  return 26;
}

export function gapsFor(difficulty: number): number {
  return 3 + Math.round(((difficulty - 1) * 7) / 9);
}

export function generate(seed: number, difficulty: number): AbcPuzzle {
  const rng = makeRng(seed);
  const letters = AZ.slice(0, rangeFor(difficulty));
  // Keep "A" at low levels so the child has a place to start.
  const pool = difficulty <= 3 ? letters.slice(1) : letters;
  const gapSet = new Set(rng.sample(pool, gapsFor(difficulty)));
  const gaps = letters.filter((l) => gapSet.has(l));
  return { letters, gaps, tiles: rng.shuffle(gaps) };
}
