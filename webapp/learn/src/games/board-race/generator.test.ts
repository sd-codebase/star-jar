import { describe, expect, it } from "vitest";
import { crosses, generate, place, shape } from "./generator";

describe("board-race generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(8, 5)).toEqual(generate(8, 5));
  });
  it("places ladders and slides safely", () => {
    for (let seed = 1; seed < 300; seed++) {
      for (let d = 1; d <= 10; d++) {
        const b = generate(seed, d);
        const ladders = b.links.filter((l) => l.kind === "ladder");
        const slides = b.links.filter((l) => l.kind === "slide");
        expect(ladders.length).toBeGreaterThanOrEqual(2);
        expect(slides.length).toBeGreaterThanOrEqual(2);
        expect(ladders.length).toBeLessThanOrEqual(5);
        expect(slides.length).toBeLessThanOrEqual(5);
        const ends = b.links.flatMap((l) => [l.from, l.to]);
        // No square is used twice. So no chains or loops. A ladder bottom is never a slide top.
        expect(new Set(ends).size).toBe(ends.length);
        expect(ends).not.toContain(1);
        expect(ends).not.toContain(b.size);
        for (const l of ladders) expect(l.to).toBeGreaterThan(l.from);
        for (const l of slides) expect(l.to).toBeLessThan(l.from);
        for (let i = 0; i < b.links.length; i++)
          for (let j = i + 1; j < b.links.length; j++)
            expect(crosses([b.links[i].from, b.links[i].to], [b.links[j].from, b.links[j].to], b.rows, b.cols)).toBe(false);
      }
    }
  });
  it("level 1 is small and level 10 is big", () => {
    expect(generate(1, 1).size).toBe(20);
    expect(generate(1, 10).size).toBe(30);
    expect(shape(10).slides).toBe(4);
    expect(shape(10).ladders).toBe(3);
  });
  it("snakes rows: 1 is bottom left, the row above runs right to left", () => {
    expect(place(1, 4, 5)).toEqual({ row: 3, col: 0 });
    expect(place(5, 4, 5)).toEqual({ row: 3, col: 4 });
    expect(place(6, 4, 5)).toEqual({ row: 2, col: 4 });
    expect(place(20, 4, 5)).toEqual({ row: 0, col: 0 });
  });
});
