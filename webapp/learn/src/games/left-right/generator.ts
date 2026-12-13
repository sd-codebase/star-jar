import { makeRng } from "../../shared/random";
import { THEMES } from "../../data/hunts";

export type LRRound = { things: string[]; ask: "left" | "right"; answer: number };

/**
 * Left or Right? (Preschool Assessment p1, Train Activities). 6 rounds.
 * Level 1-3: 2 things, with Left and Right written under the edges.
 * Level 4-7: 3 things, help still shown. Level 8-10: 4 things, no help.
 * The answer is always the one at the far end.
 */
export function generate(seed: number, level: number): { rounds: LRRound[] } {
  const rng = makeRng(seed);
  const n = level <= 3 ? 2 : level <= 7 ? 3 : 4;
  return {
    rounds: Array.from({ length: 6 }, (_, i) => {
      const theme = rng.pick(THEMES);
      const things = rng.sample(theme.things, n);
      const ask = i % 2 === 0 ? (rng.chance(0.5) ? "left" : "right") : rng.chance(0.5) ? "right" : "left";
      return { things, ask, answer: ask === "left" ? 0 : n - 1 };
    }),
  };
}
