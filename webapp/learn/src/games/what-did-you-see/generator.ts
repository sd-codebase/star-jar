import { makeRng } from "../../shared/random";
import { THEMES } from "../../data/hunts";

export type SeeRound = { shown: string[]; ask: "was" | "not"; choices: string[]; answer: string; seconds: number };

/**
 * What Did You See? (a memory game, from the Abby Activities "look and remember" page, with our own pictures).
 * Look at some pictures. They hide. Then tap the one you saw.
 * Level 1-3: 3 pictures for 5 seconds. Which one was there? 3 choices.
 * Level 4-7: 4 pictures for 5 seconds. 4 choices.
 * Level 8-10: 6 pictures for 4 seconds. Which one was NOT there? 4 choices.
 */
export function generate(seed: number, level: number): { rounds: SeeRound[] } {
  const rng = makeRng(seed);
  const [n, k, seconds] = level <= 3 ? [3, 3, 5] : level <= 7 ? [4, 4, 5] : [6, 4, 4];
  return {
    rounds: rng.sample(THEMES, 4).map((t) => {
      const pool = rng.sample(t.things, n + k);
      const shown = pool.slice(0, n);
      const unseen = pool.slice(n);
      if (level >= 8) {
        const answer = unseen[0];
        return { shown, ask: "not", answer, choices: rng.shuffle([answer, ...rng.sample(shown, k - 1)]), seconds };
      }
      const answer = rng.pick(shown);
      return { shown, ask: "was", answer, choices: rng.shuffle([answer, ...unseen.slice(0, k - 1)]), seconds };
    }),
  };
}
