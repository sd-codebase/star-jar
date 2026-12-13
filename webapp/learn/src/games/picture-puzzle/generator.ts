import { makeRng } from "../../shared/random";

/** Pictures that look good cut into pieces. */
export const PUZZLE_PICS = ["house", "rocket", "car", "elephant", "pig", "owl", "ship", "train", "cake", "castle", "rainbow", "unicorn", "butterfly", "tree", "sunflower", "lion", "panda", "fox", "frog", "whale", "tiger", "parrot", "bus", "helicopter"];

export type PuzzleRound = { pic: string; cols: number; rows: number; ghost: boolean };

/**
 * Picture Puzzle (Cut and Paste p22-p25, Puzzles and Mazes p2-p14). 3 rounds.
 * Level 1-2: 3 strips, a faint picture shows where they go.
 * Level 3-5: 2 x 2, with the faint picture. Level 6-7: 2 x 2, no help.
 * Level 8-10: 3 x 3. Level 8 still has the faint picture.
 */
export function generate(seed: number, level: number): { rounds: PuzzleRound[] } {
  const rng = makeRng(seed);
  const [cols, rows] = level <= 2 ? [3, 1] : level <= 7 ? [2, 2] : [3, 3];
  const ghost = level <= 5 || level === 8;
  return { rounds: rng.sample(PUZZLE_PICS, 3).map((pic) => ({ pic, cols, rows, ghost })) };
}
