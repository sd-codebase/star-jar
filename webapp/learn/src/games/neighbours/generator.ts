import { makeRng } from "../../shared/random";

/** nums: the numbers in a row. gaps: which places are empty, filled from left to right. */
export type NeighRound = { nums: number[]; gaps: number[]; choices: number[][] };
export type NeighPuzzle = { rounds: NeighRound[] };

/**
 * 6 rounds. From "Before, Between and After.pdf".
 * Level 1-3: 1-10. What comes after? 3 choices.
 * Level 4-7: 1-20. Before, between or after. 4 choices.
 * Level 8-10: up to 100. Four stones with two gaps.
 */
export function generate(seed: number, difficulty: number): NeighPuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const len = d >= 8 ? 4 : 3;
  const top = d <= 3 ? 10 : d <= 7 ? 20 : 100;
  const nChoices = d <= 3 ? 3 : 4;
  const rounds = Array.from({ length: 6 }, (): NeighRound => {
    const start = rng.int(d <= 3 ? 1 : d <= 7 ? 1 : 10, top - len + 1);
    const nums = Array.from({ length: len }, (_, i) => start + i);
    let gaps: number[];
    if (d <= 3) gaps = [len - 1];
    else if (d <= 7) gaps = [rng.int(0, len - 1)];
    else {
      const a = rng.int(0, len - 1);
      let b = rng.int(0, len - 1);
      while (b === a) b = rng.int(0, len - 1);
      gaps = [Math.min(a, b), Math.max(a, b)];
    }
    const choices = gaps.map((g) => {
      const n = nums[g];
      const s = String(n);
      // Close wrong numbers: the numbers next to it on the row, one more, one less, swapped digits.
      const near = [n + 1, n - 1, n + 2, n - 2, n + 10, n - 10, s.length === 2 && s[1] !== "0" ? Number(s[1] + s[0]) : -1];
      const wrong = [...new Set(rng.shuffle(near))].filter((k) => k >= 0 && k !== n && k <= 100).slice(0, nChoices - 1);
      return rng.shuffle([n, ...wrong]);
    });
    return { nums, gaps, choices };
  });
  return { rounds };
}

/** The question for a single gap. */
export function question(nums: number[], gap: number): string {
  if (gap === nums.length - 1) return `What comes after ${nums[gap - 1]}?`;
  if (gap === 0) return `What comes before ${nums[1]}?`;
  return `What comes between ${nums[gap - 1]} and ${nums[gap + 1]}?`;
}
