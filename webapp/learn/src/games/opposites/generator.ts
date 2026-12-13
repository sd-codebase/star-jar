import { makeRng } from "../../shared/random";
import { OPPOSITES } from "../../data/opposites";

export type OppRound = { prompt: string; answer: string; choices: string[] };
export type OppPuzzle = { rounds: OppRound[]; mode: "pics" | "both" | "words" };

/**
 * 5 rounds. See one word. Tap its opposite.
 * Level 1-3: easy pairs, pictures only, 3 choices.
 * Level 4-7: all pairs, picture and word, 4 choices.
 * Level 8-10: all pairs, words with a small picture, 4 choices.
 */
export function generate(seed: number, difficulty: number): OppPuzzle {
  const rng = makeRng(seed);
  const pool = difficulty <= 3 ? OPPOSITES.filter((p) => p.easy) : OPPOSITES;
  const n = difficulty <= 3 ? 3 : 4;
  const rounds = rng.sample(pool, 5).map((pair) => {
    const flip = rng.chance(0.5);
    const prompt = flip ? pair.b : pair.a;
    const answer = flip ? pair.a : pair.b;
    // Wrong choices come from other groups. So no other choice could also be right.
    const others = rng.sample(pool.filter((p) => p.group !== pair.group), n - 1).map((p) => (rng.chance(0.5) ? p.a : p.b));
    return { prompt, answer, choices: rng.shuffle([answer, ...others]) };
  });
  return { rounds, mode: difficulty <= 3 ? "pics" : difficulty <= 7 ? "both" : "words" };
}
