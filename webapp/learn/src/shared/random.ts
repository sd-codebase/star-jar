/**
 * Seeded random numbers. The same seed always gives the same numbers.
 * So fixed level 3 is always the same puzzle. "Surprise me" uses a new seed.
 */
export type Rng = {
  /** 0 <= n < 1 */
  next(): number;
  /** Whole number from min to max. Both ends included. */
  int(min: number, max: number): number;
  pick<T>(list: readonly T[]): T;
  shuffle<T>(list: readonly T[]): T[];
  /** n different items from the list. */
  sample<T>(list: readonly T[], n: number): T[];
  chance(p: number): boolean;
};

export function makeRng(seed: number): Rng {
  let a = seed >>> 0 || 0x9e3779b9;
  const next = () => {
    // mulberry32
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (min: number, max: number) => min + Math.floor(next() * (max - min + 1));
  const shuffle = <T,>(list: readonly T[]) => {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };
  return {
    next,
    int,
    pick: (list) => list[Math.floor(next() * list.length)],
    shuffle,
    sample: (list, n) => shuffle(list).slice(0, Math.min(n, list.length)),
    chance: (p) => next() < p,
  };
}

/** A fresh random seed for "Surprise me". */
export function newSeed(): number {
  return Math.floor(Math.random() * 2 ** 31) + 1;
}

/** The fixed seed for a game level. Each game gets different puzzles. */
export function levelSeed(gameId: string, level: number): number {
  let h = 2166136261;
  for (const ch of `${gameId}#${level}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
