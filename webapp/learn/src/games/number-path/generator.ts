import { makeRng } from "../../shared/random";
import type { PathStep } from "../abc-path/PathBoard";

export type NumberPath = { start: number; steps: PathStep[]; back: boolean };

/**
 * The dinosaur walks along stones. Tap the number that comes next.
 * From the number path in "Dinosaur Math Activities.pdf" and "Number Activities.pdf" (Missing Numbers).
 * Level 1-2: start at 0 or 1, 5 steps, 2 choices. Level 3-5: start anywhere up to 20, 6 steps, 3 choices.
 * Level 6-8: up to 100, 7 steps, 3 choices that are close (like 46 and 64). Level 9-10: count back, 8 steps, 4 choices.
 */
export function generate(seed: number, difficulty: number): NumberPath {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const steps = d <= 2 ? 5 : d <= 5 ? 6 : d <= 8 ? 7 : 8;
  const nChoices = d <= 2 ? 2 : d <= 8 ? 3 : 4;
  const back = d >= 9;
  const top = d <= 2 ? 10 : d <= 5 ? 20 : 100;
  const start = d <= 2 ? rng.int(0, 1) : back ? rng.int(steps + 10, top) : rng.int(d <= 5 ? 0 : 20, top - steps);
  const dir = back ? -1 : 1;
  const out: PathStep[] = [];
  for (let i = 1; i <= steps; i++) {
    const n = start + dir * i;
    const prev = n - dir;
    const s = String(n);
    // Close wrong numbers: one past, two past, digits swapped. Never the number just before (it is on the path).
    const near = [n + dir, n + 2 * dir, n - 2 * dir, n + 10, n - 10, s.length === 2 && s[1] !== "0" ? Number(s[1] + s[0]) : -1];
    const pool = [...rng.shuffle(near), ...rng.shuffle(Array.from({ length: 21 }, (_, k) => n - 10 + k))].filter((k) => k >= 0 && k <= 100 && k !== n && k !== prev);
    const wrong = [...new Set(pool)].slice(0, nChoices - 1);
    out.push({ answer: s, choices: rng.shuffle([s, ...wrong.map(String)]) });
  }
  return { start, steps: out, back };
}
