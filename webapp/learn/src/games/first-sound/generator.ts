import { makeRng } from "../../shared/random";
import { pickWords, wrongLetters, type Word } from "../../data/words";

export type SoundRound = { word: string; itemId: string; answer: string; choices: string[] };
export type SoundPuzzle = { rounds: SoundRound[]; upper: boolean };

export function generate(seed: number, difficulty: number, words: Word[]): SoundPuzzle {
  const rng = makeRng(seed);
  const picked = pickWords(rng, words, Math.max(difficulty, 7), 5);
  const nChoices = difficulty <= 2 ? 3 : 4;
  const rounds = picked.map(({ word, itemId }) => {
    const answer = word[0];
    return { word, itemId, answer, choices: rng.shuffle([answer, ...wrongLetters(rng, answer, nChoices - 1, difficulty)]) };
  });
  // Big letters first. Small letters from level 6.
  return { rounds, upper: difficulty <= 5 };
}
