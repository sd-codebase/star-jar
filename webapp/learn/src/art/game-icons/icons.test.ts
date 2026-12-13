import { describe, expect, it } from "vitest";
import { GAME_ICONS, GROUP_ICONS } from "./index";
import { GAMES } from "../../games/registry";
import { GROUPS } from "../../games/types";

describe("game icons", () => {
  it("every game has its own SVG icon (no emoji fallback)", () => {
    const missing = GAMES.filter((g) => !GAME_ICONS[g.id]).map((g) => g.id);
    expect(missing).toEqual([]);
  });
  it("every icon belongs to a real game", () => {
    const ids = new Set(GAMES.map((g) => g.id));
    expect(Object.keys(GAME_ICONS).filter((id) => !ids.has(id))).toEqual([]);
  });
  it("there are 8 groups, each with a tile picture and at least one game", () => {
    expect(GROUPS).toHaveLength(8);
    for (const g of GROUPS) {
      expect(GROUP_ICONS[g.id], g.id).toBeDefined();
      expect(GAMES.some((x) => x.group === g.id), g.id).toBe(true);
    }
  });
});
