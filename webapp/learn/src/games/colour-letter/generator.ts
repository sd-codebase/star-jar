import { makeRng } from "../../shared/random";
import { ALPHABET } from "../../data/alphabet";
import { MAIN_COLORS, type ColorName } from "../../data/colors";

export type PartKind = "big" | "small" | "deco";
export type ColourPart = { id: number; kind: PartKind; /** Band number for letter parts, shape number for decorations. */ index: number; color: ColorName | null };
export type ColourRound = { letter: string; bigBands: number; smallBands: number; parts: ColourPart[] };
export type ColourPuzzle = { rounds: ColourRound[]; free: boolean; paints: ColorName[] };

/** I is too thin to colour in parts. */
const LETTERS = ALPHABET.filter((l) => l !== "I");

/**
 * 2 rounds. A big and small bubble letter, cut into parts, plus a few shapes around them.
 * Level 1-2: 3 parts, 2 colours. Each part shows the colour it wants.
 * Level 3-5: 6 parts, 3 colours.
 * Level 6-10: free colouring. 8 parts, any colour anywhere.
 */
export function generate(seed: number, difficulty: number): ColourPuzzle {
  const rng = makeRng(seed);
  const free = difficulty >= 6;
  const bigBands = difficulty <= 2 ? 2 : 3;
  const smallBands = difficulty <= 2 ? 1 : 2;
  const decos = difficulty <= 2 ? 0 : difficulty <= 5 ? 1 : 3;
  const nColours = difficulty <= 2 ? 2 : 3;
  const paints = free ? [...MAIN_COLORS] : rng.sample(MAIN_COLORS, nColours);
  const rounds = rng.sample(LETTERS, 2).map((letter) => {
    const shape: { kind: PartKind; index: number }[] = [
      ...Array.from({ length: bigBands }, (_, index) => ({ kind: "big" as const, index })),
      ...Array.from({ length: smallBands }, (_, index) => ({ kind: "small" as const, index })),
      ...rng.sample([0, 1, 2], decos).map((index) => ({ kind: "deco" as const, index })),
    ];
    // Every paint is used at least once.
    const colours = free ? shape.map(() => null) : rng.shuffle([...paints, ...Array.from({ length: shape.length - paints.length }, () => rng.pick(paints))]);
    return { letter, bigBands, smallBands, parts: shape.map((s, id) => ({ ...s, id, color: colours[id] })) };
  });
  return { rounds, free, paints };
}
