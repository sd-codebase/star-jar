/**
 * How to write each letter, stroke by stroke, in the order children learn.
 * The box is 100 wide and 120 tall. y grows downward.
 *   y=10  top of big letters and tall small letters (b, d, h…)
 *   y=45  top of short small letters (a, c, e…)
 *   y=90  the base line
 *   y=115 the bottom of tails (g, j, p, q, y)
 * Each stroke is a list of points. Children trace from the first point to the last.
 */
export type Pt = { x: number; y: number };
export type Stroke = Pt[];

export const TOP = 10;
export const MID = 45;
export const BASE = 90;
export const TAIL = 115;

const P = (x: number, y: number): Pt => ({ x, y });

/** A straight line through these points. */
export const line = (...pts: [number, number][]): Pt[] => pts.map(([x, y]) => P(x, y));

/**
 * Part of an oval. Angles in degrees: 0 = right, 90 = down, 180 = left, 270 (or -90) = up.
 * Going from a bigger angle to a smaller one turns anticlockwise on screen (like writing "c").
 */
export function arc(cx: number, cy: number, rx: number, ry: number, from: number, to: number): Pt[] {
  const steps = Math.max(4, Math.ceil(Math.abs(to - from) / 8));
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
    return P(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
  });
}

/** Join parts into one stroke. Drops a point that repeats the last one. */
export function join(...parts: Pt[][]): Stroke {
  const out: Pt[] = [];
  for (const part of parts) {
    for (const p of part) {
      const last = out[out.length - 1];
      if (!last || Math.hypot(last.x - p.x, last.y - p.y) > 0.01) out.push(p);
    }
  }
  return out;
}

/** A dot, like on i and j. The child taps it. */
const dot = (x: number, y: number): Stroke => [P(x, y), P(x, y + 0.5)];

// Small letter bowls share one size. a, d, g and q start their bowl left of the stem, so the start dot is clear.
const BOWL = { rx: 22, ry: 22.5, cy: 67.5 };

export const STROKES: Record<string, Stroke[]> = {
  // ---------- Big letters ----------
  A: [join(line([50, 10], [20, 90])), join(line([50, 10], [80, 90])), join(line([32, 60], [68, 60]))],
  B: [
    join(line([25, 10], [25, 90])),
    join(line([25, 10], [52, 10]), arc(52, 30, 20, 20, -90, 90), line([52, 50], [25, 50])),
    join(line([25, 50], [55, 50]), arc(55, 70, 20, 20, -90, 90), line([55, 90], [25, 90])),
  ],
  C: [join(arc(55, 50, 33, 40, -40, -320))],
  D: [join(line([25, 10], [25, 90])), join(line([25, 10], [43, 10]), arc(43, 50, 34, 40, -90, 90), line([43, 90], [25, 90]))],
  E: [join(line([25, 10], [25, 90])), join(line([25, 10], [72, 10])), join(line([25, 50], [62, 50])), join(line([25, 90], [72, 90]))],
  F: [join(line([25, 10], [25, 90])), join(line([25, 10], [72, 10])), join(line([25, 50], [62, 50]))],
  G: [join(arc(55, 50, 33, 40, -40, -340)), join(line([60, 58], [86, 58], [86, 86]))],
  H: [join(line([25, 10], [25, 90])), join(line([75, 10], [75, 90])), join(line([25, 50], [75, 50]))],
  I: [join(line([50, 10], [50, 90])), join(line([32, 10], [68, 10])), join(line([32, 90], [68, 90]))],
  J: [join(line([65, 10], [65, 68]), arc(45, 68, 20, 22, 0, 180))],
  K: [join(line([25, 10], [25, 90])), join(line([72, 10], [25, 56])), join(line([42, 40], [75, 90]))],
  L: [join(line([25, 10], [25, 90])), join(line([25, 90], [72, 90]))],
  M: [join(line([20, 10], [20, 90])), join(line([20, 10], [50, 62], [80, 10], [80, 90]))],
  N: [join(line([25, 10], [25, 90])), join(line([25, 10], [75, 90], [75, 10]))],
  O: [join(arc(50, 50, 32, 40, -90, -450))],
  P: [join(line([25, 10], [25, 90])), join(line([25, 10], [52, 10]), arc(52, 30, 20, 20, -90, 90), line([52, 50], [25, 50]))],
  Q: [join(arc(50, 50, 32, 40, -90, -450)), join(line([58, 70], [82, 95]))],
  R: [
    join(line([25, 10], [25, 90])),
    join(line([25, 10], [52, 10]), arc(52, 30, 20, 20, -90, 90), line([52, 50], [25, 50])),
    join(line([45, 50], [75, 90])),
  ],
  S: [join(arc(50, 30, 24, 20, -25, -270), arc(50, 70, 24, 20, -90, 155))],
  T: [join(line([20, 10], [80, 10])), join(line([50, 10], [50, 90]))],
  U: [join(line([25, 10], [25, 65]), arc(50, 65, 25, 25, 180, 0), line([75, 65], [75, 10]))],
  V: [join(line([20, 10], [50, 90], [80, 10]))],
  W: [join(line([14, 10], [32, 90], [50, 30], [68, 90], [86, 10]))],
  X: [join(line([22, 10], [78, 90])), join(line([78, 10], [22, 90]))],
  Y: [join(line([22, 10], [50, 50])), join(line([78, 10], [50, 50])), join(line([50, 50], [50, 90]))],
  Z: [join(line([22, 10], [78, 10], [22, 90], [78, 90]))],

  // ---------- Small letters ----------
  a: [join(arc(46, BOWL.cy, 21, BOWL.ry, -30, -390)), join(line([72, 45], [72, 90]))],
  b: [join(line([28, 10], [28, 90])), join(arc(50, BOWL.cy, BOWL.rx, BOWL.ry, 180, 540))],
  c: [join(arc(52, BOWL.cy, BOWL.rx, BOWL.ry, -40, -320))],
  d: [join(arc(46, BOWL.cy, 21, BOWL.ry, -30, -390)), join(line([72, 10], [72, 90]))],
  e: [join(line([30, 67.5], [74, 67.5]), arc(52, BOWL.cy, BOWL.rx, BOWL.ry, 0, -320))],
  f: [join(arc(62, 26, 15, 15, -20, -180), line([47, 26], [47, 90])), join(line([30, 48], [66, 48]))],
  g: [join(arc(46, BOWL.cy, 21, BOWL.ry, -30, -390)), join(line([72, 45], [72, 98]), arc(52, 98, 20, 17, 0, 160))],
  h: [join(line([28, 10], [28, 90])), join(arc(48, 64, 20, 17, 180, 360), line([68, 64], [68, 90]))],
  i: [join(line([50, 45], [50, 90])), dot(50, 28)],
  j: [join(line([56, 45], [56, 100]), arc(38, 100, 18, 15, 0, 160)), dot(56, 28)],
  k: [join(line([28, 10], [28, 90])), join(line([68, 45], [28, 72])), join(line([40, 64], [70, 90]))],
  l: [join(line([50, 10], [50, 90]))],
  m: [
    join(line([18, 45], [18, 90])),
    join(arc(34, 62, 16, 15, 180, 360), line([50, 62], [50, 90])),
    join(arc(66, 62, 16, 15, 180, 360), line([82, 62], [82, 90])),
  ],
  n: [join(line([28, 45], [28, 90])), join(arc(48, 64, 20, 17, 180, 360), line([68, 64], [68, 90]))],
  o: [join(arc(50, BOWL.cy, BOWL.rx, BOWL.ry, -90, -450))],
  p: [join(line([28, 45], [28, 115])), join(arc(50, BOWL.cy, BOWL.rx, BOWL.ry, 180, 540))],
  q: [join(arc(46, BOWL.cy, 21, BOWL.ry, -30, -390)), join(line([72, 45], [72, 115]))],
  r: [join(line([32, 45], [32, 90])), join(arc(52, 64, 20, 17, 180, 320))],
  s: [join(arc(50, 56, 18, 11, -30, -270), arc(50, 78, 18, 11, -90, 150))],
  t: [join(line([48, 20], [48, 90])), join(line([32, 45], [66, 45]))],
  u: [join(line([28, 45], [28, 70]), arc(48, 70, 20, 20, 180, 0), line([68, 70], [68, 45], [68, 90]))],
  v: [join(line([25, 45], [50, 90], [75, 45]))],
  w: [join(line([16, 45], [33, 90], [50, 56], [67, 90], [84, 45]))],
  x: [join(line([28, 45], [72, 90])), join(line([72, 45], [28, 90]))],
  y: [join(line([28, 45], [50, 90])), join(line([72, 45], [36, 115]))],
  z: [join(line([28, 45], [72, 45], [28, 90], [72, 90]))],
};

/** Letter groups, easy to hard. Each group has every letter once across a case. */
export const GROUPS = {
  bigStraight: ["E", "F", "H", "I", "L", "T"],
  bigSlant: ["A", "K", "M", "N", "V", "W", "X", "Y", "Z"],
  bigCurve: ["B", "C", "D", "G", "J", "O", "P", "Q", "R", "S", "U"],
  smallEasy: ["c", "i", "l", "o", "t", "v", "w", "x", "z"],
  smallRound: ["a", "d", "e", "g", "k", "q", "s", "u", "y"],
  smallHump: ["b", "f", "h", "j", "m", "n", "p", "r"],
};
