import { describe, expect, it } from "vitest";
import { generate } from "./generator";

const W = ["cat", "dog", "sun", "bee", "fish", "frog", "duck", "apple"].map((w) => ({ word: w, itemId: w }));

describe("first-sound generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(9, 4, W)).toEqual(generate(9, 4, W));
  });
  it("has the first letter in different choices", () => {
    for (let s = 1; s < 200; s++) {
      const p = generate(s, 1 + (s % 10), W);
      expect(p.rounds).toHaveLength(5);
      for (const r of p.rounds) {
        expect(r.answer).toBe(r.word[0]);
        expect(r.choices).toContain(r.answer);
        expect(new Set(r.choices).size).toBe(r.choices.length);
      }
    }
  });
});
