/**
 * Lists for the "look and pick" games.
 * From Good or Bad, Classroom Rules, Social Skills, Earth Day Activities, Positions, Sizes,
 * Measuring Things, Shapes, Preschool Assessment, Train Activities and the e-books (Dec 2026).
 */

/** Good Choice? Each scene is 1 or 2 picture ids, shown side by side. */
export const CHOICES: { pics: string[]; words: string; good: boolean }[] = [
  { pics: ["teddy", "giving-hands"], words: "Share your toys", good: true },
  { pics: ["please"], words: "Say please", good: true },
  { pics: ["bouquet", "happy"], words: "Say thank you", good: true },
  { pics: ["handshake"], words: "Help a friend", good: true },
  { pics: ["soap", "rub-hands"], words: "Wash your hands", good: true },
  { pics: ["brush", "tooth"], words: "Brush your teeth", good: true },
  { pics: ["broom"], words: "Tidy up", good: true },
  { pics: ["litter", "bin"], words: "Rubbish in the bin", good: true },
  { pics: ["hourglass"], words: "Wait your turn", good: true },
  { pics: ["hand", "question-mark"], words: "Put up your hand", good: true },
  { pics: ["ear", "teacher"], words: "Listen to your teacher", good: true },
  { pics: ["book"], words: "Read a book", good: true },
  { pics: ["broccoli", "carrot"], words: "Eat your vegetables", good: true },
  { pics: ["bed", "clock"], words: "Go to bed on time", good: true },
  { pics: ["sad", "heart"], words: "Say sorry", good: true },
  { pics: ["recycle"], words: "Recycle", good: true },
  { pics: ["seedling", "tree"], words: "Plant a tree", good: true },
  { pics: ["walk"], words: "Walk inside", good: true },
  { pics: ["helmet", "bike"], words: "Wear a helmet", good: true },
  { pics: ["dog", "bone"], words: "Feed your pet", good: true },
  { pics: ["tap-off"], words: "Turn off the tap", good: true },
  { pics: ["sad", "hug"], words: "Hug a sad friend", good: true },
  { pics: ["fist", "crying"], words: "Hit a friend", good: false },
  { pics: ["silly", "sad"], words: "Tease someone", good: false },
  { pics: ["lie"], words: "Tell a lie", good: false },
  { pics: ["drop-litter"], words: "Drop litter", good: false },
  { pics: ["angry", "loud"], words: "Shout inside", good: false },
  { pics: ["angry", "teddy"], words: "Grab a toy", good: false },
  { pics: ["throw-food"], words: "Throw food", good: false },
  { pics: ["run"], words: "Run in class", good: false },
  { pics: ["tap-water", "water"], words: "Leave the tap on", good: false },
  { pics: ["angry", "crying"], words: "Have a tantrum", good: false },
  { pics: ["ear", "no-sign"], words: "Not listening", good: false },
  { pics: ["teddy", "no-sign"], words: "Not sharing", good: false },
  { pics: ["candy", "lollipop"], words: "Eat lots of sweets", good: false },
  { pics: ["tree", "axe"], words: "Cut down trees", good: false },
  { pics: ["dog", "fist"], words: "Hurt an animal", good: false },
  { pics: ["game-pad", "moon"], words: "Play on screens all night", good: false },
];

/** Who Said It? Lines from our short retells of the e-books. `who` is a picture id. */
export const SAID: { line: string; who: string; story: string }[] = [
  { line: "Who will help me plant the wheat?", who: "hen", story: "The Little Red Hen" },
  { line: "Little pig, let me come in!", who: "wolf", story: "The Three Little Pigs" },
  { line: "Not by the hair on my chin!", who: "pig", story: "The Three Little Pigs" },
  { line: "This porridge is just right!", who: "girl", story: "Goldilocks" },
  { line: "Someone has been in my bed!", who: "bear", story: "Goldilocks" },
  { line: "Wolf! Wolf!", who: "boy", story: "The Boy Who Cried Wolf" },
  { line: "Let me go! One day I will help you.", who: "mouse", story: "The Lion and the Mouse" },
  { line: "Help! I am stuck in a net!", who: "lion", story: "The Lion and the Mouse" },
  { line: "Slow and steady wins the race.", who: "turtle", story: "The Tortoise and the Hare" },
  { line: "I am so fast! I will have a nap.", who: "rabbit", story: "The Tortoise and the Hare" },
  { line: "It is cold. May I put my head in?", who: "camel", story: "The Arab and the Camel" },
  { line: "I will blow his coat off!", who: "wind", story: "The North Wind and the Sun" },
  { line: "I will make him warm.", who: "sun", story: "The North Wind and the Sun" },
  { line: "You shall go to the ball!", who: "fairy", story: "Cinderella" },
  { line: "Whose shoe is this?", who: "prince", story: "Cinderella" },
  { line: "I could not sleep a wink!", who: "princess", story: "The Princess and the Pea" },
  { line: "Look! I am a swan!", who: "swan", story: "The Ugly Duckling" },
  { line: "I saved some food for you, Mother.", who: "moon", story: "The Sun, Moon and Wind" },
  { line: "I will buy a green dress!", who: "farmer", story: "The Milk Pail" },
];

/** Heavy or Light. A rough weight, 1 is very light and 10 is very heavy. */
export const WEIGHTS: Record<string, number> = {
  feather: 1, leaf: 1, balloon: 1, ant: 1,
  pencil: 2, mouse: 2, sock: 2, envelope: 2,
  apple: 3, teddy: 3, banana: 3, egg: 3,
  book: 4, ball: 4, shoe: 4, hen: 4,
  cat: 5, pumpkin: 6, watermelon: 6, rock: 6,
  dog: 7, bicycle: 7, chair: 7,
  horse: 9, car: 9, cow: 9,
  elephant: 10, whale: 10, truck: 10,
};
