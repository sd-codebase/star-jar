import { describe, expect, it } from "vitest";
import { applyFavorites, applyResult, emptyProgress, isValidFavorites, MAX_FAVORITES, toggleFavorite } from "./progress-merge";

describe("favourites", () => {
  it("adds a game to the front, and takes it off on a second tap", () => {
    const one = toggleFavorite([], "abc-path");
    const two = toggleFavorite(one, "abc-gaps");
    expect(two).toEqual(["abc-gaps", "abc-path"]);
    expect(toggleFavorite(two, "abc-path")).toEqual(["abc-gaps"]);
  });

  it("keeps the list short", () => {
    let list: string[] = [];
    for (let i = 0; i < MAX_FAVORITES + 5; i++) list = toggleFavorite(list, `g-${i}`);
    expect(list).toHaveLength(MAX_FAVORITES);
    expect(list[0]).toBe(`g-${MAX_FAVORITES + 4}`);
  });

  it("only takes a clean list of game ids", () => {
    expect(isValidFavorites({ favorites: [] })).toBe(true);
    expect(isValidFavorites({ favorites: ["abc-path", "count-dots"] })).toBe(true);
    expect(isValidFavorites({ favorites: ["abc-path", "abc-path"] })).toBe(false);
    expect(isValidFavorites({ favorites: ["Bad Id"] })).toBe(false);
    expect(isValidFavorites({ favorites: [1] })).toBe(false);
    expect(isValidFavorites({ favorites: "abc-path" })).toBe(false);
    expect(isValidFavorites(null)).toBe(false);
    expect(isValidFavorites({ favorites: Array.from({ length: MAX_FAVORITES + 1 }, (_, i) => `g-${i}`) })).toBe(false);
  });

  it("a new star does not wipe the favourites", () => {
    const p = applyFavorites(emptyProgress(), ["abc-path"]);
    const next = applyResult(p, { gameId: "abc-path", level: 1, stars: 2 });
    expect(next.favorites).toEqual(["abc-path"]);
    expect(next.games["abc-path"].levels["1"]).toBe(2);
  });
});
