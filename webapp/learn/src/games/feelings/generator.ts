import { makeRng } from "../../shared/random";
import { FEELINGS } from "../../data/pairs";

/** Faces that look too alike to be in the same question. */
const ALIKE = [
  ["scared", "worried", "nervous"],
  ["happy", "excited", "loving"],
];
const alike = (a: string, b: string) => ALIKE.some((g) => g.includes(a) && g.includes(b));

export type FeelRound = { feeling: string; choices: string[]; mode: "face" | "word" };

/**
 * Feelings. 6 rounds.
 * Level 1-3: 6 easy feelings, see a face and tap its word, 3 choices.
 * Level 4-7: 12 feelings, 4 choices.
 * Level 8-10: 16 feelings, 4 choices. Every other round shows the word. Tap the face.
 */
export function generate(seed: number, level: number): { rounds: FeelRound[] } {
  const rng = makeRng(seed);
  const pool = FEELINGS.filter((f) => f.from <= level).map((f) => f.id);
  const n = level <= 3 ? 3 : 4;
  const asked = rng.sample(pool, 6);
  return {
    rounds: asked.map((feeling, i) => ({
      feeling,
      mode: level >= 8 && i % 2 === 1 ? "word" : "face",
      choices: rng.shuffle([feeling, ...rng.sample(pool.filter((p) => p !== feeling && !alike(p, feeling)), n - 1)]),
    })),
  };
}
