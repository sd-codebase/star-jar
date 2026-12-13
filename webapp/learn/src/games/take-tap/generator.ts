import { makeRng } from "../../shared/random";

export type TakeRound = { n: number; k: number; pic: string; choices: number[]; framed: boolean };
export type TakePuzzle = { rounds: TakeRound[] };

/** Things to take away. All are emojis from 2020 or older. */
export const TAKE_PICS = ["cookie", "apple", "balloon", "cupcake", "strawberry", "duck", "fish", "star", "banana", "car"];

/**
 * 5 rounds. Tap k pictures to cross them out. Then tap how many are left.
 * From "Subtraction.pdf" (Subtracting by pictures, the crossed-out pages).
 * Level 1-3: up to 5. Level 4-7: up to 10. Level 8-10: up to 10, in a ten frame.
 */
export function generate(seed: number, difficulty: number): TakePuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const max = d <= 3 ? 5 : 10;
  const pics = rng.shuffle(TAKE_PICS);
  const rounds = Array.from({ length: 5 }, (_, i): TakeRound => {
    const n = rng.int(2, max);
    const k = rng.int(1, n - 1);
    const left = n - k;
    const wrong = rng.shuffle([left + 1, left - 1, left + 2, k, n].filter((x) => x >= 0 && x !== left));
    return { n, k, pic: pics[i % pics.length], choices: rng.shuffle([left, ...[...new Set(wrong)].slice(0, d <= 3 ? 2 : 3)]), framed: d >= 8 };
  });
  return { rounds };
}
