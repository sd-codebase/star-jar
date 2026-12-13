import { describe, expect, it } from "vitest";
import { generate as dots } from "./join-dots/generator";
import { generate as bingo, bingoSet } from "./word-bingo/generator";
import { themesFor, themeWords } from "./word-search/Play";
import { generate as search, sizeFor } from "./word-search/generator";
import { THEMES } from "../data/themes";
import { SIGHT_WORD_SETS } from "../data/sight-words";
import { moreWords, pictureWords } from "../data/picture-words";
import { hasPic } from "../art/Pic";

const levels = Array.from({ length: 10 }, (_, i) => i + 1);
const seeds = Array.from({ length: 30 }, (_, i) => i * 6151 + 5);

describe("step 6", () => {
  it("ABC Dots never has more than 26 dots", () => {
    for (const d of levels) for (const s of seeds) expect(dots(s, d, 26).dots.length).toBeLessThanOrEqual(26);
  });

  it("every theme word has a picture", () => {
    // 17 from Word Search.pdf, 6 added from the Placemats, Father's Day and Activity Book word searches.
    expect(THEMES).toHaveLength(23);
    for (const t of THEMES) {
      expect(hasPic(t.icon), t.icon).toBe(true);
      for (const w of t.words) expect(hasPic(w), `${t.name}: ${w}`).toBe(true);
    }
  });

  it("no theme word hides inside another", () => {
    for (const t of THEMES) {
      const ws = themeWords(t).map((w) => w.word);
      for (const w of ws) for (const o of ws) if (o !== w) expect(o.includes(w), `${t.name}: ${w} in ${o}`).toBe(false);
    }
  });

  it("Theme Word Search places at least 3 words on every level", () => {
    for (const d of levels) {
      expect(themesFor(d).length, `level ${d}`).toBeGreaterThan(0);
      for (const t of themesFor(d)) {
        for (const s of seeds.slice(0, 5)) {
          const p = search(s, d, themeWords(t));
          expect(p.words.length, `${t.name} level ${d}`).toBeGreaterThanOrEqual(3);
          for (const w of p.words) expect(w.word.length).toBeLessThanOrEqual(sizeFor(d));
        }
      }
    }
  });

  it("First Sound has many more words now", () => {
    expect(moreWords().length).toBeGreaterThanOrEqual(pictureWords().length + 35);
    for (const w of moreWords()) expect(hasPic(w.itemId), w.itemId).toBe(true);
  });

  it("Word Bingo: 9 words a card, every card word is called, the game can end", () => {
    for (const d of levels) for (const s of seeds) for (const n of [1, 2, 3, 4]) {
      const g = bingo(s, d, n);
      expect(g.cards).toHaveLength(n);
      for (const c of g.cards) {
        expect(new Set(c).size).toBe(9);
        for (const w of c) {
          expect(g.calls).toContain(w);
          expect(SIGHT_WORD_SETS[bingoSet(d)]).toContain(w);
        }
      }
      expect(new Set(g.calls).size).toBe(g.calls.length);
    }
  });
});
