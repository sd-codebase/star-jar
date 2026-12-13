import { makeRng } from "../../shared/random";

export type LongRound = { kind: "pencil" | "crayon" | "worm" | "ribbon"; start: number; length: number; max: number; choices: number[] };

/**
 * How Long? (Measuring Things p2-p11). A thing lies on a ruler. Tap how long it is.
 * Level 1-3: ruler to 6, the thing starts at 0. Level 4-7: ruler to 10, starts at 0.
 * Level 8-10: ruler to 10, the thing starts later (from 2 to 5 is 3 long). 3 choices, or 4 from level 4.
 */
export function generate(seed: number, level: number): { rounds: LongRound[] } {
  const rng = makeRng(seed);
  const max = level <= 3 ? 6 : 10;
  const n = level <= 3 ? 3 : 4;
  return {
    rounds: Array.from({ length: 5 }, () => {
      const start = level >= 8 ? rng.int(1, 4) : 0;
      const length = rng.int(2, max - start);
      const near = [length - 1, length + 1, length - 2, length + 2, start + length].filter((x) => x >= 1 && x <= max && x !== length);
      const choices = rng.shuffle([length, ...rng.sample([...new Set(near)], n - 1)]);
      return { kind: rng.pick(["pencil", "crayon", "worm", "ribbon"] as const), start, length, max, choices };
    }),
  };
}
