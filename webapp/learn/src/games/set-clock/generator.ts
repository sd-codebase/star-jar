import { makeRng } from "../../shared/random";
import { clockLevel, fmt, pickTime, type ClockLevel, type Time } from "../clock-match/time";

export type SetPuzzle = { times: Time[]; level: ClockLevel };

/** 4 times to set. Never 12:00, because every clock starts there. */
export function generate(seed: number, difficulty: number): SetPuzzle {
  const rng = makeRng(seed);
  const level = clockLevel(difficulty);
  const seen = new Set<string>(["12:00"]);
  const times: Time[] = [];
  for (let k = 0; times.length < 4 && k < 200; k++) {
    const t = pickTime(rng, level);
    if (!seen.has(fmt(t))) {
      seen.add(fmt(t));
      times.push(t);
    }
  }
  return { times, level };
}

/** Move the minute hand to m. Going past 12 changes the hour, like a real clock. */
export function moveMinute(t: Time, m: number): Time {
  let h = t.h;
  if (t.m >= 45 && m < 15) h = (h % 12) + 1;
  else if (t.m < 15 && m >= 45) h = h === 1 ? 12 : h - 1;
  return { h, m };
}
