import { makeRng } from "../../shared/random";

export type TraceNumberPuzzle = { numbers: number[]; faint: boolean; tol: number; pic: string };

/** Things to count above the number. All are emojis from 2020 or older. */
export const COUNT_PICS = ["dinosaur", "duck", "star", "apple", "balloon", "fish", "flower", "ladybug", "strawberry", "butterfly"];

/**
 * Trace 3 numbers. From "Number Trace and Write.pdf", "Dinosaur Math Activities.pdf" (Count and Trace)
 * and "Number Worksheets.pdf".
 * Level 1-3: 0-5. Level 4-7: 6-9, then any of 0-9. Level 8-9: 10-20 (two digits). Level 10: 0-9 with a faint guide and no dots.
 */
export function generate(seed: number, difficulty: number): TraceNumberPuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const range = (lo: number, hi: number) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const pool = d <= 3 ? range(0, 5) : d <= 5 ? range(6, 9) : d <= 7 || d === 10 ? range(0, 9) : range(10, 20);
  return { numbers: rng.sample(pool, 3), faint: d === 10, tol: d <= 3 ? 13 : d <= 7 ? 11 : 10, pic: rng.pick(COUNT_PICS) };
}
