/**
 * Words for Vowel Gap, from "Vowels.pdf" and "CVC Words.pdf".
 * Each is a picture id whose label is the word. The first vowel is the gap: c_t.
 * Only words where that vowel is clear from the spelling.
 */
export const VOWEL_WORDS = {
  short: ["cat", "hat", "bat", "rat", "map", "cap", "van", "can", "pan", "ham", "jam", "bag",
    "bed", "hen", "pen", "net", "web", "jet", "ten",
    "pig", "six",
    "dog", "fox", "box", "pot", "log", "cow",
    "sun", "bus", "cup", "mug", "bug", "nut", "hut"],
  medium: ["frog", "drum", "crab", "duck", "fish", "ship", "milk", "bell", "sock", "gift", "ring", "king", "star",
    "cake", "kite", "rose", "nose", "moon", "goat", "boat", "coat", "lion", "bike"],
  long: ["rocket", "pencil", "lemon", "tiger", "zebra", "robot", "panda", "carrot", "apple", "onion", "igloo",
    "donut", "turtle", "dolphin", "unicorn", "rabbit", "banana", "tomato", "camel", "monkey", "spider", "parrot"],
};

export const VOWELS = ["a", "e", "i", "o", "u"];

/** Where the gap goes: the first vowel in the word. */
export const gapAt = (word: string) => [...word].findIndex((c) => VOWELS.includes(c));
