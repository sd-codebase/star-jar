import { describe, expect, it } from "vitest";
import { levelSeed, makeRng } from "./random";

describe("makeRng", () => {
  it("gives the same numbers for the same seed", () => {
    const a = makeRng(42), b = makeRng(42);
    expect([a.next(), a.int(1, 9), a.next()]).toEqual([b.next(), b.int(1, 9), b.next()]);
  });
  it("int stays in range", () => {
    const r = makeRng(7);
    for (let i = 0; i < 500; i++) {
      const n = r.int(3, 5);
      expect(n >= 3 && n <= 5).toBe(true);
    }
  });
  it("sample gives different items", () => {
    const s = makeRng(1).sample([1, 2, 3, 4, 5], 3);
    expect(new Set(s).size).toBe(3);
  });
  it("levelSeed differs by game and level", () => {
    expect(levelSeed("a", 1)).not.toBe(levelSeed("a", 2));
    expect(levelSeed("a", 1)).not.toBe(levelSeed("b", 1));
  });
});
