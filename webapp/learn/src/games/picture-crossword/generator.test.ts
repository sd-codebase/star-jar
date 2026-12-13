import { describe, expect, it } from "vitest";
import { cellsOf, countFor, generate, type Crossword } from "./generator";

const SMALL = ["apple", "ball", "banana", "bee", "car", "carrot", "cat", "dog", "duck", "fish", "flower", "frog", "star", "sun"];
const BIG = [...SMALL, "pig", "cow", "owl", "lion", "tiger", "zebra", "grapes", "pear", "orange", "corn", "tomato", "bus", "boat", "kite", "drum", "tree", "house", "moon", "hat", "egg", "ant", "rabbit", "mouse", "horse", "sheep", "goat"];
const toW = (l: string[]) => l.map((w) => ({ word: w, itemId: w }));

/** Checks the crossword the same way a person would. */
function validate(p: Crossword) {
  const grid: (string | null)[][] = Array.from({ length: p.rows }, () => Array(p.cols).fill(null));
  for (const e of p.entries) {
    cellsOf(e).forEach(([r, c], i) => {
      expect(r).toBeGreaterThanOrEqual(0);
      expect(c).toBeGreaterThanOrEqual(0);
      expect(r).toBeLessThan(p.rows);
      expect(c).toBeLessThan(p.cols);
      if (grid[r][c] !== null) expect(grid[r][c]).toBe(e.word[i]);
      grid[r][c] = e.word[i];
    });
  }
  // Every run of 2+ letters must be exactly one of our words.
  const runs: string[] = [];
  for (let r = 0; r < p.rows; r++) {
    let c = 0;
    while (c < p.cols) {
      if (grid[r][c] === null) { c++; continue; }
      let e = c;
      while (e < p.cols && grid[r][e] !== null) e++;
      if (e - c >= 2) runs.push(`A${r},${c}:${grid[r].slice(c, e).join("")}`);
      c = e;
    }
  }
  for (let c = 0; c < p.cols; c++) {
    let r = 0;
    while (r < p.rows) {
      if (grid[r][c] === null) { r++; continue; }
      let e = r;
      while (e < p.rows && grid[e][c] !== null) e++;
      if (e - r >= 2) runs.push(`D${r},${c}:${grid.slice(r, e).map((row) => row[c]).join("")}`);
      r = e;
    }
  }
  const want = p.entries.map((e) => `${e.dir === "across" ? "A" : "D"}${e.row},${e.col}:${e.word}`);
  expect(runs.sort()).toEqual(want.sort());
  // All words join up.
  const seen = new Set([0]);
  const queue = [0];
  while (queue.length) {
    const i = queue.pop()!;
    const mine = new Set(cellsOf(p.entries[i]).map(([r, c]) => `${r},${c}`));
    p.entries.forEach((e, j) => {
      if (!seen.has(j) && cellsOf(e).some(([r, c]) => mine.has(`${r},${c}`))) {
        seen.add(j);
        queue.push(j);
      }
    });
  }
  expect(seen.size).toBe(p.entries.length);
  // Numbers go up from top-left and words that start together share one.
  for (const a of p.entries) for (const b of p.entries) {
    if (a.row === b.row && a.col === b.col) expect(a.num).toBe(b.num);
  }
  // Keys hold every letter needed.
  for (const e of p.entries) for (const ch of e.word) expect(p.keys).toContain(ch);
}

describe("picture-crossword generator", () => {
  it("makes valid crosswords with few pictures", () => {
    for (let s = 1; s < 400; s++) {
      const d = 1 + (s % 10);
      const p = generate(s, d, toW(SMALL));
      expect(p.entries.length).toBeGreaterThanOrEqual(2);
      validate(p);
    }
  });
  it("makes valid crosswords with many pictures and reaches the word count", () => {
    for (let s = 1; s < 400; s++) {
      const d = 1 + (s % 10);
      const p = generate(s, d, toW(BIG));
      expect(p.entries.length).toBe(countFor(d));
      validate(p);
    }
  });
  it("is the same for the same seed", () => {
    expect(generate(5, 5, toW(BIG))).toEqual(generate(5, 5, toW(BIG)));
  });
});
