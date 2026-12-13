import { makeRng } from "../../shared/random";
import { SHAPES, TRIPS } from "./paths";

export type PathRound = { shape: string; who?: string; home?: string };
export type PathPuzzle = { rounds: PathRound[]; tol: number };

/**
 * Level 1-2: straight lines. Level 3-4: curves and a circle.
 * Level 5-6: zigzag, wave, loops, steps, and shape outlines (square, triangle, diamond, star, heart).
 * Level 7-10: an animal goes home along a wiggly path.
 */
export function generate(seed: number, difficulty: number): PathPuzzle {
  const rng = makeRng(seed);
  const set =
    difficulty <= 2 ? ["down", "across", "slant", "slantBack"]
    : difficulty <= 4 ? ["hump", "cup", "cee", "circle"]
    : difficulty <= 6 ? ["zigzag", "wave", "loops", "steps", "square", "triangle", "diamond", "star", "heart"]
    : ["zigzag", "wave", "loops", "steps"];
  const shapes = rng.sample(set, difficulty >= 7 ? 3 : 4);
  const trips = rng.sample(TRIPS, shapes.length);
  const rounds = shapes.map((shape, i) => (difficulty >= 7 ? { shape, ...trips[i] } : { shape }));
  for (const r of rounds) if (!SHAPES[r.shape]) throw new Error(`No path ${r.shape}`);
  return { rounds, tol: difficulty <= 4 ? 14 : 12 };
}
