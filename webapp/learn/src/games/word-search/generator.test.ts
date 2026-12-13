import { describe, expect, it } from "vitest";
import { cellsOf, countFor, generate, matchSelection, sizeFor } from "./generator";

const W = ["cat", "dog", "sun", "bee", "fish", "frog", "duck", "apple", "banana", "carrot", "ball", "star", "car", "flower"].map((w) => ({ word: w, itemId: w }));

describe("word-search generator", () => {
  it("sizes go from 5 to 10", () => {
    expect(sizeFor(1)).toBe(5);
    expect(sizeFor(10)).toBe(10);
    expect(countFor(1)).toBe(3);
  });
  it("every word can be read in the grid", () => {
    for (let s = 1; s < 300; s++) {
      const d = 1 + (s % 10);
      const p = generate(s, d, W);
      expect(p.grid).toHaveLength(p.size);
      expect(p.words.length).toBeGreaterThanOrEqual(Math.min(3, countFor(d)));
      for (const w of p.words) {
        const read = cellsOf(w).map(([r, c]) => p.grid[r][c]).join("");
        expect(read).toBe(w.word);
        if (d < 4) expect(w.dir).toBe("across");
      }
      for (const row of p.grid) for (const ch of row) expect(ch).toMatch(/^[A-Z]$/);
    }
  });
  it("uses short words at low levels when it can", () => {
    for (let s = 1; s < 100; s++) for (const w of generate(s, 2, W).words) expect(w.word.length).toBeLessThanOrEqual(4);
  });
  it("matches a selection either way", () => {
    const p = generate(3, 5, W);
    const w = p.words[0];
    expect(matchSelection(p.words, cellsOf(w))).toBe(0);
    expect(matchSelection(p.words, cellsOf(w).reverse())).toBe(0);
    expect(matchSelection(p.words, cellsOf(w).slice(0, 2))).toBe(-1);
  });
  it("is the same for the same seed", () => {
    expect(generate(2, 7, W)).toEqual(generate(2, 7, W));
  });
});
