import { describe, expect, it } from "vitest";
import { computeFit, fitSize } from "./fit";

describe("fit", () => {
  it("is about 1 on phones held upright", () => {
    expect(computeFit(390, 664).fit).toBeGreaterThanOrEqual(0.9);
    expect(computeFit(390, 664).fit).toBeLessThanOrEqual(1);
    expect(computeFit(360, 640).short).toBe(false);
  });
  it("grows on big screens, with a top limit", () => {
    expect(computeFit(1920, 1080).fit).toBeGreaterThan(1.4);
    expect(computeFit(3840, 2160).fit).toBe(1.8);
  });
  it("is short and smaller on a phone turned sideways", () => {
    const f = computeFit(750, 342);
    expect(f.short).toBe(true);
    expect(f.fit).toBeLessThan(1);
    expect(f.fit).toBeGreaterThanOrEqual(0.62);
  });
  it("a short desktop window is not a sideways phone if it is tall enough", () => {
    expect(computeFit(1280, 720).short).toBe(false);
  });
  it("fitSize wraps pixel sizes", () => {
    expect(fitSize(44)).toBe("calc(44px * var(--fit, 1))");
    expect(fitSize("min(150px, 36vw)")).toBe("min(calc(150px * var(--fit, 1)), 36vw)");
    expect(fitSize("100%")).toBe("100%");
  });
});
