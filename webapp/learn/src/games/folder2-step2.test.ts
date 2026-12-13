import { describe, expect, it } from "vitest";
import { generate as gap } from "./vowel-gap/generator";
import { generate as hunt } from "./vowel-hunt/generator";
import { VOWEL_WORDS, VOWELS, gapAt } from "../data/vowel-words";
import { hasPic, picLabel } from "../art/Pic";

const levels = Array.from({ length: 10 }, (_, i) => i + 1);
const seeds = Array.from({ length: 40 }, (_, i) => i * 4241 + 9);

describe("Vowel Gap", () => {
  it("every word has a picture, its label is the word, and it has a vowel", () => {
    const all = [...VOWEL_WORDS.short, ...VOWEL_WORDS.medium, ...VOWEL_WORDS.long];
    expect(new Set(all).size).toBe(all.length);
    for (const w of all) {
      expect(hasPic(w), w).toBe(true);
      expect(picLabel(w), w).toBe(w);
      expect(gapAt(w), w).toBeGreaterThanOrEqual(0);
    }
    for (const w of VOWEL_WORDS.short) expect(w).toHaveLength(3);
    for (const w of VOWEL_WORDS.medium) expect(w).toHaveLength(4);
    for (const w of VOWEL_WORDS.long) expect(w.length).toBeGreaterThanOrEqual(5);
  });
  it("the answer is the vowel in the gap", () => {
    for (const d of levels) for (const s of seeds) for (const r of gap(s, d).rounds) {
      expect(VOWELS).toContain(r.answer);
      expect(r.word[r.gap]).toBe(r.answer);
    }
  });
});

describe("Vowel Hunt", () => {
  it("targets are vowels, other tiles are not, and no I or l", () => {
    for (const d of levels) for (const s of seeds) for (const r of hunt(s, d).rounds) {
      expect(r.tiles.filter((t) => t.target)).toHaveLength(r.targets);
      for (const t of r.tiles) {
        expect(VOWELS.includes(t.char.toLowerCase())).toBe(t.target);
        expect(["I", "l", "y", "Y"]).not.toContain(t.char);
      }
    }
  });
});
