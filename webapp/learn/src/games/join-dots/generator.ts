import { makeRng } from "../../shared/random";
import { SHAPES, type Pt, type Shape } from "./shapes";

export type DotsPuzzle = { shape: Shape; dots: Pt[] };

/** How many dots for a difficulty. Level 1 has 7. Level 10 has 28. */
export function dotCount(difficulty: number): number {
  const d = Math.max(1, Math.min(10, difficulty));
  return 7 + Math.round(((d - 1) * 21) / 9);
}

/** Fewest dots a shape can have and still look right. */
export function minDots(s: Shape): number {
  return s.smooth ? 6 : s.outline.length;
}

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/**
 * Make exactly n points on a closed outline.
 * Corner shapes keep every corner and add points on the longest sides.
 * Smooth shapes pick n points spread evenly along the curve.
 */
export function resample(s: Shape, n: number): Pt[] {
  const pts = s.outline;
  if (s.smooth || pts.length > n) {
    const segs = pts.map((p, i) => dist(p, pts[(i + 1) % pts.length]));
    const total = segs.reduce((a, b) => a + b, 0);
    const out: Pt[] = [];
    let seg = 0, segStart = 0;
    for (let k = 0; k < n; k++) {
      const target = (k / n) * total;
      while (segStart + segs[seg] < target) {
        segStart += segs[seg];
        seg++;
      }
      const a = pts[seg], b = pts[(seg + 1) % pts.length];
      const t = segs[seg] ? (target - segStart) / segs[seg] : 0;
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
    return out;
  }
  // Keep corners. Give each side a number of gaps so all gaps are about the same size.
  const m = pts.length;
  const lens = pts.map((p, i) => dist(p, pts[(i + 1) % m]));
  const gaps = new Array<number>(m).fill(1);
  for (let extra = n - m; extra > 0; extra--) {
    let best = 0;
    for (let i = 1; i < m; i++) if (lens[i] / gaps[i] > lens[best] / gaps[best]) best = i;
    gaps[best] += 1;
  }
  const out: Pt[] = [];
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % m];
    for (let k = 0; k < gaps[i]; k++) {
      const t = k / gaps[i];
      out.push(k === 0 ? [a[0], a[1]] : [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  });
  return out;
}

/** max: the most dots allowed. Letter dots stop at 26 (A to Z). */
export function generate(seed: number, difficulty: number, max = 99): DotsPuzzle {
  const rng = makeRng(seed);
  const n = Math.min(max, dotCount(difficulty));
  const fits = SHAPES.filter((s) => minDots(s) <= n);
  const shape = rng.pick(fits);
  return { shape, dots: resample(shape, n) };
}
