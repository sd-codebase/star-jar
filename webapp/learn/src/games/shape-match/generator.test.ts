import { describe, expect, it } from "vitest";
import { generate } from "./generator";
import { EASY_SHAPES, SHAPES } from "./shapes";

describe("shape match", () => {
  it("has 13 shapes with paths (cross and arrow added from Placemats)", () => {
    expect(SHAPES).toHaveLength(13);
    for (const s of SHAPES) expect(s.d).toMatch(/^M[\d. ]+/);
  });
  it("outlines are the same shapes, never in the same order, easy levels use easy shapes", () => {
    for (let s = 1; s < 80; s++) for (let d = 1; d <= 10; d++) {
      const p = generate(s, d);
      expect([...p.outlines].sort()).toEqual([...p.shapes].sort());
      expect(new Set(p.shapes).size).toBe(p.shapes.length);
      expect(p.outlines.every((o, i) => o === p.shapes[i])).toBe(false);
      if (d <= 3) for (const x of p.shapes) expect(EASY_SHAPES).toContain(x);
      if (d < 8) for (const x of p.shapes) expect(p.tilt[x]).toBe(0);
    }
  });
});
