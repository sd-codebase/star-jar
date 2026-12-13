import { makeRng } from "../../shared/random";
import { RHYMES } from "../../data/rhymes";

export type RhymeRound = { prompt: string; answer: string; ending: string; choices: string[] };
export type RhymePuzzle = { rounds: RhymeRound[]; showEnding: boolean };

/** Ending of a word in a group, like "at" for cat. */
export const endingOf = (word: string) => RHYMES.find((g) => g.words.includes(word))?.ending ?? "";

/**
 * 5 rounds. See a word. Tap the word that rhymes with it.
 * Level 1-3: 3 choices, the ending is coloured.
 * Level 4-7: 4 choices, the ending is coloured.
 * Level 8-10: 4 choices, no colour. The child must look at the ending.
 */
export function generate(seed: number, difficulty: number): RhymePuzzle {
  const rng = makeRng(seed);
  const n = difficulty <= 3 ? 3 : 4;
  const rounds = rng.sample(RHYMES, 5).map((g) => {
    const [prompt, answer] = rng.sample(g.words, 2);
    // Wrong words end in a different way. One wrong word starts like the prompt, to make it a real choice.
    const others = RHYMES.filter((o) => o !== g).flatMap((o) => o.words);
    const sameStart = rng.shuffle(others.filter((w) => w[0] === prompt[0]));
    const wrong = [...new Set([...sameStart.slice(0, 1), ...rng.shuffle(others)])].slice(0, n - 1);
    return { prompt, answer, ending: g.ending, choices: rng.shuffle([answer, ...wrong]) };
  });
  return { rounds, showEnding: difficulty <= 7 };
}
