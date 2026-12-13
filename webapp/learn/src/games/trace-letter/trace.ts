import type { Pt, Stroke } from "./strokes";

/** Spread points evenly along a stroke, `gap` apart. So progress moves smoothly. */
export function resample(stroke: Stroke, gap = 1.5): Pt[] {
  if (stroke.length < 2) return stroke.slice();
  const out: Pt[] = [stroke[0]];
  let carry = 0;
  for (let i = 1; i < stroke.length; i++) {
    const a = stroke[i - 1], b = stroke[i];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    let d = gap - carry;
    while (d <= len) {
      out.push({ x: a.x + ((b.x - a.x) * d) / len, y: a.y + ((b.y - a.y) * d) / len });
      d += gap;
    }
    carry = len - (d - gap);
  }
  const last = stroke[stroke.length - 1];
  const end = out[out.length - 1];
  if (Math.hypot(last.x - end.x, last.y - end.y) > 0.01) out.push(last);
  return out;
}

export const strokeLength = (s: Stroke) => s.reduce((sum, p, i) => (i ? sum + Math.hypot(p.x - s[i - 1].x, p.y - s[i - 1].y) : 0), 0);

/** A dot (like on i) is so short that one tap draws it. */
export const isDot = (s: Stroke) => strokeLength(s) < 3;

const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);

/** How far ahead the finger may jump in one move. In points (1.5 units each). */
const AHEAD = 12;

/**
 * Move the progress forward to the point nearest the finger, if that point is just ahead.
 * It never goes back. Going the wrong way does nothing.
 */
export function advance(pts: Pt[], at: number, finger: Pt, tol: number): number {
  // The finger must stay close to the part drawn so far. No jumping to the end.
  if (dist(pts[at], finger) > tol * 1.8) return at;
  let best = at;
  let bestD = dist(pts[at], finger);
  const end = Math.min(pts.length - 1, at + AHEAD);
  for (let j = at + 1; j <= end; j++) {
    const d = dist(pts[j], finger);
    if (d < bestD) {
      best = j;
      bestD = d;
    }
  }
  return bestD <= tol ? best : at;
}

/** True if the finger is so far from the drawn part that it slipped off. */
export const slipped = (pts: Pt[], at: number, finger: Pt, tol: number) => dist(pts[at], finger) > tol * 2.2;

/** True if a new touch is close enough to where the stroke goes on. */
export const canStart = (pts: Pt[], at: number, finger: Pt, tol: number) => dist(pts[at], finger) <= tol * 1.4;

/** The stroke is done when the progress is at (or next to) the last point. */
export const strokeDone = (pts: Pt[], at: number) => at >= pts.length - 2;
