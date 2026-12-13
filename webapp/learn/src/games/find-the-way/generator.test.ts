import { describe, expect, it } from "vitest";
import { DIRS, generate, mazeSize, step } from "./generator";

const has = (id: string) => ["bee", "flower", "dog", "ball", "star", "sun"].includes(id);

describe("find-the-way generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(9, 4, has)).toEqual(generate(9, 4, has));
  });
  it("sizes go from 4 to 11", () => {
    expect(mazeSize(1)).toBe(4);
    expect(mazeSize(10)).toBe(11);
  });
  it("every maze is fully connected, so the end can always be reached", () => {
    for (let seed = 1; seed < 150; seed++) {
      const m = generate(seed, 1 + (seed % 10), has);
      const seen = new Set([m.start]);
      const queue = [m.start];
      while (queue.length) {
        const i = queue.shift()!;
        for (const d of DIRS) {
          const n = step(m, i, d.bit);
          if (n >= 0 && !seen.has(n)) {
            seen.add(n);
            queue.push(n);
          }
        }
      }
      expect(seen.size).toBe(m.cols * m.rows);
      expect(seen.has(m.end)).toBe(true);
    }
  });
  it("walls match on both sides and never open to the outside", () => {
    for (let seed = 1; seed < 50; seed++) {
      const m = generate(seed, 6, has);
      for (let i = 0; i < m.open.length; i++) {
        const c = i % m.cols, r = Math.floor(i / m.cols);
        for (const d of DIRS) {
          if (!(m.open[i] & d.bit)) continue;
          const nc = c + d.dc, nr = r + d.dr;
          expect(nc >= 0 && nc < m.cols && nr >= 0 && nr < m.rows).toBe(true);
          expect(m.open[nr * m.cols + nc] & d.back).toBeTruthy();
        }
      }
    }
  });
  it("uses only pairs whose pictures exist", () => {
    for (let seed = 1; seed < 30; seed++) {
      const m = generate(seed, 1, has);
      expect(has(m.walker) && has(m.goal)).toBe(true);
    }
  });
});
