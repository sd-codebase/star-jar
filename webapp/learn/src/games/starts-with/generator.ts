import { makeRng } from "../../shared/random";
import { ALPHABET, EASY_WORDS, easyWordsFor } from "../../data/alphabet";

export type StartsRound = { letter: string; pics: string[]; targets: string[] };
export type StartsPuzzle = { rounds: StartsRound[]; small: boolean };

/** Letters with at least 2 easy words. */
const GOOD = ALPHABET.filter((l) => easyWordsFor(l).length >= 2);

/**
 * 3 rounds. A big letter shows. Tap every picture that starts with it.
 * Level 1-3: 6 pictures, 2 right ones. 4-7: 8 pictures, 3 right. 8-10: 9 pictures, up to 4 right, shown as a small letter.
 */
export function generate(seed: number, difficulty: number): StartsPuzzle {
  const rng = makeRng(seed);
  const size = difficulty <= 3 ? 6 : difficulty <= 7 ? 8 : 9;
  const want = difficulty <= 3 ? 2 : difficulty <= 7 ? 3 : 4;
  const all = [...EASY_WORDS];
  const rounds = rng.sample(GOOD, 3).map((letter) => {
    const targets = rng.sample(easyWordsFor(letter), want);
    const others = rng.sample(all.filter((w) => !easyWordsFor(letter).includes(w)), size - targets.length);
    return { letter, targets, pics: rng.shuffle([...targets, ...others]) };
  });
  return { rounds, small: difficulty >= 8 };
}
