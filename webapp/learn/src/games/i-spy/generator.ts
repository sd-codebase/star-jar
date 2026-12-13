import { makeRng } from "../../shared/random";
import { THEMES } from "../../data/hunts";

export type Spot = { id: string; x: number; y: number; size: number; turn: number; target: boolean };
export type SpyRound = { theme: string; cols: number; rows: number; spots: Spot[]; targets: string[] };

/**
 * I Spy. 3 rounds. A busy scene from one theme. Find each thing on the list.
 * Level 1-3: 3 to find in 10. Level 4-7: 4 in 14. Level 8-10: 5 in 20.
 * Each picture shows once. Spots sit on a loose grid so none hide another.
 */
export function generate(seed: number, level: number): { rounds: SpyRound[] } {
  const rng = makeRng(seed);
  const [k, n, cols, rows] = level <= 3 ? [3, 10, 4, 3] : level <= 7 ? [4, 14, 5, 3] : [5, 20, 5, 4];
  const themes = rng.shuffle(THEMES);
  return {
    rounds: themes.slice(0, 3).map((t) => {
      const others = THEMES.filter((o) => o !== t).flatMap((o) => o.things).filter((id) => !t.things.includes(id));
      const own = rng.sample(t.things, Math.min(n, t.things.length));
      const fill = rng.sample([...new Set(others)], n - own.length);
      const ids = rng.shuffle([...own, ...fill]);
      const targets = rng.sample(own, k);
      const cells = rng.sample(Array.from({ length: cols * rows }, (_, i) => i), n);
      const spots = ids.map((id, i) => {
        const c = cells[i] % cols, r = Math.floor(cells[i] / cols);
        return {
          id,
          x: ((c + 0.5 + (rng.next() - 0.5) * 0.35) / cols) * 100,
          y: ((r + 0.5 + (rng.next() - 0.5) * 0.35) / rows) * 100,
          size: 0.8 + rng.next() * 0.2,
          turn: Math.round((rng.next() - 0.5) * 40),
          target: targets.includes(id),
        };
      });
      return { theme: t.name, cols, rows, spots, targets };
    }),
  };
}
