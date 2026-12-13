import { makeRng } from "../../shared/random";

/** order: the numbers to tap, biggest first. spots: the same numbers, mixed up on the sky. */
export type CountdownRound = { order: number[]; spots: number[] };
export type CountdownPuzzle = { rounds: CountdownRound[] };

/** from, from-1, … down to "to". */
const down = (from: number, to: number) => Array.from({ length: from - to + 1 }, (_, i) => from - i);

/**
 * Tap the numbers from big to small. Then the rocket blasts off. From "Counting Backwards.pdf".
 * Level 1-2: 5 to 1, two rockets. Level 3-4: 10 to 1, two rockets.
 * Level 5-6: 20 to 11, then 10 to 1. Level 7: 20 to 1 in one go.
 * Level 8-10: 10 steps down from a bigger number, like 57 to 48. Two rockets.
 */
export function generate(seed: number, difficulty: number): CountdownPuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  let orders: number[][];
  if (d <= 2) orders = [down(5, 1), down(5, 1)];
  else if (d <= 4) orders = [down(10, 1), down(10, 1)];
  else if (d <= 6) orders = [down(20, 11), down(10, 1)];
  else if (d === 7) orders = [down(20, 1)];
  else {
    const hi = d === 8 ? 40 : d === 9 ? 70 : 99;
    const a = rng.int(21, hi);
    let b = rng.int(21, hi);
    if (b === a) b = a > 30 ? a - 7 : a + 7;
    orders = [down(a, a - 9), down(b, b - 9)];
  }
  return { rounds: orders.map((order) => ({ order, spots: rng.shuffle(order) })) };
}
