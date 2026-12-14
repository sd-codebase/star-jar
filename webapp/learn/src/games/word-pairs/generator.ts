import { makeRng } from "../../shared/random";
import { SIGHT_WORD_PICS, SIGHT_WORD_SETS } from "../../data/sight-words";

/** "same" cards show the picture with id `word` on both cards. */
export type PairCard = { id: number; word: string; face: "word" | "pic" | "same" };

/** Picture-only packs, for children who cannot read yet. Matching Cards, Feelings and Animal Flashcards. */
export const PICTURE_PACKS: string[][] = [
  ["happy", "sad", "angry", "scared", "surprised", "tired", "silly", "loving"],
  ["lion", "elephant", "giraffe", "zebra", "monkey", "panda", "tiger", "penguin"],
  ["chef", "pilot", "farmer", "doctor", "builder", "teacher", "firefighter", "police"],
  ["apple", "banana", "strawberry", "grapes", "pineapple", "watermelon", "cherry", "orange"],
];
export type PairsPuzzle = { cards: PairCard[]; pairs: number; cols: number };

/** "a" and "I" are too small for a card. */
const TINY = ["a", "I"];
const alike = (a: string, b: string) => (a[0].toLowerCase() === b[0].toLowerCase() ? 2 : 0) + (a.length === b.length ? 1 : 0);

/**
 * A memory game. Cards lie face down. Turn two. If they match, they stay up.
 * Level 1-2: 3 pairs, a word and its picture. 3-4: 4 pairs. 5-6: 6 pairs.
 * Level 7-8: 4 pairs of the same word twice (no pictures). 9-10: 6 pairs of look-alike words.
 */
/** Deal the cards face down. A deal with every pair side by side is no memory game, so deal again. */
function deal(cards: Omit<PairCard, "id">[], shuffle: <T>(list: readonly T[]) => T[]): PairCard[] {
  let out = shuffle(cards);
  while (out.every((c, i) => i % 2 === 1 || c.word === out[i + 1].word)) out = shuffle(cards);
  return out.map((c, id) => ({ ...c, id }));
}

export function generate(seed: number, difficulty: number): PairsPuzzle {
  const rng = makeRng(seed);
  const withPics = difficulty <= 6;
  const pairs = difficulty <= 2 ? 3 : difficulty <= 4 ? 4 : difficulty <= 6 ? 6 : difficulty <= 8 ? 4 : 6;
  let words: string[];
  // One puzzle in three at levels 1-6 is a picture pack: the same picture twice.
  if (withPics && seed % 3 === 0) {
    words = rng.sample(rng.pick(PICTURE_PACKS), pairs);
    const cards = deal(words.flatMap((w) => [{ word: w, face: "same" as const }, { word: w, face: "same" as const }]), rng.shuffle);
    return { cards, pairs, cols: pairs * 2 <= 6 ? 3 : 4 };
  }
  if (withPics) {
    words = rng.sample(Object.keys(SIGHT_WORD_PICS), pairs);
  } else {
    const pool = (difficulty <= 8 ? [...SIGHT_WORD_SETS[0], ...SIGHT_WORD_SETS[1]] : SIGHT_WORD_SETS.flat()).filter((w) => !TINY.includes(w));
    const first = rng.pick(pool);
    // Hard levels pick words that look like each other. So the child must read each one.
    const rest = difficulty >= 9 ? rng.shuffle(pool.filter((w) => w !== first)).sort((a, b) => alike(first, b) - alike(first, a)) : rng.shuffle(pool.filter((w) => w !== first));
    words = [first, ...rest.slice(0, pairs - 1)];
  }
  const cards = deal(words.flatMap((w) => [{ word: w, face: "word" as const }, { word: w, face: withPics ? ("pic" as const) : ("word" as const) }]), rng.shuffle);
  return { cards, pairs, cols: pairs * 2 <= 6 ? 3 : 4 };
}
