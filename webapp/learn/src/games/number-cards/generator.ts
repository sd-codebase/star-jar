import { makeRng } from "../../shared/random";

export const NUMBER_WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
/** Things to count on the "mixed things" levels. */
export const COUNT_THINGS = ["apple", "star", "fish", "flower", "ball", "duck", "car", "heart"];

/** How a spot shows its number. From "Count and Match.pdf": dots, dice, ten frames, dominoes and things. */
export type SpotKind = "dots" | "dice" | "frame" | "domino" | "thing";
export type NumberRound = { numbers: number[]; thing: string | null; kinds: Record<number, SpotKind> };
export type NumberPuzzle = { rounds: NumberRound[]; showDigit: boolean };

/**
 * 2 rounds. Spots show some dots or things. Drag the number card to the spot with that many.
 * Level 1-3: numbers 1-5, 3 cards, dots. Level 4-7: 1-10, 4 cards, dots.
 * Level 8-10: 1-10, 4 cards, real things (like 3 apples), and the card shows the word only.
 */
export function generate(seed: number, difficulty: number): NumberPuzzle {
  const rng = makeRng(seed);
  const max = difficulty <= 3 ? 5 : 10;
  const n = difficulty <= 3 ? 3 : 4;
  const all = Array.from({ length: max }, (_, i) => i + 1);
  const rounds = Array.from({ length: 2 }, () => {
    const numbers = rng.sample(all, n);
    const thing = difficulty >= 8 ? rng.pick(COUNT_THINGS) : null;
    // Level 1-3: dots. Level 4-7: dots, dice (up to 6), dominoes and ten frames. Level 8-10: things or ten frames.
    const kinds: Record<number, SpotKind> = {};
    for (const k of numbers) {
      const can: SpotKind[] = difficulty <= 3 ? ["dots"] : difficulty <= 7 ? ["dots", "frame", "domino", ...(k <= 6 ? (["dice"] as SpotKind[]) : [])] : ["thing", "frame"];
      kinds[k] = rng.pick(can);
    }
    return { numbers, thing, kinds };
  });
  return { rounds, showDigit: difficulty <= 7 };
}
