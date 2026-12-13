import { describe, expect, it } from "vitest";
import { gapsFor, generate, rangeFor } from "./generator";

describe("abc-gaps generator", () => {
  it("level 1 is 3 gaps in A to J", () => {
    const p = generate(1, 1);
    expect(p.letters.join("")).toBe("ABCDEFGHIJ");
    expect(p.gaps).toHaveLength(3);
    expect(p.gaps).not.toContain("A");
  });
  it("level 10 is 10 gaps in A to Z", () => {
    expect(rangeFor(10)).toBe(26);
    expect(gapsFor(10)).toBe(10);
    expect(generate(5, 10).gaps).toHaveLength(10);
  });
  it("tiles are exactly the gaps", () => {
    for (let s = 1; s < 200; s++) {
      const p = generate(s, 1 + (s % 10));
      expect([...p.tiles].sort()).toEqual([...p.gaps].sort());
      for (const g of p.gaps) expect(p.letters).toContain(g);
    }
  });
  it("is the same for the same seed", () => {
    expect(generate(8, 6)).toEqual(generate(8, 6));
  });
});
