import { makeRng } from "../../shared/random";
import { VOWELS } from "../../data/vowel-words";
import type { HuntRound } from "../letter-hunt/generator";

/** Letters that are not vowels. We leave out y, which is sometimes a vowel. */
const CONSONANTS = "bcdfghjklmnpqrstvwxz".split("");

/**
 * 3 rounds. Letters are spread out. Tap every vowel: a, e, i, o, u.
 * Level 1-3: small letters, 12 tiles, 4 vowels. 4-7: big and small, 16 tiles, 5 vowels. 8-10: 20 tiles, 6 vowels.
 */
export function generate(seed: number, difficulty: number): { rounds: HuntRound[]; bothCases: boolean } {
  const rng = makeRng(seed);
  const both = difficulty >= 4;
  const size = difficulty <= 3 ? 12 : difficulty <= 7 ? 16 : 20;
  const nV = difficulty <= 3 ? 4 : difficulty <= 7 ? 5 : 6;
  const cased = (c: string) => (both && rng.chance(0.5) ? c.toUpperCase() : c);
  // Big I and small l look the same in our font. So we never use small l, or big I.
  const fix = (c: string) => (c === "I" ? "i" : c);
  const rounds = Array.from({ length: 3 }, () => {
    const v = Array.from({ length: nV }, () => ({ c: fix(cased(rng.pick(VOWELS))), t: true }));
    const k = Array.from({ length: size - nV }, () => ({ c: cased(rng.pick(CONSONANTS.filter((x) => x !== "l"))), t: false }));
    const tiles = rng.shuffle([...v, ...k]).map((x, id) => ({ id, char: x.c, target: x.t, tilt: rng.int(-18, 18), color: rng.int(0, 5) }));
    return { letter: "vowels", tiles, targets: nV };
  });
  return { rounds, bothCases: both };
}
