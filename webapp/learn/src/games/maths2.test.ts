import { describe, expect, it } from "vitest";
import { hasPic } from "../art/Pic";
import { generate as moreLess, COMPARE_PICS } from "./more-less/generator";
import { generate as croc, signOf } from "./crocodile/generator";
import { generate as enough, PAIRS } from "./enough/generator";

const SEEDS = Array.from({ length: 150 }, (_, i) => i + 1);
const LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

describe("More or Less", () => {
  it("answers are right and levels hold", () => {
    for (const id of COMPARE_PICS) expect(hasPic(id), id).toBe(true);
    let same = 0;
    for (const s of SEEDS) for (const d of LEVELS) {
      for (const r of moreLess(s, d).rounds) {
        expect(r.left).toBeGreaterThanOrEqual(1);
        expect(r.right).toBeGreaterThanOrEqual(1);
        expect(Math.max(r.left, r.right)).toBeLessThanOrEqual(d <= 3 ? 8 : 15);
        if (r.left === r.right) { expect(r.answer).toBe("same"); same++; }
        else {
          const bigger = r.left > r.right ? "left" : "right";
          expect(r.answer).toBe(r.ask === "more" ? bigger : bigger === "left" ? "right" : "left");
        }
        if (d <= 3) { expect(r.answer).not.toBe("same"); expect(r.ask).toBe("more"); }
        expect(r.rightAsNumber).toBe(d >= 8);
      }
    }
    expect(same).toBeGreaterThan(100);
  });
});

describe("Hungry Crocodile", () => {
  it("signs are right; easy levels have no =", () => {
    expect(signOf(3, 5)).toBe("<");
    expect(signOf(5, 3)).toBe(">");
    expect(signOf(4, 4)).toBe("=");
    for (const s of SEEDS) for (const d of LEVELS) {
      const p = croc(s, d);
      for (const r of p.rounds) {
        expect(r.sign).toBe(signOf(r.a, r.b));
        expect(p.signs).toContain(r.sign);
        expect(Math.max(r.a, r.b)).toBeLessThanOrEqual(d <= 3 ? 5 : d <= 7 ? 10 : 99);
        expect(Math.min(r.a, r.b)).toBeGreaterThanOrEqual(1);
      }
      if (d <= 3) expect(p.signs).toEqual(["<", ">"]);
    }
  });
});

describe("Enough?", () => {
  it("yes means one for each, and both answers come up", () => {
    for (const p of PAIRS) { expect(hasPic(p.who), p.who).toBe(true); expect(hasPic(p.what), p.what).toBe(true); }
    for (const s of SEEDS) for (const d of LEVELS) {
      const rs = enough(s, d).rounds;
      expect(rs.some((r) => r.enough)).toBe(true);
      expect(rs.some((r) => !r.enough)).toBe(true);
      for (const r of rs) {
        expect(r.enough).toBe(r.each >= r.many);
        expect(r.each).toBeGreaterThanOrEqual(1);
        expect(Math.max(r.many, r.each)).toBeLessThanOrEqual(d <= 3 ? 4 : d <= 7 ? 7 : 10);
      }
    }
  });
});

import { generate as neigh, question } from "./neighbours/generator";
import { generate as ten } from "./make-ten/generator";

describe("Number Neighbours", () => {
  it("rows count up by one; each gap has its answer in the choices", () => {
    for (const s of SEEDS) for (const d of LEVELS) for (const r of neigh(s, d).rounds) {
      r.nums.forEach((n, i) => i > 0 && expect(n).toBe(r.nums[i - 1] + 1));
      expect(r.gaps).toHaveLength(d >= 8 ? 2 : 1);
      r.gaps.forEach((g, k) => {
        expect(r.choices[k]).toContain(r.nums[g]);
        expect(new Set(r.choices[k]).size).toBe(r.choices[k].length);
        expect(r.choices[k]).toHaveLength(d <= 3 ? 3 : 4);
      });
      if (d <= 3) expect(r.gaps[0]).toBe(2);
      expect(Math.max(...r.nums)).toBeLessThanOrEqual(d <= 3 ? 10 : d <= 7 ? 20 : 100);
    }
    expect(question([4, 5, 6], 2)).toBe("What comes after 5?");
    expect(question([4, 5, 6], 0)).toBe("What comes before 5?");
    expect(question([4, 5, 6], 1)).toBe("What comes between 4 and 6?");
  });
});

describe("Make 10", () => {
  it("answers add up; pair rounds have exactly one pair", () => {
    for (const s of SEEDS) for (const d of LEVELS) for (const r of ten(s, d).rounds) {
      if (r.kind === "more") { expect(r.n + r.answer).toBe(r.total); expect(r.choices).toContain(r.answer); expect(new Set(r.choices).size).toBe(r.choices.length); }
      if (r.kind === "take") { expect(r.k + r.answer).toBe(10); expect(r.choices).toContain(r.answer); }
      if (r.kind === "pair") {
        expect(r.cards).toHaveLength(4);
        let pairs = 0;
        for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (r.cards[i] + r.cards[j] === 10) pairs++;
        expect(pairs).toBe(1);
      }
      if (d <= 3) expect(r.kind).toBe("more");
    }
  });
});

import { generate as take, TAKE_PICS } from "./take-tap/generator";
import { generate as graph, GRAPH_SETS } from "./picture-graph/generator";

describe("Take Away Tap", () => {
  it("leaves at least one, answer in choices", () => {
    for (const id of TAKE_PICS) expect(hasPic(id), id).toBe(true);
    for (const s of SEEDS) for (const d of LEVELS) for (const r of take(s, d).rounds) {
      expect(r.k).toBeGreaterThanOrEqual(1);
      expect(r.n - r.k).toBeGreaterThanOrEqual(1);
      expect(r.n).toBeLessThanOrEqual(d <= 3 ? 5 : 10);
      expect(r.choices).toContain(r.n - r.k);
      expect(new Set(r.choices).size).toBe(r.choices.length);
      expect(r.choices).toHaveLength(d <= 3 ? 3 : 4);
    }
  });
});

describe("Picture Graph", () => {
  it("the scene holds each kind as many times as its count", () => {
    for (const set of GRAPH_SETS) for (const id of set) expect(hasPic(id), id).toBe(true);
    for (const s of SEEDS) for (const d of LEVELS) for (const r of graph(s, d).rounds) {
      expect(r.kinds).toHaveLength(d <= 3 ? 2 : d <= 7 ? 3 : 4);
      r.counts.forEach((c, k) => {
        expect(c).toBeLessThanOrEqual(r.rows);
        expect(r.scene.filter((x) => x.kind === k)).toHaveLength(c);
      });
      if (r.most) expect(r.counts.filter((c) => c === Math.max(...r.counts))).toHaveLength(1);
    }
  });
});

import { generate as pattern, PATTERN_PICS } from "./pattern-train/generator";
import { generate as odd, ODD_PICS, SIDE_PICS, COLOUR_PICS } from "./odd-one/generator";
import { generate as sizes, SIZE_PICS } from "./size-order/generator";

describe("Pattern Train", () => {
  it("the train repeats its rule and the answer is a choice", () => {
    for (const id of PATTERN_PICS) expect(hasPic(id), id).toBe(true);
    const unit: Record<string, number> = { AB: 2, AAB: 3, ABB: 3, ABC: 3, AABB: 4 };
    for (const s of SEEDS) for (const d of LEVELS) for (const r of pattern(s, d).rounds) {
      const u = unit[r.rule];
      r.cars.forEach((c, i) => i >= u && expect(c).toBe(r.cars[i - u]));
      expect(r.choices).toContain(r.cars[r.gap]);
      expect(new Set(r.choices).size).toBe(3);
      expect(r.gap).toBeGreaterThanOrEqual(u);
      if (d <= 3) { expect(r.rule).toBe("AB"); expect(r.gap).toBe(r.cars.length - 1); expect(r.cars[0].startsWith("c:")).toBe(true); }
    }
  });
});

describe("Odd One Out", () => {
  it("has one odd picture and real pictures", () => {
    for (const id of [...ODD_PICS, ...SIDE_PICS, ...COLOUR_PICS]) expect(hasPic(id), id).toBe(true);
    for (const s of SEEDS) for (const d of LEVELS) for (const r of odd(s, d).rounds) {
      expect(r.odd).toBeGreaterThanOrEqual(0);
      expect(r.odd).toBeLessThan(r.count);
      expect(r.pic).not.toBe(r.other);
      if (d <= 3) expect(["picture", "group"]).toContain(r.kind);
      if (r.kind === "group") {
        // The odd one is not in the group, and the group pictures are all different.
        expect(r.group!.length).toBe(r.count - 1);
        expect(new Set(r.group).size).toBe(r.group!.length);
        expect(r.group).not.toContain(r.other);
        for (const id of [...r.group!, r.other]) expect(hasPic(id), id).toBe(true);
      }
    }
  });
});

describe("Small to Big", () => {
  it("sizes are all different", () => {
    for (const id of SIZE_PICS) expect(hasPic(id), id).toBe(true);
    for (const s of SEEDS) for (const d of LEVELS) for (const r of sizes(s, d).rounds) {
      expect(new Set(r.sizes).size).toBe(r.sizes.length);
      expect(r.sizes).toHaveLength(d >= 8 ? 4 : 3);
      expect(Math.min(...r.sizes)).toBeGreaterThan(0.3);
    }
  });
});

import { ISPY_THEMES } from "./count-each/Play";
import { kindsFor } from "./count-each/generator";

describe("Count Each Kind: I Spy themes", () => {
  it("every theme picture exists and there are enough kinds", () => {
    for (const t of ISPY_THEMES) {
      for (const id of t.ids) expect(hasPic(id), id).toBe(true);
      for (const d of LEVELS) expect(t.ids.length).toBeGreaterThanOrEqual(kindsFor(d));
    }
  });
});

import { FRAME_PICS, generate as frames } from "./ten-frames/generator";
import { SUM_PICS } from "./add-take/generator";

describe("Ten Frames and Add and Take Away: new pictures", () => {
  it("pictures exist; level 4+ ten frames show some pictures", () => {
    for (const id of [...FRAME_PICS, ...SUM_PICS]) expect(hasPic(id), id).toBe(true);
    expect(SEEDS.some((s) => frames(s, 5).rounds.some((r) => r.pic))).toBe(true);
    for (const s of SEEDS) expect(frames(s, 2).rounds.every((r) => !r.pic)).toBe(true);
  });
});
