import { makeRng } from "../../shared/random";
import { BLENDS } from "../../data/blends";
import { picLabel } from "../../art/Pic";

export type BlendRound = { pic: string; word: string; blend: string; choices: string[] };

/**
 * 6 rounds. See a picture and "__ab". Tap the letters that start the word: "cr".
 * Level 1-3: sh, ch, th, wh. 2 choices.
 * Level 4-7: two-letter blends (bl, cr, st…). 3 choices. Wrong ones start with the same letter when they can.
 * Level 8-10: all blends, with str and squ. 4 choices.
 */
export function generate(seed: number, difficulty: number): { rounds: BlendRound[] } {
  const rng = makeRng(seed);
  const tier = difficulty <= 3 ? 1 : difficulty <= 7 ? 2 : 3;
  const pool = BLENDS.filter((b) => (tier === 3 ? true : b.level === tier));
  const all = tier === 1 ? BLENDS.filter((b) => b.level === 1) : BLENDS;
  const n = tier === 1 ? 2 : tier === 2 ? 3 : 4;
  // One word per round, from as many blends as we can.
  const words = rng.shuffle(pool.flatMap((b) => b.words.map((w) => ({ w, b: b.blend }))));
  const picked: { w: string; b: string }[] = [];
  for (const x of words) if (picked.length < 6 && !picked.some((p) => p.b === x.b)) picked.push(x);
  for (const x of words) if (picked.length < 6 && !picked.includes(x)) picked.push(x);
  return {
    rounds: picked.map(({ w, b }) => {
      const others = all.map((o) => o.blend).filter((o) => o !== b && !w.startsWith(o));
      const near = rng.shuffle(others.filter((o) => o[0] === b[0]));
      const wrong = [...new Set([...near, ...rng.shuffle(others)])].slice(0, n - 1);
      return { pic: w, word: picLabel(w), blend: b, choices: rng.shuffle([b, ...wrong]) };
    }),
  };
}
