/**
 * Word search themes from "Word Search.pdf". Each word is a picture id
 * (src/data/pics.ts, or an older picture in src/art/items).
 * Words with no picture in the app were left out (hexagon, glue, lily, sea horse…).
 */
export type Theme = { name: string; icon: string; words: string[] };

export const THEMES: Theme[] = [
  { name: "Fruits", icon: "apple", words: ["apple", "banana", "orange", "lemon", "grapes", "mango", "pineapple", "kiwi", "strawberry", "cherry"] },
  { name: "Vegetables", icon: "carrot", words: ["carrot", "eggplant", "onion", "potato", "peas", "corn", "broccoli", "pumpkin", "tomato"] },
  { name: "Shapes", icon: "triangle", words: ["heart", "star", "diamond", "circle", "square", "triangle"] },
  { name: "My Body", icon: "hand", words: ["feet", "mouth", "hand", "finger", "tongue", "leg", "ear", "nose"] },
  { name: "Sea Animals", icon: "whale", words: ["crab", "whale", "octopus", "seal", "turtle", "starfish", "shark", "fish", "dolphin"] },
  { name: "Wild Animals", icon: "lion", words: ["giraffe", "lion", "elephant", "monkey", "zebra", "snake", "panda", "tiger", "kangaroo", "gorilla"] },
  { name: "Farm Animals", icon: "cow", words: ["goat", "hen", "rabbit", "cow", "donkey", "sheep", "pig", "horse", "dog", "duck"] },
  { name: "Beach", icon: "shell", words: ["boat", "castle", "sunglasses", "umbrella", "shell", "crab", "sun"] },
  { name: "Transport", icon: "bus", words: ["bus", "truck", "bicycle", "taxi", "aeroplane", "car", "train", "van"] },
  { name: "Birds", icon: "parrot", words: ["eagle", "owl", "parrot", "dove", "turkey", "duck", "penguin", "flamingo"] },
  { name: "School Things", icon: "pencil", words: ["book", "pencil", "crayon", "scissors", "ruler", "bag"] },
  { name: "Weather", icon: "rainbow", words: ["cloud", "sun", "rainbow", "snow", "wind", "rain"] },
  { name: "Space", icon: "rocket", words: ["rocket", "moon", "earth", "sun", "star", "ufo", "planet", "alien", "astronaut", "telescope"] },
  { name: "Flowers", icon: "sunflower", words: ["tulip", "rose", "daisy", "sunflower", "flower", "leaf"] },
  { name: "Sports", icon: "football", words: ["tennis", "cricket", "football", "badminton", "hockey", "ball"] },
  { name: "Food", icon: "pizza", words: ["fries", "pizza", "burger", "cheese", "donut", "cake", "egg"] },
  { name: "Clothes", icon: "shirt", words: ["jacket", "shirt", "sock", "gloves", "pants", "hat", "dress"] },
  // Added from Placemats, Father's Day, Feelings, People at Work and the Activity Books (Dec 2026).
  { name: "Feelings", icon: "happy", words: ["happy", "sad", "angry", "scared", "tired", "silly", "shy", "calm"] },
  { name: "Music", icon: "guitar", words: ["drum", "guitar", "trumpet", "violin", "piano", "banjo", "bell"] },
  { name: "Family", icon: "people", words: ["mum", "dad", "baby", "brother", "sister", "grandma", "grandpa"] },
  { name: "Jobs", icon: "chef", words: ["chef", "pilot", "farmer", "doctor", "builder", "teacher", "singer", "artist"] },
  { name: "Bugs", icon: "bee", words: ["bee", "ant", "fly", "beetle", "spider", "snail", "worm", "ladybug"] },
  { name: "Earth Day", icon: "earth", words: ["tree", "earth", "water", "leaf", "sun", "seedling", "bottle", "box"] },
];
