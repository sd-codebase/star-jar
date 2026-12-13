import { describe, expect, it } from "vitest";
import { generate, move, nextPlayer, place, shape, SIZE, squareAt } from "./generator";

describe("snakes-ladders board", () => {
  it("is the same for the same seed", () => {
    expect(generate(9, 4)).toEqual(generate(9, 4));
  });

  it("follows the board rules for many seeds and levels", () => {
    for (let d = 1; d <= 10; d++) {
      for (let seed = 1; seed <= 150; seed++) {
        const { links } = generate(seed * 7919 + d, d);
        const want = shape(d);
        expect(links.filter((l) => l.kind === "ladder").length).toBe(want.ladders);
        expect(links.filter((l) => l.kind === "snake").length).toBe(want.snakes);
        const ends = links.flatMap((l) => [l.from, l.to]);
        // No square used twice, so a ladder never lands on a snake head.
        expect(new Set(ends).size).toBe(ends.length);
        for (const l of links) {
          expect(l.from).toBeGreaterThan(1);
          expect(l.from).toBeLessThan(SIZE);
          expect(l.to).toBeGreaterThan(1);
          expect(l.to).toBeLessThan(SIZE);
          if (l.kind === "ladder") expect(l.to).toBeGreaterThan(l.from);
          else expect(l.to).toBeLessThan(l.from);
          // Always goes to another row, and stays within 3 columns.
          expect(place(l.from).row).not.toBe(place(l.to).row);
          expect(Math.abs(place(l.from).col - place(l.to).col)).toBeLessThanOrEqual(3);
        }
      }
    }
  });

  it("numbers the board like a real one", () => {
    expect(place(1)).toEqual({ row: 9, col: 0 });
    expect(place(10)).toEqual({ row: 9, col: 9 });
    expect(place(11)).toEqual({ row: 8, col: 9 });
    expect(place(100)).toEqual({ row: 0, col: 0 });
    for (let n = 1; n <= SIZE; n++) expect(squareAt(place(n).row, place(n).col)).toBe(n);
  });
});

describe("moves", () => {
  const board = { links: [{ from: 4, to: 14, kind: "ladder" as const }, { from: 17, to: 7, kind: "snake" as const }] };

  it("climbs a ladder", () => {
    const r = move(board, 1, 3, true);
    expect(r.steps).toEqual([2, 3, 4]);
    expect(r.final).toBe(14);
    expect(r.link?.kind).toBe("ladder");
  });

  it("slides down a snake", () => {
    expect(move(board, 14, 3, true).final).toBe(7);
  });

  it("needs an exact roll to finish when the rule is on", () => {
    expect(move(board, 97, 5, true)).toMatchObject({ blocked: true, final: 97, steps: [] });
    expect(move(board, 97, 3, true).final).toBe(100);
  });

  it("stops on 100 when the rule is off", () => {
    expect(move(board, 97, 5, false).final).toBe(100);
  });

  it("gives another turn on a 6", () => {
    expect(nextPlayer(1, 6, 3)).toBe(1);
    expect(nextPlayer(1, 5, 3)).toBe(2);
    expect(nextPlayer(2, 4, 3)).toBe(0);
  });
});
