import { makeRng } from "../../shared/random";

export type ShadowItem = { id: string; category: string };
export type ShadowPuzzle = { items: string[]; shadows: string[] };

/** 3 pairs at level 1. 6 pairs at level 10. */
export function pairCount(difficulty: number): number {
  return Math.min(6, 3 + Math.floor((difficulty - 1) / 3));
}

/**
 * Easy levels mix categories, so shadows look very different.
 * Hard levels (6+) take items from one category first, so shadows look alike.
 */
export function generate(seed: number, difficulty: number, pool: ShadowItem[]): ShadowPuzzle {
  const rng = makeRng(seed);
  const n = Math.min(pairCount(difficulty), pool.length);
  let picked: ShadowItem[];
  if (difficulty >= 6) {
    const groups = new Map<string, ShadowItem[]>();
    for (const p of pool) groups.set(p.category, [...(groups.get(p.category) ?? []), p]);
    const big = [...groups.values()].filter((g) => g.length >= 2);
    const first = big.length ? rng.shuffle(rng.pick(big)) : [];
    picked = first.slice(0, n);
    const rest = rng.shuffle(pool.filter((p) => !picked.includes(p)));
    picked = [...picked, ...rest.slice(0, n - picked.length)];
  } else {
    // One per category when we can.
    const seen = new Set<string>();
    const order = rng.shuffle(pool);
    picked = order.filter((p) => (seen.has(p.category) ? false : (seen.add(p.category), true))).slice(0, n);
    for (const p of order) if (picked.length < n && !picked.includes(p)) picked.push(p);
  }
  const items = rng.shuffle(picked.map((p) => p.id));
  let shadows = rng.shuffle(items);
  // Do not put every shadow right under its picture.
  if (shadows.every((s, i) => s === items[i])) shadows = [...shadows.slice(1), shadows[0]];
  return { items, shadows };
}
