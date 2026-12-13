import { describe, expect, it } from "vitest";
import { generate } from "./generator";
import { PICTURES, partsOf } from "./pictures";

describe("colour-by-number generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(11, 5)).toEqual(generate(11, 5));
  });
  it("uses every colour in the key at least once, and only those", () => {
    for (let seed = 1; seed < 300; seed++) {
      const d = 1 + (seed % 10);
      const p = generate(seed, d);
      const used = new Set(p.numbers);
      expect(used.size).toBe(p.key.length);
      expect(Math.max(...p.numbers)).toBe(p.key.length);
      expect(new Set(p.key).size).toBe(p.key.length);
    }
  });
  it("regions of the same part share a number", () => {
    for (let seed = 1; seed < 100; seed++) {
      const p = generate(seed, 9);
      const byPart = new Map<string, number>();
      p.picture.regions.forEach((r, i) => {
        if (byPart.has(r.part)) expect(byPart.get(r.part)).toBe(p.numbers[i]);
        byPart.set(r.part, p.numbers[i]);
      });
    }
  });
  it("easy levels use easy pictures with 2 colours", () => {
    for (let seed = 1; seed < 50; seed++) {
      const p = generate(seed, 1);
      expect(p.picture.tier).toBe(1);
      expect(p.key.length).toBe(2);
    }
  });
  it("has 10 pictures, each with 3+ parts and valid paths", () => {
    expect(PICTURES.length).toBe(10);
    for (const pic of PICTURES) {
      expect(partsOf(pic).length).toBeGreaterThanOrEqual(3);
      for (const r of pic.regions) expect(r.d).not.toMatch(/NaN|undefined/);
    }
  });
});
