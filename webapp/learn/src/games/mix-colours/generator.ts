import { makeRng } from "../../shared/random";
import { MIXES } from "../../data/world";

export type MixRound =
  | { kind: "make"; a: string; b: string; makes: string; choices: string[] }
  | { kind: "which"; makes: string; a: string; b: string; drops: string[] };

/**
 * Mix the Colours. 5 rounds.
 * Level 1-3: red, yellow and blue mixes. What do they make? 3 choices.
 * Level 4-7: also pink, grey and light blue. 3 choices.
 * Level 8-10: half the rounds ask the other way. Which two paints make green? Tap 2 of 4.
 */
export function generate(seed: number, level: number): { rounds: MixRound[] } {
  const rng = makeRng(seed);
  const mixes = MIXES.filter((m) => m.from <= level);
  const results = [...new Set(mixes.map((m) => m.makes))];
  const order = rng.shuffle(mixes);
  const rounds: MixRound[] = Array.from({ length: 5 }, (_, i) => {
    const m = order[i % order.length];
    const flip = rng.chance(0.5);
    const [a, b] = flip ? [m.b, m.a] : [m.a, m.b];
    if (level >= 8 && i % 2 === 1) {
      const others = rng.sample(["red", "yellow", "blue", "white", "black"].filter((c) => c !== a && c !== b), 2);
      return { kind: "which", makes: m.makes, a, b, drops: rng.shuffle([a, b, ...others]) };
    }
    const wrong = rng.sample(results.filter((c) => c !== m.makes), 2);
    return { kind: "make", a, b, makes: m.makes, choices: rng.shuffle([m.makes, ...wrong]) };
  });
  return { rounds };
}
