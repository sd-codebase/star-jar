import { makeRng } from "../../shared/random";
import { GROUPS } from "./strokes";

export type TracePuzzle = {
  letters: string[];
  /** "Now you try": the guide is faint and has no dots. */
  faint: boolean;
  /** How far from the line a finger may be. In box units (the box is 100 wide). */
  tol: number;
};

const BIG = [...GROUPS.bigStraight, ...GROUPS.bigSlant, ...GROUPS.bigCurve];
const SMALL = [...GROUPS.smallEasy, ...GROUPS.smallRound, ...GROUPS.smallHump];

/**
 * Level 1: big letters with straight lines (L, T, E…)
 * Level 2: big letters with slants (A, V, Z…)
 * Level 3: big letters with curves (C, O, S…)
 * Level 4: any big letter
 * Level 5-7: small letters, easy to hard
 * Level 8: a big letter, then its small letter
 * Level 9-10: "now you try" with a faint guide
 */
export function generate(seed: number, difficulty: number): TracePuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const pick = (list: string[]) => rng.sample(list, 3);
  let letters: string[];
  if (d === 1) letters = pick(GROUPS.bigStraight);
  else if (d === 2) letters = pick(GROUPS.bigSlant);
  else if (d === 3) letters = pick(GROUPS.bigCurve);
  else if (d === 4) letters = pick(BIG);
  else if (d === 5) letters = pick(GROUPS.smallEasy);
  else if (d === 6) letters = pick(GROUPS.smallRound);
  else if (d === 7) letters = pick(GROUPS.smallHump);
  else if (d === 8) letters = rng.sample(BIG, 2).flatMap((l) => [l, l.toLowerCase()]);
  else if (d === 9) letters = pick(BIG);
  else letters = pick(SMALL);
  return { letters, faint: d >= 9, tol: d <= 3 ? 14 : d <= 7 ? 12 : 11 };
}
