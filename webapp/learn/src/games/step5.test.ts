import { hasPic } from "../art/Pic";
import { describe, expect, it } from "vitest";
import { generate as pairs } from "./word-pairs/generator";
import { generate as colour } from "./colour-letter/generator";
import { SIGHT_WORD_PICS, SIGHT_WORDS } from "../data/sight-words";

const levels = Array.from({ length: 10 }, (_, i) => i + 1);
const seeds = Array.from({ length: 40 }, (_, i) => i * 7727 + 11);

describe("step 5 games", () => {
  it("the same seed gives the same puzzle", () => {
    for (const g of [pairs, colour]) expect(g(42, 6)).toEqual(g(42, 6));
  });

  it("Word Pairs: each word is on exactly 2 cards, pictures only up to level 6", () => {
    for (const d of levels) for (const s of seeds) {
      const p = pairs(s, d);
      expect(p.cards).toHaveLength(p.pairs * 2);
      const words = new Set(p.cards.map((c) => c.word));
      expect(words.size).toBe(p.pairs);
      for (const w of words) {
        const two = p.cards.filter((c) => c.word === w);
        expect(two).toHaveLength(2);
        if (d <= 6 && two[0].face === "same") {
          // A picture pack: the same picture on both cards.
          expect(two.map((c) => c.face)).toEqual(["same", "same"]);
          expect(hasPic(w), w).toBe(true);
        } else if (d <= 6) {
          expect(two.map((c) => c.face).sort()).toEqual(["pic", "word"]);
          expect(SIGHT_WORD_PICS[w]).toBeDefined();
        } else {
          expect(two.every((c) => c.face === "word")).toBe(true);
          expect(SIGHT_WORDS).toContain(w);
        }
      }
    }
  });

  it("Colour the Letter: every paint is used, free levels have no set colours", () => {
    for (const d of levels) for (const s of seeds) {
      const p = colour(s, d);
      expect(p.rounds).toHaveLength(2);
      for (const r of p.rounds) {
        expect(r.letter).not.toBe("I");
        if (p.free) expect(r.parts.every((x) => x.color === null)).toBe(true);
        else {
          const used = new Set(r.parts.map((x) => x.color));
          for (const c of p.paints) expect(used).toContain(c);
          for (const x of r.parts) expect(p.paints).toContain(x.color);
        }
      }
    }
  });
});
