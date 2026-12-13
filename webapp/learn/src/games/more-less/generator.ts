import { makeRng } from "../../shared/random";

/** "more": tap the side with more. "fewer": tap the side with fewer. Either can be "same" from level 4. */
export type Ask = "more" | "fewer";
/** right is a number card instead of pictures on levels 8-10. */
export type CompareRound = { ask: Ask; left: number; right: number; pic: string; rightAsNumber: boolean; answer: "left" | "right" | "same" };
export type ComparePuzzle = { rounds: CompareRound[]; allowSame: boolean };

/** Things to count. All are emojis from 2020 or older. */
export const COMPARE_PICS = ["apple", "star", "duck", "fish", "strawberry", "car", "balloon", "flower", "cookie", "ladybug", "cupcake", "butterfly"];

/**
 * 6 rounds. From "Comparing.pdf" and "Same, Less, More.pdf".
 * Level 1-3: up to 5. Always "which has more?". Never the same.
 * Level 4-7: up to 10. More or fewer. Some rounds are the same, with a "Same" button.
 * Level 8-10: pictures on the left, a number on the right, up to 12.
 */
export function generate(seed: number, difficulty: number): ComparePuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const max = d <= 3 ? 5 : d <= 7 ? 10 : 12;
  const allowSame = d >= 4;
  const pics = rng.shuffle(COMPARE_PICS);
  const rounds = Array.from({ length: 6 }, (_, i): CompareRound => {
    const ask: Ask = d <= 3 ? "more" : i % 2 === 0 ? "more" : "fewer";
    const left = rng.int(1, max);
    // About one round in four is the same, from level 4.
    let right = left;
    if (!(allowSame && rng.chance(0.25))) {
      // Close numbers on hard levels. Easy levels keep a clear gap.
      const gap = d <= 3 ? rng.int(2, 3) : d <= 7 ? rng.int(1, 3) : rng.int(1, 2);
      right = rng.chance(0.5) && left + gap <= max ? left + gap : left - gap >= 1 ? left - gap : left + gap;
    }
    const answer = left === right ? "same" : (ask === "more") === left > right ? "left" : "right";
    return { ask, left, right, pic: pics[i % pics.length], rightAsNumber: d >= 8, answer };
  });
  return { rounds, allowSame };
}
