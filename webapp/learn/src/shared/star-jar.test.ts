import { beforeEach, describe, expect, it, vi } from "vitest";
import { loadChildren, loadProgress, putChild, saveProgress } from "./offline-store";
import { emptyProgress } from "./progress-merge";
import { joinFromStarJar } from "./star-jar";

/** Tests run without a browser, so storage is a plain map. */
function memory(): Storage {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) } as Storage;
}

describe("children from Star Jar", () => {
  beforeEach(() => {
    vi.stubGlobal("localStorage", memory());
    vi.stubGlobal("sessionStorage", memory());
  });

  it("lists only this family's children, and keeps the others' stars", () => {
    putChild({ id: "sj-old", name: "Mia", face: "lion" });
    putChild({ id: "ravi-1234", name: "Ravi", face: "lion" });
    saveProgress("sj-old", { ...emptyProgress(), favorites: ["abc-gaps"] });
    sessionStorage.setItem("starjar.family", JSON.stringify(["new"]));
    sessionStorage.setItem("starjar.learn", JSON.stringify({ id: "new", name: "Mia" }));
    joinFromStarJar();
    expect(loadChildren().map((c) => c.id)).toEqual(["ravi-1234", "sj-new"]);
    expect(loadProgress("sj-old").favorites).toEqual(["abc-gaps"]);
  });

  it("changes nothing when the family is not given", () => {
    putChild({ id: "sj-old", name: "Mia", face: "lion" });
    joinFromStarJar();
    expect(loadChildren().map((c) => c.id)).toEqual(["sj-old"]);
  });
});
