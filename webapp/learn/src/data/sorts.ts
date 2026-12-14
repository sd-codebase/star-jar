import type { BinSet } from "../shared/sort-rounds";

/**
 * Sort lists for the "sort into boxes" games.
 * From the General Knowledge, Classroom and Activity Book PDFs (Dec 2026).
 * Rule: a thing is in only one box of a set. Box pictures are not in the box's own list.
 */

// Animal Homes. Animal Flashcards, Animal Decorations, Placemats, Posters, Finger Puppets.
const FARM = ["cow", "pig", "sheep", "goat", "horse", "hen", "rooster", "duck", "turkey", "llama", "ox", "ram"];
const WILD = ["lion", "tiger", "elephant", "giraffe", "zebra", "monkey", "gorilla", "bear", "panda", "koala", "kangaroo", "fox", "hippo", "rhino", "leopard", "snake", "crocodile", "sloth"];
const SEA = ["fish", "tropical-fish", "whale", "dolphin", "shark", "octopus", "crab", "lobster", "shrimp", "squid", "blowfish"];
export const ANIMAL_HOMES: BinSet[] = [
  {
    bins: [
      { id: "farm", label: "Farm", pic: "tractor", items: FARM },
      { id: "wild", label: "Wild", pic: "tree", items: WILD },
      { id: "sea", label: "Sea", pic: "water", items: [...SEA, "seal"] },
    ],
  },
  {
    from: 6,
    bins: [
      { id: "farm", label: "Farm", pic: "tractor", items: FARM },
      { id: "wild", label: "Wild", pic: "tree", items: WILD },
      { id: "sea", label: "Sea", pic: "water", items: SEA },
      { id: "ice", label: "Ice", pic: "snow", items: ["polar-bear", "penguin", "seal", "walrus"] },
    ],
  },
  {
    from: 8,
    bins: [
      { id: "fly", label: "Fly", pic: "cloud", items: ["eagle", "owl", "parrot", "bird", "dove", "bee", "butterfly", "bat", "fly", "mosquito"] },
      { id: "swim", label: "Swim", pic: "water", items: ["fish", "whale", "dolphin", "shark", "octopus", "tropical-fish", "blowfish", "squid"] },
      { id: "walk", label: "Walk", pic: "footprints", items: ["elephant", "lion", "cow", "horse", "giraffe", "zebra", "dog", "cat", "pig", "sheep", "bear"] },
    ],
  },
];

// Fruit or Veg? Plant Flashcards, Placemats, Posters.
const FRUIT = ["apple", "banana", "orange", "mango", "pineapple", "pear", "melon", "strawberry", "watermelon", "cherry", "grapes", "coconut", "peach", "kiwi", "lemon", "green-apple"];
const VEG = ["carrot", "potato", "corn", "broccoli", "onion", "garlic", "cabbage", "cucumber", "capsicum", "sweet-potato", "eggplant", "chilli", "mushroom"];
export const FRUIT_VEG: BinSet[] = [
  {
    bins: [
      { id: "fruit", label: "Fruit", pic: "basket", items: FRUIT },
      { id: "veg", label: "Veg", pic: "leaf", items: VEG },
    ],
  },
  {
    from: 8,
    bins: [
      { id: "fruit", label: "Fruit", pic: "basket", items: FRUIT },
      { id: "veg", label: "Veg", pic: "leaf", items: VEG },
      { id: "flower", label: "Flower", pic: "bouquet", items: ["rose", "tulip", "daisy", "sunflower", "hibiscus", "flower"] },
      { id: "tree", label: "Tree", pic: "seedling", items: ["tree", "palm-tree", "pine-tree", "christmas-tree"] },
    ],
  },
];

// Land, Sea or Air. Classroom Decorations, Transportation Activities, Finger Puppets.
export const LAND_SEA_AIR: BinSet[] = [
  {
    bins: [
      { id: "land", label: "Land", pic: "footprints", items: ["car", "bus", "taxi", "truck", "tractor", "fire-engine", "bicycle", "train", "van", "police-car", "ambulance", "motorbike", "scooter", "tram"] },
      { id: "water", label: "Water", pic: "water", items: ["boat", "ship", "canoe", "speedboat", "ferry"] },
      { id: "air", label: "Air", pic: "cloud", items: ["plane", "helicopter", "rocket", "balloon", "ufo", "parachute"] },
    ],
  },
];

// Four Seasons. Calendar, Placemats, Posters, Four Seasons Activities, Weather.
export const SEASONS: BinSet[] = [
  {
    bins: [
      { id: "spring", label: "Spring", pic: "tulip", items: ["flower", "daisy", "hatching-chick", "seedling", "butterfly"] },
      { id: "summer", label: "Summer", pic: "sun", items: ["beach-umbrella", "ice-cream", "watermelon", "swimsuit", "flip-flops", "sunglasses", "summer"] },
      { id: "autumn", label: "Autumn", pic: "maple-leaf", items: ["fallen-leaf", "pumpkin", "chestnut", "mushroom", "hedgehog"] },
      { id: "winter", label: "Winter", pic: "snow", items: ["snowman", "scarf", "gloves", "sled", "ski", "skate", "christmas-tree"] },
    ],
  },
];

// Day or Night? 100 Bracelets, Science Activity Plans.
const DAY = ["sun", "rainbow", "rooster", "school", "breakfast", "sunrise", "sunflower", "kite"];
const NIGHT = ["moon", "glowing-star", "owl", "bat", "sleep", "bed", "night", "fireworks", "shooting-star"];
export const DAY_NIGHT: BinSet[] = [
  {
    bins: [
      { id: "day", label: "Day", pic: "day", items: DAY },
      { id: "night", label: "Night", pic: "dark", items: NIGHT },
    ],
  },
  {
    from: 8,
    bins: [
      { id: "day", label: "Day", pic: "day", items: DAY },
      { id: "night", label: "Night", pic: "dark", items: NIGHT },
      { id: "both", label: "Both", pic: "clock", items: ["brush", "bath", "dish", "book"] },
    ],
  },
];

// Sort It Out. Sorting, Classroom Decorations, Earth Day Activities.
const FOOD = ["pizza", "burger", "apple", "bread", "cake", "cheese", "banana", "sandwich", "cookie", "donut", "fries", "carrot"];
const TOYS = ["teddy", "ball", "kite", "yo-yo", "robot", "puzzle", "doll", "game-pad", "dice", "balloon"];
export const SORT_IT: BinSet[] = [
  {
    to: 7,
    bins: [
      { id: "food", label: "Food", pic: "dish", items: FOOD },
      { id: "toys", label: "Toys", pic: "box", items: TOYS },
      { id: "clothes", label: "Clothes", pic: "basket", items: ["shirt", "dress", "jeans", "sock", "hat", "cap", "shoe", "gloves", "coat", "scarf", "shorts", "tie", "boot"] },
    ],
  },
  {
    from: 4,
    bins: [
      { id: "food", label: "Food", pic: "dish", items: FOOD },
      { id: "toys", label: "Toys", pic: "box", items: TOYS },
      { id: "school", label: "School", pic: "school", items: ["pencil", "ruler", "crayon", "scissors", "books", "notebook", "backpack", "abacus", "paperclip", "set-square"] },
      { id: "home", label: "Home", pic: "house", items: ["couch", "door", "bed", "chair", "toilet", "bath", "broom", "mirror", "window"] },
    ],
  },
  {
    from: 8,
    bins: [
      { id: "paper", label: "Paper", pic: "newspaper", items: ["box", "envelope", "notebook", "books"] },
      { id: "plastic", label: "Plastic", pic: "bottle", items: ["straw", "shopping-bags", "bucket"] },
      { id: "compost", label: "Compost", pic: "seedling", items: ["banana", "egg", "fallen-leaf", "apple"] },
    ],
  },
];

// Tidy Up Time. Center Signs.
export const TIDY_UP: BinSet[] = [
  {
    bins: [
      { id: "books", label: "Books", pic: "books", items: ["book", "notebook", "newspaper"] },
      { id: "art", label: "Art", pic: "palette", items: ["crayon", "paintbrush", "scissors", "pencil"] },
      { id: "music", label: "Music", pic: "guitar", items: ["drum", "trumpet", "violin", "piano", "saxophone", "banjo", "accordion"] },
      { id: "toys", label: "Toys", pic: "teddy", items: ["puzzle", "yo-yo", "kite", "doll", "robot", "dice"] },
      { id: "snack", label: "Snacks", pic: "apple", items: ["sandwich", "milk", "banana", "cookie", "juice"] },
      { id: "science", label: "Science", pic: "microscope", items: ["telescope", "magnet", "test-tube", "globe"] },
    ],
  },
];

// Letter or Number? Foldable Boxes (letter and number cubes).
// No letter O or o: on its own it looks just like the digit 0.
const UPPER = "ABCDEFGHIJKLMNPQRSTUVWXYZ".split("");
const LOWER = "abcdefghijklmnpqrstuvwxyz".split("");
export const LETTER_NUMBER: BinSet[] = [
  {
    to: 5,
    bins: [
      { id: "abc", label: "ABC", pic: "word", items: UPPER },
      { id: "123", label: "123", pic: "number", items: "123456789".split("") },
    ],
  },
  {
    from: 4,
    bins: [
      { id: "abc", label: "ABC", pic: "word", items: [...UPPER, ...LOWER] },
      { id: "123", label: "123", pic: "number", items: Array.from({ length: 21 }, (_, i) => String(i)) },
    ],
  },
  {
    from: 8,
    // Look-alikes: I and 1, S and 5, B and 8, Z and 2, G and 6.
    bins: [
      { id: "abc", label: "ABC", pic: "word", items: ["I", "S", "B", "Z", "G", "s", "b", "g", "q"] },
      { id: "123", label: "123", pic: "number", items: ["0", "1", "5", "8", "2", "6", "9", "7"] },
    ],
  },
];
