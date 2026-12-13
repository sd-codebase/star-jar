import { makeRng } from "../../shared/random";
import { EASY_SHAPES, MIDDLE_SHAPES, SHAPES } from "./shapes";

export type ShapePuzzle = { shapes: string[]; outlines: string[]; tilt: Record<string, number> };

/**
 * Drag each shape onto its outline.
 * Level 1-3: 3-4 easy shapes. Level 4-7: 5-6 shapes with heart, rectangle, oval.
 * Level 8-10: 6 of all 11 shapes, and the outlines are turned a little.
 */
export function generate(seed: number, difficulty: number): ShapePuzzle {
  const rng = makeRng(seed);
  const pool = difficulty <= 3 ? EASY_SHAPES : difficulty <= 7 ? MIDDLE_SHAPES : SHAPES.map((s) => s.id);
  const n = difficulty <= 1 ? 3 : difficulty <= 3 ? 4 : difficulty <= 5 ? 5 : 6;
  const shapes = rng.sample(pool, n);
  let outlines = rng.shuffle(shapes);
  if (outlines.every((s, i) => s === shapes[i])) outlines = [...outlines.slice(1), outlines[0]];
  const tilt: Record<string, number> = {};
  for (const s of shapes) tilt[s] = difficulty >= 8 && s !== "circle" ? rng.pick([-25, -15, 15, 25]) : 0;
  return { shapes, outlines, tilt };
}
