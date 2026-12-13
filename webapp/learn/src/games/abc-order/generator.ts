import { makeRng } from "../../shared/random";
import { ALPHABET, LETTER_WORDS } from "../../data/alphabet";

/**
 * ABC Word Order. 3 rounds. Tap the words in ABC order by their first letter.
 * Level 1-3: 3 words. Level 4-7: 4 words. Level 8-10: 5 words. First letters are always different.
 * Level 1-5 show the ABC line as help.
 */
export function generate(seed: number, level: number): { rounds: string[][] } {
  const rng = makeRng(seed);
  const n = level <= 3 ? 3 : level <= 7 ? 4 : 5;
  const letters = ALPHABET.filter((l) => (LETTER_WORDS[l] ?? []).length);
  return {
    rounds: Array.from({ length: 3 }, () =>
      rng
        .sample(letters, n)
        .sort()
        .map((l) => rng.pick(LETTER_WORDS[l])),
    ),
  };
}
