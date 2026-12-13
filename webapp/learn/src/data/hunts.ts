import type { PickScene } from "./world";

/**
 * Lists for the "tap every one" hunts.
 * From Circle the Color, Colors, Circle the Shape, Shapes, Shape Activities and Placemats (Dec 2026).
 * Only pictures that are clearly one colour or one shape.
 */

/** Colour Hunt. `from` is the first level a colour shows. */
export const HUNT_COLOURS: (PickScene & { hex: string; from: number })[] = [
  { id: "red", label: "red", pic: "red", hex: "#ef4444", from: 1, good: ["apple", "strawberry", "cherry", "tomato", "heart", "ladybug", "rose", "fire-engine", "car", "chilli", "lobster", "balloon", "stop"] },
  { id: "yellow", label: "yellow", pic: "yellow", hex: "#facc15", from: 1, good: ["banana", "lemon", "sun", "chick", "sunflower", "corn", "cheese", "star", "bell", "crown", "taxi", "prize"] },
  { id: "green", label: "green", pic: "green", hex: "#22c55e", from: 1, good: ["frog", "broccoli", "cucumber", "leaf", "tree", "cactus", "crocodile", "capsicum", "green-apple", "dinosaur", "seedling", "clover"] },
  { id: "blue", label: "blue", pic: "blue", hex: "#3b82f6", from: 1, good: ["whale", "jeans", "water", "wave", "butterfly", "shirt", "blue-book", "snow"] },
  { id: "orange", label: "orange", pic: "orange-colour", hex: "#f97316", from: 4, good: ["orange", "carrot", "pumpkin", "fox", "tiger", "basketball"] },
  { id: "purple", label: "purple", pic: "purple", hex: "#a855f7", from: 4, good: ["grapes", "eggplant", "umbrella", "purple-heart", "crystal-ball"] },
  { id: "pink", label: "pink", pic: "pig", hex: "#f472b6", from: 4, good: ["flamingo", "flower", "bow", "cupcake", "tulip", "pink-heart"] },
  { id: "brown", label: "brown", pic: "brown", hex: "#92400e", from: 4, good: ["bear", "monkey", "horse", "chestnut", "chocolate", "bread", "potato", "teddy", "cookie", "hedgehog", "coconut", "camel", "log"] },
  { id: "white", label: "white", pic: "white", hex: "#ffffff", from: 8, good: ["ghost", "snowman", "sheep", "cloud", "egg", "milk", "polar-bear", "swan", "bone", "tooth"] },
  { id: "black", label: "black", pic: "black", hex: "#1c1917", from: 8, good: ["spider", "black-cat", "gorilla", "black-heart", "hat", "sunglasses", "eight-ball"] },
];

/** Shape Hunt. `from` is the first level a shape shows. */
export type HuntShape = "circle" | "triangle" | "square" | "rectangle" | "star" | "heart" | "oval" | "diamond";
export const HUNT_SHAPES: (PickScene & { id: HuntShape; from: number })[] = [
  { id: "circle", label: "circle", pic: "circle", from: 1, good: ["ball", "basketball", "orange", "clock", "coin", "donut", "cookie", "earth", "dish", "tennis", "baseball", "full-moon"] },
  { id: "triangle", label: "triangle", pic: "triangle", from: 1, good: ["pizza", "cheese", "tent", "warning", "mountain", "cake-slice", "set-square", "pine-tree", "christmas-tree"] },
  { id: "square", label: "square", pic: "square", from: 1, good: ["dice", "gift", "window", "box", "picture", "waffle", "calendar"] },
  { id: "rectangle", label: "rectangle", pic: "door", from: 4, good: ["door", "phone", "notebook", "envelope", "chocolate", "money", "ruler", "newspaper"] },
  { id: "star", label: "star", pic: "star", from: 4, good: ["star", "glowing-star", "shooting-star"] },
  { id: "heart", label: "heart", pic: "heart", from: 4, good: ["heart", "pink-heart", "purple-heart", "black-heart", "love-letter"] },
  { id: "oval", label: "oval", pic: "egg", from: 8, good: ["egg", "rugby-ball", "avocado", "potato", "mirror", "balloon"] },
  { id: "diamond", label: "diamond", pic: "diamond", from: 8, good: ["diamond", "kite", "diamond-suit"] },
];

/** Find the Twins and I Spy. Circle 2 Matching Pictures themes, I Spy pages in the activity books. */
export const THEMES: { name: string; things: string[] }[] = [
  { name: "Farm", things: ["cow", "pig", "sheep", "goat", "horse", "hen", "rooster", "duck", "turkey", "tractor", "dog", "cat", "rabbit", "llama"] },
  { name: "Sea", things: ["fish", "tropical-fish", "blowfish", "whale", "dolphin", "shark", "octopus", "crab", "lobster", "shrimp", "squid", "turtle", "shell", "seal"] },
  { name: "Zoo", things: ["lion", "tiger", "elephant", "giraffe", "zebra", "monkey", "gorilla", "bear", "panda", "koala", "kangaroo", "hippo", "rhino", "camel"] },
  { name: "Garden", things: ["flower", "rose", "tulip", "daisy", "sunflower", "hibiscus", "butterfly", "bee", "ladybug", "snail", "bug", "worm", "seedling", "leaf"] },
  { name: "Fruit", things: ["apple", "banana", "orange", "mango", "pineapple", "pear", "melon", "strawberry", "watermelon", "cherry", "grapes", "coconut", "peach", "kiwi", "lemon"] },
  { name: "Vegetables", things: ["carrot", "potato", "corn", "broccoli", "onion", "garlic", "cabbage", "cucumber", "capsicum", "eggplant", "chilli", "mushroom", "sweet-potato"] },
  { name: "On the road", things: ["car", "bus", "taxi", "truck", "tractor", "fire-engine", "bicycle", "van", "police-car", "ambulance", "motorbike", "scooter", "tram"] },
  { name: "Toys", things: ["teddy", "ball", "kite", "yo-yo", "robot", "puzzle", "doll", "game-pad", "dice", "balloon", "drum", "rocket"] },
  { name: "Clothes", things: ["shirt", "dress", "jeans", "sock", "hat", "cap", "shoe", "gloves", "coat", "scarf", "shorts", "tie", "boot", "swimsuit"] },
  { name: "Music", things: ["drum", "guitar", "trumpet", "violin", "piano", "saxophone", "banjo", "accordion", "microphone", "bell"] },
  { name: "Sports", things: ["ball", "basketball", "baseball", "volleyball", "rugby-ball", "tennis", "cricket", "badminton", "hockey", "skate", "ski"] },
  { name: "Treats", things: ["cake", "cupcake", "cookie", "donut", "ice-cream", "lollipop", "candy", "chocolate", "pie", "honey", "waffle", "cake-slice"] },
  { name: "Space", things: ["rocket", "ufo", "planet", "moon", "full-moon", "star", "shooting-star", "earth", "astronaut", "telescope", "sun", "alien"] },
];
