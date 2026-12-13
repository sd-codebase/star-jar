import { makeRng } from "../../shared/random";
import { ALPHABET } from "../../data/alphabet";

/** The ways a letter can look. Each one is a CSS class in style.css. */
export const STYLES = ["plain", "outline", "bubble", "balloon", "box", "monster", "serif", "stripes", "shadow", "type"] as const;
export type LetterStyle = (typeof STYLES)[number];

export type StyleTile = { id: number; char: string; style: LetterStyle; target: boolean };
export type StylesRound = { letter: string; tiles: StyleTile[]; targets: number };
export type StylesPuzzle = { rounds: StylesRound[] };

/** These look alike in some fonts. Keep them out of the same round. */
const CLASH: Record<string, string[]> = { I: ["L", "J"], L: ["I"], J: ["I"], O: ["Q", "C"], Q: ["O"], C: ["O"] };

/**
 * 3 rounds. One letter is drawn in many styles, mixed with other letters.
 * Tap every tile that is the round's letter.
 * Level 1-4: big letters, 9 tiles, 3 right. 5-7: small letters, 9 tiles, 3 right. 8-10: big and small, 12 tiles, 4 right.
 */
export function generate(seed: number, difficulty: number): StylesPuzzle {
  const rng = makeRng(seed);
  const mode = difficulty <= 4 ? "big" : difficulty <= 7 ? "small" : "both";
  const size = mode === "both" ? 12 : 9;
  const nTargets = mode === "both" ? 4 : 3;
  const letters = rng.sample(ALPHABET, 3);
  const caseOf = (l: string, i: number) => (mode === "big" ? l : mode === "small" ? l.toLowerCase() : i % 2 ? l.toLowerCase() : l);
  const rounds = letters.map((letter) => {
    const avoid = new Set([letter, ...(CLASH[letter] ?? [])]);
    const others = rng.sample(ALPHABET.filter((l) => !avoid.has(l)), 4);
    const styles = rng.shuffle([...STYLES]);
    const chars = [
      ...Array.from({ length: nTargets }, (_, i) => ({ char: caseOf(letter, i), target: true })),
      ...Array.from({ length: size - nTargets }, (_, i) => ({ char: caseOf(rng.pick(others), i), target: false })),
    ];
    // Each target gets a different style. So the child sees the same letter looking new.
    let k = 0;
    const tiles = rng.shuffle(chars).map((c, id) => ({ ...c, id, style: c.target ? styles[k++] : rng.pick(STYLES) }));
    return { letter, tiles, targets: nTargets };
  });
  return { rounds };
}
