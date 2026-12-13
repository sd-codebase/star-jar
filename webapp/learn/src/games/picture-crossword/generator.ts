import { makeRng, type Rng } from "../../shared/random";
import { ALPHABET, cleanWords, type Word } from "../../data/words";

export type Dir = "across" | "down";
export type Entry = { word: string; itemId: string; row: number; col: number; dir: Dir; num: number };
export type Crossword = {
  rows: number;
  cols: number;
  entries: Entry[];
  /** Letters for the on-screen keys: all letters used plus a few extra. Sorted. */
  keys: string[];
};

/** Level 1: 3 words. Level 10: 7 words. */
export const countFor = (d: number) => 3 + Math.round(((d - 1) * 4) / 9);
const maxLenFor = (d: number) => (d <= 3 ? 4 : d <= 6 ? 5 : 7);

type CellInfo = { letter: string; dirs: Set<Dir> };
type Board = Map<string, CellInfo>;
const k = (r: number, c: number) => `${r},${c}`;

export function cellsOf(e: { row: number; col: number; dir: Dir; word: string }): [number, number][] {
  return e.word.split("").map((_, i) => (e.dir === "across" ? [e.row, e.col + i] : [e.row + i, e.col]));
}

/** How many letters this word would share. -1 if it cannot go here. */
function fit(board: Board, word: string, row: number, col: number, dir: Dir): number {
  const dr = dir === "down" ? 1 : 0;
  const dc = dir === "across" ? 1 : 0;
  // The cells just before and just after the word must be empty.
  if (board.has(k(row - dr, col - dc)) || board.has(k(row + dr * word.length, col + dc * word.length))) return -1;
  let cross = 0;
  for (let i = 0; i < word.length; i++) {
    const r = row + dr * i;
    const c = col + dc * i;
    const cell = board.get(k(r, c));
    if (cell) {
      if (cell.letter !== word[i] || cell.dirs.has(dir)) return -1;
      cross++;
    } else {
      // Side neighbours must be empty. Otherwise we make a fake word.
      if (board.has(k(r + dc, c + dr)) || board.has(k(r - dc, c - dr))) return -1;
    }
  }
  return cross;
}

function put(board: Board, word: string, row: number, col: number, dir: Dir) {
  cellsOf({ word, row, col, dir }).forEach(([r, c], i) => {
    const cell = board.get(k(r, c));
    if (cell) cell.dirs.add(dir);
    else board.set(k(r, c), { letter: word[i], dirs: new Set([dir]) });
  });
}

type Raw = Omit<Entry, "num">;

function tryBuild(rng: Rng, pool: Word[], want: number): Raw[] {
  const board: Board = new Map();
  const placed: Raw[] = [];
  const order = rng.shuffle(pool);
  // Start with a longer word in the middle.
  const first = order.slice().sort((a, b) => b.word.length - a.word.length)[0];
  put(board, first.word, 0, 0, "across");
  placed.push({ word: first.word, itemId: first.itemId, row: 0, col: 0, dir: "across" });

  for (const w of order) {
    if (placed.length >= want) break;
    if (placed.some((p) => p.word === w.word)) continue;
    const spots: Raw[] = [];
    for (const [key, cell] of board) {
      const [r, c] = key.split(",").map(Number);
      for (let i = 0; i < w.word.length; i++) {
        if (w.word[i] !== cell.letter) continue;
        for (const dir of ["across", "down"] as Dir[]) {
          if (cell.dirs.has(dir)) continue;
          const row = dir === "down" ? r - i : r;
          const col = dir === "across" ? c - i : c;
          if (fit(board, w.word, row, col, dir) >= 1) spots.push({ word: w.word, itemId: w.itemId, row, col, dir });
        }
      }
    }
    if (spots.length === 0) continue;
    const s = rng.pick(spots);
    put(board, s.word, s.row, s.col, s.dir);
    placed.push(s);
  }
  return placed;
}

export function generate(seed: number, difficulty: number, all: Word[]): Crossword {
  const rng = makeRng(seed);
  const want = countFor(difficulty);
  const maxLen = maxLenFor(difficulty);
  let pool = cleanWords(all).filter((w) => w.word.length >= 3 && w.word.length <= maxLen);
  if (pool.length < want + 2) pool = cleanWords(all).filter((w) => w.word.length >= 3 && w.word.length <= 8);

  let best: Raw[] = [];
  for (let attempt = 0; attempt < 40 && best.length < want; attempt++) {
    const got = tryBuild(rng, pool, want);
    if (got.length > best.length) best = got;
  }

  // Move everything so the top-left cell is 0,0.
  const cells = best.flatMap(cellsOf);
  const minR = Math.min(...cells.map(([r]) => r));
  const minC = Math.min(...cells.map(([, c]) => c));
  const shifted = best.map((e) => ({ ...e, row: e.row - minR, col: e.col - minC }));
  const rows = Math.max(...cells.map(([r]) => r)) - minR + 1;
  const cols = Math.max(...cells.map(([, c]) => c)) - minC + 1;

  // Number the clues from top-left. Two words that start in the same cell share a number.
  const starts = [...new Set(shifted.map((e) => e.row * 1000 + e.col))].sort((a, b) => a - b);
  const entries: Entry[] = shifted
    .map((e) => ({ ...e, num: starts.indexOf(e.row * 1000 + e.col) + 1 }))
    .sort((a, b) => a.num - b.num || (a.dir === "across" ? -1 : 1));

  const used = new Set(entries.flatMap((e) => e.word.split("")));
  const extras = rng.sample(ALPHABET.filter((l) => !used.has(l)), difficulty <= 3 ? 2 : 4);
  const keys = [...used, ...extras].sort();

  return { rows, cols, entries, keys };
}
