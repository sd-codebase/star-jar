import { describe, expect, it } from "vitest";
import { numberWord, nearNumbers } from "../data/numbers";
import { generate as hunt, LOOK_ALIKES } from "./number-hunt/generator";
import { generate as names } from "./number-names/generator";
import { generate as frames } from "./ten-frames/generator";
import { generate as countdown } from "./rocket-countdown/generator";
import { generate as path } from "./number-path/generator";
import { generate as traceNum, COUNT_PICS } from "./trace-number/generator";
import { DIGITS, numberStrokes } from "./trace-number/digits";
import { hasPic } from "../art/Pic";

const SEEDS = Array.from({ length: 120 }, (_, i) => i + 1);
const LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

describe("number words", () => {
  it("says numbers like the flash cards", () => {
    expect(numberWord(0)).toBe("Zero");
    expect(numberWord(7)).toBe("Seven");
    expect(numberWord(14)).toBe("Fourteen");
    expect(numberWord(20)).toBe("Twenty");
    expect(numberWord(43)).toBe("Forty Three");
    expect(numberWord(100)).toBe("One Hundred");
  });
  it("finds close numbers a child mixes up", () => {
    expect(nearNumbers(43)).toContain(34);
    expect(nearNumbers(16)).toContain(19);
    expect(nearNumbers(5)).not.toContain(5);
    expect(nearNumbers(10).every((k) => k >= 0)).toBe(true);
  });
});

describe("Number Hunt", () => {
  it("is the same for the same seed", () => expect(hunt(4, 6)).toEqual(hunt(4, 6)));
  it("has the right number of targets and tiles", () => {
    for (const s of SEEDS) for (const d of LEVELS) {
      const p = hunt(s, d);
      expect(p.rounds).toHaveLength(3);
      for (const r of p.rounds) {
        const want = d <= 3 ? 12 : d <= 7 ? 16 : 20;
        expect(r.tiles).toHaveLength(want);
        expect(r.tiles.filter((t) => t.target)).toHaveLength(r.targets);
        expect(r.tiles.filter((t) => t.char === r.letter).length).toBe(r.targets);
        if (d <= 3) expect(r.tiles.every((t) => Number(t.char) <= 9)).toBe(true);
      }
    }
  });
  it("hard levels show look-alikes", () => {
    const r = hunt(3, 9).rounds[0];
    const alike = LOOK_ALIKES[Number(r.letter)].map(String);
    expect(r.tiles.some((t) => alike.includes(t.char))).toBe(true);
  });
});

describe("Number Names", () => {
  it("has the answer in different choices, in range", () => {
    for (const s of SEEDS) for (const d of LEVELS) {
      const p = names(s, d);
      expect(p.rounds).toHaveLength(5);
      for (const r of p.rounds) {
        expect(r.choices).toContain(r.n);
        expect(new Set(r.choices).size).toBe(r.choices.length);
        expect(r.choices).toHaveLength(d <= 3 ? 3 : 4);
        const [lo, hi] = d <= 3 ? [0, 10] : d <= 7 ? [11, 20] : [21, 100];
        expect(r.n).toBeGreaterThanOrEqual(lo);
        expect(r.n).toBeLessThanOrEqual(hi);
        expect(r.choices.every((k) => k >= 0 && k <= 100)).toBe(true);
        expect(r.ask).toBe(d >= 8 ? "digit" : "word");
      }
    }
  });
});

describe("Ten Frames", () => {
  it("counts fit the frames, choices hold the answer", () => {
    for (const s of SEEDS) for (const d of LEVELS) {
      const p = frames(s, d);
      expect(p.rounds).toHaveLength(4);
      for (const r of p.rounds) {
        expect(r.n).toBeGreaterThanOrEqual(1);
        expect(r.n).toBeLessThanOrEqual(p.frames * 10);
        expect(r.choices).toContain(r.n);
        expect(new Set(r.choices).size).toBe(r.choices.length);
        expect(r.choices.every((k) => k >= 0)).toBe(true);
      }
      if (d <= 3) expect(p.rounds.every((r) => r.mode === "count" && r.n <= 5)).toBe(true);
      if (d >= 8) expect(p.rounds.every((r) => r.n >= 11)).toBe(true);
    }
  });
});

describe("Rocket Countdown", () => {
  it("counts down one at a time, and the sky has the same numbers", () => {
    for (const s of SEEDS) for (const d of LEVELS) {
      for (const r of countdown(s, d).rounds) {
        r.order.forEach((n, i) => i > 0 && expect(n).toBe(r.order[i - 1] - 1));
        expect([...r.spots].sort((a, b) => a - b)).toEqual([...r.order].sort((a, b) => a - b));
        expect(Math.min(...r.order)).toBeGreaterThanOrEqual(1);
        expect(Math.max(...r.order)).toBeLessThanOrEqual(99);
      }
    }
  });
  it("starts at 5 on level 1 and at 20 on level 7", () => {
    expect(countdown(1, 1).rounds[0].order[0]).toBe(5);
    expect(countdown(1, 7).rounds[0].order).toHaveLength(20);
  });
});

describe("Number Path", () => {
  it("each step is the next number, and the choices hold it", () => {
    for (const s of SEEDS) for (const d of LEVELS) {
      const p = path(s, d);
      p.steps.forEach((st, i) => {
        expect(Number(st.answer)).toBe(p.start + (p.back ? -1 : 1) * (i + 1));
        expect(st.choices).toContain(st.answer);
        expect(new Set(st.choices).size).toBe(st.choices.length);
        expect(st.choices).toHaveLength(d <= 2 ? 2 : d <= 8 ? 3 : 4);
        expect(st.choices.every((c) => Number(c) >= 0 && Number(c) <= 100)).toBe(true);
      });
      if (d <= 2) expect(p.start).toBeLessThanOrEqual(1);
    }
  });
});

describe("Trace a Number", () => {
  it("every digit has strokes inside its box", () => {
    for (const d of "0123456789") {
      expect(DIGITS[d].length).toBeGreaterThan(0);
      for (const st of DIGITS[d]) for (const p of st) {
        expect(p.x).toBeGreaterThanOrEqual(0);
        expect(p.x).toBeLessThanOrEqual(60);
        expect(p.y).toBeGreaterThanOrEqual(5);
        expect(p.y).toBeLessThanOrEqual(95);
      }
    }
  });
  it("puts two digits side by side", () => {
    const { strokes, width } = numberStrokes(14);
    expect(width).toBe(120);
    expect(strokes).toHaveLength(DIGITS["1"].length + DIGITS["4"].length);
    expect(Math.min(...strokes[strokes.length - 1].map((p) => p.x))).toBeGreaterThanOrEqual(60);
  });
  it("levels pick the right numbers, and pictures exist", () => {
    for (const s of SEEDS) {
      expect(traceNum(s, 2).numbers.every((n) => n <= 5)).toBe(true);
      expect(traceNum(s, 9).numbers.every((n) => n >= 10 && n <= 20)).toBe(true);
    }
    for (const id of COUNT_PICS) expect(hasPic(id)).toBe(true);
  });
});

describe("Add and Take Away: new parts", () => {
  it("levels 1-7 use pictures, levels 8-10 show some sums with numbers only", async () => {
    const { generate: sums, SUM_PICS } = await import("./add-take/generator");
    for (const id of SUM_PICS) expect(hasPic(id)).toBe(true);
    for (const s of SEEDS) {
      expect(sums(s, 2).rounds.every((r) => r.pic && !r.bare)).toBe(true);
      // Since maths folder 2, levels 4-7 also use theme pictures, up to 10.
      expect(sums(s, 5).rounds.every((r) => r.pic && !r.bare)).toBe(true);
      expect(sums(s, 9).rounds.filter((r) => r.bare)).toHaveLength(3);
    }
  });
});

describe("Number Cards: new spots", () => {
  it("dice only up to 6, and every number has a spot kind", async () => {
    const { generate: cards } = await import("./number-cards/generator");
    const seen = new Set<string>();
    for (const s of SEEDS) for (const d of LEVELS) for (const r of cards(s, d).rounds) {
      for (const n of r.numbers) {
        const k = r.kinds[n];
        seen.add(k);
        if (k === "dice") expect(n).toBeLessThanOrEqual(6);
        if (d <= 3) expect(k).toBe("dots");
        if (d >= 8) expect(["thing", "frame"]).toContain(k);
      }
    }
    expect([...seen].sort()).toEqual(["dice", "domino", "dots", "frame", "thing"]);
  });
});

describe("Count and Tap: up to 20", () => {
  it("levels 8-10 count big groups up to 20", async () => {
    const { generate: count, maxCount } = await import("./count-tap/generator");
    expect(maxCount(10)).toBe(20);
    for (const s of SEEDS) for (const r of count(s, 10, ["a", "b", "c", "d", "e"]).rounds) {
      expect(r.count).toBeGreaterThanOrEqual(12);
      expect(r.count).toBeLessThanOrEqual(20);
    }
  });
});
