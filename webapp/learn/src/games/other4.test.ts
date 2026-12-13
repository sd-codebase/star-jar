import { describe, expect, it } from "vitest";
import { hasPic } from "../art/Pic";
import { makePickRounds } from "../shared/pickGame";
import { HUNT_COLOURS, HUNT_SHAPES, THEMES } from "../data/hunts";
import { generate as twins } from "./find-twins/generator";
import { generate as spy } from "./i-spy/generator";

describe("hunt lists", () => {
  for (const [name, list] of [["colours", HUNT_COLOURS], ["shapes", HUNT_SHAPES]] as const) {
    it(`${name}: pictures exist and each thing is in one list only`, () => {
      const seen = new Set<string>();
      for (const s of list)
        for (const g of s.good) {
          expect(hasPic(g), g).toBe(true);
          expect(seen.has(g), `${g} is in two lists`).toBe(false);
          seen.add(g);
        }
    });
  }
  it("theme pictures exist and do not repeat in a theme", () => {
    for (const t of THEMES) {
      for (const id of t.things) expect(hasPic(id), id).toBe(true);
      expect(new Set(t.things).size, t.name).toBe(t.things.length);
    }
  });
});

describe("colour and shape hunt rounds", () => {
  const counts = { colours: (d: number): [number, number] => (d <= 3 ? [3, 3] : d <= 7 ? [4, 5] : [5, 7]), shapes: (d: number): [number, number] => (d <= 3 ? [3, 3] : d <= 7 ? [3, 6] : [3, 9]) };
  for (const [name, list] of [["colours", HUNT_COLOURS], ["shapes", HUNT_SHAPES]] as const) {
    it(`${name}: right things match the target, wrong things do not, full counts`, () => {
      for (let d = 1; d <= 10; d++)
        for (let s = 1; s <= 20; s++)
          for (const r of makePickRounds(list.filter((x) => x.from <= d), s, d, 3, counts[name])) {
            const [g, b] = counts[name](d);
            expect(r.things.filter((t) => t.good).length).toBe(Math.min(g, r.scene.good.length));
            expect(r.things.filter((t) => !t.good).length).toBe(b);
            for (const t of r.things) expect(r.scene.good.includes(t.id)).toBe(t.good);
          }
    });
  }
});

describe("find the twins", () => {
  it("has exactly one pair of the same picture", () => {
    for (let d = 1; d <= 10; d++)
      for (let s = 1; s <= 20; s++)
        for (const r of twins(s, d).rounds) {
          expect(r.tiles.length).toBe(d <= 3 ? 6 : d <= 7 ? 9 : 12);
          const ids = r.tiles.map((t) => t.id);
          expect(new Set(ids).size).toBe(ids.length - 1);
          expect(r.tiles.filter((t) => t.twin).length).toBe(2);
        }
  });
});

describe("i spy", () => {
  it("each picture shows once, targets are in the scene, spots stay inside", () => {
    for (let d = 1; d <= 10; d++)
      for (let s = 1; s <= 20; s++)
        for (const r of spy(s, d).rounds) {
          const ids = r.spots.map((x) => x.id);
          expect(new Set(ids).size).toBe(ids.length);
          expect(r.spots.filter((x) => x.target).length).toBe(r.targets.length);
          for (const x of r.spots) {
            expect(x.x).toBeGreaterThan(0);
            expect(x.x).toBeLessThan(100);
            expect(x.y).toBeGreaterThan(0);
            expect(x.y).toBeLessThan(100);
          }
        }
  });
});
