import { makeRng } from "../../shared/random";

/** Who goes where. Each start has its own goal. */
const SETS: [start: string, goal: string][][] = [
  [["dog", "bone"], ["rabbit", "carrot"], ["monkey", "banana"], ["mouse", "cheese"]],
  [["bee", "flower"], ["bird", "tree"], ["fish", "wave"], ["spider", "web"]],
  [["car", "fuel"], ["train", "rails"], ["boat", "anchor"], ["plane", "cloud"]],
  [["chef", "pan"], ["doctor", "stethoscope"], ["firefighter", "fire-engine"], ["farmer", "tractor"]],
  [["cat", "fish"], ["panda", "bamboo"], ["squirrel", "chestnut"], ["koala", "leaf"]],
];

export type TangleRound = { starts: string[]; goals: string[]; to: number[]; ask: number; wiggle: number; colours: boolean };

/**
 * Tangled Lines (Earth Day, Princess, Space, Unicorn, Witches, Abby Activities, 50 Mazes p47-p51).
 * Lines run from the top row to the bottom row and cross. Follow the bright line. Tap where it ends.
 * Level 1-3: 2 lines in different colours. Level 4-7: 3 lines, all one colour. Level 8-10: 4 lines, extra wiggles.
 * A line never goes straight down, so you must follow it.
 */
export function generate(seed: number, level: number): { rounds: TangleRound[] } {
  const rng = makeRng(seed);
  const n = level <= 3 ? 2 : level <= 7 ? 3 : 4;
  return {
    rounds: rng.sample(SETS, 4).map((set) => {
      const pairs = rng.sample(set, n);
      // A mix where nobody stays in the same column.
      let to = rng.shuffle(pairs.map((_, i) => i));
      while (to.some((t, i) => t === i)) to = rng.shuffle(to);
      const goals: string[] = [];
      pairs.forEach(([, g], i) => (goals[to[i]] = g));
      return { starts: pairs.map(([s]) => s), goals, to, ask: rng.int(0, n - 1), wiggle: level <= 7 ? 1 : 2, colours: level <= 3 };
    }),
  };
}
