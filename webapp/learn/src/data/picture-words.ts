import { allItems } from "../art/registry";
import { cleanWords, type Word } from "./words";
import { EASY_WORDS } from "./alphabet";
import { PICS } from "./pics";

/** Every picture whose label is one plain word. Grows as pictures are added. */
export function pictureWords(): Word[] {
  return cleanWords(allItems().map((i) => ({ word: i.label, itemId: i.id })));
}

/**
 * The older pictures plus the easy emoji words from the letter books.
 * Old pictures come first, so a word keeps its drawn picture if it has one.
 */
export function moreWords(): Word[] {
  return cleanWords([...pictureWords(), ...[...EASY_WORDS].map((id) => ({ word: PICS[id]?.label ?? id, itemId: id }))]);
}

/** Words from "Unscramble.pdf" that have a clear picture. */
export const UNSCRAMBLE = [
  "dinosaur", "rabbit", "penguin", "bee", "ball", "panda", "cat", "dolphin", "parrot", "apple", "pig", "frog", "bread",
  "grapes", "orange", "car", "burger", "pizza", "lion", "teapot", "turtle", "fish", "cow", "octopus", "whale", "bird",
  "candle", "candy", "rainbow", "umbrella", "kite", "corn", "donkey", "sheep", "ladybug", "snail", "train", "plane",
  "globe", "tiger", "pencil", "heart", "honey", "donut", "soccer", "zebra", "baby", "cake",
];

/** Words for Mixed-up Words: the older pictures, the easy words, and the Unscramble words. */
export function spellWords(): Word[] {
  return cleanWords([...moreWords(), ...UNSCRAMBLE.map((id) => ({ word: PICS[id]?.label ?? id, itemId: id }))]);
}
