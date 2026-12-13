/**
 * Blends from "Beginning Blends.pdf". Only words with a clear picture.
 * Each word is a picture id in src/data/pics.ts (or src/art/items) and starts with its blend.
 * level 1: two letters that make one sound (sh, ch, th, wh). 2: two-letter blends. 3: three-letter blends.
 */
export type Blend = { blend: string; level: 1 | 2 | 3; words: string[] };

export const BLENDS: Blend[] = [
  { blend: "sh", level: 1, words: ["ship", "shirt", "shark", "sheep", "shell"] },
  { blend: "ch", level: 1, words: ["chair", "chicken", "cherry", "cheese"] },
  { blend: "th", level: 1, words: ["thumb", "three"] },
  { blend: "wh", level: 1, words: ["whale", "white"] },
  { blend: "br", level: 2, words: ["bread", "broccoli", "brush"] },
  { blend: "cl", level: 2, words: ["clock", "clown", "cloud"] },
  { blend: "cr", level: 2, words: ["crab", "crown", "crayon", "crocodile"] },
  { blend: "dr", level: 2, words: ["drum", "dress", "dragon"] },
  { blend: "fl", level: 2, words: ["flower", "flag", "flamingo"] },
  { blend: "fr", level: 2, words: ["frog", "fries"] },
  { blend: "gl", level: 2, words: ["glasses", "gloves", "globe"] },
  { blend: "gr", level: 2, words: ["grapes", "green"] },
  { blend: "pl", level: 2, words: ["plane", "plant", "planet"] },
  { blend: "pr", level: 2, words: ["prize", "princess", "pretzel"] },
  { blend: "sk", level: 2, words: ["skate", "ski", "skunk"] },
  { blend: "sl", level: 2, words: ["sled", "sloth", "sleep"] },
  { blend: "sn", level: 2, words: ["snail", "snake", "sneaker"] },
  { blend: "sp", level: 2, words: ["spider", "spoon", "sponge"] },
  { blend: "st", level: 2, words: ["star", "stop"] },
  { blend: "sw", level: 2, words: ["swan", "swim"] },
  { blend: "tr", level: 2, words: ["tree", "train", "truck", "triangle"] },
  { blend: "sm", level: 2, words: ["smile"] },
  { blend: "wr", level: 2, words: ["wrench", "write"] },
  { blend: "str", level: 3, words: ["strawberry", "straw"] },
  { blend: "squ", level: 3, words: ["squirrel", "squid"] },
];

/** Word families from "Word Families.pdf". Each family has at least 3 pictures. */
export type Family = { ending: string; words: string[] };

export const FAMILIES: Family[] = [
  { ending: "at", words: ["cat", "hat", "bat", "rat"] },
  { ending: "an", words: ["can", "pan", "van", "man"] },
  { ending: "og", words: ["dog", "frog", "log"] },
  { ending: "ock", words: ["clock", "sock", "rock"] },
  { ending: "ed", words: ["bed", "red", "sled"] },
  { ending: "en", words: ["hen", "pen", "ten"] },
  { ending: "ug", words: ["bug", "mug", "hug"] },
];
