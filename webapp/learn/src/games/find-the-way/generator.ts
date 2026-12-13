import { makeRng } from "../../shared/random";

/** Open sides of a cell. A set bit means there is no wall that way. */
export const N = 1, E = 2, S = 4, W = 8;
export const DIRS = [
  { bit: N, dc: 0, dr: -1, back: S },
  { bit: E, dc: 1, dr: 0, back: W },
  { bit: S, dc: 0, dr: 1, back: N },
  { bit: W, dc: -1, dr: 0, back: E },
] as const;

export type Maze = {
  cols: number;
  rows: number;
  /** open[r * cols + c] = bits of open sides. */
  open: number[];
  start: number;
  end: number;
  /** The animal that walks. */
  walker: string;
  /** What it wants to reach. */
  goal: string;
};

/** Pairs of picture ids: [walker, goal]. Only pairs whose pictures exist get used. */
export const PAIRS: [string, string][] = [
  ["bee", "flower"],
  ["dog", "ball"],
  ["rabbit", "carrot"],
  ["mouse", "cheese"],
  ["cat", "fish"],
  ["monkey", "banana"],
  ["car", "house"],
  ["bird", "nest"],
  ["squirrel", "acorn"],
  ["butterfly", "flower"],
  ["duck", "pond"],
  ["frog", "lily"],
  ["horse", "apple"],
  ["elephant", "banana"],
  ["pig", "apple"],
  // From 50 Mazes, Puzzles and Mazes, Placemats (hedgehog, robot) and Mother's Day (mum goes home).
  ["hedgehog", "apple"],
  ["robot", "battery"],
  ["astronaut", "rocket"],
  ["penguin", "fish"],
  ["koala", "leaf"],
  ["panda", "bamboo"],
  ["mum", "house"],
  ["dog", "bone"],
];
const FALLBACK: [string, string] = ["star", "sun"];

/** Grid size for a difficulty. Level 1 is 4 by 4. Level 10 is 11 by 11. */
export function mazeSize(difficulty: number): number {
  const d = Math.max(1, Math.min(10, difficulty));
  return 4 + Math.floor(((d - 1) * 7) / 9);
}

export function generate(seed: number, difficulty: number, hasItem: (id: string) => boolean): Maze {
  const rng = makeRng(seed);
  const size = mazeSize(difficulty);
  const cols = size, rows = size;
  const open = new Array<number>(cols * rows).fill(0);
  const seen = new Array<boolean>(cols * rows).fill(false);

  // Recursive backtracker, done with a stack.
  const stack = [0];
  seen[0] = true;
  while (stack.length) {
    const cur = stack[stack.length - 1];
    const c = cur % cols, r = Math.floor(cur / cols);
    const nexts = DIRS.filter((d) => {
      const nc = c + d.dc, nr = r + d.dr;
      return nc >= 0 && nc < cols && nr >= 0 && nr < rows && !seen[nr * cols + nc];
    });
    if (nexts.length === 0) {
      stack.pop();
      continue;
    }
    const d = rng.pick(nexts);
    const nxt = (r + d.dr) * cols + (c + d.dc);
    open[cur] |= d.bit;
    open[nxt] |= d.back;
    seen[nxt] = true;
    stack.push(nxt);
  }

  const pairs = PAIRS.filter(([a, b]) => hasItem(a) && hasItem(b));
  const [walker, goal] = pairs.length ? rng.pick(pairs) : FALLBACK;
  return { cols, rows, open, start: 0, end: cols * rows - 1, walker, goal };
}

/** The cell you reach by going from cell `i` in direction `bit`, or -1 if a wall is there. */
export function step(m: Maze, i: number, bit: number): number {
  if (!(m.open[i] & bit)) return -1;
  const d = DIRS.find((x) => x.bit === bit)!;
  return i + d.dr * m.cols + d.dc;
}
