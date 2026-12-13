import { describe, expect, it } from "vitest";
import { generate, partCount } from "./generator";
import { BODY_PICTURES } from "./pictures";

describe("body-parts generator", () => {
  it("is the same for the same seed", () => {
    expect(generate(4, 6).labels).toEqual(generate(4, 6).labels);
  });
  it("labels match the chosen parts", () => {
    for (let seed = 1; seed < 200; seed++) {
      const d = 1 + (seed % 10);
      const p = generate(seed, d);
      expect(p.parts.length).toBe(partCount(d));
      expect([...p.labels].sort()).toEqual(p.parts.map((x) => x.word).sort());
    }
  });
  it("pictures have unique words and spots far apart", () => {
    // 6 pictures, plus the big face added from the Posters "My Body" page.
    expect(BODY_PICTURES.length).toBe(7);
    for (const pic of BODY_PICTURES) {
      const words = pic.parts.map((p) => p.word);
      expect(new Set(words).size).toBe(words.length);
      for (let i = 0; i < pic.parts.length; i++)
        for (let j = i + 1; j < pic.parts.length; j++) {
          const [a, b] = [pic.parts[i].spot, pic.parts[j].spot];
          expect(Math.hypot(a[0] - b[0], a[1] - b[1])).toBeGreaterThanOrEqual(19);
        }
    }
  });
});
