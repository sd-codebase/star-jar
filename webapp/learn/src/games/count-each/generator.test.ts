import { describe, expect, it } from "vitest";
import { generate, kindsFor, maxFor, plural } from "./generator";

const IDS = ["a", "b", "c", "d", "e", "f", "g"];

describe("count-each generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(11, 5, IDS)).toEqual(generate(11, 5, IDS));
  });
  it("has one spot per counted picture and the answer in the choices", () => {
    for (let seed = 1; seed < 150; seed++) {
      for (let d = 1; d <= 10; d++) {
        const p = generate(seed, d, IDS);
        expect(p.kinds.length).toBe(kindsFor(d));
        expect(new Set(p.kinds.map((k) => k.itemId)).size).toBe(p.kinds.length);
        let total = 0;
        p.kinds.forEach((k, ki) => {
          expect(k.count).toBeGreaterThanOrEqual(1);
          expect(k.count).toBeLessThanOrEqual(maxFor(d));
          expect(k.choices).toContain(k.count);
          expect(new Set(k.choices).size).toBe(4);
          expect(p.spots.filter((s) => s.kind === ki).length).toBe(k.count);
          total += k.count;
        });
        expect(p.spots.length).toBe(total);
        expect(total).toBeLessThanOrEqual(30);
        for (const s of p.spots) {
          expect(s.x).toBeGreaterThan(0);
          expect(s.x).toBeLessThan(100);
          expect(s.y).toBeGreaterThan(0);
          expect(s.y).toBeLessThan(100);
        }
      }
    }
  });
  it("level 1 has 2 kinds up to 5", () => {
    expect(kindsFor(1)).toBe(2);
    expect(maxFor(1)).toBe(5);
  });
  it("makes plurals", () => {
    expect(plural("apple")).toBe("apples");
    expect(plural("fish")).toBe("fish");
    expect(plural("bus")).toBe("buses");
    expect(plural("strawberry")).toBe("strawberries");
  });
});
