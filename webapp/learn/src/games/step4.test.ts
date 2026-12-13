import { describe, expect, it } from "vitest";
import { generate as puzzle } from "./letter-puzzle/generator";
import { generate as starts } from "./starts-with/generator";
import { generate as path } from "./abc-path/generator";
import { generate as styles } from "./letter-styles/generator";
import { generate as cards } from "./abc-cards/generator";
import { ALPHABET, LETTER_WORDS, EASY_WORDS } from "../data/alphabet";
import { hasPic } from "../art/Pic";

const levels = Array.from({ length: 10 }, (_, i) => i + 1);
const seeds = Array.from({ length: 40 }, (_, i) => i * 104729 + 3);

describe("step 4 games", () => {
  it("the same seed gives the same puzzle", () => {
    for (const g of [puzzle, starts, path, styles, cards]) expect(g(42, 6)).toEqual(g(42, 6));
  });

  it("easy words are all real pictures in the letter lists", () => {
    const all = Object.values(LETTER_WORDS).flat();
    for (const w of EASY_WORDS) {
      expect(all, w).toContain(w);
      expect(hasPic(w), w).toBe(true);
    }
  });

  it("Letter Puzzle: no letter twice, pieces match the cards", () => {
    for (const d of levels) for (const s of seeds) {
      const p = puzzle(s, d);
      const all = p.rounds.flatMap((r) => r.letters);
      expect(new Set(all).size).toBe(all.length);
      for (const r of p.rounds) expect([...r.pieceOrder].sort()).toEqual([...r.letters].sort());
      for (const l of all) expect(hasPic(p.pics[l])).toBe(true);
    }
  });

  it("Starts With: targets start with the letter, others do not", () => {
    for (const d of levels) for (const s of seeds) {
      for (const r of starts(s, d).rounds) {
        expect(r.targets.length).toBeGreaterThanOrEqual(2);
        for (const t of r.targets) expect(LETTER_WORDS[r.letter]).toContain(t);
        for (const x of r.pics.filter((p) => !r.targets.includes(p))) expect(LETTER_WORDS[r.letter]).not.toContain(x);
        expect(new Set(r.pics).size).toBe(r.pics.length);
      }
    }
  });

  it("ABC Path: each answer is the next letter, and it is a choice once", () => {
    for (const d of levels) for (const s of seeds) {
      const p = path(s, d);
      let i = ALPHABET.indexOf(p.start);
      for (const st of p.steps) {
        i += 1;
        expect(st.answer).toBe(ALPHABET[i]);
        expect(st.choices.filter((c) => c === st.answer)).toHaveLength(1);
        expect(new Set(st.choices).size).toBe(st.choices.length);
        // The letter before is already on the path. It is never a choice.
        expect(st.choices).not.toContain(ALPHABET[i - 1]);
      }
      expect(i).toBeLessThan(26);
    }
  });

  it("Same Letter, New Look: right count, wrong tiles are other letters, targets have different styles", () => {
    for (const d of levels) for (const s of seeds) {
      for (const r of styles(s, d).rounds) {
        const t = r.tiles.filter((x) => x.target);
        expect(t).toHaveLength(r.targets);
        for (const x of t) expect(x.char.toUpperCase()).toBe(r.letter);
        for (const x of r.tiles.filter((y) => !y.target)) expect(x.char.toUpperCase()).not.toBe(r.letter);
        expect(new Set(t.map((x) => x.style)).size).toBe(t.length);
      }
    }
  });

  it("ABC Cards: levels 1-5 cover A to Z once", () => {
    const all = [1, 2, 3, 4, 5].flatMap((d) => cards(1, d).letters);
    expect(all.join("")).toBe(ALPHABET.join(""));
    for (const d of [6, 7, 8, 9, 10]) expect(cards(9, d).letters).toHaveLength(6);
  });
});
