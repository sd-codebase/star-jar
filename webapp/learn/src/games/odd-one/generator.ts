import { makeRng } from "../../shared/random";
import { THEMES } from "../../data/hunts";

/** How the odd one differs: a different picture, a different colour, turned around, or a different size. */
export type OddKind = "picture" | "colour" | "flip" | "size" | "group";
/** For "group" rounds, `group` holds the pictures that belong together. */
export type OddRound = { pic: string; other: string; odd: number; kind: OddKind; count: number; group?: string[] };

/**
 * "Does not belong" groups (Things That Do Not Belong, Puzzles and Mazes, Go Together p14-p25).
 * The odd one comes from a group with a different family, so it is clearly odd: never fruit against vegetables.
 */
const FAMILY: Record<string, string> = {
  Farm: "animal", Sea: "animal", Zoo: "animal", Garden: "animal", Fruit: "food", Vegetables: "food", Treats: "food",
  "On the road": "vehicle", Toys: "thing", Clothes: "wear", Music: "thing", Sports: "thing", Space: "sky",
};
export type OddPuzzle = { rounds: OddRound[] };

/** Clear, different pictures for "which one is different?". All are emojis from 2020 or older. */
export const ODD_PICS = ["apple", "banana", "dog", "cat", "car", "fish", "sun", "moon", "tree", "umbrella", "house", "rocket", "balloon", "duck", "frog", "owl"];
/** Pictures seen from the side, so turning them around shows. */
export const SIDE_PICS = ["horse", "elephant", "snail", "turtle", "pig", "cow", "bicycle", "car", "bus", "dinosaur", "crocodile", "rooster", "fish", "whale", "dolphin", "giraffe"];

/** Bright pictures. A colour change shows clearly on these (not on grey ones like the elephant). */
export const COLOUR_PICS = ["car", "bus", "fish", "turtle", "dinosaur", "crocodile", "dolphin", "whale", "giraffe", "pig", "apple", "balloon"];

/**
 * 6 rounds. From "Math Fun With Abby.pdf" (circle the one that is different) and "Comparing.pdf" (same or different).
 * Level 1-3: one different picture in 4, or one that does not belong (3 fruits and a car).
 * Level 4-7: same picture, different colour or turned around. Or one that does not belong.
 * Level 8-10: 5 pictures. Different size, colour or turned around. Or one that does not belong.
 */
export function generate(seed: number, difficulty: number): OddPuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const count = d >= 8 ? 5 : 4;
  const kinds: OddKind[] = d <= 3 ? ["picture", "group"] : d <= 7 ? ["colour", "flip", "group"] : ["size", "colour", "flip", "group"];
  const rounds = Array.from({ length: 6 }, (_, i): OddRound => {
    const kind = kinds[i % kinds.length];
    if (kind === "group") {
      const main = rng.pick(THEMES);
      const others = THEMES.filter((t) => FAMILY[t.name] !== FAMILY[main.name]).flatMap((t) => t.things).filter((id) => !main.things.includes(id));
      return { pic: "", other: rng.pick(others), odd: rng.int(0, count - 1), kind, count, group: rng.sample(main.things, count - 1) };
    }
    const [pic, other] = rng.sample(kind === "picture" ? ODD_PICS : kind === "colour" ? COLOUR_PICS : SIDE_PICS, 2);
    return { pic, other, odd: rng.int(0, count - 1), kind, count };
  });
  return { rounds };
}
