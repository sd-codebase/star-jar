import type { Rng } from "../../shared/random";

/** A time on a 12-hour clock. h is 1-12. m is 0-59. No AM or PM. */
export type Time = { h: number; m: number };

/** "3:30", "12:05". */
export const fmt = (t: Time) => `${t.h}:${String(t.m).padStart(2, "0")}`;

/** The time in words, like the books: "3 o'clock", "half past 3", "quarter to 4", "25 minutes past 3". */
export function words(t: Time): string {
  const next = (t.h % 12) + 1;
  if (t.m === 0) return `${t.h} o'clock`;
  if (t.m === 30) return `half past ${t.h}`;
  if (t.m === 15) return `quarter past ${t.h}`;
  if (t.m === 45) return `quarter to ${next}`;
  if (t.m < 30) return `${t.m} ${t.m === 1 ? "minute" : "minutes"} past ${t.h}`;
  const to = 60 - t.m;
  return `${to} ${to === 1 ? "minute" : "minutes"} to ${next}`;
}

/** Hand angles in degrees from 12, going clockwise. The hour hand moves with the minutes, like a real clock. */
export const hourAngle = (t: Time) => ((t.h % 12) * 30 + t.m * 0.5) % 360;
export const minuteAngle = (t: Time) => t.m * 6;

export const same = (a: Time, b: Time) => a.h === b.h && a.m === b.m;
const wrapH = (h: number) => ((((h - 1) % 12) + 12) % 12) + 1;

/** What a level asks for, and how much help it shows. */
export type ClockLevel = {
  /** Minutes this level uses. */
  minutes: number[];
  /** The 5, 10, 15 ring round the clock: on, faint, or gone. */
  ring: "on" | "faint" | "off";
  /** Show "half past 3" under the digital time. */
  words: boolean;
  choices: number;
  /** Set the Clock: the minute hand moves in steps of this many minutes. */
  snap: number;
};

/**
 * The order teachers use. Level 1-2: o'clock. 3-4: half past. 5-6: quarter past and quarter to.
 * 7-10: any 5 minutes. The help fades as the levels go up.
 */
export function clockLevel(difficulty: number): ClockLevel {
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const fives = Array.from({ length: 12 }, (_, i) => i * 5);
  const minutes = d <= 2 ? [0] : d <= 4 ? [30, 30, 0] : d <= 6 ? [15, 45, 15, 45, 0, 30] : fives;
  return {
    minutes,
    ring: d <= 6 ? "on" : d <= 8 ? "faint" : "off",
    words: d <= 6,
    choices: d <= 4 ? 3 : 4,
    snap: d <= 4 ? 30 : 5,
  };
}

/** A time for this level. */
export function pickTime(rng: Rng, lv: ClockLevel): Time {
  return { h: rng.int(1, 12), m: rng.pick(lv.minutes) };
}

/**
 * Wrong times that are real mistakes children make. For 3:30:
 * hands swapped (6:15), hour read at the nearest number (4:30), one hour off (2:30),
 * and from level 7 the minutes read as the number pointed at (3:06).
 */
export function mistakes(t: Time, difficulty: number): Time[] {
  const out: Time[] = [];
  // Hands swapped: the minute hand's number becomes the hour. The hour hand's number becomes the minutes.
  out.push({ h: t.m === 0 ? 12 : t.m / 5, m: (t.h % 12) * 5 });
  // Hour read at the nearest number. After half past, the hour hand is nearer the next number.
  out.push({ h: t.m >= 30 ? wrapH(t.h + 1) : wrapH(t.h - 1), m: t.m });
  out.push({ h: wrapH(t.h + (t.m >= 30 ? -1 : 1)), m: t.m });
  if (difficulty >= 7 && t.m > 0) out.push({ h: t.h, m: t.m / 5 });
  return out.filter((w) => Number.isInteger(w.h) && !same(w, t));
}

/** The right time and n-1 wrong ones, mixed up. Mistake times come first. Then other times from the level. */
export function choicesFor(rng: Rng, t: Time, lv: ClockLevel, difficulty: number): Time[] {
  const pool = [...rng.shuffle(mistakes(t, difficulty))];
  for (let i = 0; i < 40; i++) pool.push(pickTime(rng, lv));
  const out: Time[] = [t];
  for (const w of pool) {
    if (out.length >= lv.choices) break;
    if (!out.some((o) => fmt(o) === fmt(w))) out.push(w);
  }
  // Fallback: plain one-hour steps, so we always have enough.
  for (let k = 2; out.length < lv.choices; k++) {
    const w = { h: wrapH(t.h + k), m: t.m };
    if (!out.some((o) => fmt(o) === fmt(w))) out.push(w);
  }
  return rng.shuffle(out);
}
