import { makeRng } from "../../shared/random";

/** sizes: how big each picture is (0 to 1), in the order shown. ask "smallest", "biggest" or "order". */
export type SizeRound = { pic: string; sizes: number[]; ask: "smallest" | "biggest" | "order" };
export type SizePuzzle = { rounds: SizeRound[] };

/** Pictures for sizes. All are emojis from 2020 or older. */
// bear, breakfast (bowl), chair and bed: the three bears from Goldilocks and Finger Puppets p21.
export const SIZE_PICS = ["dog", "elephant", "apple", "balloon", "tree", "fish", "duck", "car", "star", "teddy", "house", "rocket", "bear", "breakfast", "chair", "bed"];

/**
 * 5 rounds. From "Math Fun With Abby.pdf" (circle the smaller one, the same size).
 * Level 1-3: tap the smallest or the biggest of 3. Level 4-7: tap 3 from small to big.
 * Level 8-10: tap 4 from small to big. Sizes are closer together.
 */
export function generate(seed: number, difficulty: number): SizePuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const n = d >= 8 ? 4 : 3;
  const step = d >= 8 ? 0.15 : 0.25;
  const pics = rng.shuffle(SIZE_PICS);
  const rounds = Array.from({ length: 5 }, (_, i): SizeRound => {
    const sizes = rng.shuffle(Array.from({ length: n }, (_, k) => Math.round((1 - k * step) * 100) / 100));
    const ask = d <= 3 ? (i % 2 === 0 ? "smallest" : "biggest") : "order";
    return { pic: pics[i % pics.length], sizes, ask };
  });
  return { rounds };
}
