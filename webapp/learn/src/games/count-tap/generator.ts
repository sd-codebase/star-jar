import { makeRng } from "../../shared/random";

export type CountRound = { itemId: string; count: number; choices: number[] };
export type CountPuzzle = { rounds: CountRound[] };

/**
 * Highest count for a difficulty. Level 1 counts to 3. Level 7 counts to 9.
 * Levels 8-10 count to 14, 17 and 20, like "Counting.pdf" (Counting 1-20).
 */
export function maxCount(difficulty: number): number {
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  return d <= 7 ? 2 + d : [14, 17, 20][d - 8];
}

/** Smallest count. Levels 8-10 use big groups, so the child counts past 10. */
export function minCount(difficulty: number): number {
  return difficulty >= 8 ? maxCount(difficulty) - 8 : 1;
}

export function generate(seed: number, difficulty: number, itemIds: string[]): CountPuzzle {
  const rng = makeRng(seed);
  const max = maxCount(difficulty);
  const items = rng.sample(itemIds, 5);
  const rounds = items.map((itemId) => {
    const count = rng.int(minCount(difficulty), max);
    const wrong = new Set<number>();
    while (wrong.size < 3) {
      const n = Math.max(1, count + rng.int(-3, 3));
      if (n !== count) wrong.add(n);
    }
    return { itemId, count, choices: rng.shuffle([count, ...wrong]) };
  });
  // Classroom Numbers p2: zero means none. Levels 1-5 end with an empty box.
  if (difficulty <= 5) rounds[rounds.length - 1] = { itemId: rounds[rounds.length - 1].itemId, count: 0, choices: rng.shuffle([0, 1, 2, 3]) };
  return { rounds };
}
