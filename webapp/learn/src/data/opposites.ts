/**
 * Opposite pairs from "Opposites.pdf". Only pairs with a clear picture.
 * Each word is a picture id in src/data/pics.ts.
 * `group` keeps look-alike pairs apart. Two face pairs (happy/sad, laughing/crying)
 * never show in the same round, so there is only one right answer.
 */
export type Opposite = { a: string; b: string; group: string; easy?: boolean };

export const OPPOSITES: Opposite[] = [
  { a: "hot", b: "cold", group: "temp", easy: true },
  { a: "big", b: "small", group: "size", easy: true },
  { a: "day", b: "night", group: "sky", easy: true },
  { a: "happy", b: "sad", group: "face", easy: true },
  { a: "up", b: "down", group: "way", easy: true },
  { a: "stop", b: "go", group: "traffic", easy: true },
  { a: "boy", b: "girl", group: "people", easy: true },
  { a: "black", b: "white", group: "colour", easy: true },
  { a: "slow", b: "fast", group: "speed" },
  { a: "awake", b: "asleep", group: "face" },
  { a: "wet", b: "dry", group: "water" },
  { a: "summer", b: "winter", group: "temp" },
  { a: "sweet", b: "sour", group: "taste" },
  { a: "loud", b: "quiet", group: "sound" },
  { a: "open", b: "closed", group: "lock" },
  { a: "young", b: "old", group: "people" },
  { a: "laughing", b: "crying", group: "face" },
  { a: "sick", b: "healthy", group: "face" },
  { a: "light", b: "dark", group: "sky" },
  { a: "man", b: "woman", group: "people" },
];
