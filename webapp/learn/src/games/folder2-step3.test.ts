import { describe, expect, it } from "vitest";
import { generate as blend } from "./blend-start/generator";
import { generate as fam } from "./word-families/generator";
import { BLENDS, FAMILIES } from "../data/blends";
import { hasPic, picLabel } from "../art/Pic";

const levels = Array.from({ length: 10 }, (_, i) => i + 1);
const seeds = Array.from({ length: 40 }, (_, i) => i * 3313 + 1);

describe("Blend Start", () => {
  it("every word has a picture and starts with its blend", () => {
    for (const b of BLENDS) for (const w of b.words) {
      expect(hasPic(w), w).toBe(true);
      expect(picLabel(w).startsWith(b.blend), `${w} starts with ${b.blend}`).toBe(true);
    }
  });
  it("only the right blend fits the word", () => {
    for (const d of levels) for (const s of seeds) {
      const { rounds } = blend(s, d);
      expect(rounds).toHaveLength(6);
      for (const r of rounds) {
        expect(r.choices.filter((c) => r.word.startsWith(c))).toEqual([r.blend]);
        expect(new Set(r.choices).size).toBe(r.choices.length);
        expect(r.choices).toHaveLength(d <= 3 ? 2 : d <= 7 ? 3 : 4);
      }
    }
  });
});

describe("Word Families", () => {
  it("every word has a picture and ends with its family", () => {
    for (const f of FAMILIES) {
      expect(f.words.length).toBeGreaterThanOrEqual(3);
      for (const w of f.words) {
        expect(hasPic(w), w).toBe(true);
        expect(picLabel(w).endsWith(f.ending), `${w} ends with ${f.ending}`).toBe(true);
      }
    }
  });
  it("each picture belongs to one house on screen, and houses differ", () => {
    for (const d of levels) for (const s of seeds) for (const r of fam(s, d).rounds) {
      expect(new Set(r.endings).size).toBe(r.endings.length);
      expect(r.endings).toHaveLength(d >= 8 ? 3 : 2);
      for (const p of r.pics) {
        expect(r.endings.filter((e) => picLabel(p.id).endsWith(e))).toEqual([p.ending]);
      }
    }
  });
});
