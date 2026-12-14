import { PICS } from "./pics";
import type { BinSet } from "../shared/sort-rounds";

/**
 * Pairs for the matching games. Each pair is [the thing you drag, the thing it goes with].
 * From Things That Go Together, Matching Worksheets, Puzzles and Mazes, People at Work,
 * Finger Puppets, 100 Bracelets and Feelings (Dec 2026).
 */
type Pair = [thing: string, partner: string];

/** Names for boxes where the picture's own name is a different word: the padlock is called "closed" for Opposites. */
const NAMES: Record<string, string> = { closed: "lock" };

/** Turn pairs into boxes. Each box is the partner and holds one thing. */
export function pairSet(pairs: Pair[], from = 1): BinSet {
  return { from, bins: pairs.map(([thing, partner]) => ({ id: partner, label: NAMES[partner] ?? PICS[partner]?.label ?? partner, pic: partner, items: [thing] })) };
}

// Go Together. Things That Go Together p2-p13, Matching Worksheets p30-p36, Puzzles and Mazes p25-p29.
export const GO_TOGETHER_PACKS: { name: string; pairs: Pair[]; from: number }[] = [
  {
    name: "Things that go together",
    from: 1,
    pairs: [
      ["key", "closed"],
      ["sock", "shoe"],
      ["butter", "bread"],
      ["cookie", "milk"],
      ["thread", "needle"],
      ["pencil", "notebook"],
      ["candle", "cake"],
      ["paintbrush", "palette"],
      ["envelope", "mail"],
      ["train", "rails"],
      ["computer-mouse", "computer"],
      ["brush", "tooth"],
      ["bolt", "wrench"],
    ],
  },
  {
    name: "Who eats what?",
    from: 2,
    pairs: [
      ["carrot", "rabbit"],
      ["banana", "monkey"],
      ["bone", "dog"],
      ["cheese", "mouse"],
      ["bamboo", "panda"],
      ["fish", "cat"],
      ["chestnut", "squirrel"],
      ["worm", "bird"],
      ["leaf", "koala"],
      ["flower", "bee"],
    ],
  },
  {
    name: "Where do they live?",
    from: 3,
    pairs: [
      ["spider", "web"],
      ["rabbit", "hole"],
      ["bird", "tree"],
      ["camel", "desert"],
      ["penguin", "ice"],
      ["fish", "wave"],
      ["dog", "house"],
    ],
  },
  {
    name: "What does it grow into?",
    from: 6,
    pairs: [
      ["egg", "hatching-chick"],
      ["bug", "butterfly"],
      ["seedling", "sunflower"],
      ["chestnut", "tree"],
      ["chick", "hen"],
    ],
  },
];
export const GO_TOGETHER: BinSet[] = GO_TOGETHER_PACKS.map((p) => pairSet(p.pairs, p.from));

// Who Does This Job? People at Work p2-p11, Finger Puppets p11-p12, Matching Worksheets p34-p35.
export const JOB_TOOLS: Pair[] = [
  ["police-car", "police"],
  ["fire-engine", "firefighter"],
  ["stethoscope", "doctor"],
  ["hammer", "builder"],
  ["books", "teacher"],
  ["pan", "chef"],
  ["plane", "pilot"],
  ["tractor", "farmer"],
  ["palette", "artist"],
  ["wrench", "mechanic"],
  ["microphone", "singer"],
  ["microscope", "scientist"],
  ["scissors", "hairdresser"],
  ["rocket", "astronaut"],
];
export const JOBS: BinSet[] = [pairSet(JOB_TOOLS)];

/**
 * Whose Coat? 100 Bracelets p2-p5, p14, p20. Each coat is drawn as a pattern.
 * `near` coats look alike. They only meet at the top levels.
 */
export type Coat = { animal: string; kind: "stripes" | "spots" | "patches" | "blotches" | "plain"; bg: string; fg?: string; near?: string };
export const COATS: Coat[] = [
  { animal: "tiger", kind: "stripes", bg: "#f97316", fg: "#1c1917", near: "bee" },
  { animal: "zebra", kind: "stripes", bg: "#ffffff", fg: "#1c1917" },
  { animal: "bee", kind: "stripes", bg: "#facc15", fg: "#1c1917", near: "tiger" },
  { animal: "leopard", kind: "spots", bg: "#fbbf24", fg: "#78350f", near: "giraffe" },
  { animal: "ladybug", kind: "spots", bg: "#dc2626", fg: "#1c1917" },
  { animal: "giraffe", kind: "patches", bg: "#fef3c7", fg: "#b45309", near: "leopard" },
  { animal: "cow", kind: "blotches", bg: "#ffffff", fg: "#1c1917", near: "panda" },
  { animal: "panda", kind: "blotches", bg: "#f5f5f4", fg: "#1c1917", near: "cow" },
  { animal: "pig", kind: "plain", bg: "#f9a8d4" },
  { animal: "frog", kind: "plain", bg: "#4ade80" },
];

/** Other Half. Matching Worksheets p26-p27, Four Seasons, Transportation. Pictures that look different on each side. */
export const HALF_PICS = ["car", "fish", "elephant", "giraffe", "house", "rocket", "rainbow", "watermelon", "pineapple", "bus", "train", "horse", "pig", "cake", "owl", "helicopter", "tractor", "dolphin", "snail", "duck", "ship", "whale", "parrot", "tree"];

/** Feelings. Feelings p2-p21, Posters p17. `from` is the first level a feeling shows. */
export const FEELINGS: { id: string; from: number }[] = [
  { id: "happy", from: 1 },
  { id: "sad", from: 1 },
  { id: "angry", from: 1 },
  { id: "scared", from: 1 },
  { id: "surprised", from: 1 },
  { id: "tired", from: 1 },
  { id: "silly", from: 4 },
  { id: "sick", from: 4 },
  { id: "shy", from: 4 },
  { id: "loving", from: 4 },
  { id: "excited", from: 4 },
  { id: "calm", from: 4 },
  { id: "confused", from: 8 },
  { id: "worried", from: 8 },
  { id: "nervous", from: 8 },
  { id: "disgusted", from: 8 },
];
