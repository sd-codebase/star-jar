import { makeRng } from "../../shared/random";
import type { HuntPuzzle } from "../letter-hunt/generator";

/** Numbers that look alike. A child may mix them up. */
export const LOOK_ALIKES: Record<number, number[]> = {
  1: [7, 11], 7: [1, 17], 6: [9, 8], 9: [6, 19], 3: [8, 13], 8: [3, 18], 2: [5, 12], 5: [2, 15],
  12: [21, 2], 13: [31, 3], 16: [61, 19], 17: [71, 7], 19: [16, 9], 18: [81, 8], 15: [51, 5], 14: [41, 4],
};

/**
 * 3 rounds. Numbers are spread out. Tap every one that is the round's number.
 * From "Circle the Number.pdf", "Number Worksheets.pdf" (Find and Circle) and "Match Numbers.pdf".
 * Level 1-3: 0-9, 12 tiles. 4-7: 0-20, 16 tiles. 8-10: 20 tiles with look-alikes (6 and 9, 12 and 21).
 */
export function generate(seed: number, difficulty: number): HuntPuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const size = d <= 3 ? 12 : d <= 7 ? 16 : 20;
  const nTargets = d <= 3 ? 3 : d <= 7 ? 4 : 5;
  const max = d <= 3 ? 9 : 20;
  const all = Array.from({ length: max + 1 }, (_, i) => i);
  const pool = d >= 8 ? Object.keys(LOOK_ALIKES).map(Number) : all;
  const targets = rng.sample(pool, 3);
  const rounds = targets.map((t) => {
    const others = all.filter((k) => k !== t);
    const tricky = d >= 8 ? LOOK_ALIKES[t] ?? [] : [];
    const wrong = Array.from({ length: size - nTargets }, (_, i) => (i < tricky.length * 2 ? tricky[i % tricky.length] : rng.pick(others)));
    const chars = rng.shuffle([...Array.from({ length: nTargets }, () => ({ c: String(t), ok: true })), ...wrong.map((k) => ({ c: String(k), ok: false }))]);
    return {
      letter: String(t),
      targets: nTargets,
      // Numbers tilt less than letters. A tilted 6 can look like a 9.
      tiles: chars.map(({ c, ok }, id) => ({ id, char: c, target: ok, tilt: rng.int(-10, 10), color: rng.int(0, 5) })),
    };
  });
  return { rounds, bothCases: false };
}
