import { describe, expect, it } from "vitest";
import { makeRng } from "../shared/random";
import { choicesFor, clockLevel, fmt, hourAngle, minuteAngle, mistakes, words } from "./clock-match/time";
import { generate as match } from "./clock-match/generator";
import { generate as setGen, moveMinute } from "./set-clock/generator";

const SEEDS = Array.from({ length: 150 }, (_, i) => i + 1);
const LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

describe("clock time maths", () => {
  it("writes times and words", () => {
    expect(fmt({ h: 3, m: 5 })).toBe("3:05");
    expect(words({ h: 3, m: 0 })).toBe("3 o'clock");
    expect(words({ h: 3, m: 30 })).toBe("half past 3");
    expect(words({ h: 3, m: 15 })).toBe("quarter past 3");
    expect(words({ h: 3, m: 45 })).toBe("quarter to 4");
    expect(words({ h: 12, m: 45 })).toBe("quarter to 1");
    expect(words({ h: 3, m: 25 })).toBe("25 minutes past 3");
    expect(words({ h: 3, m: 40 })).toBe("20 minutes to 4");
  });
  it("the hour hand moves with the minutes", () => {
    expect(hourAngle({ h: 3, m: 0 })).toBe(90);
    expect(hourAngle({ h: 3, m: 30 })).toBe(105);
    expect(hourAngle({ h: 12, m: 0 })).toBe(0);
    expect(minuteAngle({ h: 3, m: 45 })).toBe(270);
  });
  it("wrong times are real mistakes", () => {
    const m = mistakes({ h: 3, m: 30 }, 5).map(fmt);
    expect(m).toContain("6:15"); // hands swapped
    expect(m).toContain("4:30"); // hour read at the nearest number
    expect(m).toContain("2:30"); // one hour off
    expect(mistakes({ h: 3, m: 30 }, 8).map(fmt)).toContain("3:06"); // minutes read as the number
  });
  it("levels follow the teaching order", () => {
    expect(clockLevel(1).minutes).toEqual([0]);
    expect(new Set(clockLevel(3).minutes)).toEqual(new Set([0, 30]));
    expect(new Set(clockLevel(5).minutes)).toEqual(new Set([0, 15, 30, 45]));
    expect(clockLevel(8).minutes).toHaveLength(12);
    expect(clockLevel(9).ring).toBe("off");
  });
});

describe("Clock Match", () => {
  it("each round has the right time once, in different choices", () => {
    for (const s of SEEDS) for (const d of LEVELS) {
      const p = match(s, d);
      expect(p.rounds).toHaveLength(6);
      expect(new Set(p.rounds.map((r) => fmt(r.time))).size).toBe(6);
      p.rounds.forEach((r, i) => {
        expect(r.ask).toBe(i % 2 === 0 ? "toDigital" : "toAnalog");
        const f = r.choices.map(fmt);
        expect(f.filter((x) => x === fmt(r.time))).toHaveLength(1);
        expect(new Set(f).size).toBe(f.length);
        expect(f).toHaveLength(d <= 4 ? 3 : 4);
        for (const c of r.choices) {
          expect(c.h).toBeGreaterThanOrEqual(1);
          expect(c.h).toBeLessThanOrEqual(12);
          expect(c.m).toBeGreaterThanOrEqual(0);
          expect(c.m).toBeLessThan(60);
        }
        expect(clockLevel(d).minutes).toContain(r.time.m);
      });
    }
  });
  it("always finds enough choices", () => {
    for (const s of SEEDS) for (let h = 1; h <= 12; h++) {
      expect(choicesFor(makeRng(s), { h, m: 0 }, clockLevel(1), 1)).toHaveLength(3);
    }
  });
});

describe("Set the Clock", () => {
  it("gives 4 new times, never 12:00", () => {
    for (const s of SEEDS) for (const d of LEVELS) {
      const p = setGen(s, d);
      expect(p.times).toHaveLength(4);
      expect(p.times.map(fmt)).not.toContain("12:00");
      expect(new Set(p.times.map(fmt)).size).toBe(4);
    }
  });
  it("the hour changes when the minute hand goes past 12", () => {
    expect(moveMinute({ h: 3, m: 55 }, 0)).toEqual({ h: 4, m: 0 });
    expect(moveMinute({ h: 12, m: 50 }, 5)).toEqual({ h: 1, m: 5 });
    expect(moveMinute({ h: 1, m: 5 }, 55)).toEqual({ h: 12, m: 55 });
    expect(moveMinute({ h: 3, m: 20 }, 30)).toEqual({ h: 3, m: 30 });
  });
});
