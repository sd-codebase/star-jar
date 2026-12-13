import { makeRng } from "../../shared/random";

export type Kind = { itemId: string; count: number; choices: number[] };
export type Spot = { kind: number; x: number; y: number; rot: number };
export type CountEachPuzzle = { kinds: Kind[]; spots: Spot[]; cols: number; rows: number };

export function kindsFor(difficulty: number): number {
  return Math.min(5, 2 + Math.floor((difficulty - 1) / 3));
}

export function maxFor(difficulty: number): number {
  return Math.min(10, 4 + difficulty);
}

const MAX_TOTAL = 30;

export function generate(seed: number, difficulty: number, itemIds: string[]): CountEachPuzzle {
  const rng = makeRng(seed);
  const d = Math.min(10, Math.max(1, difficulty));
  const max = maxFor(d);
  const ids = rng.sample(itemIds, kindsFor(d));
  const counts = ids.map(() => rng.int(1, max));
  // Keep the picture from getting too busy.
  while (counts.reduce((a, b) => a + b, 0) > MAX_TOTAL) {
    const i = counts.indexOf(Math.max(...counts));
    counts[i] -= 1;
  }
  const kinds: Kind[] = ids.map((itemId, i) => {
    const count = counts[i];
    const wrong = new Set<number>();
    while (wrong.size < 3) {
      const n = Math.max(1, count + rng.int(-3, 3));
      if (n !== count) wrong.add(n);
    }
    return { itemId, count, choices: rng.shuffle([count, ...wrong]) };
  });

  const total = counts.reduce((a, b) => a + b, 0);
  // Spread pictures on a grid with a little wobble. The box is 4 wide by 3 high.
  const cols = Math.max(3, Math.ceil(Math.sqrt((total * 4) / 3)));
  const rows = Math.max(2, Math.ceil(total / cols));
  const cells = rng.sample(
    Array.from({ length: cols * rows }, (_, i) => i),
    total,
  );
  const owners = rng.shuffle(kinds.flatMap((k, ki) => Array.from({ length: k.count }, () => ki)));
  const spots: Spot[] = cells.map((cell, i) => {
    const c = cell % cols;
    const r = Math.floor(cell / cols);
    return {
      kind: owners[i],
      x: ((c + 0.5 + (rng.next() - 0.5) * 0.35) / cols) * 100,
      y: ((r + 0.5 + (rng.next() - 0.5) * 0.35) / rows) * 100,
      rot: rng.int(-18, 18),
    };
  });
  return { kinds, spots, cols, rows };
}

/** Simple English plural for picture labels. */
export function plural(word: string): string {
  if (["fish", "sheep", "deer", "corn", "broccoli"].includes(word)) return word;
  if (/(s|sh|ch|x|z)$/.test(word)) return word + "es";
  if (/[^aeiou]y$/.test(word)) return word.slice(0, -1) + "ies";
  return word + "s";
}
