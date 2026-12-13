import { describe, expect, it } from "vitest";
import { generate } from "./generator";

const W = ["cat", "dog", "sun", "bee", "fish", "frog", "duck", "apple", "banana", "carrot"].map((w) => ({ word: w, itemId: w }));

describe("missing-letter generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(3, 5, W)).toEqual(generate(3, 5, W));
  });
  it("blanks the first letter at low levels", () => {
    for (let s = 1; s < 100; s++) for (const r of generate(s, 2, W).rounds) expect(r.blanks).toEqual([0]);
  });
  it("each blank has its letter in the choices", () => {
    for (let s = 1; s < 300; s++) {
      for (const r of generate(s, 1 + (s % 10), W).rounds) {
        expect(r.blanks.length).toBeGreaterThan(0);
        r.blanks.forEach((b, i) => {
          expect(r.choices[i]).toContain(r.word[b]);
          expect(new Set(r.choices[i]).size).toBe(r.choices[i].length);
        });
      }
    }
  });
  it("uses two blanks at level 10 for long words", () => {
    const rounds = generate(11, 10, W).rounds.filter((r) => r.word.length >= 4);
    for (const r of rounds) expect(r.blanks).toHaveLength(2);
  });
});
