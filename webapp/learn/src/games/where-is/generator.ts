import { makeRng } from "../../shared/random";

export type Place = "in" | "on" | "under" | "next to" | "behind" | "in front of" | "above";
export const PLACES_BY_LEVEL: Place[][] = [
  ["in", "on", "under"],
  ["in", "on", "under", "next to", "behind"],
  ["in", "on", "under", "next to", "behind", "in front of", "above"],
];
const ANIMALS = ["cat", "dog", "rabbit", "duck", "teddy", "mouse", "pig", "monkey"];

/**
 * Where Is It? (Positions). 6 rounds. A picture shows an animal and a table or a box.
 * Tap the word: in, on, under, next to, behind, in front of, above.
 * Level 1-3: 3 words. Level 4-7: 5 words. Level 8-10: 7 words. 3 choices, or 4 from level 4.
 */
export function generate(seed: number, level: number) {
  const rng = makeRng(seed);
  const places = PLACES_BY_LEVEL[level <= 3 ? 0 : level <= 7 ? 1 : 2];
  const n = level <= 3 ? 3 : 4;
  const order = rng.shuffle([...places, ...places]);
  return {
    rounds: order.slice(0, 6).map((place) => ({
      place,
      animal: rng.pick(ANIMALS),
      choices: rng.shuffle([place, ...rng.sample(places.filter((p) => p !== place), n - 1)]),
    })),
  };
}
