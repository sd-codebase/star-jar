import { makeRng } from "../../shared/random";

/** Big and small letters that look the same. Easy to match. */
const SAME_SHAPE = ["C", "O", "S", "U", "V", "W", "X", "Z", "K", "P"];
/** Big and small letters that look different. Harder. */
const NEW_SHAPE = ["A", "B", "D", "E", "F", "G", "H", "I", "J", "L", "M", "N", "Q", "R", "T", "Y"];

export type BigSmallRound = { letters: string[]; smallOrder: string[] };
export type BigSmallPuzzle = { rounds: BigSmallRound[] };

/** Level 1-3: 3 pairs. 4-7: 4 pairs. 8-10: 5 pairs. Low levels use letters that keep their shape. */
export function generate(seed: number, difficulty: number): BigSmallPuzzle {
  const rng = makeRng(seed);
  const n = difficulty <= 3 ? 3 : difficulty <= 7 ? 4 : 5;
  const hardShare = difficulty <= 2 ? 0 : difficulty <= 5 ? 0.5 : 1;
  const used = new Set<string>();
  const rounds: BigSmallRound[] = [];
  for (let r = 0; r < 2; r++) {
    const nHard = Math.round(n * hardShare);
    const hard = rng.sample(NEW_SHAPE.filter((l) => !used.has(l)), nHard);
    const easy = rng.sample(SAME_SHAPE.filter((l) => !used.has(l)), n - hard.length);
    const letters = rng.shuffle([...hard, ...easy]);
    letters.forEach((l) => used.add(l));
    rounds.push({ letters, smallOrder: rng.shuffle(letters) });
  }
  return { rounds };
}
