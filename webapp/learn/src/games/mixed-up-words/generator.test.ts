import { describe, expect, it } from "vitest";
import { makeRng } from "../../shared/random";
import { generate, scramble } from "./generator";

const W = ["cat", "dog", "sun", "bee", "fish", "frog", "duck", "apple", "banana", "carrot"].map((w) => ({ word: w, itemId: w }));

describe("mixed-up-words", () => {
  it("never leaves the word in order", () => {
    for (let s = 1; s < 500; s++) {
      for (const w of ["bee", "cat", "aab", "banana"]) {
        const t = scramble(makeRng(s), w);
        expect(t.join("")).not.toBe(w);
        expect([...t].sort().join("")).toBe([...w].sort().join(""));
      }
    }
  });
  it("tiles hold every letter of the word", () => {
    for (let s = 1; s < 200; s++) {
      for (const r of generate(s, 1 + (s % 10), W).rounds) {
        const left = r.tiles.slice();
        for (const ch of r.word) {
          const i = left.indexOf(ch);
          expect(i).toBeGreaterThanOrEqual(0);
          left.splice(i, 1);
        }
        expect(left.length).toBeLessThanOrEqual(1);
      }
    }
  });
  it("is the same for the same seed", () => {
    expect(generate(4, 4, W)).toEqual(generate(4, 4, W));
  });
});
