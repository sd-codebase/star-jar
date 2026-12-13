import { describe, expect, it } from "vitest";
import { generate } from "./generator";

describe("missing-numbers generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(9, 4)).toEqual(generate(9, 4));
  });
  it("level 1 is 1-5 with 2 gaps", () => {
    for (const t of generate(3, 1).tracks) {
      expect(t.start).toBe(1);
      expect(t.count).toBe(5);
      expect(t.gaps.length).toBe(2);
    }
  });
  it("gaps are inside the track, unique, never the first number, never over 100", () => {
    for (let seed = 1; seed < 150; seed++) {
      for (let d = 1; d <= 10; d++) {
        for (const t of generate(seed, d).tracks) {
          expect(new Set(t.gaps).size).toBe(t.gaps.length);
          for (const g of t.gaps) {
            expect(g).toBeGreaterThan(t.start);
            expect(g).toBeLessThan(t.start + t.count);
          }
          expect(t.start + t.count - 1).toBeLessThanOrEqual(100);
        }
      }
    }
  });
});
