/**
 * A–Z with picture words for each letter.
 * Words come from the PDFs in activity-book/literature/1/.
 * Every word starts with its letter. The first word is the main one ("A is for apple").
 * Each id is a picture in src/data/pics.ts.
 */
export const LETTER_WORDS: Record<string, string[]> = {
  A: ["apple", "ant", "astronaut", "alligator", "avocado", "aeroplane"],
  B: ["bee", "bear", "banana", "ball", "boat", "bus", "balloon", "bat", "butterfly", "bird", "beaver", "beetle"],
  C: ["cat", "cow", "carrot", "cake", "car", "crab", "cheese", "chicken"],
  D: ["dog", "duck", "dinosaur", "deer", "dice", "dolphin", "donut", "drum", "donkey"],
  E: ["elephant", "egg", "eggplant", "eagle", "envelope", "earth", "ear"],
  F: ["fish", "fox", "flower", "frog", "feather", "flamingo"],
  G: ["giraffe", "grapes", "goat", "gorilla", "gift", "guitar", "goose"],
  H: ["horse", "hat", "heart", "hedgehog", "helicopter", "house", "hen", "hippo", "hamster"],
  I: ["ice-cream", "igloo", "ice", "island"],
  J: ["jacket", "jeans", "juice"],
  K: ["kite", "king", "koala", "kiwi", "key", "kangaroo"],
  L: ["lion", "lemon", "leaf", "llama", "lobster", "lollipop", "ladybug", "leopard", "lizard"],
  M: ["monkey", "mouse", "moon", "magnet", "mango", "milk", "mushroom", "mermaid"],
  N: ["nose", "notebook", "newspaper", "noodles"],
  O: ["octopus", "owl", "orange", "ostrich", "onion", "otter", "ox"],
  P: ["penguin", "pig", "pumpkin", "pizza", "pineapple", "parrot", "pencil", "panda", "pigeon"],
  Q: ["queen", "question-mark"],
  R: ["rabbit", "rocket", "rainbow", "rose", "ring", "robot", "rooster", "rhino", "raccoon"],
  S: ["sun", "snake", "spider", "star", "squirrel", "snail", "sock", "sheep"],
  T: ["tiger", "turtle", "teddy", "tomato", "tree", "train", "tent", "turkey"],
  U: ["umbrella", "unicorn", "ufo"],
  V: ["violin", "volcano", "van"],
  W: ["whale", "watermelon", "wolf", "watch", "wand", "walrus", "worm"],
  X: ["xylophone"],
  Y: ["yo-yo", "yarn", "yak"],
  Z: ["zebra", "zipper", "zero"],
};

export const ALPHABET = Object.keys(LETTER_WORDS);

/** Small letters that look alike. Good wrong answers for "pick the small letter". */
export const LOOK_ALIKES: Record<string, string[]> = {
  b: ["d", "p", "q"],
  d: ["b", "p", "q"],
  p: ["q", "b", "d"],
  q: ["p", "d", "b"],
  m: ["n", "w", "u"],
  n: ["m", "u", "h"],
  u: ["n", "v", "w"],
  w: ["m", "v", "u"],
  i: ["j", "l", "t"],
  j: ["i", "g", "y"],
  l: ["i", "t", "h"],
  h: ["n", "b", "k"],
};

/**
 * Picture words a 5-year-old can name without help. Used when the child must say
 * the word in their head, like in "Starts With". Leaves out look-alike pictures
 * (hen, chicken and rooster) and hard words (envelope, newspaper).
 */
export const EASY_WORDS = new Set([
  // Animal alphabet (Letters and Numbers p2-p27, Placemats p26).
  "hippo", "leopard", "ox", "rhino", "worm", "beetle",
  "apple", "ant", "aeroplane",
  "bee", "bear", "banana", "ball", "boat", "bus", "balloon", "butterfly",
  "cat", "cow", "carrot", "cake", "car", "crab",
  "dog", "duck", "dinosaur", "dice", "dolphin", "donut", "drum",
  "elephant", "egg", "ear",
  "fish", "fox", "flower", "frog",
  "giraffe", "grapes", "goat", "gift", "guitar",
  "horse", "hat", "heart", "house", "helicopter",
  "ice-cream", "igloo",
  "jacket", "jeans", "juice",
  "kite", "king", "koala", "key", "kangaroo",
  "lion", "lemon", "leaf", "lollipop", "ladybug",
  "monkey", "mouse", "moon", "mango", "milk", "mushroom",
  "nose", "noodles",
  "octopus", "owl", "orange", "onion",
  "penguin", "pig", "pumpkin", "pizza", "pineapple", "parrot", "pencil", "panda",
  "queen",
  "rabbit", "rocket", "rainbow", "rose", "ring", "robot",
  "sun", "snake", "spider", "star", "snail", "sock", "sheep",
  "tiger", "turtle", "teddy", "tomato", "tree", "train", "tent",
  "umbrella", "unicorn",
  "violin", "volcano", "van",
  "whale", "watermelon", "wolf", "watch",
  "xylophone",
  "yo-yo", "yarn",
  "zebra", "zipper",
]);

/** The easy picture words for a letter. */
export const easyWordsFor = (letter: string): string[] => LETTER_WORDS[letter.toUpperCase()].filter((w) => EASY_WORDS.has(w));
