import { describe, expect, it } from "vitest";
import { generate } from "./generator";

const POOL = [
  { id: "apple", category: "fruit" }, { id: "banana", category: "fruit" }, { id: "pear", category: "fruit" },
  { id: "cat", category: "animal" }, { id: "dog", category: "animal" }, { id: "frog", category: "animal" },
  { id: "car", category: "vehicle" }, { id: "ball", category: "thing" }, { id: "sun", category: "nature" },
];

describe("shadow-match generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(3, 7, POOL)).toEqual(generate(3, 7, POOL));
  });
  it("shadows are the same set as items, never in the same order", () => {
    for (let seed = 1; seed < 200; seed++) {
      const p = generate(seed, 1 + (seed % 10), POOL);
      expect([...p.shadows].sort()).toEqual([...p.items].sort());
      expect(new Set(p.items).size).toBe(p.items.length);
      expect(p.shadows.every((s, i) => s === p.items[i])).toBe(false);
    }
  });
  it("sizes grow with the level", () => {
    expect(generate(1, 1, POOL).items.length).toBe(3);
    expect(generate(1, 10, POOL).items.length).toBe(6);
  });
});

import { SHADOW_PAGES } from "../../data/quiet-book";
import { hasPic } from "../../art/Pic";
import { pageFor } from "./Play";

describe("shadow-match pages", () => {
  it("every page item has a picture, no repeats", () => {
    for (const p of SHADOW_PAGES) {
      expect(new Set(p.items).size).toBe(p.items.length);
      for (const id of [p.icon, ...p.items]) expect(hasPic(id), id).toBe(true);
    }
  });
  it("seeds give all pages and the mixed page", () => {
    const names = new Set(Array.from({ length: 50 }, (_, s) => pageFor(s)?.name ?? "mixed"));
    expect(names.size).toBe(SHADOW_PAGES.length + 1);
  });
  it("a page puzzle only uses that page", () => {
    for (const p of SHADOW_PAGES) for (let s = 1; s < 30; s++) {
      const z = generate(s, 10, p.items.map((id) => ({ id, category: p.name })));
      for (const id of z.items) expect(p.items).toContain(id);
    }
  });
});
