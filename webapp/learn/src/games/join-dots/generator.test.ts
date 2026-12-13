import { describe, expect, it } from "vitest";
import { dotCount, generate, minDots, resample } from "./generator";
import { SHAPES } from "./shapes";

describe("join-dots generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(3, 5)).toEqual(generate(3, 5));
  });
  it("level 1 has 7 dots and level 10 has 28", () => {
    expect(dotCount(1)).toBe(7);
    expect(dotCount(10)).toBe(28);
  });
  it("gives exactly the right number of dots for every level", () => {
    for (let seed = 1; seed < 120; seed++) {
      const d = 1 + (seed % 10);
      const p = generate(seed, d);
      expect(p.dots.length).toBe(dotCount(d));
      expect(minDots(p.shape)).toBeLessThanOrEqual(dotCount(d));
    }
  });
  it("keeps corners for corner shapes", () => {
    for (const s of SHAPES.filter((x) => !x.smooth)) {
      const pts = resample(s, 28);
      for (const c of s.outline) expect(pts.some((p) => p[0] === c[0] && p[1] === c[1])).toBe(true);
    }
  });
  it("dots are inside the box and not on top of each other", () => {
    for (const s of SHAPES) {
      for (const n of [7, 14, 28]) {
        if (minDots(s) > n) continue;
        const pts = resample(s, n);
        for (const p of pts) {
          expect(p[0]).toBeGreaterThanOrEqual(0);
          expect(p[0]).toBeLessThanOrEqual(100);
          expect(p[1]).toBeGreaterThanOrEqual(0);
          expect(p[1]).toBeLessThanOrEqual(100);
        }
        for (let i = 0; i < pts.length; i++) {
          const q = pts[(i + 1) % pts.length];
          expect(Math.hypot(pts[i][0] - q[0], pts[i][1] - q[1])).toBeGreaterThan(2);
        }
      }
    }
  });
  it("level 1 has at least 3 shapes to pick from", () => {
    expect(SHAPES.filter((s) => minDots(s) <= dotCount(1)).length).toBeGreaterThanOrEqual(3);
  });
});

describe("join-dots spacing", () => {
  it("gaps between dots on corner shapes are fairly even", () => {
    for (const s of SHAPES.filter((x) => !x.smooth)) {
      const pts = resample(s, 28);
      const gaps = pts.map((p, i) => Math.hypot(p[0] - pts[(i + 1) % pts.length][0], p[1] - pts[(i + 1) % pts.length][1]));
      const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length;
      // Short corner sides can be small. But no gap should be tiny compared to the rest.
      expect(Math.min(...gaps)).toBeGreaterThan(avg * 0.25);
    }
  });
});
