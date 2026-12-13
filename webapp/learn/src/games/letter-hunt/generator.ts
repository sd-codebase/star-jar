import { makeRng } from "../../shared/random";
import { ALPHABET } from "../../data/alphabet";
import { wrongSmall } from "../pick-small/generator";

export type HuntTile = { id: number; char: string; target: boolean; tilt: number; color: number };
export type HuntRound = { letter: string; tiles: HuntTile[]; targets: number };
export type HuntPuzzle = { rounds: HuntRound[]; bothCases: boolean };

/**
 * 3 rounds. Letters are spread out. Tap every one that is the round's letter.
 * Level 1-3: big letters only, 12 tiles. 4-7: big and small, 16 tiles. 8-10: 20 tiles with look-alikes.
 */
export function generate(seed: number, difficulty: number): HuntPuzzle {
  const rng = makeRng(seed);
  const bothCases = difficulty >= 4;
  const size = difficulty <= 3 ? 12 : difficulty <= 7 ? 16 : 20;
  const nTargets = difficulty <= 3 ? 3 : difficulty <= 7 ? 4 : 5;
  const hard = difficulty >= 8;
  const letters = rng.sample(ALPHABET, 3);
  const rounds = letters.map((letter) => {
    const small = letter.toLowerCase();
    const targets = Array.from({ length: nTargets }, (_, i) => (bothCases && i % 2 === 1 ? small : letter));
    // Wrong letters. Same case mix as the targets. Never I with l, or L with I.
    const wrongPool = wrongSmall(rng, small, 8, hard).filter((l) => !(small === "i" && l === "l") && !(small === "l" && l === "i"));
    const wrong = Array.from({ length: size - nTargets }, () => {
      const l = rng.pick(wrongPool);
      const upper = bothCases ? rng.chance(0.5) : true;
      const c = upper ? l.toUpperCase() : l;
      // A big I looks like a small l. Keep them apart.
      if (c !== "I" && c !== "l") return c;
      const swap = letter === "M" ? "W" : "M";
      return upper ? swap : swap.toLowerCase();
    });
    const chars = rng.shuffle([...targets.map((c) => ({ c, t: true })), ...wrong.map((c) => ({ c, t: false }))]);
    return {
      letter,
      targets: nTargets,
      tiles: chars.map(({ c, t }, id) => ({ id, char: c, target: t, tilt: rng.int(-18, 18), color: rng.int(0, 5) })),
    };
  });
  return { rounds, bothCases };
}
