import { describe, expect, it } from "vitest";
import { hasPic } from "../art/Pic";
import { makeSortRounds } from "../shared/sortGame";
import { COATS, FEELINGS, GO_TOGETHER, GO_TOGETHER_PACKS, HALF_PICS, JOBS, JOB_TOOLS } from "../data/pairs";
import { generate as feelings } from "./feelings/generator";
import { GAMES } from "./registry";

describe("pair lists", () => {
  it("every picture exists", () => {
    for (const p of GO_TOGETHER_PACKS) for (const [a, b] of p.pairs) expect(hasPic(a) && hasPic(b), `${a} ${b}`).toBe(true);
    for (const [a, b] of JOB_TOOLS) expect(hasPic(a) && hasPic(b), `${a} ${b}`).toBe(true);
    for (const c of COATS) expect(hasPic(c.animal), c.animal).toBe(true);
    for (const h of HALF_PICS) expect(hasPic(h), h).toBe(true);
    for (const f of FEELINGS) expect(hasPic(f.id), f.id).toBe(true);
  });
  it("in each pack a thing and a partner are used once", () => {
    for (const p of [...GO_TOGETHER_PACKS.map((x) => x.pairs), JOB_TOOLS]) {
      const things = p.map(([a]) => a);
      const partners = p.map(([, b]) => b);
      expect(new Set(things).size).toBe(things.length);
      expect(new Set(partners).size).toBe(partners.length);
    }
  });
  it("go together and jobs make full rounds at every level", () => {
    for (const sets of [GO_TOGETHER, JOBS])
      for (let d = 1; d <= 10; d++)
        for (let s = 1; s <= 15; s++) {
          const rounds = makeSortRounds({ sets, bins: (l) => (l <= 3 ? 3 : l <= 7 ? 4 : 5), per: () => 1, rounds: 3 }, s, d);
          expect(rounds.length).toBe(3);
          for (const r of rounds) {
            expect(r.bins.length).toBe(d <= 3 ? 3 : d <= 7 ? 4 : 5);
            expect(r.things.length).toBe(r.bins.length);
          }
        }
  });
});

describe("feelings", () => {
  it("the feeling is always a choice, choices differ, faces only at the right level", () => {
    for (let d = 1; d <= 10; d++)
      for (let s = 1; s <= 30; s++)
        for (const r of feelings(s, d).rounds) {
          expect(r.choices).toContain(r.feeling);
          expect(new Set(r.choices).size).toBe(r.choices.length);
          for (const c of r.choices) expect(FEELINGS.find((f) => f.id === c)!.from).toBeLessThanOrEqual(d);
          if (d < 8) expect(r.mode).toBe("face");
          const alike = [["scared", "worried", "nervous"], ["happy", "excited", "loving"]];
          for (const c of r.choices) if (c !== r.feeling) expect(alike.some((g) => g.includes(c) && g.includes(r.feeling)), `${r.feeling} ${c}`).toBe(false);
        }
  });
});

describe("step 3 games", () => {
  it("are registered", () => {
    for (const id of ["go-together", "job-match", "whose-coat", "other-half", "feelings"]) expect(GAMES.find((g) => g.id === id), id).toBeDefined();
  });
});
