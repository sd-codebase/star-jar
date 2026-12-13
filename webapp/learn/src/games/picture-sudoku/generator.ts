import { makeRng } from "../../shared/random";

const SETS = [
  ["apple", "banana", "grapes", "strawberry"],
  ["cat", "dog", "rabbit", "mouse"],
  ["car", "bus", "train", "plane"],
  ["sun", "moon", "star", "cloud"],
  ["red", "blue", "yellow", "green"],
  ["circle", "triangle", "square", "heart"],
  ["fish", "crab", "octopus", "whale"],
  ["ball", "kite", "teddy", "robot"],
];

export type SudokuRound = { size: number; boxes: boolean; pics: string[]; solution: number[]; blanks: number[] };

/** All grids that follow the rules, for a small size. Each row and column has one of each. 2x2 boxes too for size 4. */
function solve(grid: (number | null)[], size: number, box: boolean, limit = 2): number[][] {
  const out: number[][] = [];
  const ok = (g: (number | null)[], i: number, v: number) => {
    const r = Math.floor(i / size), c = i % size;
    for (let k = 0; k < size; k++) if (g[r * size + k] === v || g[k * size + c] === v) return false;
    if (box) {
      const br = r - (r % 2), bc = c - (c % 2);
      for (let y = br; y < br + 2; y++) for (let x = bc; x < bc + 2; x++) if (g[y * size + x] === v) return false;
    }
    return true;
  };
  const go = (g: (number | null)[]) => {
    if (out.length >= limit) return;
    const i = g.indexOf(null);
    if (i < 0) return void out.push([...g] as number[]);
    for (let v = 0; v < size; v++)
      if (ok(g, i, v)) {
        g[i] = v;
        go(g);
        g[i] = null;
      }
  };
  go([...grid]);
  return out;
}
export { solve };

/**
 * Picture Sudoku (Sudoku p3-p26, Transportation, Abby Activities). 3 rounds.
 * Each row and each column has one of each picture.
 * Level 1-3: 3 x 3 with 2 gaps. Level 4-7: 4 x 4 with 4 gaps.
 * Level 8-10: 4 x 4 with 7 gaps. Each 2 x 2 box also has one of each.
 * Every puzzle has only one answer.
 */
export function generate(seed: number, level: number): { rounds: SudokuRound[] } {
  const rng = makeRng(seed);
  const size = level <= 3 ? 3 : 4;
  const gaps = level <= 3 ? 2 : level <= 7 ? 4 : 7;
  const boxes = level >= 8;
  return {
    rounds: rng.sample(SETS, 3).map((set) => {
      // A random full grid: shuffle the values, rows and columns of a simple pattern.
      const vals = rng.shuffle(Array.from({ length: size }, (_, i) => i));
      const base = (r: number, c: number) => (size === 4 ? (r * 2 + Math.floor(r / 2) + c) % 4 : (r + c) % 3);
      const rows = size === 4 ? rng.shuffle([0, 1]).flatMap((b) => rng.shuffle([0, 1]).map((x) => b * 2 + x)) : rng.shuffle([0, 1, 2]);
      const cols = size === 4 ? rng.shuffle([0, 1]).flatMap((b) => rng.shuffle([0, 1]).map((x) => b * 2 + x)) : rng.shuffle([0, 1, 2]);
      const solution = Array.from({ length: size * size }, (_, i) => vals[base(rows[Math.floor(i / size)], cols[i % size])]);
      const blanks: number[] = [];
      for (const i of rng.shuffle(solution.map((_, k) => k))) {
        if (blanks.length === gaps) break;
        const g: (number | null)[] = solution.map((v, k) => (blanks.includes(k) || k === i ? null : v));
        if (solve(g, size, boxes).length === 1) blanks.push(i);
      }
      return { size, boxes, pics: rng.shuffle(set).slice(0, size), solution, blanks };
    }),
  };
}
