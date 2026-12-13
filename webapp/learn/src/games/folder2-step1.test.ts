import { describe, expect, it } from "vitest";
import { generate as opp } from "./opposites/generator";
import { generate as rhyme, endingOf } from "./rhyme-time/generator";
import { OPPOSITES } from "../data/opposites";
import { RHYMES } from "../data/rhymes";
import { hasPic, picLabel } from "../art/Pic";

const levels = Array.from({ length: 10 }, (_, i) => i + 1);
const seeds = Array.from({ length: 40 }, (_, i) => i * 9973 + 7);
const oppOf = (w: string) => OPPOSITES.find((p) => p.a === w || p.b === w)!;

describe("Opposites", () => {
  it("every word has a picture and appears once", () => {
    const all = OPPOSITES.flatMap((p) => [p.a, p.b]);
    expect(new Set(all).size).toBe(all.length);
    for (const w of all) expect(hasPic(w), w).toBe(true);
  });
  it("the answer is the opposite, and no wrong choice is in the same group", () => {
    for (const d of levels) for (const s of seeds) {
      const p = opp(s, d);
      expect(p.rounds).toHaveLength(5);
      for (const r of p.rounds) {
        const pair = oppOf(r.prompt);
        expect([pair.a, pair.b].sort()).toEqual([r.prompt, r.answer].sort());
        expect(r.choices.filter((c) => c === r.answer)).toHaveLength(1);
        expect(r.choices).not.toContain(r.prompt);
        expect(new Set(r.choices).size).toBe(r.choices.length);
        for (const c of r.choices) if (c !== r.answer) expect(oppOf(c).group).not.toBe(pair.group);
        if (d <= 3) expect(pair.easy).toBe(true);
      }
    }
  });
});

describe("Rhyme Time", () => {
  it("every word has a picture, its label ends with the ending, and no word is in two groups", () => {
    const all = RHYMES.flatMap((g) => g.words);
    expect(new Set(all).size).toBe(all.length);
    for (const g of RHYMES) for (const w of g.words) {
      expect(hasPic(w), w).toBe(true);
      expect(picLabel(w).endsWith(g.ending), `${w} ends with ${g.ending}`).toBe(true);
    }
  });
  it("the answer rhymes, and no wrong choice does", () => {
    for (const d of levels) for (const s of seeds) {
      const p = rhyme(s, d);
      for (const r of p.rounds) {
        expect(endingOf(r.answer)).toBe(endingOf(r.prompt));
        expect(r.answer).not.toBe(r.prompt);
        expect(r.choices.filter((c) => endingOf(c) === r.ending)).toEqual([r.answer]);
        expect(r.choices).toHaveLength(d <= 3 ? 3 : 4);
      }
      expect(p.showEnding).toBe(d <= 7);
    }
  });
});
