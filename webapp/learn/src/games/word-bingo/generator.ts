import { makeRng } from "../../shared/random";
import { SIGHT_WORD_SETS } from "../../data/sight-words";

export type BingoGame = { cards: string[][]; calls: string[] };

/** "a" and "I" are too small to spot on a card. */
const TINY = ["a", "I"];

/** Which sight word set a level uses. 1-3: set 1. 4-5: set 2. 6-7: set 3. 8-10: set 4. */
export const bingoSet = (d: number) => (d <= 3 ? 0 : d <= 5 ? 1 : d <= 7 ? 2 : 3);

/**
 * Each player gets a card of 9 sight words. The caller shows words one at a time.
 * The calls hold every word on every card, plus 3 words on no card. So the game always ends.
 */
export function generate(seed: number, difficulty: number, players: number): BingoGame {
  const rng = makeRng(seed);
  const pool = SIGHT_WORD_SETS[bingoSet(difficulty)].filter((w) => !TINY.includes(w));
  const cards = Array.from({ length: players }, () => rng.sample(pool, 9));
  const onCards = [...new Set(cards.flat())];
  const extra = rng.sample(pool.filter((w) => !onCards.includes(w)), 3);
  return { cards, calls: rng.shuffle([...onCards, ...extra]) };
}
