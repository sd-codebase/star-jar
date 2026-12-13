import { makeRng } from "../../shared/random";
import { pickWords, wrongLetters, type Word } from "../../data/words";

export type GapRound = {
  word: string;
  itemId: string;
  /** Letter positions to fill, left to right. */
  blanks: number[];
  /** Choices for each blank, same order as blanks. */
  choices: string[][];
};

/**
 * Level 1-3: the first letter is missing.
 * Level 4-8: any one letter is missing.
 * Level 9-10: two letters are missing.
 */
export function generate(seed: number, difficulty: number, words: Word[]): { rounds: GapRound[] } {
  const rng = makeRng(seed);
  const picked = pickWords(rng, words, difficulty, 5, { minLen: 3 });
  const nChoices = difficulty <= 2 ? 3 : 4;
  const rounds = picked.map(({ word, itemId }) => {
    let blanks: number[];
    if (difficulty <= 3) blanks = [0];
    else if (difficulty <= 8 || word.length < 4) blanks = [rng.int(0, word.length - 1)];
    else blanks = rng.sample(Array.from({ length: word.length }, (_, i) => i), 2).sort((a, b) => a - b);
    const choices = blanks.map((i) => rng.shuffle([word[i], ...wrongLetters(rng, word[i], nChoices - 1, difficulty)]));
    return { word, itemId, blanks, choices };
  });
  return { rounds };
}
