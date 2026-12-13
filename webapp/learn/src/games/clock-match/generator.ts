import { makeRng } from "../../shared/random";
import { choicesFor, clockLevel, fmt, pickTime, type ClockLevel, type Time } from "./time";

/** "toDigital": see hands, tap the digital time. "toAnalog": see a digital time, tap the clock. */
export type MatchRound = { time: Time; ask: "toDigital" | "toAnalog"; choices: Time[] };
export type MatchPuzzle = { rounds: MatchRound[]; level: ClockLevel };

/** 6 rounds that take turns: hands to digital, then digital to hands. Every round has a new time. */
export function generate(seed: number, difficulty: number): MatchPuzzle {
  const rng = makeRng(seed);
  const level = clockLevel(difficulty);
  const used = new Set<string>();
  const rounds: MatchRound[] = [];
  for (let i = 0; i < 6; i++) {
    let t = pickTime(rng, level);
    for (let k = 0; k < 30 && used.has(fmt(t)); k++) t = pickTime(rng, level);
    used.add(fmt(t));
    rounds.push({ time: t, ask: i % 2 === 0 ? "toDigital" : "toAnalog", choices: choicesFor(rng, t, level, difficulty) });
  }
  return { rounds, level };
}
