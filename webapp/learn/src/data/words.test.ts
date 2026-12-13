import { describe, expect, it } from "vitest";
import { makeRng } from "../shared/random";
import { cleanWords, pickWords, wrongLetters } from "./words";

const W = ["cat", "dog", "sun", "bee", "fish", "frog", "duck", "apple", "banana", "carrot", "ice cream"].map((w) => ({ word: w, itemId: w }));

describe("words", () => {
  it("drops non plain words", () => {
    expect(cleanWords(W).map((w) => w.word)).not.toContain("ice cream");
  });
  it("gives short words at level 1", () => {
    for (let s = 1; s < 50; s++) {
      for (const w of pickWords(makeRng(s), W, 1, 3)) expect(w.word.length).toBe(3);
    }
  });
  it("prefers long words at level 10", () => {
    for (let s = 1; s < 50; s++) for (const w of pickWords(makeRng(s), W, 10, 2)) expect(w.word.length).toBeGreaterThanOrEqual(6);
  });
  it("always gives n words even with a tiny list", () => {
    expect(pickWords(makeRng(1), W.slice(0, 2), 1, 5)).toHaveLength(5);
  });
  it("wrong letters never include the answer", () => {
    for (let s = 1; s < 200; s++) {
      const r = wrongLetters(makeRng(s), "b", 3, 8);
      expect(r).not.toContain("b");
      expect(new Set(r).size).toBe(3);
    }
  });
});
