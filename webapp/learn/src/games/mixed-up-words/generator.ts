import { makeRng, type Rng } from "../../shared/random";
import { ALPHABET, pickWords, type Word } from "../../data/words";

export type MixRound = { word: string; itemId: string; tiles: string[] };

/** Shuffle letters so the order is never the same as the word (when that is possible). */
export function scramble(rng: Rng, word: string): string[] {
  const letters = word.split("");
  if (new Set(letters).size < 2) return letters;
  for (let i = 0; i < 30; i++) {
    const s = rng.shuffle(letters);
    if (s.join("") !== word) return s;
  }
  // Fallback: swap the first two different letters.
  const s = letters.slice();
  const j = s.findIndex((c) => c !== s[0]);
  [s[0], s[j]] = [s[j], s[0]];
  return s;
}

/** Level 1-2: 3 letters. Up to 5 letters by level 6. From level 8 one extra letter tile tries to trick you. */
export function generate(seed: number, difficulty: number, words: Word[]): { rounds: MixRound[] } {
  const rng = makeRng(seed);
  const n = difficulty <= 5 ? 4 : 3;
  const picked = pickWords(rng, words, difficulty, n, { minLen: 3, maxLen: 7 });
  const rounds = picked.map(({ word, itemId }) => {
    let tiles = scramble(rng, word);
    if (difficulty >= 8) {
      const extra = rng.pick(ALPHABET.filter((l) => !word.includes(l)));
      const at = rng.int(0, tiles.length);
      tiles = [...tiles.slice(0, at), extra, ...tiles.slice(at)];
    }
    return { word, itemId, tiles };
  });
  return { rounds };
}
