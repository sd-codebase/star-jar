import { describe, expect, it } from "vitest";
import { generate as bigSmall } from "./big-small/generator";
import { generate as pickSmall } from "./pick-small/generator";
import { generate as hunt } from "./letter-hunt/generator";
import { generate as whoSays } from "./who-says/generator";
import { generate as sight } from "./sight-words/generator";
import { SIGHT_WORD_PICS, SIGHT_WORD_SETS } from "../data/sight-words";

const levels = Array.from({ length: 10 }, (_, i) => i + 1);
const seeds = Array.from({ length: 40 }, (_, i) => i * 7919 + 1);

describe("step 2 games", () => {
  it("the same seed gives the same puzzle", () => {
    for (const g of [bigSmall, pickSmall, hunt, whoSays, sight]) expect(g(42, 5)).toEqual(g(42, 5));
  });

  it("Big and Small: 2 rounds, no letter twice, small letters are the same set", () => {
    for (const d of levels) for (const s of seeds) {
      const p = bigSmall(s, d);
      expect(p.rounds).toHaveLength(2);
      const all = p.rounds.flatMap((r) => r.letters);
      expect(new Set(all).size).toBe(all.length);
      for (const r of p.rounds) {
        expect(r.letters).toHaveLength(d <= 3 ? 3 : d <= 7 ? 4 : 5);
        expect([...r.smallOrder].sort()).toEqual([...r.letters].sort());
      }
    }
  });

  it("Pick the Small Letter: the answer is in the choices once, no I with l", () => {
    for (const d of levels) for (const s of seeds) {
      for (const r of pickSmall(s, d).rounds) {
        expect(r.answer).toBe(r.big.toLowerCase());
        expect(r.choices.filter((c) => c === r.answer)).toHaveLength(1);
        expect(new Set(r.choices).size).toBe(r.choices.length);
        expect(r.choices).toHaveLength(d <= 4 ? 3 : 4);
        if (r.answer === "i") expect(r.choices).not.toContain("l");
        if (r.answer === "l") expect(r.choices).not.toContain("i");
      }
    }
  });

  it("Letter Hunt: the right number of targets, and no wrong tile is the letter", () => {
    for (const d of levels) for (const s of seeds) {
      const p = hunt(s, d);
      for (const r of p.rounds) {
        const t = r.tiles.filter((x) => x.target);
        expect(t).toHaveLength(r.targets);
        for (const x of t) expect(x.char.toUpperCase()).toBe(r.letter);
        for (const x of r.tiles.filter((y) => !y.target)) expect(x.char.toUpperCase()).not.toBe(r.letter);
        if (!p.bothCases) for (const x of r.tiles) expect(x.char).toBe(x.char.toUpperCase());
        // Big I and small l look the same. They never share a round.
        const chars = r.tiles.map((x) => x.char);
        expect(chars.includes("I") && chars.includes("l")).toBe(false);
      }
    }
  });

  it("Who Says That?: the answer is a choice, choices are all different", () => {
    for (const d of levels) for (const s of seeds) {
      const p = whoSays(s, d);
      expect(p.rounds).toHaveLength(5);
      for (const r of p.rounds) {
        expect(r.choices).toContain(r.answer.pic);
        expect(new Set(r.choices).size).toBe(r.choices.length);
      }
    }
  });

  it("Sight Words: the answer is a picture word and a choice once", () => {
    for (const d of levels) for (const s of seeds) {
      const p = sight(s, d);
      expect(p.rounds).toHaveLength(6);
      for (const r of p.rounds) {
        expect(SIGHT_WORD_PICS[r.word]).toBe(r.pic);
        expect(r.choices.filter((c) => c === r.word)).toHaveLength(1);
        expect(new Set(r.choices).size).toBe(r.choices.length);
        expect(r.choices).toHaveLength(d <= 3 ? 3 : 4);
        if (d <= 3) for (const c of r.choices) if (c !== r.word) expect(SIGHT_WORD_SETS[0]).toContain(c);
      }
    }
  });
});
