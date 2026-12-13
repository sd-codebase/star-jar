import { makeRng } from "../../shared/random";
import { ROUTINES, type Step } from "../../data/orders";

/**
 * First, Next, Last. 3 rounds, each a different routine.
 * Level 1-3: 3 steps. Level 4-7: 4 steps. Level 8-10: 5 or 6 steps.
 * Fewer steps keep the right order (first, a middle one, last).
 */
export function generate(seed: number, level: number): { rounds: { name: string; steps: Step[] }[] } {
  const rng = makeRng(seed);
  const want = level <= 3 ? 3 : level <= 7 ? 4 : 6;
  return {
    rounds: rng.sample(ROUTINES, 3).map((r) => {
      const n = Math.min(want, r.steps.length);
      const middle = rng.sample(r.steps.slice(1, -1).map((_, i) => i + 1), n - 2).sort((a, b) => a - b);
      const keep = [0, ...middle, r.steps.length - 1];
      return { name: r.name, steps: keep.map((i) => r.steps[i]) };
    }),
  };
}
