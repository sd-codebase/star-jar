import { describe, expect, it } from "vitest";
import { applyResult, emptyProgress, isValidResult, totalStars } from "./progress-merge";

describe("progress", () => {
  it("keeps the best stars per level", () => {
    let p = emptyProgress();
    p = applyResult(p, { gameId: "count-tap", level: 1, stars: 3 });
    p = applyResult(p, { gameId: "count-tap", level: 1, stars: 1 });
    expect(p.games["count-tap"].levels["1"]).toBe(3);
  });
  it("counts surprise wins", () => {
    let p = emptyProgress();
    p = applyResult(p, { gameId: "maze", level: null, stars: 2 });
    p = applyResult(p, { gameId: "maze", level: null, stars: 2 });
    expect(p.games.maze.surpriseWins).toBe(2);
    expect(totalStars(p)).toBe(2);
  });
  it("rejects bad results", () => {
    expect(isValidResult({ gameId: "X!", level: 1, stars: 1 })).toBe(false);
    expect(isValidResult({ gameId: "maze", level: 11, stars: 1 })).toBe(false);
    expect(isValidResult({ gameId: "maze", level: 2, stars: 4 })).toBe(false);
    expect(isValidResult({ gameId: "maze", level: null, stars: 3 })).toBe(true);
  });
});
