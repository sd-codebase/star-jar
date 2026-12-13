import { describe, expect, it } from "vitest";
import { generate, maxCount } from "./generator";

const IDS = ["a", "b", "c", "d", "e", "f"];

describe("count-tap generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(5, 3, IDS)).toEqual(generate(5, 3, IDS));
  });
  it("always has the answer in 4 different choices", () => {
    for (let seed = 1; seed < 200; seed++) {
      for (const r of generate(seed, 1 + (seed % 10), IDS).rounds) {
        expect(r.choices).toContain(r.count);
        expect(new Set(r.choices).size).toBe(4);
        // Only the zero round (the last round of levels 1-5) offers 0.
        if (r.count > 0) expect(r.choices.every((c) => c >= 1)).toBe(true);
      }
    }
  });
  it("ends levels 1-5 with a zero round, and never zero after that", () => {
    for (let seed = 1; seed < 50; seed++)
      for (let d = 1; d <= 10; d++) {
        const counts = generate(seed, d, IDS).rounds.map((r) => r.count);
        expect(counts[counts.length - 1] === 0).toBe(d <= 5);
        expect(counts.slice(0, -1).every((c) => c >= 1)).toBe(true);
      }
  });
  it("stays within the level's range", () => {
    for (let seed = 1; seed < 100; seed++) {
      for (const r of generate(seed, 2, IDS).rounds) expect(r.count).toBeLessThanOrEqual(maxCount(2));
    }
  });
});
