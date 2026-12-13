import { describe, expect, it } from "vitest";
import { bestVoice, getSpeed, isIndian, onSpeed, setSpeed, SPEEDS } from "./speak";

const v = (name: string, lang: string, localService = true) => ({ name, lang, localService });

describe("story voice", () => {
  it("picks Indian English over UK and US", () => {
    expect(bestVoice([v("Daniel", "en-GB"), v("Samantha", "en-US"), v("Rishi", "en-IN")])?.name).toBe("Rishi");
  });
  it("reads Android style lang codes", () => {
    expect(bestVoice([v("English UK", "en_GB"), v("English India", "en_IN")])?.name).toBe("English India");
  });
  it("prefers a nicer Indian voice", () => {
    expect(bestVoice([v("Microsoft Heera", "en-IN"), v("Microsoft Neerja Online (Natural) - English (India)", "en-IN", false)])?.name).toContain("Neerja");
  });
  it("uses a Hindi voice before a non-Indian English one", () => {
    const b = bestVoice([v("Daniel", "en-GB"), v("Lekha", "hi-IN")]);
    expect(b?.name).toBe("Lekha");
    expect(isIndian(b)).toBe(true);
  });
  it("falls back to any English voice", () => {
    const b = bestVoice([v("Thomas", "fr-FR"), v("Samantha", "en-US")]);
    expect(b?.name).toBe("Samantha");
    expect(isIndian(b)).toBe(false);
  });
  it("never picks a non-English, non-Indian voice", () => {
    expect(bestVoice([v("Thomas", "fr-FR"), v("Anna", "de-DE")])).toBeNull();
  });
});

describe("talking speed", () => {
  it("has the 3 speeds the user asked for", () => {
    expect([...SPEEDS]).toEqual([1, 0.85, 0.7]);
  });

  it("changes the speed and tells listeners", () => {
    const heard: number[] = [];
    const off = onSpeed((n) => heard.push(n));
    setSpeed(0.7);
    expect(getSpeed()).toBe(0.7);
    off();
    setSpeed(1);
    expect(heard).toEqual([0.7]);
  });
});
