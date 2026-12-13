import { arc, join, line, type Stroke } from "../trace-letter/strokes";

/**
 * How to write each digit, stroke by stroke, like "Number Trace and Write.pdf".
 * One digit sits in a box 60 wide and 100 tall. The top is y=10. The base line is y=90.
 */
export const DIGIT_W = 60;

export const DIGITS: Record<string, Stroke[]> = {
  // Start at the top. Go round to the left and back up.
  "0": [join(arc(30, 50, 20, 40, 270, -90))],
  // A small flag, then straight down.
  "1": [join(line([16, 26], [32, 10], [32, 90]))],
  // Round the top, down the slant, then along the bottom.
  "2": [join(arc(30, 32, 20, 22, 195, 385), line([48.1, 41.3], [10, 90], [52, 90]))],
  // Two bumps.
  "3": [join(arc(28, 30, 20, 20, 200, 450), arc(28, 70, 22, 20, -90, 160))],
  // Down and across. Then the long line down.
  "4": [join(line([38, 10], [8, 64], [54, 64])), join(line([40, 10], [40, 90]))],
  // Down, round the belly. Then the hat on top.
  "5": [join(line([16, 10], [15, 46]), arc(30, 66, 20, 24, -130, 150)), join(line([16, 10], [50, 10]))],
  // Down the curve, then round the loop.
  "6": [join(arc(36, 54, 26, 44, -75, -180), arc(30, 69, 20, 21, 180, -180))],
  // Across the top, then down the slant.
  "7": [join(line([8, 10], [52, 10], [22, 90]))],
  // A small ball on top, a big ball under it.
  "8": [join(arc(30, 29, 16, 19, -90, -450)), join(arc(30, 69, 20, 21, -90, 270))],
  // Round the ball, then straight down.
  "9": [join(arc(30, 32, 18, 22, 0, -360), line([48, 32], [46, 90]))],
};

/** Strokes for a whole number, like 14. Digits sit side by side. */
export function numberStrokes(n: number): { strokes: Stroke[]; width: number } {
  const ds = String(n).split("");
  const strokes = ds.flatMap((d, i) => DIGITS[d].map((s) => s.map((p) => ({ x: p.x + i * DIGIT_W, y: p.y }))));
  return { strokes, width: ds.length * DIGIT_W };
}
