import { makeRng } from "../../shared/random";
import { SENSES } from "../../data/quiet-book";

export type SensesRound = { senses: string[]; things: { id: string; sense: string }[] };

/**
 * 2 rounds. Drag each thing to the sense we use for it: see, hear, smell, taste, touch.
 * Level 1-3: 3 senses, 1 thing each. Level 4-7: 5 senses, 1 thing each. Level 8-10: 5 senses, 2 things each.
 */
export function generate(seed: number, difficulty: number): { rounds: SensesRound[] } {
  const rng = makeRng(seed);
  const nSenses = difficulty <= 3 ? 3 : 5;
  const per = difficulty <= 7 ? 1 : 2;
  const rounds = Array.from({ length: 2 }, () => {
    const senses = rng.sample(SENSES, nSenses);
    const things = rng.shuffle(senses.flatMap((s) => rng.sample(s.things, per).map((id) => ({ id, sense: s.id }))));
    return { senses: senses.map((s) => s.id), things };
  });
  return { rounds };
}
