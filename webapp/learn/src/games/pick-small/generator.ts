import { makeRng } from "../../shared/random";
import { ALPHABET, LETTER_WORDS, LOOK_ALIKES } from "../../data/alphabet";

export type PickSmallRound = { big: string; pic: string; answer: string; choices: string[] };
export type PickSmallPuzzle = { rounds: PickSmallRound[] };

/** Letters that are hard to tell apart in our font. Never put them in the same round. */
const CONFUSE: Record<string, string[]> = { i: ["l"], l: ["i"] };

/** Wrong small letters. Hard levels use look-alikes like b, d, p, q. */
export function wrongSmall(rng: ReturnType<typeof makeRng>, answer: string, n: number, hard: boolean): string[] {
  const avoid = new Set([answer, ...(CONFUSE[answer] ?? [])]);
  const out: string[] = [];
  if (hard) for (const l of rng.shuffle(LOOK_ALIKES[answer] ?? [])) if (out.length < n && !avoid.has(l)) out.push(l);
  for (const l of rng.shuffle(ALPHABET.map((x) => x.toLowerCase()))) {
    if (out.length >= n) break;
    if (!avoid.has(l) && !out.includes(l)) out.push(l);
  }
  return out;
}

/** 5 rounds. See "B" and a bee. Tap the small b. Level 1-4: 3 choices. 5+: 4 choices. 6+: look-alikes. */
export function generate(seed: number, difficulty: number): PickSmallPuzzle {
  const rng = makeRng(seed);
  const n = difficulty <= 4 ? 3 : 4;
  const hard = difficulty >= 6;
  // Hard levels like letters that have look-alikes.
  const pool = hard ? [...Object.keys(LOOK_ALIKES).map((l) => l.toUpperCase()), ...rng.sample(ALPHABET, 4)] : ALPHABET;
  const bigs = rng.sample([...new Set(pool)], 5);
  return {
    rounds: bigs.map((big) => {
      const answer = big.toLowerCase();
      return { big, pic: LETTER_WORDS[big][0], answer, choices: rng.shuffle([answer, ...wrongSmall(rng, answer, n - 1, hard)]) };
    }),
  };
}
