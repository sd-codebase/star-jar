import { makeRng } from "../../shared/random";

export type DominoRound = { target: number; left: number; need: number };
export type DominoPuzzle = { rounds: DominoRound[] };

/** Biggest target for each level. Level 1 goes to 4. Level 9 and 10 go to 12. */
const MAX_TARGET = [4, 5, 6, 7, 8, 9, 10, 11, 12, 12];

export function generate(seed: number, difficulty: number): DominoPuzzle {
  const rng = makeRng(seed);
  const maxT = MAX_TARGET[Math.min(10, Math.max(1, difficulty)) - 1];
  const rounds: DominoRound[] = [];
  for (let i = 0; i < 5; i++) {
    const left = rng.int(1, Math.min(6, maxT - 1));
    const need = rng.int(1, Math.min(6, maxT - left));
    rounds.push({ target: left + need, left, need });
  }
  return { rounds };
}

/** Where the dots go on one half. Coordinates in a 100 by 100 box. */
export const PIPS: Record<number, [number, number][]> = {
  0: [],
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[25, 25], [50, 50], [75, 75]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]],
  6: [[28, 22], [28, 50], [28, 78], [72, 22], [72, 50], [72, 78]],
};
