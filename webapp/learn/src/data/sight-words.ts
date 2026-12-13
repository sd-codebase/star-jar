/**
 * Sight words from "Sight Words.pdf". Children learn to know these on sight.
 * They come in 4 sets, from easy to harder. Easy = short words a child sees most.
 */
export const SIGHT_WORD_SETS: string[][] = [
  // Set 1
  ["a", "I", "am", "an", "at", "is", "it", "in", "on", "up", "go", "no", "me", "my", "we", "he", "be", "to", "do", "so",
    "the", "and", "can", "see", "big", "red", "run", "you", "not", "but"],
  // Set 2
  ["all", "are", "as", "by", "did", "for", "get", "had", "has", "her", "him", "his", "how", "if", "into", "its", "may", "now",
    "of", "one", "or", "out", "she", "too", "two", "use", "was", "way", "who", "day"],
  // Set 3
  ["away", "been", "blue", "call", "come", "down", "each", "find", "from", "have", "help", "here", "jump", "like", "long",
    "look", "made", "make", "many", "more", "pink", "play", "said", "some", "than", "that", "them", "then", "they", "this"],
  // Set 4
  ["about", "black", "brown", "could", "first", "funny", "green", "little", "number", "orange", "other", "part", "people",
    "purple", "their", "there", "these", "three", "time", "water", "were", "what", "when", "where", "which", "white",
    "will", "with", "word", "would", "write", "yellow", "your", "other"].filter((w, i, a) => a.indexOf(w) === i),
];

export const SIGHT_WORDS: string[] = SIGHT_WORD_SETS.flat();

/** Sight words that have a picture. The id is a picture in src/data/pics.ts. */
export const SIGHT_WORD_PICS: Record<string, string> = {
  up: "up", down: "down", look: "look", run: "run", water: "water", time: "time", funny: "funny",
  find: "find", first: "first", call: "call", write: "write", number: "number", people: "people",
  word: "word", one: "one", two: "two", three: "three", big: "big", little: "little",
  red: "red", blue: "blue", green: "green", yellow: "yellow", orange: "orange-colour",
  purple: "purple", brown: "brown", black: "black", white: "white", day: "day",
};
