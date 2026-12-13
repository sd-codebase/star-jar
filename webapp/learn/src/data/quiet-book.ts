/**
 * Sticker pages from the Montessori Quiet Book video.
 * Each word is a picture id in src/data/pics.ts (or an older picture in src/art/items).
 */
export type StickerPage = { name: string; icon: string; items: string[] };

export const SHADOW_PAGES: StickerPage[] = [
  { name: "Fruits", icon: "apple", items: ["apple", "banana", "grapes", "cherry", "pear", "mango", "kiwi", "lemon", "strawberry", "pineapple", "watermelon", "peach", "coconut", "orange"] },
  { name: "Vegetables", icon: "carrot", items: ["onion", "cabbage", "pumpkin", "tomato", "carrot", "potato", "garlic", "capsicum", "eggplant", "mushroom", "corn", "broccoli", "cucumber", "chilli"] },
  { name: "Birds", icon: "parrot", items: ["penguin", "swan", "eagle", "parrot", "owl", "peacock", "pigeon", "flamingo", "duck", "rooster", "turkey", "chick"] },
  { name: "Sea Animals", icon: "whale", items: ["whale", "dolphin", "seal", "shrimp", "octopus", "starfish", "shark", "crab", "fish", "squid", "lobster", "turtle"] },
  // From Shadow Matching, Cut and Paste (farm, zoo, garden, galaxy scenes) and Animal Decorations (Dec 2026).
  { name: "Farm", icon: "cow", items: ["cow", "pig", "sheep", "goat", "horse", "hen", "dog", "cat", "rabbit", "llama", "tractor", "turkey", "ox"] },
  { name: "Zoo", icon: "lion", items: ["lion", "tiger", "elephant", "giraffe", "zebra", "monkey", "gorilla", "kangaroo", "hippo", "rhino", "camel", "panda", "koala"] },
  { name: "Garden", icon: "sunflower", items: ["butterfly", "bee", "ladybug", "snail", "sunflower", "tulip", "rose", "mushroom", "beetle", "spider", "flower", "seedling"] },
  { name: "Space", icon: "rocket", items: ["rocket", "ufo", "planet", "moon", "star", "astronaut", "telescope", "earth", "alien", "sun", "shooting-star"] },
  { name: "Vehicles", icon: "car", items: ["car", "bus", "truck", "tractor", "bicycle", "train", "plane", "helicopter", "boat", "ship", "scooter", "motorbike", "ambulance"] },
];

/**
 * Emoji things for Colour Match, one main colour each. All 10 colours of the book page.
 * "disc" is the smiley colour disc from the book. It is drawn, not an emoji.
 */
export const COLOUR_THINGS: { id: string; color: import("./colors").ColorName }[] = [
  ...(["red", "orange", "yellow", "green", "blue", "purple", "pink", "brown", "black", "white"] as const).map((c) => ({ id: `disc-${c}`, color: c })),
  { id: "strawberry", color: "red" }, { id: "tomato", color: "red" }, { id: "heart", color: "red" }, { id: "rose", color: "red" }, { id: "cherry", color: "red" },
  { id: "orange", color: "orange" }, { id: "carrot", color: "orange" }, { id: "pumpkin", color: "orange" }, { id: "fox", color: "orange" },
  { id: "banana", color: "yellow" }, { id: "lemon", color: "yellow" }, { id: "star", color: "yellow" }, { id: "chick", color: "yellow" }, { id: "corn", color: "yellow" },
  { id: "broccoli", color: "green" }, { id: "frog", color: "green" }, { id: "leaf", color: "green" }, { id: "cucumber", color: "green" }, { id: "cabbage", color: "green" },
  { id: "whale", color: "blue" }, { id: "dolphin", color: "blue" }, { id: "butterfly", color: "blue" }, { id: "pants", color: "blue" },
  { id: "grapes", color: "purple" }, { id: "eggplant", color: "purple" },
  { id: "flamingo", color: "pink" }, { id: "pig", color: "pink" }, { id: "flower", color: "pink" },
  { id: "bear", color: "brown" }, { id: "chocolate", color: "brown" }, { id: "potato", color: "brown" }, { id: "coconut", color: "brown" }, { id: "teddy", color: "brown" },
  { id: "spider", color: "black" }, { id: "gorilla", color: "black" }, { id: "hat", color: "black" },
  { id: "snowman", color: "white" }, { id: "cloud", color: "white" }, { id: "egg", color: "white" }, { id: "milk", color: "white" }, { id: "ghost", color: "white" },
  // More things from the Colors posters (p20-p29) and Circle the Color (Dec 2026).
  { id: "apple", color: "red" }, { id: "ladybug", color: "red" }, { id: "chilli", color: "red" }, { id: "fire-engine", color: "red" },
  { id: "tiger", color: "orange" }, { id: "basketball", color: "orange" },
  { id: "sun", color: "yellow" }, { id: "sunflower", color: "yellow" }, { id: "cheese", color: "yellow" }, { id: "taxi", color: "yellow" },
  { id: "tree", color: "green" }, { id: "cactus", color: "green" }, { id: "crocodile", color: "green" }, { id: "green-apple", color: "green" },
  { id: "blue-book", color: "blue" }, { id: "wave", color: "blue" },
  { id: "umbrella", color: "purple" }, { id: "purple-heart", color: "purple" }, { id: "crystal-ball", color: "purple" },
  { id: "bow", color: "pink" }, { id: "cupcake", color: "pink" }, { id: "tulip", color: "pink" }, { id: "pink-heart", color: "pink" },
  { id: "horse", color: "brown" }, { id: "monkey", color: "brown" }, { id: "bread", color: "brown" }, { id: "cookie", color: "brown" },
  { id: "black-cat", color: "black" }, { id: "black-heart", color: "black" }, { id: "eight-ball", color: "black" },
  { id: "sheep", color: "white" }, { id: "polar-bear", color: "white" }, { id: "swan", color: "white" }, { id: "bone", color: "white" },
];

/** The five senses. `pic` is the body part. `things` are clear examples for that sense. */
export const SENSES = [
  { id: "see", pic: "eye", things: ["rainbow", "tv", "book", "moon"] },
  { id: "hear", pic: "ear", things: ["bell", "drum", "guitar", "trumpet"] },
  { id: "smell", pic: "nose", things: ["flower", "rose", "sunflower"] },
  { id: "taste", pic: "tongue", things: ["ice-cream", "lollipop", "cake", "honey"] },
  { id: "touch", pic: "hand", things: ["teddy", "cactus", "ball", "ice"] },
];

/** Family members for My Family, from the quiet book page. */
export const FAMILY = ["grandpa", "grandma", "dad", "mum", "brother", "sister", "baby"];

/** Clothes for Dress Up. `slot` is where it goes on the child. */
export type Slot = "head" | "eyes" | "body" | "legs" | "feet";
export const CLOTHES: { id: string; slot: Slot }[] = [
  { id: "cap", slot: "head" }, { id: "bow", slot: "head" }, { id: "crown", slot: "head" },
  { id: "glasses", slot: "eyes" }, { id: "sunglasses", slot: "eyes" },
  { id: "shirt", slot: "body" }, { id: "dress", slot: "body" }, { id: "coat", slot: "body" },
  { id: "pants", slot: "legs" }, { id: "shorts", slot: "legs" },
  { id: "sneaker", slot: "feet" }, { id: "boot", slot: "feet" }, { id: "shoe", slot: "feet" },
];
