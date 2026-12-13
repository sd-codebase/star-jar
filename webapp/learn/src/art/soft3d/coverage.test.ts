import { describe, expect, it } from "vitest";
import { SOFT3D } from "./index";
import { PICS } from "../../data/pics";
import { ITEMS } from "../registry";

describe("Smooth 3D pictures", () => {
  it("every picture in the app has a Smooth 3D drawing", () => {
    const ids = new Set([...Object.keys(PICS), ...Object.keys(ITEMS)]);
    const missing = [...ids].filter((id) => !SOFT3D[id]);
    expect(missing).toEqual([]);
  });
});
