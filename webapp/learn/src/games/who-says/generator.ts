import { makeRng } from "../../shared/random";
import { ANIMAL_SOUNDS, type AnimalSound } from "../../data/animal-sounds";

export type WhoSaysRound = { answer: AnimalSound; choices: string[] };
export type WhoSaysPuzzle = { rounds: WhoSaysRound[] };

/** Animals most children know. Low levels use only these. */
const EASY = ["dog", "cat", "cow", "pig", "sheep", "duck", "lion", "frog", "horse", "bee", "snake", "owl"];

/** 5 rounds. Hear a sound. Tap the animal. Level 1-3: 3 choices, easy animals. 4+: 4 choices, all animals. */
export function generate(seed: number, difficulty: number): WhoSaysPuzzle {
  const rng = makeRng(seed);
  const pool = difficulty <= 3 ? ANIMAL_SOUNDS.filter((a) => EASY.includes(a.pic)) : ANIMAL_SOUNDS;
  const n = difficulty <= 3 ? 3 : 4;
  const answers = rng.sample(pool, 5);
  return {
    rounds: answers.map((answer) => {
      const wrong = rng.sample(pool.filter((a) => a.pic !== answer.pic), n - 1).map((a) => a.pic);
      return { answer, choices: rng.shuffle([answer.pic, ...wrong]) };
    }),
  };
}
