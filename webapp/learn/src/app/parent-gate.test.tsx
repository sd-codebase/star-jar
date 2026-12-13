import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router";
import { isRightAnswer, makeSum } from "./parent-sum";
import { ParentGate } from "./ParentGate";
import { Welcome } from "./Welcome";
import { FACES } from "../shared/faces";
import { ChildProvider } from "../shared/ChildContext";

/** Numbers in a fixed order, so the test is the same every time. */
function seq(...xs: number[]) {
  let i = 0;
  return () => xs[i++ % xs.length];
}

describe("grown-up sum", () => {
  it("is always a 3-digit number plus a 1-digit number", () => {
    for (let i = 0; i < 500; i++) {
      const { a, b } = makeSum();
      expect(a).toBeGreaterThanOrEqual(100);
      expect(a).toBeLessThanOrEqual(999);
      expect(b).toBeGreaterThanOrEqual(1);
      expect(b).toBeLessThanOrEqual(9);
    }
  });

  it("covers both ends", () => {
    expect(makeSum(seq(0, 0))).toEqual({ a: 100, b: 1 });
    expect(makeSum(seq(0.9999, 0.9999))).toEqual({ a: 999, b: 9 });
  });

  it("gives a new sum after a wrong answer", () => {
    const last = { a: 100, b: 1 };
    // The first try repeats the last sum. It must pick again.
    expect(makeSum(seq(0, 0, 0.5, 0.5), last)).not.toEqual(last);
  });

  it("only takes the right answer", () => {
    const sum = { a: 347, b: 6 };
    expect(isRightAnswer(sum, "353")).toBe(true);
    expect(isRightAnswer(sum, " 353 ")).toBe(true);
    expect(isRightAnswer(sum, "352")).toBe(false);
    expect(isRightAnswer(sum, "")).toBe(false);
    expect(isRightAnswer(sum, "353.0")).toBe(false);
    expect(isRightAnswer(sum, "abc")).toBe(false);
  });
});

describe("grown-ups page lock", () => {
  it("shows the sum, not the page, when you open /grown-ups", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/grown-ups"]}>
        <Routes>
          <Route path="/grown-ups" element={<ParentGate firstSum={{ a: 347, b: 6 }} />}>
            <Route index element={<p>SECRET PAGE</p>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );
    expect(html).toContain("347 + 6 = ?");
    expect(html).not.toContain("SECRET PAGE");
  });
});

describe("first visit", () => {
  it("asks only for the child's name and face", () => {
    const html = renderToStaticMarkup(<ChildProvider><Welcome /></ChildProvider>);
    expect(html).toContain("What is your child&#x27;s name?");
    // One box only. No phone number and no code.
    expect(html.match(/<input/g)).toHaveLength(1);
    expect(html).not.toMatch(/whatsapp|phone|code|type="tel"/i);
  });

  it("offers animal and bug faces only, and waits for a name and a face", () => {
    const html = renderToStaticMarkup(<ChildProvider><Welcome /></ChildProvider>);
    expect(html).toContain("Pick a face");
    expect(html.match(/role="radio"/g)?.length).toBe(FACES.length);
    // No human faces.
    for (const f of ["👦", "👧", "🧒", "🧑", "👶"]) expect(html).not.toContain(f);
    // "Let's play!" waits for a name and a face.
    expect(html).toMatch(/<button[^>]*disabled[^>]*>Let&#x27;s play!/);
  });
});
