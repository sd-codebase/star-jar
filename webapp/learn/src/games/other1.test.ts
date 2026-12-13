import { describe, expect, it } from "vitest";
import { hasPic } from "../art/Pic";
import { makeSortRounds, type BinSet, type SortConfig } from "../shared/sortGame";
import { ANIMAL_HOMES, DAY_NIGHT, FRUIT_VEG, LAND_SEA_AIR, LETTER_NUMBER, SEASONS, SORT_IT, TIDY_UP } from "../data/sorts";
import { GAMES } from "./registry";

const SETS: Record<string, BinSet[]> = {
  "animal-homes": ANIMAL_HOMES,
  "fruit-veg": FRUIT_VEG,
  "land-sea-air": LAND_SEA_AIR,
  "four-seasons": SEASONS,
  "day-night": DAY_NIGHT,
  "sort-it": SORT_IT,
  "letter-number": LETTER_NUMBER,
  "tidy-up": TIDY_UP,
};

describe("sort lists", () => {
  for (const [name, sets] of Object.entries(SETS)) {
    it(`${name}: pictures exist, no thing in two boxes, box picture not in its own list`, () => {
      for (const set of sets) {
        const seen = new Set<string>();
        for (const bin of set.bins) {
          expect(hasPic(bin.pic), `${name} box ${bin.pic}`).toBe(true);
          expect(bin.items, `${name} ${bin.id} shows its own answer`).not.toContain(bin.pic);
          for (const item of bin.items) {
            if (name !== "letter-number") expect(hasPic(item), `${name}: ${item}`).toBe(true);
            expect(seen.has(item), `${name}: ${item} is in two boxes`).toBe(false);
            seen.add(item);
          }
        }
      }
    });
  }
});

describe("sort games", () => {
  const ids = Object.keys(SETS);
  it("are all registered", () => {
    for (const id of ids) expect(GAMES.find((g) => g.id === id), id).toBeDefined();
  });
  // The config lives inside each game. Rebuild it with the same lists to test every level.
  const LEVEL_RULES: Record<string, Pick<SortConfig, "bins" | "per">> = {
    "animal-homes": { bins: (d) => (d <= 3 ? 2 : d <= 7 ? 3 : 4), per: (d) => (d <= 3 ? 2 : 3) },
    "fruit-veg": { bins: (d) => (d <= 7 ? 2 : 4), per: (d) => (d <= 3 ? 3 : d <= 7 ? 4 : 3) },
    "land-sea-air": { bins: (d) => (d <= 3 ? 2 : 3), per: (d) => (d <= 3 ? 2 : d <= 7 ? 3 : 4) },
    "four-seasons": { bins: (d) => (d <= 3 ? 2 : 4), per: (d) => (d <= 7 ? 2 : 3) },
    "day-night": { bins: () => 3, per: (d) => (d <= 3 ? 2 : d <= 7 ? 4 : 3) },
    "sort-it": { bins: (d) => (d <= 3 ? 2 : d <= 7 ? 3 : 4), per: (d) => (d <= 7 ? 2 : 3) },
    "letter-number": { bins: () => 2, per: (d) => (d <= 3 ? 3 : d <= 7 ? 4 : 5) },
    "tidy-up": { bins: (d) => (d <= 3 ? 2 : d <= 7 ? 3 : 4), per: (d) => (d <= 7 ? 2 : 3) },
  };
  for (const id of ids) {
    it(`${id}: every level makes full rounds with no repeats`, () => {
      for (let level = 1; level <= 10; level++) {
        for (let seed = 1; seed <= 20; seed++) {
          const rounds = makeSortRounds({ sets: SETS[id], ...LEVEL_RULES[id] }, seed, level);
          expect(rounds.length).toBe(2);
          for (const r of rounds) {
            expect(r.bins.length).toBeGreaterThanOrEqual(2);
            const per = LEVEL_RULES[id].per(level);
            for (const b of r.bins) expect(r.things.filter((t) => t.bin === b.id).length, `${id} L${level} ${b.id}`).toBe(Math.min(per, b.items.length));
            expect(new Set(r.things.map((t) => t.id)).size).toBe(r.things.length);
            expect(r.things.length).toBeLessThanOrEqual(12);
          }
        }
      }
    });
  }
});
