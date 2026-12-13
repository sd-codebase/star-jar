import { makeRng } from "../../shared/random";
import { DAYS, MONTHS } from "../../data/orders";

export type DMRound = { kind: "days" | "months"; names: string[] };

/**
 * Days and Months. 3 rounds. Tap them in order.
 * Level 1-3: 4 days in a row, from any day. Level 4-7: all 7 days.
 * Level 8-10: 7 days, then 6 months in a row, then 6 more months. The list can go round the end (December, January).
 */
export function generate(seed: number, level: number): { rounds: DMRound[] } {
  const rng = makeRng(seed);
  const run = <T,>(list: T[], n: number) => {
    const start = rng.int(0, list.length - 1);
    return Array.from({ length: n }, (_, i) => list[(start + i) % list.length]);
  };
  const days = (n: number): DMRound => ({ kind: "days", names: n === 7 ? DAYS.map((d) => d.name) : run(DAYS, n).map((d) => d.name) });
  const months = (): DMRound => ({ kind: "months", names: run(MONTHS, 6).map((m) => m.name) });
  if (level <= 3) return { rounds: [days(4), days(4), days(4)] };
  if (level <= 7) return { rounds: [days(5), days(7), days(7)] };
  return { rounds: [days(7), months(), months()] };
}
