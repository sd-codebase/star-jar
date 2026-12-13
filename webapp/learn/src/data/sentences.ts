/**
 * One short sentence for each letter. From "Alphabet Sentences.pdf".
 * The voice reads it. The first word starts with the letter.
 * `pic` is a picture in src/data/pics.ts (or an older one in src/art/items).
 */
export type LetterSentence = { letter: string; text: string; pic: string };

export const SENTENCES: LetterSentence[] = [
  { letter: "A", text: "Apples are tasty and good for you.", pic: "apple" },
  { letter: "B", text: "Bears sleep in the winter.", pic: "bear" },
  { letter: "C", text: "Cats love to play with yarn.", pic: "cat" },
  { letter: "D", text: "Ducks swim in the pond.", pic: "duck" },
  { letter: "E", text: "Elephants have big ears.", pic: "elephant" },
  { letter: "F", text: "Frogs hop on lily pads.", pic: "frog" },
  { letter: "G", text: "Giraffes have long necks.", pic: "giraffe" },
  { letter: "H", text: "Houses are where people live.", pic: "house" },
  { letter: "I", text: "Ice cream is a yummy treat.", pic: "ice-cream" },
  { letter: "J", text: "Jackets keep us warm.", pic: "jacket" },
  { letter: "K", text: "Kangaroos carry their babies in a pouch.", pic: "kangaroo" },
  { letter: "L", text: "Lions roar loudly.", pic: "lion" },
  { letter: "M", text: "Monkeys swing from tree to tree.", pic: "monkey" },
  { letter: "N", text: "Noses help us smell.", pic: "nose" },
  { letter: "O", text: "Owls can turn their heads a long way.", pic: "owl" },
  { letter: "P", text: "Penguins slide on their bellies.", pic: "penguin" },
  { letter: "Q", text: "Queens wear beautiful crowns.", pic: "queen" },
  { letter: "R", text: "Rabbits have fluffy tails.", pic: "rabbit" },
  { letter: "S", text: "Sun shines brightly in the sky.", pic: "sun" },
  { letter: "T", text: "Turtles have hard shells.", pic: "turtle" },
  { letter: "U", text: "Umbrellas keep us dry in the rain.", pic: "umbrella" },
  { letter: "V", text: "Volcanoes can shoot out hot lava.", pic: "volcano" },
  { letter: "W", text: "Whales are the biggest animals in the world.", pic: "whale" },
  { letter: "X", text: "Xylophones make happy music.", pic: "xylophone" },
  { letter: "Y", text: "Yellow is a bright and happy colour.", pic: "yellow" },
  { letter: "Z", text: "Zebras have black and white stripes.", pic: "zebra" },
];
