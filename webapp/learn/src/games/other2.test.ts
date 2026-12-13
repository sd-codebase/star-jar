import { describe, expect, it } from "vitest";
import { hasPic } from "../art/Pic";
import { makeSortRounds } from "../shared/sortGame";
import { makePickRounds } from "../shared/pickGame";
import { SCIENCE_SORT, SINK_FLOAT, TRIPS, WEATHER, MIXES, PAINTS } from "../data/world";
import { generate as sinkFloat } from "./sink-float/generator";
import { generate as mix } from "./mix-colours/generator";

describe("science sort", () => {
  it("pictures exist and no thing is in two boxes", () => {
    for (const set of SCIENCE_SORT) {
      const seen = new Set<string>();
      for (const b of set.bins) {
        expect(hasPic(b.pic), b.pic).toBe(true);
        for (const i of b.items) {
          expect(hasPic(i), i).toBe(true);
          expect(seen.has(i), i).toBe(false);
          seen.add(i);
        }
      }
    }
  });
  it("every level makes 2 boxes with things", () => {
    for (let d = 1; d <= 10; d++) {
      const r = makeSortRounds({ sets: SCIENCE_SORT, bins: () => 2, per: (l) => (l <= 3 ? 2 : l <= 7 ? 3 : 4) }, d * 7, d);
      for (const x of r) expect(x.things.length).toBeGreaterThanOrEqual(4);
    }
  });
});

describe("sink or float", () => {
  it("pictures exist", () => {
    for (const t of SINK_FLOAT) expect(hasPic(t.id), t.id).toBe(true);
  });
  it("each puzzle has floaters and sinkers, no repeats, and tricky ones at the top levels", () => {
    for (let d = 1; d <= 10; d++)
      for (let s = 1; s <= 30; s++) {
        const { things } = sinkFloat(s, d);
        expect(things.length).toBe(d <= 3 ? 4 : 6);
        expect(things.some((t) => t.floats)).toBe(true);
        expect(things.some((t) => !t.floats)).toBe(true);
        expect(new Set(things.map((t) => t.id)).size).toBe(things.length);
        if (d <= 3) expect(things.some((t) => t.surprise)).toBe(false);
        if (d >= 8) expect(things.filter((t) => t.surprise).length).toBeGreaterThanOrEqual(2);
      }
  });
});

describe("pack the bag and weather watch", () => {
  for (const [name, scenes] of [["trips", TRIPS], ["weather", WEATHER]] as const) {
    it(`${name}: pictures exist, right things belong, wrong things do not`, () => {
      for (const s of scenes) {
        expect(hasPic(s.pic), s.pic).toBe(true);
        for (const g of s.good) expect(hasPic(g), g).toBe(true);
      }
      for (let d = 1; d <= 10; d++)
        for (let seed = 1; seed <= 20; seed++)
          for (const r of makePickRounds(scenes, seed, d)) {
            const good = r.things.filter((t) => t.good);
            expect(good.length).toBeGreaterThanOrEqual(2);
            for (const t of r.things) expect(r.scene.good.includes(t.id), `${r.scene.id} ${t.id}`).toBe(t.good);
            expect(new Set(r.things.map((t) => t.id)).size).toBe(r.things.length);
          }
    });
  }
});

describe("mix the colours", () => {
  it("every paint is known", () => {
    for (const m of MIXES) for (const c of [m.a, m.b, m.makes]) expect(PAINTS[c], c).toBeDefined();
  });
  it("the right answer is always a choice, and two-paint rounds have both paints", () => {
    for (let d = 1; d <= 10; d++)
      for (let s = 1; s <= 30; s++)
        for (const r of mix(s, d).rounds) {
          if (r.kind === "make") {
            expect(r.choices).toContain(r.makes);
            expect(new Set(r.choices).size).toBe(3);
          } else {
            expect(d).toBeGreaterThanOrEqual(8);
            expect(r.drops).toContain(r.a);
            expect(r.drops).toContain(r.b);
            expect(new Set(r.drops).size).toBe(4);
            // Only one pair of drops can make the colour.
            const pairs = MIXES.filter((m) => m.makes === r.makes);
            expect(pairs.length).toBe(1);
          }
        }
  });
});
