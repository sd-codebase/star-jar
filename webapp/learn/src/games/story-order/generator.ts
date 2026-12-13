import { makeRng } from "../../shared/random";
import { STORIES, type StoryStep } from "../../data/orders";

export type StoryRound = { name: string; pic: string; steps: StoryStep[] };

/**
 * Story Order. 3 rounds, each a different story.
 * Level 1-3: 3 steps (the start, one middle, the end). Level 4-7: 4. Level 8-10: all 6.
 */
export function generate(seed: number, level: number): { rounds: StoryRound[] } {
  const rng = makeRng(seed);
  const n = level <= 3 ? 3 : level <= 7 ? 4 : 6;
  return {
    rounds: rng.sample(STORIES, 3).map((s) => {
      const middle = rng.sample([1, 2, 3, 4], n - 2).sort((a, b) => a - b);
      return { name: s.name, pic: s.pic, steps: [0, ...middle, 5].map((i) => s.steps[i]) };
    }),
  };
}
