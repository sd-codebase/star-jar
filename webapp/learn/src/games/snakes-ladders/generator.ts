import { makeRng } from "../../shared/random";

/** A full board: 100 squares, 10 per row. Square 1 is bottom left. Rows go left-right, then right-left. */
export const SIZE = 100;
export const COLS = 10;

export type Link = { from: number; to: number; kind: "ladder" | "snake" };
export type Board = { links: Link[] };

/** Grid place of a square. row 0 is the top row. */
export function place(n: number): { row: number; col: number } {
  const i = n - 1;
  const fromBottom = Math.floor(i / COLS);
  const col = fromBottom % 2 === 0 ? i % COLS : COLS - 1 - (i % COLS);
  return { row: COLS - 1 - fromBottom, col };
}

/** Square number at a grid place. row 0 is the top row. */
export function squareAt(row: number, col: number): number {
  const fromBottom = COLS - 1 - row;
  const i = fromBottom % 2 === 0 ? col : COLS - 1 - col;
  return fromBottom * COLS + i + 1;
}

/** Centre of a square on a 0-100 drawing. */
export function centre(n: number): { x: number; y: number } {
  const { row, col } = place(n);
  return { x: col * 10 + 5, y: row * 10 + 5 };
}

/** Easy levels have more ladders and short snakes. Hard levels have more and longer snakes. */
export function shape(difficulty: number) {
  const d = Math.min(10, Math.max(1, difficulty));
  const step = Math.floor(((d - 1) * 4) / 9); // 0..4
  return {
    ladders: 9 - step, // 9 .. 5
    snakes: 5 + step, // 5 .. 9
    maxSnakeRows: 2 + Math.ceil(d / 3), // 3 .. 6
    maxLadderRows: 4,
  };
}

type P = { x: number; y: number };
const turn = (a: P, b: P, c: P) => Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
function segmentsCross(a: Link, b: Link): boolean {
  const [p1, p2, p3, p4] = [a.from, a.to, b.from, b.to].map(centre);
  return turn(p3, p4, p1) !== turn(p3, p4, p2) && turn(p1, p2, p3) !== turn(p1, p2, p4);
}

export function generate(seed: number, difficulty: number): Board {
  const rng = makeRng(seed);
  const { ladders, snakes, maxSnakeRows, maxLadderRows } = shape(difficulty);
  // 1 and 100 are never used. No two links share a square, so there are no chains.
  const used = new Set<number>([1, SIZE]);
  const links: Link[] = [];

  const add = (kind: Link["kind"], maxRows: number) => {
    for (let t = 0; t < 800; t++) {
      // First try hard for a clean board: no lines cross at all.
      // Then allow a snake to cross a ladder. Real boards do that too.
      const strict = t < 500;
      const low = rng.int(2, SIZE - 11);
      const { row: lowRow, col: lowCol } = place(low);
      const rows = rng.int(1, maxRows);
      const highRow = lowRow - rows;
      if (highRow < 0) continue;
      // Stay within 3 columns. Steep lines are easy to follow.
      const highCol = Math.min(COLS - 1, Math.max(0, lowCol + rng.int(-3, 3)));
      const high = squareAt(highRow, highCol);
      if (high >= SIZE || used.has(low) || used.has(high)) continue;
      // A snake on 97 to 99 feels unfair to a small child. Keep the top squares calmer.
      if (kind === "snake" && high > 96) continue;
      const link: Link = kind === "ladder" ? { from: low, to: high, kind } : { from: high, to: low, kind };
      const clash = links.some((l) => (strict || l.kind === kind) && segmentsCross(l, link));
      if (clash) continue;
      used.add(low);
      used.add(high);
      links.push(link);
      return;
    }
  };
  for (let i = 0; i < ladders; i++) add("ladder", maxLadderRows);
  for (let i = 0; i < snakes; i++) add("snake", maxSnakeRows);
  return { links };
}

export type MoveResult = {
  /** Squares the token steps on, one by one. Empty if it cannot move. */
  steps: number[];
  /** A ladder or snake at the end of the steps. */
  link: Link | null;
  final: number;
  /** True if the "exact roll" rule stopped the move. */
  blocked: boolean;
};

/** Where a roll takes a token. With `exact`, you must land on 100 exactly. */
export function move(board: Board, pos: number, roll: number, exact: boolean): MoveResult {
  if (pos + roll > SIZE && exact) return { steps: [], link: null, final: pos, blocked: true };
  const target = Math.min(SIZE, pos + roll);
  const steps: number[] = [];
  for (let n = pos + 1; n <= target; n++) steps.push(n);
  const link = board.links.find((l) => l.from === target) ?? null;
  return { steps, link, final: link ? link.to : target, blocked: false };
}

/** A 6 gives the same player another turn. Otherwise the next player goes. */
export function nextPlayer(current: number, roll: number, players: number): number {
  return roll === 6 ? current : (current + 1) % players;
}
