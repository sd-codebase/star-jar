import { makeRng } from "../../shared/random";
import { SIGHT_WORDS, SIGHT_WORD_PICS, SIGHT_WORD_SETS } from "../../data/sight-words";

export type SightRound = { word: string; pic: string; choices: string[] };
export type SightPuzzle = { rounds: SightRound[] };

/** How alike two words look. Same first letter or same length makes them harder to tell apart. */
const alike = (a: string, b: string) => (a[0].toLowerCase() === b[0].toLowerCase() ? 2 : 0) + (a.length === b.length ? 1 : 0);

/** "a" and "I" are too small to be good wrong cards. */
const TINY = ["a", "I"];

/**
 * 6 rounds. See a picture. Tap the word that goes with it.
 * Level 1-3: 3 cards. Wrong words from the easy set.
 * Level 4-7: 4 cards. Wrong words from all sets.
 * Level 8-10: 4 cards. Wrong words look like the right one.
 */
export function generate(seed: number, difficulty: number): SightPuzzle {
  const rng = makeRng(seed);
  const n = difficulty <= 3 ? 3 : 4;
  const wrongPool = (difficulty <= 3 ? SIGHT_WORD_SETS[0] : SIGHT_WORDS).filter((w) => !TINY.includes(w));
  const words = rng.sample(Object.keys(SIGHT_WORD_PICS), 6);
  return {
    rounds: words.map((word) => {
      let others = rng.shuffle(wrongPool.filter((w) => w !== word));
      if (difficulty >= 8) others = others.sort((a, b) => alike(word, b) - alike(word, a));
      return { word, pic: SIGHT_WORD_PICS[word], choices: rng.shuffle([word, ...others.slice(0, n - 1)]) };
    }),
  };
}
