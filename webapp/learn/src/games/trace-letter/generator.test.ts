import { describe, expect, it } from "vitest";
import { generate } from "./generator";
import { BASE, GROUPS, STROKES, TAIL, TOP, type Pt } from "./strokes";
import { advance, canStart, isDot, resample, strokeDone } from "./trace";

const ALL = Object.keys(STROKES);

/** Trace a stroke like a child: touch the start, then move along it. Returns true if it finished. */
function traceAlong(path: Pt[], target: Pt[], tol: number): boolean {
  if (!canStart(target, 0, path[0], tol)) return false;
  let at = 0;
  for (const p of path) at = advance(target, at, p, tol);
  return strokeDone(target, at);
}

describe("trace letters: stroke data", () => {
  it("has all 52 letters", () => {
    expect(ALL.filter((l) => /[A-Z]/.test(l))).toHaveLength(26);
    expect(ALL.filter((l) => /[a-z]/.test(l))).toHaveLength(26);
  });
  it("the groups hold each letter once", () => {
    const all = Object.values(GROUPS).flat();
    expect(new Set(all).size).toBe(52);
    expect([...all].sort()).toEqual([...ALL].sort());
  });
  it("every point is inside the box, and big letters stay between top and base", () => {
    for (const [l, strokes] of Object.entries(STROKES)) {
      for (const s of strokes) {
        expect(s.length, l).toBeGreaterThanOrEqual(2);
        for (const p of s) {
          expect(p.x, l).toBeGreaterThanOrEqual(5);
          expect(p.x, l).toBeLessThanOrEqual(95);
          expect(p.y, l).toBeGreaterThanOrEqual(TOP - 0.5);
          expect(p.y, l).toBeLessThanOrEqual(/[A-Z]/.test(l) ? BASE + 6 : TAIL + 0.5);
        }
      }
    }
  });
  it("only i and j have a dot", () => {
    for (const [l, strokes] of Object.entries(STROKES)) {
      expect(strokes.filter(isDot).length, l).toBe(l === "i" || l === "j" ? 1 : 0);
    }
  });
});

describe("trace letters: following a finger", () => {
  it("tracing every stroke the right way finishes it", () => {
    for (const [l, strokes] of Object.entries(STROKES)) {
      for (const s of strokes.filter((x) => !isDot(x))) {
        const pts = resample(s);
        expect(traceAlong(pts, pts, 11), `${l} stroke`).toBe(true);
      }
    }
  });
  it("a finger a little off the line still works", () => {
    for (const s of STROKES.S) {
      const pts = resample(s);
      expect(traceAlong(pts.map((p) => ({ x: p.x + 6, y: p.y - 4 })), pts, 11)).toBe(true);
    }
  });
  it("tracing a stroke backwards does not finish it", () => {
    for (const [l, strokes] of Object.entries(STROKES)) {
      for (const s of strokes.filter((x) => !isDot(x))) {
        const pts = resample(s);
        const back = [...pts].reverse();
        // Closed loops (like O) start and end in the same place. Going back still must not finish.
        let at = 0;
        for (const p of back) at = advance(pts, at, p, 11);
        expect(strokeDone(pts, at), `${l} backwards`).toBe(false);
      }
    }
  });
  it("jumping from the start to the end does not finish it", () => {
    const pts = resample(STROKES.L[0]);
    let at = 0;
    at = advance(pts, at, pts[pts.length - 1], 11);
    expect(strokeDone(pts, at)).toBe(false);
  });
});

describe("trace letters: levels", () => {
  it("same seed, same letters", () => {
    expect(generate(5, 4)).toEqual(generate(5, 4));
  });
  it("each level uses the right letters", () => {
    for (let s = 1; s < 60; s++) {
      expect(GROUPS.bigStraight).toEqual(expect.arrayContaining(generate(s, 1).letters));
      expect(GROUPS.smallHump).toEqual(expect.arrayContaining(generate(s, 7).letters));
      const p8 = generate(s, 8).letters;
      expect(p8).toHaveLength(4);
      expect(p8[1]).toBe(p8[0].toLowerCase());
      for (let d = 1; d <= 10; d++) for (const l of generate(s, d).letters) expect(STROKES[l], l).toBeDefined();
      expect(generate(s, 9).faint).toBe(true);
      expect(generate(s, 8).faint).toBe(false);
    }
  });
});
