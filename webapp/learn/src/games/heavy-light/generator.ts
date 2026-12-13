import { makeRng } from "../../shared/random";
import { WEIGHTS } from "../../data/looks";

export type HLRound = { things: string[]; ask: "heavier" | "lighter" | "heaviest" | "lightest"; answer: string };

/**
 * Heavy or Light (Measuring Things p22-p31, Sizes p14-p16, Science Activity Plans p9-p10).
 * Level 1-3: two things far apart in weight. Which is heavier?
 * Level 4-7: closer weights. Heavier or lighter.
 * Level 8-10: three things. The heaviest or the lightest.
 */
export function generate(seed: number, level: number): { rounds: HLRound[] } {
  const rng = makeRng(seed);
  const ids = Object.keys(WEIGHTS);
  const gap = level <= 3 ? 5 : 3;
  const rounds: HLRound[] = [];
  while (rounds.length < 5) {
    const n = level <= 7 ? 2 : 3;
    const things = rng.sample(ids, n);
    const w = things.map((t) => WEIGHTS[t]);
    const sorted = [...w].sort((a, b) => a - b);
    if (sorted.some((x, i) => i > 0 && x - sorted[i - 1] < gap)) continue;
    const ask = n === 2 ? (level <= 3 || rng.chance(0.5) ? "heavier" : "lighter") : rng.chance(0.5) ? "heaviest" : "lightest";
    const heavy = ask === "heavier" || ask === "heaviest";
    const answer = things[w.indexOf(heavy ? Math.max(...w) : Math.min(...w))];
    rounds.push({ things, ask, answer });
  }
  return { rounds };
}
