import { beforeEach, describe, expect, it } from "vitest";
import { applyResult, emptyProgress, totalStars } from "./progress-merge";
import {
  addChild,
  childKey,
  cleanName,
  currentChildId,
  loadChildren,
  loadProgress,
  loadStoriesRead,
  makeChildId,
  MAX_NAME,
  nameTaken,
  removeChild,
  saveProgress,
  saveStoryRead,
  setCurrentChildId,
  updateChild,
  withPending,
  type Child,
} from "./offline-store";
import { DEFAULT_FACE, FACES, faceOf } from "./faces";

let data: Map<string, string>;
let session: Map<string, string>;

const fakeStorage = (m: Map<string, string>) =>
  ({
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    clear: () => m.clear(),
    key: () => null,
    length: 0,
  }) as Storage;

// Tiny stand-ins for the browser's localStorage and sessionStorage.
beforeEach(() => {
  data = new Map();
  session = new Map();
  globalThis.localStorage = fakeStorage(data);
  globalThis.sessionStorage = fakeStorage(session);
});

const child = (name: string, face = "lion") => addChild(name, face) as Child;

describe("names", () => {
  it("tidies a typed name", () => {
    expect(cleanName("  Mia   Rose ")).toBe("Mia Rose");
    expect(cleanName("   ")).toBe("");
    expect(cleanName("x".repeat(50))).toHaveLength(MAX_NAME);
  });

  it("makes an id from the name plus 4 random digits", () => {
    expect(makeChildId("Krishil")).toMatch(/^krishil-\d{4}$/);
    expect(makeChildId("Mia Rose")).toMatch(/^mia-rose-\d{4}$/);
    expect(makeChildId("✨")).toMatch(/^child-\d{4}$/);
  });
});

describe("children on the device", () => {
  it("has no children on the first visit", () => {
    expect(loadChildren()).toEqual([]);
  });

  it("adds children, each with their own id", () => {
    const a = child("Ravi");
    const b = child("Asha", "bee");
    expect(loadChildren().map((c) => c.name)).toEqual(["Ravi", "Asha"]);
    expect(a.id).not.toBe(b.id);
    expect(b.face).toBe("bee");
  });

  it("names must be different (any case, any spaces)", () => {
    child("Ravi");
    expect(addChild("ravi ", "fox")).toBe("taken");
    expect(addChild("   ", "fox")).toBe("empty");
    expect(nameTaken("RAVI")).toBe(true);
    expect(loadChildren()).toHaveLength(1);
  });

  it("changes a name or face but keeps the id, so stars stay", () => {
    const a = child("Ravi");
    saveProgress(a.id, applyResult(emptyProgress(), { gameId: "maze", level: 1, stars: 3 }));
    const b = child("Asha");
    expect(updateChild(a.id, { name: "Asha" })).toBe("taken");
    const changed = updateChild(a.id, { name: "Ravi K", face: "owl" }) as Child;
    expect(changed).toMatchObject({ id: a.id, name: "Ravi K", face: "owl" });
    expect(totalStars(loadProgress(a.id))).toBe(3);
    expect(updateChild(b.id, { name: "Asha" })).toMatchObject({ name: "Asha" });
  });
});

describe("each child's progress is their own", () => {
  it("stars never mix between children", () => {
    const a = child("Ravi");
    const b = child("Asha");
    saveProgress(a.id, applyResult(emptyProgress(), { gameId: "count-tap", level: 2, stars: 3 }));
    expect(loadProgress(a.id).games["count-tap"].levels["2"]).toBe(3);
    expect(totalStars(loadProgress(b.id))).toBe(0);
    expect(data.has(childKey(a.id, "progress"))).toBe(true);
    expect(data.has(childKey(b.id, "progress"))).toBe(false);
  });

  it("read stories never mix between children", () => {
    const a = child("Ravi");
    const b = child("Asha");
    saveStoryRead(a.id, "thirsty-crow");
    saveStoryRead(a.id, "thirsty-crow");
    expect(loadStoriesRead(a.id)).toEqual(["thirsty-crow"]);
    expect(loadStoriesRead(b.id)).toEqual([]);
  });

  it("removing a child deletes only their things", () => {
    const a = child("Ravi");
    const b = child("Asha");
    saveProgress(a.id, applyResult(emptyProgress(), { gameId: "maze", level: 1, stars: 2 }));
    saveProgress(b.id, applyResult(emptyProgress(), { gameId: "maze", level: 1, stars: 3 }));
    saveStoryRead(a.id, "goldilocks");
    setCurrentChildId(a.id);
    removeChild(a.id);
    expect(loadChildren().map((c) => c.id)).toEqual([b.id]);
    expect(data.has(childKey(a.id, "progress"))).toBe(false);
    expect(data.has(childKey(a.id, "stories_read"))).toBe(false);
    expect(totalStars(loadProgress(b.id))).toBe(3);
    expect(currentChildId()).toBeNull();
  });
});

describe("who is playing", () => {
  it("is kept for this app visit only (sessionStorage)", () => {
    const a = child("Ravi");
    setCurrentChildId(a.id);
    expect(currentChildId()).toBe(a.id);
    expect(session.size).toBe(1);
    expect([...data.keys()].some((k) => k.includes("current"))).toBe(false);
  });
});

describe("moving data from older versions", () => {
  it("moves the old single child, with stars, face and read stories", () => {
    data.set("kg_child_name", JSON.stringify("Krishil"));
    data.set("kg_child_face", JSON.stringify("tiger"));
    data.set("kg_progress", JSON.stringify(applyResult(emptyProgress(), { gameId: "maze", level: 1, stars: 3 })));
    data.set("kg_stories_read", JSON.stringify(["lion-and-mouse"]));
    const [k] = loadChildren();
    expect(k).toMatchObject({ name: "Krishil", face: "tiger" });
    expect(k.id).toMatch(/^krishil-\d{4}$/);
    expect(totalStars(loadProgress(k.id))).toBe(3);
    expect(loadStoriesRead(k.id)).toEqual(["lion-and-mouse"]);
    // Old keys are gone, and the move happens only once.
    expect(data.has("kg_child_name")).toBe(false);
    expect(loadChildren()).toEqual([k]);
  });

  it("moves a child from the login days, with stars and hearts", () => {
    data.set("kg_user", JSON.stringify({ id: "u1", childName: "Asha" }));
    data.set("kg_progress:u1", JSON.stringify(applyResult(emptyProgress(), { gameId: "maze", level: 1, stars: 2 })));
    data.set("kg_fav_pending:u1", JSON.stringify(["maze"]));
    const [k] = loadChildren();
    expect(k.name).toBe("Asha");
    expect(k.face).toBe(DEFAULT_FACE);
    const p = loadProgress(k.id);
    expect(p.games.maze.levels["1"]).toBe(2);
    expect(p.favorites).toEqual(["maze"]);
  });

  it("uses old waiting results when there is no old saved copy", () => {
    data.set("kg_user", JSON.stringify({ id: "u1", childName: "Asha" }));
    data.set("kg_pending:u1", JSON.stringify([{ gameId: "maze", level: null, stars: 3 }]));
    const [k] = loadChildren();
    expect(loadProgress(k.id).games.maze.surpriseWins).toBe(1);
  });

  it("adds waiting results on top of stars", () => {
    const p = withPending(emptyProgress(), [
      { gameId: "count-tap", level: 1, stars: 2 },
      { gameId: "count-tap", level: 1, stars: 3 },
      { gameId: "count-tap", level: null, stars: 3 },
    ]);
    expect(totalStars(p)).toBe(4);
  });
});

describe("blocked storage", () => {
  it("does not crash", () => {
    const blocked = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
      removeItem: () => {
        throw new Error("blocked");
      },
    } as unknown as Storage;
    globalThis.localStorage = blocked;
    globalThis.sessionStorage = blocked;
    expect(loadChildren()).toEqual([]);
    expect(() => addChild("Ravi", "lion")).not.toThrow();
    expect(() => saveProgress("ravi-1234", emptyProgress())).not.toThrow();
    expect(totalStars(loadProgress("ravi-1234"))).toBe(0);
    expect(currentChildId()).toBeNull();
  });
});

describe("faces (profile picture)", () => {
  it("are animals and bugs, with unique ids", () => {
    expect(new Set(FACES.map((f) => f.id)).size).toBe(FACES.length);
    expect(FACES.map((f) => f.id)).toEqual(expect.arrayContaining(["lion", "spider", "bee", "ladybug"]));
  });

  it("fall back to the default face for an unknown or old id", () => {
    expect(faceOf("lion").emoji).toBe("🦁");
    expect(faceOf("boy").id).toBe(DEFAULT_FACE);
    expect(faceOf(null).id).toBe(DEFAULT_FACE);
  });
});
