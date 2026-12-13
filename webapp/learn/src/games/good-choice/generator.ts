import { makeRng } from "../../shared/random";
import { CHOICES } from "../../data/looks";

/** Good Choice? Level 1-3: 6 scenes. Level 4-7: 8. Level 8-10: 10. About half are good. */
export function generate(seed: number, level: number) {
  const rng = makeRng(seed);
  const n = level <= 3 ? 6 : level <= 7 ? 8 : 10;
  const good = rng.sample(CHOICES.filter((c) => c.good), Math.ceil(n / 2));
  const bad = rng.sample(CHOICES.filter((c) => !c.good), Math.floor(n / 2));
  return { scenes: rng.shuffle([...good, ...bad]) };
}
