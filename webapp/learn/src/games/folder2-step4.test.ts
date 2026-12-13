import { describe, expect, it } from "vitest";
import { generate } from "./trace-path/generator";
import { SHAPES, TRIPS } from "./trace-path/paths";
import { advance, canStart, resample, strokeDone } from "./trace-letter/trace";
import { hasPic, picLabel } from "../art/Pic";
import { UNSCRAMBLE, moreWords, spellWords } from "../data/picture-words";

describe("Trace the Path", () => {
  it("every path stays inside the box and can be traced start to end", () => {
    for (const s of Object.values(SHAPES)) {
      for (const p of s.pts) {
        expect(p.x, s.id).toBeGreaterThanOrEqual(4);
        expect(p.x, s.id).toBeLessThanOrEqual(96);
        expect(p.y, s.id).toBeGreaterThanOrEqual(4);
        expect(p.y, s.id).toBeLessThanOrEqual(96);
      }
      const pts = resample(s.pts);
      expect(canStart(pts, 0, pts[0], 12)).toBe(true);
      let at = 0;
      for (const p of pts) at = advance(pts, at, p, 12);
      expect(strokeDone(pts, at), s.id).toBe(true);
    }
  });
  it("tracing backwards does not finish a path", () => {
    for (const s of Object.values(SHAPES)) {
      const pts = resample(s.pts);
      let at = 0;
      for (const p of [...pts].reverse()) at = advance(pts, at, p, 12);
      expect(strokeDone(pts, at), s.id).toBe(false);
    }
  });
  it("every animal and home has a picture", () => {
    for (const t of TRIPS) {
      expect(hasPic(t.who), t.who).toBe(true);
      expect(hasPic(t.home), t.home).toBe(true);
    }
  });
  it("levels use the right paths", () => {
    for (let s = 1; s < 40; s++) {
      for (const r of generate(s, 1).rounds) expect(["down", "across", "slant", "slantBack"]).toContain(r.shape);
      for (const r of generate(s, 8).rounds) expect(r.who).toBeDefined();
      expect(generate(s, 3).rounds.every((r) => !r.who)).toBe(true);
    }
  });
});

describe("Mixed-up Words: Unscramble words", () => {
  it("every Unscramble word has a picture and is a plain word", () => {
    for (const w of UNSCRAMBLE) {
      expect(hasPic(w), w).toBe(true);
      expect(picLabel(w), w).toMatch(/^[a-z]+$/);
    }
  });
  it("adds new words to the list", () => {
    const words = spellWords().map((w) => w.word);
    for (const w of UNSCRAMBLE) expect(words).toContain(picLabel(w));
    expect(words.length).toBeGreaterThan(moreWords().length);
  });
});
