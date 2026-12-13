import { makeRng } from "../../shared/random";
import { ALPHABET, cleanWords, type Word } from "../../data/words";

/** Longest word we like per level. Level 1-3: 4 letters. 4-6: 5. 7-8: 6. 9+: any that fits. */
export const maxLenFor = (d: number) => (d <= 3 ? 4 : d <= 6 ? 5 : d <= 8 ? 6 : 99);

export type Dir = "across" | "down";
export type Placement = { word: string; itemId: string; row: number; col: number; dir: Dir };
export type SearchPuzzle = { size: number; grid: string[][]; words: Placement[] };

/** Level 1: 5x5. Level 10: 10x10. */
export const sizeFor = (d: number) => 5 + Math.round(((d - 1) * 5) / 9);
/** Level 1: 3 words. Level 10: 7 words. */
export const countFor = (d: number) => 3 + Math.round(((d - 1) * 4) / 9);
/** Words go down too from level 4. */
export const downFor = (d: number) => d >= 4;

export function cellsOf(p: { row: number; col: number; dir: Dir; word: string }): [number, number][] {
  return p.word.split("").map((_, i) => (p.dir === "across" ? [p.row, p.col + i] : [p.row + i, p.col]));
}

export function generate(seed: number, difficulty: number, all: Word[]): SearchPuzzle {
  const rng = makeRng(seed);
  const size = sizeFor(difficulty);
  const want = countFor(difficulty);
  const dirs: Dir[] = downFor(difficulty) ? ["across", "down"] : ["across"];
  const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(""));
  const words: Placement[] = [];

  // Short words at low levels. Words that suit the level come first. Others are spares.
  const band = maxLenFor(difficulty);
  const fits = cleanWords(all).filter((w) => w.word.length >= 3 && w.word.length <= size);
  const good = rng.shuffle(fits.filter((w) => w.word.length <= band));
  const spare = rng.shuffle(fits.filter((w) => w.word.length > band)).sort((a, b) => a.word.length - b.word.length);
  // Try longer words first inside each set. They are harder to fit.
  const pool = [
    ...good.slice(0, want + 3).sort((a, b) => b.word.length - a.word.length),
    ...good.slice(want + 3),
    ...spare,
  ];

  for (const w of pool) {
    if (words.length >= want) break;
    const up = w.word.toUpperCase();
    const spots: Placement[] = [];
    for (const dir of dirs) {
      for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
          const p = { word: up, itemId: w.itemId, row, col, dir };
          const cells = cellsOf(p);
          if (cells.some(([r, c]) => r >= size || c >= size)) continue;
          if (cells.every(([r, c], i) => grid[r][c] === "" || grid[r][c] === up[i])) spots.push(p);
        }
      }
    }
    if (spots.length === 0) continue;
    const p = rng.pick(spots);
    cellsOf(p).forEach(([r, c], i) => (grid[r][c] = up[i]));
    words.push(p);
  }

  // Fill the rest with random letters.
  const letters = ALPHABET.map((l) => l.toUpperCase());
  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (!grid[r][c]) grid[r][c] = rng.pick(letters);

  return { size, grid, words };
}

/** Does a straight line of cells spell one of the words, start to end? Returns its index or -1. */
export function matchSelection(words: Placement[], cells: [number, number][]): number {
  if (cells.length < 2) return -1;
  const key = (cs: [number, number][]) => cs.map(([r, c]) => `${r},${c}`).join("|");
  const sel = key(cells);
  const rev = key(cells.slice().reverse());
  return words.findIndex((w) => {
    const k = key(cellsOf(w));
    return k === sel || k === rev;
  });
}
