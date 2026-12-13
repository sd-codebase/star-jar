import { describe, expect, it } from "vitest";
import { generate } from "./generator";

describe("add-take generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(2, 7)).toEqual(generate(2, 7));
  });
  it("levels 1-3 only add, up to 5", () => {
    for (let seed = 1; seed < 100; seed++) {
      for (const d of [1, 2, 3]) {
        for (const r of generate(seed, d).rounds) {
          expect(r.op).toBe("+");
          expect(r.answer).toBeLessThanOrEqual(5);
        }
      }
    }
  });
  it("sums are right, never negative, never over 10, 4 different choices", () => {
    for (let seed = 1; seed < 200; seed++) {
      for (let d = 1; d <= 10; d++) {
        for (const r of generate(seed, d).rounds) {
          expect(r.answer).toBe(r.op === "+" ? r.a + r.b : r.a - r.b);
          expect(r.a).toBeGreaterThanOrEqual(1);
          expect(r.b).toBeGreaterThanOrEqual(1);
          expect(r.answer).toBeGreaterThanOrEqual(1);
          expect(Math.max(r.a, r.answer)).toBeLessThanOrEqual(10);
          expect(r.choices).toContain(r.answer);
          expect(new Set(r.choices).size).toBe(4);
          expect(r.choices.every((c) => c >= 0)).toBe(true);
        }
      }
    }
  });
  it("later levels use take away", () => {
    const ops = Array.from({ length: 40 }, (_, s) => generate(s + 1, 9).rounds.map((r) => r.op)).flat();
    expect(ops.filter((o) => o === "-").length).toBeGreaterThan(ops.length / 2);
  });
});
