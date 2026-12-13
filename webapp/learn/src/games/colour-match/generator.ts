import { makeRng } from "../../shared/random";
import type { ColorName } from "../../data/colors";

export type ColourItem = { id: string; color: ColorName };
export type ColourMatchPuzzle = { colors: ColorName[]; items: ColourItem[] };

/** 3 colours at level 1. 6 colours at level 10. */
export function pairCount(difficulty: number): number {
  return Math.min(6, 3 + Math.floor((difficulty - 1) / 3));
}

export function generate(seed: number, difficulty: number, pool: ColourItem[]): ColourMatchPuzzle {
  const rng = makeRng(seed);
  const byColor = new Map<ColorName, ColourItem[]>();
  for (const it of pool) byColor.set(it.color, [...(byColor.get(it.color) ?? []), it]);
  const colors = rng.sample([...byColor.keys()], pairCount(difficulty));

  const items: ColourItem[] = colors.map((c) => rng.pick(byColor.get(c)!));
  // Harder levels add up to 2 extra pictures that share a colour.
  if (difficulty >= 5) {
    const extra = rng.shuffle(pool.filter((p) => colors.includes(p.color) && !items.some((i) => i.id === p.id)));
    items.push(...extra.slice(0, difficulty >= 8 ? 2 : 1));
  }
  return { colors: rng.shuffle(colors), items: rng.shuffle(items) };
}
