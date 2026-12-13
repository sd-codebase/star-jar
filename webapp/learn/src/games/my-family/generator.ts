import { makeRng } from "../../shared/random";
import { FAMILY } from "../../data/quiet-book";

export type FamilyPuzzle = { people: string[]; hint: "picture" | "faint" | "none" };

/**
 * Drag each person to the spot with their name.
 * Level 1-3: 4 people. The spot shows the picture too, so the child can match pictures.
 * Level 4-7: 6 people. The spot shows a faint picture.
 * Level 8-10: all 7 people. Names only.
 */
export function generate(seed: number, difficulty: number): FamilyPuzzle {
  const rng = makeRng(seed);
  const n = difficulty <= 3 ? 4 : difficulty <= 7 ? 6 : 7;
  return { people: rng.sample(FAMILY, n), hint: difficulty <= 3 ? "picture" : difficulty <= 7 ? "faint" : "none" };
}
