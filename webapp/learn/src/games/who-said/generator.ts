import { makeRng } from "../../shared/random";
import { SAID } from "../../data/looks";

/** Who Said It? 5 rounds. Level 1-5: 3 choices. Level 6-10: 4 choices. The other choices are from other stories. */
export function generate(seed: number, level: number) {
  const rng = makeRng(seed);
  const n = level <= 5 ? 3 : 4;
  const all = [...new Set(SAID.map((s) => s.who))];
  return {
    rounds: rng.sample(SAID, 5).map((s) => {
      const sameStory = SAID.filter((x) => x.story === s.story).map((x) => x.who);
      const others = all.filter((w) => w !== s.who && (level >= 8 || !sameStory.includes(w)));
      return { ...s, choices: rng.shuffle([s.who, ...rng.sample(others, n - 1)]) };
    }),
  };
}
