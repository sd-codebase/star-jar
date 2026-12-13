import { makeRng } from "../../shared/random";

/** Who needs what. All are emojis from 2020 or older. */
export const PAIRS: { who: string; what: string; whoName: string; whatName: string }[] = [
  { who: "rabbit", what: "carrot", whoName: "rabbit", whatName: "carrot" },
  { who: "dog", what: "bone", whoName: "dog", whatName: "bone" },
  { who: "bee", what: "flower", whoName: "bee", whatName: "flower" },
  { who: "monkey", what: "banana", whoName: "monkey", whatName: "banana" },
  { who: "mouse", what: "cheese", whoName: "mouse", whatName: "cheese" },
  { who: "cat", what: "fish", whoName: "cat", whatName: "fish" },
];

/** many: how many "who". each: how many "what". Enough when every "who" gets one. */
export type EnoughRound = { pair: number; many: number; each: number; enough: boolean; spread: boolean };
export type EnoughPuzzle = { rounds: EnoughRound[] };

/**
 * 5 rounds. From "Comparing.pdf" (Are there enough? Yes or No).
 * Level 1-3: up to 4, in two neat rows. Level 4-7: up to 7, rows not lined up.
 * Level 8-10: up to 10, things spread around.
 * Some rounds have more than enough. That still counts as enough.
 */
export function generate(seed: number, difficulty: number): EnoughPuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const max = d <= 3 ? 4 : d <= 7 ? 7 : 10;
  const pairs = rng.shuffle(PAIRS.map((_, i) => i));
  // Mix yes and no, so guessing does not work: 2 or 3 of each.
  const yes = rng.shuffle([true, true, false, false, rng.chance(0.5)]);
  const rounds = yes.map((enough, i): EnoughRound => {
    const many = rng.int(2, max);
    const each = enough ? Math.min(max, many + rng.int(0, d <= 3 ? 1 : 2)) : rng.int(Math.max(1, many - (d <= 3 ? 2 : 3)), many - 1);
    return { pair: pairs[i % pairs.length], many, each, enough: each >= many, spread: d >= 8 };
  });
  return { rounds };
}
