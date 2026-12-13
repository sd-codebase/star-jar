import { makeRng } from "../../shared/random";
import { THEMES } from "../../data/hunts";

export type TwinRound = { theme: string; tiles: { key: string; id: string; twin: boolean }[] };

/**
 * Find the Twins. Circle 2 Matching Pictures. 4 rounds.
 * All tiles come from one theme. Exactly two tiles are the same picture.
 * Level 1-3: 6 tiles. Level 4-7: 9 tiles. Level 8-10: 12 tiles.
 */
export function generate(seed: number, level: number): { rounds: TwinRound[] } {
  const rng = makeRng(seed);
  const n = level <= 3 ? 6 : level <= 7 ? 9 : 12;
  const themes = rng.shuffle(THEMES.filter((t) => t.things.length >= n - 1));
  return {
    rounds: themes.slice(0, 4).map((t) => {
      const ids = rng.sample(t.things, n - 1);
      const twin = ids[0];
      const tiles = [...ids, twin].map((id, i) => ({ key: `${id}-${i}`, id, twin: id === twin }));
      return { theme: t.name, tiles: rng.shuffle(tiles) };
    }),
  };
}
