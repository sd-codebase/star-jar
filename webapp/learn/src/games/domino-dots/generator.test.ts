import { describe, expect, it } from "vitest";
import { generate, PIPS } from "./generator";

describe("domino-dots generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(4, 6)).toEqual(generate(4, 6));
  });
  it("both halves have 1 to 6 dots and add up to the target", () => {
    const max = [4, 5, 6, 7, 8, 9, 10, 11, 12, 12];
    for (let seed = 1; seed < 200; seed++) {
      for (let d = 1; d <= 10; d++) {
        const p = generate(seed, d);
        expect(p.rounds.length).toBe(5);
        for (const r of p.rounds) {
          expect(r.left).toBeGreaterThanOrEqual(1);
          expect(r.left).toBeLessThanOrEqual(6);
          expect(r.need).toBeGreaterThanOrEqual(1);
          expect(r.need).toBeLessThanOrEqual(6);
          expect(r.left + r.need).toBe(r.target);
          expect(r.target).toBeLessThanOrEqual(max[d - 1]);
        }
      }
    }
  });
  it("has a dot layout for 0 to 6", () => {
    for (let n = 0; n <= 6; n++) expect(PIPS[n].length).toBe(n);
  });
});
