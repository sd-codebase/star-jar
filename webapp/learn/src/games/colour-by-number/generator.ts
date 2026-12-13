import { makeRng } from "../../shared/random";
import { MAIN_COLORS, type ColorName } from "../../data/colors";
import { PICTURES, partsOf, type Picture } from "./pictures";

export type CbnPuzzle = {
  picture: Picture;
  /** key[0] is the colour for number 1. */
  key: ColorName[];
  /** The number (1-based) for each region, in the same order as picture.regions. */
  numbers: number[];
};

const COLOURS_BY_LEVEL = [2, 2, 3, 3, 3, 4, 4, 4, 5, 5];

export function tiersFor(difficulty: number): number[] {
  if (difficulty <= 3) return [1];
  if (difficulty <= 7) return [1, 2];
  return [2, 3];
}

export function generate(seed: number, difficulty: number, pictures: Picture[] = PICTURES): CbnPuzzle {
  const rng = makeRng(seed);
  const tiers = tiersFor(difficulty);
  const choices = pictures.filter((p) => tiers.includes(p.tier));
  // Hard levels lean to the hardest pictures.
  const pool = difficulty >= 8 ? [...choices, ...choices.filter((p) => p.tier === 3)] : choices;
  const picture = rng.pick(pool);

  const parts = rng.shuffle(partsOf(picture));
  const k = Math.min(COLOURS_BY_LEVEL[Math.max(1, Math.min(10, difficulty)) - 1], parts.length);
  const key = rng.sample(MAIN_COLORS, k);
  const partNumber = new Map(parts.map((p, i) => [p, (i % k) + 1]));
  const numbers = picture.regions.map((r) => partNumber.get(r.part)!);
  return { picture, key, numbers };
}
