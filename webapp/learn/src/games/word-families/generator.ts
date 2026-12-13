import { makeRng } from "../../shared/random";
import { FAMILIES } from "../../data/blends";

export type FamilyRound = { endings: string[]; pics: { id: string; ending: string }[] };

/** Families that share a vowel. They look alike, so they are harder to sort. */
const SAME_VOWEL = [["at", "an"], ["og", "ock"], ["ed", "en"]];

/**
 * 2 rounds. Each round shows 2 or 3 houses, like "_at" and "_ig".
 * The child drags each picture into the house of its word family.
 * Level 1-3: 2 houses with different vowels, 3 pictures each.
 * Level 4-7: 2 houses with the same vowel (at and an), 3 pictures each.
 * Level 8-10: 3 houses, 2 pictures each.
 */
export function generate(seed: number, difficulty: number): { rounds: FamilyRound[] } {
  const rng = makeRng(seed);
  const vowel = (e: string) => e.replace(/[^aeiou]/g, "")[0];
  const rounds = Array.from({ length: 2 }, () => {
    let fams;
    if (difficulty <= 3) {
      const a = rng.pick(FAMILIES);
      const b = rng.pick(FAMILIES.filter((f) => vowel(f.ending) !== vowel(a.ending)));
      fams = [a, b];
    } else if (difficulty <= 7) {
      const pair = rng.pick(SAME_VOWEL);
      fams = pair.map((e) => FAMILIES.find((f) => f.ending === e)!);
    } else {
      fams = rng.sample(FAMILIES, 3);
    }
    const per = fams.length === 3 ? 2 : 3;
    const pics = rng.shuffle(fams.flatMap((f) => rng.sample(f.words, per).map((id) => ({ id, ending: f.ending }))));
    return { endings: fams.map((f) => f.ending), pics };
  });
  return { rounds };
}
