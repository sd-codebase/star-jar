import { describe, expect, it } from "vitest";
import { generate, pairCount } from "./generator";
import type { ColourItem } from "./generator";

const POOL: ColourItem[] = [
  { id: "apple", color: "red" }, { id: "ball", color: "red" }, { id: "banana", color: "yellow" },
  { id: "sun", color: "yellow" }, { id: "carrot", color: "orange" }, { id: "frog", color: "green" },
  { id: "dog", color: "brown" }, { id: "flower", color: "pink" }, { id: "whale", color: "blue" },
];

describe("colour-match generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(9, 4, POOL)).toEqual(generate(9, 4, POOL));
  });
  it("every item has a pot of its colour, and items are unique", () => {
    for (let seed = 1; seed < 200; seed++) {
      const d = 1 + (seed % 10);
      const p = generate(seed, d, POOL);
      expect(p.colors.length).toBe(Math.min(pairCount(d), 7));
      expect(new Set(p.colors).size).toBe(p.colors.length);
      for (const it of p.items) expect(p.colors).toContain(it.color);
      for (const c of p.colors) expect(p.items.some((i) => i.color === c)).toBe(true);
      expect(new Set(p.items.map((i) => i.id)).size).toBe(p.items.length);
    }
  });
  it("level 1 has 3 colours, level 10 has 6", () => {
    expect(generate(1, 1, POOL).colors.length).toBe(3);
    expect(generate(1, 10, POOL).colors.length).toBe(6);
  });
});

import { COLOUR_THINGS } from "../../data/quiet-book";
import { hasPic } from "../../art/Pic";

describe("colour match: quiet book things", () => {
  it("every thing has a picture, and all 10 colours have at least 2 things", () => {
    for (const t of COLOUR_THINGS) if (!t.id.startsWith("disc-")) expect(hasPic(t.id), t.id).toBe(true);
    for (const c of ["red", "orange", "yellow", "green", "blue", "purple", "pink", "brown", "black", "white"]) {
      expect(COLOUR_THINGS.filter((t) => t.color === c).length, c).toBeGreaterThanOrEqual(2);
    }
    expect(new Set(COLOUR_THINGS.map((t) => t.id)).size).toBe(COLOUR_THINGS.length);
  });
  it("a book puzzle only uses book things, and each item has its pot", () => {
    for (let s = 1; s < 60; s++) for (let d = 1; d <= 10; d++) {
      const p = generate(s, d, COLOUR_THINGS);
      for (const it of p.items) {
        expect(COLOUR_THINGS.map((t) => t.id)).toContain(it.id);
        expect(p.colors).toContain(it.color);
      }
    }
  });
});
