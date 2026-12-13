import type { Pt } from "../trace-letter/strokes";

/**
 * Paths to trace, from "Learn to Write.pdf". The box is 100 by 100. y grows downward.
 * Each path is a list of points, traced from the first to the last.
 */
const P = (x: number, y: number): Pt => ({ x, y });
const line = (...pts: [number, number][]) => pts.map(([x, y]) => P(x, y));
function arc(cx: number, cy: number, r: number, from: number, to: number): Pt[] {
  const steps = Math.ceil(Math.abs(to - from) / 6);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
    return P(cx + r * Math.cos(a), cy + r * Math.sin(a));
  });
}
const curve = (n: number, f: (t: number) => [number, number]) => Array.from({ length: n + 1 }, (_, i) => P(...f(i / n)));

export type PathShape = { id: string; name: string; pts: Pt[] };

export const SHAPES: Record<string, PathShape> = {
  down: { id: "down", name: "line down", pts: line([50, 12], [50, 88]) },
  across: { id: "across", name: "line across", pts: line([12, 50], [88, 50]) },
  slant: { id: "slant", name: "slanted line", pts: line([18, 15], [82, 85]) },
  slantBack: { id: "slantBack", name: "slanted line", pts: line([82, 15], [18, 85]) },
  hump: { id: "hump", name: "hill", pts: arc(50, 72, 36, 180, 360) },
  cup: { id: "cup", name: "cup", pts: arc(50, 28, 36, 180, 0) },
  cee: { id: "cee", name: "c curve", pts: arc(56, 50, 36, -60, -300) },
  circle: { id: "circle", name: "circle", pts: arc(50, 50, 36, -90, -450) },
  zigzag: { id: "zigzag", name: "zigzag", pts: line([10, 30], [26, 70], [42, 30], [58, 70], [74, 30], [90, 70]) },
  wave: { id: "wave", name: "wave", pts: curve(60, (t) => [10 + 80 * t, 50 - 22 * Math.sin(t * Math.PI * 4)]) },
  loops: { id: "loops", name: "loops", pts: curve(90, (t) => { const a = t * Math.PI * 4; return [16 + a * 5.2 - 9 * Math.sin(a), 56 - 16 * Math.cos(a)]; }) },
  steps: { id: "steps", name: "steps", pts: line([10, 66], [10, 34], [30, 34], [30, 66], [50, 66], [50, 34], [70, 34], [70, 66], [90, 66]) },
  // Shape outlines from Tracing, Drawing p14-p16, Preschool Assessment p19 (Dec 2026).
  square: { id: "square", name: "square", pts: line([20, 20], [80, 20], [80, 80], [20, 80], [20, 20]) },
  triangle: { id: "triangle", name: "triangle", pts: line([50, 14], [86, 82], [14, 82], [50, 14]) },
  diamond: { id: "diamond", name: "diamond", pts: line([50, 10], [86, 50], [50, 90], [14, 50], [50, 10]) },
  star: {
    id: "star",
    name: "star",
    pts: line(...Array.from({ length: 11 }, (_, i): [number, number] => {
      const a = ((-90 + i * 36) * Math.PI) / 180, r = i % 2 ? 16 : 40;
      return [50 + r * Math.cos(a), 54 + r * Math.sin(a)];
    })),
  },
  heart: {
    id: "heart",
    name: "heart",
    pts: curve(80, (t) => {
      const a = t * 2 * Math.PI;
      return [50 + 2.3 * 16 * Math.sin(a) ** 3, 44 - 2.3 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))];
    }),
  },
};

/** Animals and their homes for the "go home" levels. */
export const TRIPS = [
  { who: "bee", home: "flower" },
  { who: "rabbit", home: "carrot" },
  { who: "spider", home: "web" },
  { who: "bird", home: "tree" },
  { who: "dog", home: "house" },
  { who: "fish", home: "shell" },
];
