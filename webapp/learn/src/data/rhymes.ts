/**
 * Rhyme groups from "Rhyming Words.pdf" and "Word Families.pdf".
 * Words in a group end the same way, in sound and in spelling.
 * Each word is a picture id in src/data/pics.ts (or an older picture in src/art/items).
 */
export type RhymeGroup = { ending: string; words: string[] };

export const RHYMES: RhymeGroup[] = [
  { ending: "at", words: ["cat", "hat", "bat"] },
  { ending: "og", words: ["dog", "frog"] },
  { ending: "ox", words: ["box", "fox"] },
  { ending: "ie", words: ["pie", "tie"] },
  { ending: "ain", words: ["rain", "train"] },
  { ending: "ail", words: ["mail", "snail"] },
  { ending: "oat", words: ["boat", "coat", "goat"] },
  { ending: "ed", words: ["bed", "red"] },
  { ending: "en", words: ["hen", "pen", "ten"] },
  { ending: "an", words: ["can", "pan"] },
  { ending: "ook", words: ["book", "hook"] },
  { ending: "am", words: ["ham", "jam"] },
  { ending: "all", words: ["ball", "wall"] },
  { ending: "ug", words: ["bug", "mug"] },
  { ending: "ut", words: ["nut", "hut"] },
  { ending: "ar", words: ["star", "car"] },
  { ending: "oon", words: ["moon", "spoon"] },
  { ending: "ouse", words: ["mouse", "house"] },
  { ending: "ake", words: ["cake", "snake"] },
  { ending: "ing", words: ["king", "ring"] },
  { ending: "ose", words: ["rose", "nose"] },
  { ending: "ell", words: ["bell", "shell"] },
  { ending: "ock", words: ["clock", "sock"] },
  { ending: "ish", words: ["fish", "dish"] },
  { ending: "ee", words: ["bee", "tree"] },
];
