import { describe, expect, it } from "vitest";
import { hasPic } from "../art/Pic";
import { CHOICES, SAID, WEIGHTS } from "../data/looks";
import { generate as good } from "./good-choice/generator";
import { generate as who } from "./who-said/generator";
import { generate as where } from "./where-is/generator";
import { generate as size } from "./size-words/generator";
import { generate as heavy } from "./heavy-light/generator";
import { generate as long } from "./how-long/generator";
import { SIDED } from "./how-many-sides/shapes";
import { generate as lr } from "./left-right/generator";
import { generate as see } from "./what-did-you-see/generator";
import { generate as puzzle, PUZZLE_PICS } from "./picture-puzzle/generator";
import { generate as tangle } from "./tangled-lines/generator";
import { generate as sudoku, solve } from "./picture-sudoku/generator";
import { MODELS } from "./shape-builder/models";

const each = (fn: (seed: number, level: number) => void) => {
  for (let d = 1; d <= 10; d++) for (let s = 1; s <= 15; s++) fn(s, d);
};

describe("look and pick lists", () => {
  it("pictures exist", () => {
    for (const s of SAID) expect(hasPic(s.who), s.who).toBe(true);
    for (const w of Object.keys(WEIGHTS)) expect(hasPic(w), w).toBe(true);
    for (const p of PUZZLE_PICS) expect(hasPic(p), p).toBe(true);
  });
  it("good choice has both kinds and short words", () => {
    expect(CHOICES.filter((c) => c.good).length).toBeGreaterThanOrEqual(10);
    expect(CHOICES.filter((c) => !c.good).length).toBeGreaterThanOrEqual(10);
    for (const c of CHOICES) expect(c.words.split(" ").length, c.words).toBeLessThanOrEqual(5);
    for (const c of CHOICES) {
      expect(c.pics.length, c.words).toBeGreaterThanOrEqual(1);
      expect(c.pics.length, c.words).toBeLessThanOrEqual(2);
      for (const id of c.pics) expect(hasPic(id), id).toBe(true);
    }
  });
});

describe("look and pick rounds", () => {
  it("good choice mixes good and not good", () =>
    each((s, d) => {
      const { scenes } = good(s, d);
      expect(scenes.some((x) => x.good) && scenes.some((x) => !x.good)).toBe(true);
    }));
  it("who said: the speaker is a choice, and only once", () =>
    each((s, d) => {
      for (const r of who(s, d).rounds) {
        expect(r.choices.filter((c) => c === r.who).length).toBe(1);
        expect(new Set(r.choices).size).toBe(r.choices.length);
      }
    }));
  it("where is it: the place is a choice", () =>
    each((s, d) => {
      for (const r of where(s, d).rounds) expect(r.choices).toContain(r.place);
    }));
  it("size words: the answer is the biggest or the smallest", () =>
    each((s, d) => {
      for (const r of size(s, d).rounds) {
        const a = r.sizes[r.answer];
        expect(a === Math.max(...r.sizes) || a === Math.min(...r.sizes)).toBe(true);
        expect(r.sizes.length).toBe(d <= 7 ? 2 : 3);
      }
    }));
  it("heavy or light: weights are far enough apart and the answer is right", () =>
    each((s, d) => {
      for (const r of heavy(s, d).rounds) {
        const w = r.things.map((t) => WEIGHTS[t]);
        const want = r.ask.startsWith("heav") ? Math.max(...w) : Math.min(...w);
        expect(WEIGHTS[r.answer]).toBe(want);
        expect(new Set(w).size).toBe(w.length);
      }
    }));
  it("how long: the length is a choice and fits on the ruler", () =>
    each((s, d) => {
      for (const r of long(s, d).rounds) {
        expect(r.choices).toContain(r.length);
        expect(new Set(r.choices).size).toBe(r.choices.length);
        expect(r.start + r.length).toBeLessThanOrEqual(r.max);
      }
    }));
  it("how many sides: every shape has at least 3 corners", () => {
    for (const s of SIDED) expect(s.points.length).toBeGreaterThanOrEqual(3);
  });
  it("left or right: the answer is at the right end", () =>
    each((s, d) => {
      for (const r of lr(s, d).rounds) expect(r.answer).toBe(r.ask === "left" ? 0 : r.things.length - 1);
    }));
  it("what did you see: the answer was there (or was not)", () =>
    each((s, d) => {
      for (const r of see(s, d).rounds) {
        expect(r.choices).toContain(r.answer);
        expect(r.shown.includes(r.answer)).toBe(r.ask === "was");
        const others = r.choices.filter((c) => c !== r.answer);
        for (const o of others) expect(r.shown.includes(o)).toBe(r.ask === "not");
      }
    }));
});

describe("build games", () => {
  it("picture puzzle sizes", () =>
    each((s, d) => {
      for (const r of puzzle(s, d).rounds) expect(r.cols * r.rows).toBe(d <= 2 ? 3 : d <= 7 ? 4 : 9);
    }));
  it("tangled lines: every start has its own goal and none goes straight down", () =>
    each((s, d) => {
      for (const r of tangle(s, d).rounds) {
        expect(new Set(r.to).size).toBe(r.to.length);
        r.to.forEach((t, i) => expect(t).not.toBe(i));
        for (const id of [...r.starts, ...r.goals]) expect(hasPic(id), id).toBe(true);
      }
    }));
  it("picture sudoku: one answer only, with the right number of gaps", () =>
    each((s, d) => {
      for (const r of sudoku(s, d).rounds) {
        const g = r.solution.map((v, i) => (r.blanks.includes(i) ? null : v));
        expect(solve(g, r.size, r.boxes)).toEqual([r.solution]);
        expect(r.blanks.length).toBe(d <= 3 ? 2 : d <= 7 ? 4 : 7);
        for (const p of r.pics) expect(hasPic(p), p).toBe(true);
      }
    }));
  it("shape builder models fit in the box", () => {
    for (const m of MODELS) for (const p of m.parts) expect(p.x + p.w <= 100 && p.y + p.h <= 100, m.name).toBe(true);
  });
});
