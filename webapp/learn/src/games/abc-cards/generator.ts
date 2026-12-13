import { makeRng } from "../../shared/random";
import { ALPHABET } from "../../data/alphabet";

/**
 * Look-and-learn cards. No test. Each card shows "Aa", a picture and the word.
 * Level 1: A-E, 2: F-J, 3: K-O, 4: P-T, 5: U-Z. Level 6-10: 6 letters picked at random.
 */
export function generate(seed: number, difficulty: number): { letters: string[] } {
  if (difficulty <= 5) {
    const from = (difficulty - 1) * 5;
    return { letters: ALPHABET.slice(from, difficulty === 5 ? 26 : from + 5) };
  }
  const rng = makeRng(seed);
  return { letters: rng.sample(ALPHABET, 6).sort() };
}
