import { describe, expect, it } from "vitest";
import { hasPic } from "../art/Pic";
import { ROUTINES, STORIES, MONTHS, DAYS } from "../data/orders";
import { generate as fnl } from "./first-next-last/generator";
import { generate as story } from "./story-order/generator";
import { generate as dm } from "./days-months/generator";
import { generate as abc } from "./abc-order/generator";
import { picLabel } from "../art/Pic";

describe("order lists", () => {
  it("routine and month pictures exist", () => {
    for (const r of ROUTINES) for (const s of r.steps) expect(hasPic(s.pic), s.pic).toBe(true);
    for (const m of MONTHS) expect(hasPic(m.pic), m.pic).toBe(true);
  });
  it("routine steps look different, so the order is fair", () => {
    for (const r of ROUTINES) {
      expect(new Set(r.steps.map((s) => s.pic)).size, r.name).toBe(r.steps.length);
      expect(r.steps.length).toBeGreaterThanOrEqual(4);
    }
  });
  it("every story has 6 steps with different pictures", () => {
    for (const s of STORIES) {
      expect(s.steps.length, s.name).toBe(6);
      expect(new Set(s.steps.map((x) => x.pic)).size, s.name).toBe(6);
      expect(hasPic(s.pic), s.pic).toBe(true);
      for (const x of s.steps) expect(hasPic(x.pic), x.pic).toBe(true);
      for (const x of s.steps) expect(x.words.split(" ").length, x.words).toBeLessThanOrEqual(5);
    }
  });
  it("has 7 days and 12 months", () => {
    expect(DAYS.length).toBe(7);
    expect(MONTHS.length).toBe(12);
  });
});

describe("order rounds", () => {
  it("first, next, last keeps the right order and the right size", () => {
    for (let d = 1; d <= 10; d++)
      for (let s = 1; s <= 20; s++)
        for (const r of fnl(s, d).rounds) {
          const full = ROUTINES.find((x) => x.name === r.name)!.steps;
          const idx = r.steps.map((x) => full.indexOf(x));
          expect(idx).toEqual([...idx].sort((a, b) => a - b));
          expect(idx[0]).toBe(0);
          expect(idx[idx.length - 1]).toBe(full.length - 1);
          expect(r.steps.length).toBe(Math.min(d <= 3 ? 3 : d <= 7 ? 4 : 6, full.length));
        }
  });
  it("story order keeps the story order", () => {
    for (let d = 1; d <= 10; d++)
      for (let s = 1; s <= 20; s++)
        for (const r of story(s, d).rounds) {
          const full = STORIES.find((x) => x.name === r.name)!.steps;
          const idx = r.steps.map((x) => full.indexOf(x));
          expect(idx).toEqual([...idx].sort((a, b) => a - b));
          expect(r.steps.length).toBe(d <= 3 ? 3 : d <= 7 ? 4 : 6);
        }
  });
  it("days and months run in order, round the end of the list", () => {
    const days = DAYS.map((x) => x.name), months = MONTHS.map((x) => x.name);
    for (let d = 1; d <= 10; d++)
      for (let s = 1; s <= 20; s++)
        for (const r of dm(s, d).rounds) {
          const list = r.kind === "days" ? days : months;
          const start = list.indexOf(r.names[0]);
          r.names.forEach((n, i) => expect(n).toBe(list[(start + i) % list.length]));
        }
  });
  it("abc words have different first letters and are in ABC order", () => {
    for (let d = 1; d <= 10; d++)
      for (let s = 1; s <= 20; s++)
        for (const words of abc(s, d).rounds) {
          const firsts = words.map((w) => picLabel(w)[0].toUpperCase());
          expect(new Set(firsts).size).toBe(words.length);
          expect(firsts).toEqual([...firsts].sort());
        }
  });
});
