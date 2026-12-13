import { makeRng } from "../../shared/random";
import { VOWEL_WORDS, gapAt } from "../../data/vowel-words";
import { picLabel } from "../../art/Pic";

export type GapRound = { pic: string; word: string; gap: number; answer: string };

/**
 * 6 rounds. See a picture and its word with one vowel missing: f_x. Tap the vowel.
 * The choices are always a, e, i, o, u.
 * Level 1-3: 3-letter words. Level 4-7: 4-letter words. Level 8-10: longer words.
 */
export function generate(seed: number, difficulty: number): { rounds: GapRound[] } {
  const rng = makeRng(seed);
  const list = difficulty <= 3 ? VOWEL_WORDS.short : difficulty <= 7 ? VOWEL_WORDS.medium : VOWEL_WORDS.long;
  return {
    rounds: rng.sample(list, 6).map((pic) => {
      const word = picLabel(pic);
      const gap = gapAt(word);
      return { pic, word, gap, answer: word[gap] };
    }),
  };
}
