import { describe, expect, it } from "vitest";
import { changeCount, generate, type ItemInfo } from "./generator";

const POOL: ItemInfo[] = ["apple", "banana", "carrot", "cat", "dog", "fish", "ball", "car", "star", "frog", "bee", "duck", "flower"].map((id) => ({
  id,
  canFlip: ["fish", "car", "duck", "bee"].includes(id),
  canRecolor: true,
}));

describe("spot-changes generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(4, 4, POOL)).toEqual(generate(4, 4, POOL));
  });
  it("has 2 changes at level 1 and 5 at level 10", () => {
    expect(changeCount(1)).toBe(2);
    expect(changeCount(10)).toBe(5);
  });
  it("the two pictures differ only where a change is", () => {
    for (let seed = 1; seed < 150; seed++) {
      const d = 1 + (seed % 10);
      const p = generate(seed, d, POOL);
      expect(p.changes.length).toBe(changeCount(d));
      const changed = new Set(p.changes.map((c) => c.index));
      expect(changed.size).toBe(p.changes.length);
      p.a.forEach((it, i) => {
        const same = JSON.stringify(it) === JSON.stringify(p.b[i]);
        expect(same).toBe(!changed.has(i));
      });
    }
  });
  it("a swap uses a picture not already in the scene", () => {
    for (let seed = 1; seed < 150; seed++) {
      const p = generate(seed, 8, POOL);
      const ids = new Set(p.a.map((x) => x.id));
      for (const c of p.changes.filter((c) => c.kind === "swap")) expect(ids.has(p.b[c.index].id)).toBe(false);
    }
  });
  it("only flips pictures that can flip", () => {
    for (let seed = 1; seed < 200; seed++) {
      const p = generate(seed, 10, POOL);
      for (const c of p.changes.filter((c) => c.kind === "flip")) {
        expect(POOL.find((x) => x.id === p.a[c.index].id)!.canFlip).toBe(true);
      }
    }
  });
  it("works with a small pool", () => {
    const p = generate(1, 10, POOL.slice(0, 5));
    expect(p.a.length).toBe(5);
    expect(p.changes.length).toBe(5);
  });
});
