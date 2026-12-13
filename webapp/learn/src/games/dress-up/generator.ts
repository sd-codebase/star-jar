import { makeRng } from "../../shared/random";
import { CLOTHES, type Slot } from "../../data/quiet-book";

export type DressPuzzle = { kids: ("boy" | "girl")[]; clothes: { id: string; slot: Slot }[] };

const SLOTS: Slot[] = ["head", "eyes", "body", "legs", "feet"];

/**
 * Free play. Drag clothes onto the children. Any choice is right.
 * Level 1-3: 1 child, 5 clothes (one for each place). Level 4-7: 2 children, 9 clothes. Level 8-10: 2 children, all 13 clothes.
 */
export function generate(seed: number, difficulty: number): DressPuzzle {
  const rng = makeRng(seed);
  const kids: ("boy" | "girl")[] = difficulty <= 3 ? [rng.pick(["boy", "girl"] as const)] : ["girl", "boy"];
  let clothes;
  if (difficulty <= 3) clothes = SLOTS.map((s) => rng.pick(CLOTHES.filter((c) => c.slot === s)));
  else if (difficulty <= 7) {
    // Two of each place (one for each child), minus one so the child must choose.
    clothes = SLOTS.flatMap((s) => rng.sample(CLOTHES.filter((c) => c.slot === s), 2)).slice(0, 9);
  } else clothes = [...CLOTHES];
  return { kids, clothes: rng.shuffle(clothes) };
}

/** A child is dressed when they wear at least 3 things. */
export const MIN_WORN = 3;
