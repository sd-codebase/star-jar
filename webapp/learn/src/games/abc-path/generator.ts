import { makeRng } from "../../shared/random";
import { ALPHABET } from "../../data/alphabet";

import type { PathStep } from "./PathBoard";
export type AbcPath = { start: string; steps: PathStep[]; small: boolean };

/**
 * The bee walks along stones. The first stone shows a letter.
 * At each stone the child picks the letter that comes next.
 * Level 1-2: start at A, 5 steps, 2 choices. 3-5: start anywhere, 6 steps, 3 choices.
 * 6-8: 7 steps, 3 choices, wrong ones are close by (like C and E for D). 9-10: small letters, 8 steps, 4 choices.
 */
export function generate(seed: number, difficulty: number): AbcPath {
  const rng = makeRng(seed);
  const steps = difficulty <= 2 ? 5 : difficulty <= 5 ? 6 : difficulty <= 8 ? 7 : 8;
  const nChoices = difficulty <= 2 ? 2 : difficulty <= 8 ? 3 : 4;
  const near = difficulty >= 6;
  const startIdx = difficulty <= 2 ? 0 : rng.int(0, 25 - steps);
  const small = difficulty >= 9;
  const out: PathStep[] = [];
  for (let i = 1; i <= steps; i++) {
    const idx = startIdx + i;
    const answer = ALPHABET[idx];
    // Wrong letters. "Near" ones sit close in the alphabet, but never the letter just before (it is on the path already).
    const nearby = [idx - 2, idx + 1, idx + 2, idx + 3].filter((k) => k >= 0 && k < 26 && k !== idx && k !== idx - 1).map((k) => ALPHABET[k]);
    const far = ALPHABET.filter((_, k) => k !== idx && k !== idx - 1);
    const pool = near ? [...rng.shuffle(nearby), ...rng.shuffle(far)] : rng.shuffle(far);
    const wrong = [...new Set(pool)].slice(0, nChoices - 1);
    out.push({ answer, choices: rng.shuffle([answer, ...wrong]) });
  }
  return { start: ALPHABET[startIdx], steps: out, small };
}
