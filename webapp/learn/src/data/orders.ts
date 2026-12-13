/**
 * Lists for the "put in order" games.
 * From Teacher's Planner (hand washing), Posters (good habits), Science Activity Plans (growing a seed),
 * Calendar, Placemats (days, months, planets), Space Activities and the 19 e-books (Dec 2026).
 */

/** First, Next, Last. Each step is a picture and a few words. */
export type Step = { pic: string; words: string };
export const ROUTINES: { name: string; steps: Step[] }[] = [
  { name: "Wash your hands", steps: [{ pic: "tap-water", words: "Tap on" }, { pic: "soap", words: "Soap" }, { pic: "rub-hands", words: "Rub" }, { pic: "water", words: "Rinse" }, { pic: "tissue", words: "Dry" }] },
  { name: "Grow a flower", steps: [{ pic: "seed", words: "Seed" }, { pic: "seedling", words: "Shoot" }, { pic: "plant", words: "Plant" }, { pic: "sunflower", words: "Flower" }] },
  { name: "A chick hatches", steps: [{ pic: "egg", words: "Egg" }, { pic: "hatching-chick", words: "Hatch" }, { pic: "chick", words: "Chick" }, { pic: "hen", words: "Hen" }] },
  { name: "Ready for school", steps: [{ pic: "sleep", words: "Wake up" }, { pic: "brush", words: "Brush teeth" }, { pic: "shirt", words: "Get dressed" }, { pic: "breakfast", words: "Breakfast" }, { pic: "backpack", words: "Bag" }, { pic: "school", words: "School" }] },
  { name: "Bedtime", steps: [{ pic: "bath", words: "Bath" }, { pic: "brush", words: "Brush teeth" }, { pic: "book", words: "Story" }, { pic: "sleep", words: "Sleep" }] },
  { name: "Make a sandwich", steps: [{ pic: "bread", words: "Bread" }, { pic: "butter", words: "Butter" }, { pic: "cheese", words: "Cheese" }, { pic: "sandwich", words: "Eat!" }] },
  { name: "A snowman melts", steps: [{ pic: "snow", words: "Snow" }, { pic: "snowman", words: "Snowman" }, { pic: "sun", words: "Sun" }, { pic: "water", words: "Water" }] },
  { name: "Apples grow", steps: [{ pic: "flower", words: "Blossom" }, { pic: "green-apple", words: "Small apple" }, { pic: "apple", words: "Ripe apple" }, { pic: "pie", words: "Apple pie" }] },
  { name: "Bake a cake", steps: [{ pic: "egg", words: "Eggs" }, { pic: "breakfast", words: "Mix" }, { pic: "cake", words: "Cake" }, { pic: "candle", words: "Candles" }] },
];

/**
 * Story Order. Our own short retell of each book, in 6 steps.
 * Sad or scary parts are softened. Goodnight Moon, Rapunzel and The Shepherd Boy are left out.
 * Each step is a picture id. Steps in one story use different pictures.
 */
export type StoryStep = { pic: string; words: string };
export const STORIES: { name: string; pic: string; steps: StoryStep[] }[] = [
  { name: "Cinderella", pic: "shoe", steps: [{ pic: "broom", words: "She works hard" }, { pic: "dress", words: "Sisters go to the ball" }, { pic: "fairy", words: "A fairy helps" }, { pic: "prince", words: "She dances" }, { pic: "clock", words: "Twelve! She runs" }, { pic: "shoe", words: "The shoe fits!" }] },
  { name: "Goldilocks", pic: "bear", steps: [{ pic: "house", words: "She finds a house" }, { pic: "breakfast", words: "She eats porridge" }, { pic: "chair", words: "She breaks a chair" }, { pic: "bed", words: "She sleeps" }, { pic: "bear", words: "The bears come home" }, { pic: "run", words: "She runs away" }] },
  { name: "The Three Little Pigs", pic: "pig", steps: [{ pic: "pig", words: "Three pigs" }, { pic: "wheat", words: "A straw house" }, { pic: "log", words: "A stick house" }, { pic: "wall", words: "A brick house" }, { pic: "wolf", words: "The wolf blows" }, { pic: "house", words: "Bricks stay up!" }] },
  { name: "The Tortoise and the Hare", pic: "turtle", steps: [{ pic: "laughing", words: "Hare laughs" }, { pic: "flag", words: "Race! Go!" }, { pic: "rabbit", words: "Hare runs fast" }, { pic: "asleep", words: "Hare naps" }, { pic: "turtle", words: "Tortoise keeps going" }, { pic: "prize", words: "Tortoise wins!" }] },
  { name: "The Little Red Hen", pic: "hen", steps: [{ pic: "wheat", words: "Hen finds wheat" }, { pic: "dog", words: "Not I!" }, { pic: "seedling", words: "She plants it" }, { pic: "basket", words: "To the mill" }, { pic: "bread", words: "She bakes bread" }, { pic: "hen", words: "She eats it" }] },
  { name: "The Lion and the Mouse", pic: "lion", steps: [{ pic: "mouse", words: "Mouse wakes Lion" }, { pic: "lion", words: "Lion grabs her" }, { pic: "happy", words: "Lion lets her go" }, { pic: "net", words: "Lion is stuck" }, { pic: "tooth", words: "Mouse chews the rope" }, { pic: "hug", words: "Friends!" }] },
  { name: "The Ugly Duckling", pic: "swan", steps: [{ pic: "egg", words: "Eggs in a nest" }, { pic: "hatching-chick", words: "Ducklings hatch" }, { pic: "sad", words: "A grey one is sad" }, { pic: "rain", words: "He goes away" }, { pic: "snow", words: "A long winter" }, { pic: "swan", words: "He is a swan!" }] },
  { name: "The Boy Who Cried Wolf", pic: "wolf", steps: [{ pic: "sheep", words: "A boy minds sheep" }, { pic: "loud", words: "Wolf! A joke" }, { pic: "run", words: "People run. No wolf" }, { pic: "laughing", words: "Another joke" }, { pic: "wolf", words: "A real wolf!" }, { pic: "crying", words: "Nobody comes" }] },
  { name: "The North Wind and the Sun", pic: "wind", steps: [{ pic: "wind", words: "Who is strong?" }, { pic: "man", words: "A man walks by" }, { pic: "cold", words: "Wind blows hard" }, { pic: "coat", words: "He holds his coat" }, { pic: "sun", words: "Sun shines warm" }, { pic: "hot", words: "Coat off! Sun wins" }] },
  { name: "The Princess and the Pea", pic: "princess", steps: [{ pic: "prince", words: "A prince is sad" }, { pic: "storm", words: "A stormy night" }, { pic: "door", words: "A girl knocks" }, { pic: "peas", words: "A pea in the bed" }, { pic: "tired", words: "She cannot sleep" }, { pic: "princess", words: "A real princess!" }] },
  { name: "The Arab and the Camel", pic: "camel", steps: [{ pic: "tent", words: "A cold night" }, { pic: "camel-head", words: "Just my head?" }, { pic: "leg", words: "Now my legs?" }, { pic: "camel", words: "The whole camel!" }, { pic: "man", words: "The man is out" }, { pic: "cold", words: "He is cold" }] },
  { name: "The Milk Pail", pic: "milk", steps: [{ pic: "milk", words: "Milk on her head" }, { pic: "egg", words: "She dreams of eggs" }, { pic: "chick", words: "Then chicks" }, { pic: "dress", words: "Then a dress" }, { pic: "wet", words: "Splash!" }, { pic: "surprised", words: "No milk" }] },
  { name: "The Golden Eggs", pic: "golden-egg", steps: [{ pic: "goose", words: "A magic goose" }, { pic: "golden-egg", words: "A gold egg" }, { pic: "money", words: "The man is rich" }, { pic: "angry", words: "He wants more" }, { pic: "feather", words: "The goose flies off" }, { pic: "sad", words: "No more eggs" }] },
  { name: "The Sun, Moon and Wind", pic: "full-moon", steps: [{ pic: "pot", words: "A big feast" }, { pic: "star", words: "Mother Star waits" }, { pic: "sun", words: "Sun eats it all" }, { pic: "wind", words: "Wind eats it all" }, { pic: "moon", words: "Moon saves some" }, { pic: "heart", words: "Mother is happy" }] },
];

/** Days and Months. Calendar p1-p2, Placemats p38-p39, Posters p9-p10. Each day has its own colour. */
export const DAYS: { name: string; color: string }[] = [
  { name: "Monday", color: "#fecaca" },
  { name: "Tuesday", color: "#fed7aa" },
  { name: "Wednesday", color: "#fef08a" },
  { name: "Thursday", color: "#bbf7d0" },
  { name: "Friday", color: "#bae6fd" },
  { name: "Saturday", color: "#ddd6fe" },
  { name: "Sunday", color: "#fbcfe8" },
];
export const MONTHS: { name: string; pic: string }[] = [
  { name: "January", pic: "snowman" },
  { name: "February", pic: "heart" },
  { name: "March", pic: "wind" },
  { name: "April", pic: "rain" },
  { name: "May", pic: "flower" },
  { name: "June", pic: "sun" },
  { name: "July", pic: "summer" },
  { name: "August", pic: "ice-cream" },
  { name: "September", pic: "fallen-leaf" },
  { name: "October", pic: "pumpkin" },
  { name: "November", pic: "maple-leaf" },
  { name: "December", pic: "snow" },
];

/** Planet Line-up. Placemats p30-p31, Space Activities. Drawn as circles. Size is a guide, not to scale. */
export const PLANETS: { name: string; color: string; size: number; ring?: boolean; band?: string }[] = [
  { name: "Mercury", color: "#a8a29e", size: 0.45 },
  { name: "Venus", color: "#fcd34d", size: 0.6 },
  { name: "Earth", color: "#3b82f6", size: 0.62, band: "#22c55e" },
  { name: "Mars", color: "#ef4444", size: 0.5 },
  { name: "Jupiter", color: "#d6a77a", size: 0.95, band: "#b45309" },
  { name: "Saturn", color: "#fde68a", size: 0.8, ring: true },
  { name: "Uranus", color: "#67e8f9", size: 0.7 },
  { name: "Neptune", color: "#2563eb", size: 0.7 },
];
