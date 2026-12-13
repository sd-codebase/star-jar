import { describe, expect, it } from "vitest";
import { generate as senses } from "./five-senses/generator";
import { generate as family } from "./my-family/generator";
import { FAMILY, SENSES } from "../data/quiet-book";
import { hasPic } from "../art/Pic";

const levels = Array.from({ length: 10 }, (_, i) => i + 1);
const seeds = Array.from({ length: 30 }, (_, i) => i * 811 + 3);

describe("Five Senses", () => {
  it("every sense and thing has a picture, and no thing is in two senses", () => {
    const all = SENSES.flatMap((s) => s.things);
    expect(new Set(all).size).toBe(all.length);
    for (const s of SENSES) for (const id of [s.pic, ...s.things]) expect(hasPic(id), id).toBe(true);
  });
  it("each thing goes to a sense on screen", () => {
    for (const d of levels) for (const s of seeds) for (const r of senses(s, d).rounds) {
      expect(r.senses).toHaveLength(d <= 3 ? 3 : 5);
      for (const t of r.things) expect(r.senses).toContain(t.sense);
      expect(r.things).toHaveLength(r.senses.length * (d <= 7 ? 1 : 2));
    }
  });
});

describe("My Family", () => {
  it("every person has a picture", () => {
    for (const id of FAMILY) expect(hasPic(id), id).toBe(true);
  });
  it("level sizes", () => {
    for (const s of seeds) {
      expect(family(s, 2).people).toHaveLength(4);
      expect(family(s, 5).people).toHaveLength(6);
      expect(family(s, 9).people).toHaveLength(7);
      expect(family(s, 9).hint).toBe("none");
    }
  });
});

import { generate as numbers, COUNT_THINGS } from "./number-cards/generator";

describe("Number Cards", () => {
  it("numbers are different, in range, and things have pictures", () => {
    for (const id of COUNT_THINGS) expect(hasPic(id), id).toBe(true);
    for (const d of levels) for (const s of seeds) {
      const p = numbers(s, d);
      for (const r of p.rounds) {
        expect(new Set(r.numbers).size).toBe(r.numbers.length);
        for (const n of r.numbers) {
          expect(n).toBeGreaterThanOrEqual(1);
          expect(n).toBeLessThanOrEqual(d <= 3 ? 5 : 10);
        }
      }
      expect(p.showDigit).toBe(d <= 7);
    }
  });
});

import { generate as dress } from "./dress-up/generator";
import { CLOTHES } from "../data/quiet-book";

describe("Dress Up", () => {
  it("every piece of clothing has a picture", () => {
    for (const c of CLOTHES) expect(hasPic(c.id), c.id).toBe(true);
  });
  it("level 1-3 has one of each place, and clothes never repeat", () => {
    for (const d of levels) for (const s of seeds) {
      const p = dress(s, d);
      expect(new Set(p.clothes.map((c) => c.id)).size).toBe(p.clothes.length);
      if (d <= 3) {
        expect(p.kids).toHaveLength(1);
        expect(new Set(p.clothes.map((c) => c.slot)).size).toBe(5);
      } else expect(p.kids).toHaveLength(2);
    }
  });
});
