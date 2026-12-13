import { describe, expect, it } from "vitest";
import { columnRange, generate, makeTicket, prizesDone, ticketNumbers, COLS, ROWS } from "./generator";
import { makeRng } from "../../shared/random";

describe("full-house tickets", () => {
  it("are always valid", () => {
    const rng = makeRng(42);
    for (let i = 0; i < 3000; i++) {
      const t = makeTicket(rng);
      expect(t.cells.length).toBe(ROWS);
      // 5 numbers in every row.
      for (const row of t.cells) expect(row.filter((n) => n !== null).length).toBe(5);
      for (let c = 0; c < COLS; c++) {
        const col = t.cells.map((r) => r[c]).filter((n): n is number => n !== null);
        // Every column has 1 to 3 numbers, in its own range, going up.
        expect(col.length).toBeGreaterThanOrEqual(1);
        const [lo, hi] = columnRange(c);
        for (const n of col) expect(n >= lo && n <= hi).toBe(true);
        expect([...col].sort((a, b) => a - b)).toEqual(col);
        expect(new Set(col).size).toBe(col.length);
      }
      expect(ticketNumbers(t).length).toBe(15);
    }
  });

  it("calls every number from 1 to 90 once", () => {
    const g = generate(7, 12);
    expect(g.tickets.length).toBe(12);
    expect([...g.calls].sort((a, b) => a - b)).toEqual(Array.from({ length: 90 }, (_, i) => i + 1));
  });

  it("is the same for the same seed", () => {
    expect(generate(99, 4)).toEqual(generate(99, 4));
  });
});

describe("prizes", () => {
  const t = makeTicket(makeRng(5));
  const nums = ticketNumbers(t);

  it("early five needs 5 marked numbers", () => {
    expect(prizesDone(t, new Set(nums.slice(0, 4)))).not.toContain("early5");
    expect(prizesDone(t, new Set(nums.slice(0, 5)))).toContain("early5");
  });

  it("lines need every number in that row", () => {
    const top = t.cells[0].filter((n): n is number => n !== null);
    expect(prizesDone(t, new Set(top))).toEqual(expect.arrayContaining(["early5", "top"]));
    expect(prizesDone(t, new Set(top))).not.toContain("middle");
    expect(prizesDone(t, new Set(top.slice(1)))).not.toContain("top");
  });

  it("full house needs all 15", () => {
    expect(prizesDone(t, new Set(nums))).toEqual(["early5", "top", "middle", "bottom", "full"]);
    expect(prizesDone(t, new Set(nums.slice(1)))).not.toContain("full");
  });
});
