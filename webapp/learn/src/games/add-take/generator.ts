import { makeRng } from "../../shared/random";

export type Op = "+" | "-";
/**
 * pic: a picture to count instead of dots, like "Adding Fun.pdf" (tiger + tiger + tiger =). Levels 1-3.
 * bare: numbers only, like "4 + 3 = ?". Levels 8-10.
 */
export type SumRound = { op: Op; a: number; b: number; answer: number; choices: number[]; color: string; pic?: string; bare?: boolean };

/** Theme pages for picture sums, like "Count and Add.pdf". All are emojis from 2020 or older. */
export const SUM_THEMES: Record<string, string[]> = {
  dinosaurs: ["dinosaur", "t-rex", "dinosaur", "t-rex", "dinosaur"],
  farm: ["cow", "pig", "sheep", "horse", "chicken"],
  sea: ["fish", "octopus", "crab", "turtle", "dolphin"],
  cars: ["car", "bus", "taxi", "truck", "fire-engine"],
  toys: ["teddy", "kite", "ball", "balloon", "robot"],
  fruit: ["apple", "banana", "strawberry", "tiger", "duck"],
};
/** Every picture the sums can use. */
export const SUM_PICS = [...new Set(Object.values(SUM_THEMES).flat())];
export type SumPuzzle = { rounds: SumRound[] };

const DOT_COLORS = ["#facc15", "#60a5fa", "#4ade80", "#f472b6", "#ef4444", "#fb923c", "#a855f7"];

/** How the level shapes the sums. */
export function rules(difficulty: number): { max: number; takeAway: number } {
  if (difficulty <= 3) return { max: 5, takeAway: 0 };
  if (difficulty <= 6) return { max: 10, takeAway: 0.5 };
  return { max: 10, takeAway: 0.7 };
}

export function generate(seed: number, difficulty: number): SumPuzzle {
  const rng = makeRng(seed);
  const { max, takeAway } = rules(Math.min(10, Math.max(1, difficulty)));
  const colors = rng.shuffle(DOT_COLORS);
  const d = Math.min(10, Math.max(1, difficulty));
  // One theme for the whole puzzle, like one page of the book.
  const pics = SUM_THEMES[rng.pick(Object.keys(SUM_THEMES))];
  const rounds: SumRound[] = [];
  for (let i = 0; i < 5; i++) {
    const op: Op = rng.chance(takeAway) ? "-" : "+";
    let a: number, b: number, answer: number;
    if (op === "+") {
      answer = rng.int(2, max);
      a = rng.int(1, answer - 1);
      b = answer - a;
    } else {
      a = rng.int(2, max);
      b = rng.int(1, a - 1);
      answer = a - b;
    }
    const wrong = new Set<number>();
    while (wrong.size < 3) {
      const n = answer + rng.int(-3, 3);
      if (n !== answer && n >= 0 && n <= max + 2) wrong.add(n);
    }
    // Levels 1-7: pictures. Levels 8-10: dots, and some sums with numbers only.
    const look = d <= 7 ? { pic: pics[i % pics.length] } : i % 2 === 0 ? { bare: true } : {};
    rounds.push({ op, a, b, answer, choices: rng.shuffle([answer, ...wrong]), color: colors[i % colors.length], ...look });
  }
  return { rounds };
}
