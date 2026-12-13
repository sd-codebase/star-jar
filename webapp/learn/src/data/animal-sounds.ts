/**
 * Animals and the sound each one makes. From "Animal Sounds.pdf".
 * The voice says the sound as a word, like "Moo".
 * The PDF says the monkey "screams". We use "Ooh ooh ah ah". It is kinder and easier to say.
 */
export type AnimalSound = { pic: string; sound: string };

export const ANIMAL_SOUNDS: AnimalSound[] = [
  { pic: "dog", sound: "Woof woof" },
  { pic: "cat", sound: "Meow" },
  { pic: "pig", sound: "Oink oink" },
  { pic: "cow", sound: "Moo" },
  { pic: "sheep", sound: "Baa" },
  { pic: "rooster", sound: "Cock a doodle doo" },
  { pic: "chicken", sound: "Cluck cluck" },
  { pic: "duck", sound: "Quack quack" },
  { pic: "turkey", sound: "Gobble gobble" },
  { pic: "goose", sound: "Honk honk" },
  { pic: "horse", sound: "Neigh" },
  { pic: "bird", sound: "Chirp chirp" },
  { pic: "pigeon", sound: "Coo coo" },
  { pic: "owl", sound: "Hoot hoot" },
  { pic: "frog", sound: "Ribbit" },
  { pic: "lion", sound: "Roar" },
  { pic: "bee", sound: "Buzz" },
  { pic: "donkey", sound: "Hee haw" },
  { pic: "snake", sound: "Hiss" },
  { pic: "bear", sound: "Grr" },
  { pic: "squirrel", sound: "Squeak squeak" },
  { pic: "wolf", sound: "Owooo" },
  { pic: "monkey", sound: "Ooh ooh ah ah" },
  { pic: "dolphin", sound: "Click click" },
];
