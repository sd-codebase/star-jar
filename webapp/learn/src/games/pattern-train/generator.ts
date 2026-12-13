import { makeRng } from "../../shared/random";

/** A thing on a train car: "c:red" (a coloured ball), "s:star" (a shape), or "p:apple" (a picture). */
export type Token = string;
export type PatternRound = { cars: Token[]; gap: number; choices: Token[]; rule: string };
export type PatternPuzzle = { rounds: PatternRound[] };

export const COLOURS = ["red", "blue", "yellow", "green", "purple", "orange"];
export const SHAPES = ["circle", "square", "triangle", "star", "heart", "diamond"];
/** Pictures for patterns. All are emojis from 2020 or older. */
// heart, smile, bow and cherry are the beads on the 100 Bracelets pages.
export const PATTERN_PICS = ["apple", "banana", "strawberry", "duck", "fish", "star", "flower", "car", "ball", "balloon", "bee", "butterfly", "heart", "smile", "bow", "cherry"];

const UNITS: Record<string, number[]> = { AB: [0, 1], AAB: [0, 0, 1], ABB: [0, 1, 1], ABC: [0, 1, 2], AABB: [0, 0, 1, 1] };

/**
 * 5 rounds. From "Patterns.pdf" and "Math Fun With Abby.pdf" (what comes next).
 * Level 1-3: AB with colours. The last car is empty.
 * Level 4-7: AB, AAB and ABB with shapes or pictures.
 * Level 8-10: ABC and AABB with anything. The empty car can be in the middle.
 */
export function generate(seed: number, difficulty: number): PatternPuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const rounds = Array.from({ length: 5 }, (): PatternRound => {
    const rule = d <= 3 ? "AB" : d <= 7 ? rng.pick(["AB", "AAB", "ABB"]) : rng.pick(["ABC", "AABB", "AAB"]);
    const kind = d <= 3 ? "c" : rng.pick(d <= 7 ? ["s", "p"] : ["c", "s", "p"]);
    const pool = kind === "c" ? COLOURS : kind === "s" ? SHAPES : PATTERN_PICS;
    const picks = rng.sample(pool, 4).map((x) => `${kind}:${x}`);
    const unit = UNITS[rule];
    const len = Math.max(6, unit.length * 2 + 2);
    const cars = Array.from({ length: len }, (_, i) => picks[unit[i % unit.length]]);
    // The empty car comes after at least one full turn of the pattern.
    const gap = d <= 7 ? len - 1 : rng.int(unit.length, len - 1);
    const used = [...new Set(unit.map((u) => picks[u]))];
    const extra = picks.find((p) => !used.includes(p))!;
    const choices = rng.shuffle([...new Set([cars[gap], ...used, extra])]).slice(0, 3);
    if (!choices.includes(cars[gap])) choices[0] = cars[gap];
    return { cars, gap, choices: rng.shuffle(choices), rule };
  });
  return { rounds };
}
