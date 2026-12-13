import { useEffect } from "react";

/**
 * One size dial for the whole app.
 * `fit` is 1 on a phone held upright. It grows on big screens and shrinks on short ones.
 * Styles multiply sizes by var(--fit). So games use the space they have.
 * `short` is true for a phone turned sideways. Then games sit side by side.
 */
export function computeFit(w: number, h: number): { fit: number; short: boolean } {
  const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
  const short = w > h && h < 500;
  // Sideways phone: the game sits beside its picture, so it needs about half the usual height.
  const raw = short ? Math.min(w / 800, (h - 80) / 300) : Math.min(w / 380, h / 680);
  const fit = short ? clamp(raw, 0.62, 1) : clamp(raw, 0.85, 1.8);
  return { fit: Math.round(fit * 100) / 100, short };
}

/** Keep --fit and data-short on <html> up to date when the screen turns or resizes. */
export function useFitScale(): void {
  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const { fit, short } = computeFit(window.innerWidth, window.innerHeight);
      root.style.setProperty("--fit", String(fit));
      root.dataset.short = short ? "yes" : "no";
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);
}

/** Make a size grow and shrink with --fit. 44 → "calc(44px * var(--fit, 1))". Works inside min() too. */
export function fitSize(size: number | string): string {
  if (typeof size === "number") return `calc(${size}px * var(--fit, 1))`;
  return size.replace(/(\d+(?:\.\d+)?)px/g, "calc($1px * var(--fit, 1))");
}

/**
 * Fit one game to the screen. Finds the biggest --fit (0.55 to 1.8) where the page
 * needs no scrolling, and sets it on the game screen element.
 * - Full search: when the game opens, a new puzzle starts (key), or the screen turns or resizes.
 * - While playing: if something new makes the page scroll, it only shrinks. It never grows
 *   mid-game, so pieces do not jump under a child's finger.
 */
export function useAutoFit(ref: React.RefObject<HTMLElement | null>, key: unknown): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const de = document.documentElement;
    const fits = (f: number) => {
      el.style.setProperty("--fit", String(f));
      // Text shrinks with the game, but never below 0.8, so words stay readable.
      // It must be set here too. A var() on :root is worked out once, at the root.
      el.style.setProperty("--fit-text", String(Math.max(f, 0.8)));
      // Reading these sizes makes the browser lay out the page with the new value.
      // clientWidth, not innerWidth: a phone browser widens innerWidth to take in whatever spills out.
      if (de.scrollHeight > window.innerHeight || de.scrollWidth > de.clientWidth) return false;
      // Keep a few pixels spare under the game. Sizes like 640.4px can round up to a tiny scroll.
      const pad = parseFloat(getComputedStyle(el).paddingBottom) || 0;
      let bottom = 0;
      // A "display: contents" box has no size of its own. Measure what is inside it.
      el.querySelectorAll(".game-stage > *, .game-stage > .sort-game > *").forEach((k) => (bottom = Math.max(bottom, k.getBoundingClientRect().bottom)));
      return bottom + window.scrollY + pad + 3 <= window.innerHeight;
    };
    const search = () => {
      let lo = 0.55, hi = 2.2;
      // Sizes do not always fit in order. Chips can wrap to a new row at a small size.
      // So if the smallest size fails, try a few sizes above it.
      while (!fits(lo)) {
        lo = Math.round((lo + 0.05) * 100) / 100;
        if (lo > 1) {
          fits(0.55);
          return;
        }
      }
      for (let i = 0; i < 9; i++) {
        const mid = (lo + hi) / 2;
        if (fits(mid)) lo = mid;
        else hi = mid;
      }
      // Round down to a tidy value. Check it really fits, because wrapping can change at any size.
      let f = Math.floor(lo * 100) / 100;
      for (let i = 0; i < 30 && !fits(f) && f > 0.55; i++) f = Math.round((f - 0.02) * 100) / 100;
    };
    // Search again when the game changes: a new round, a new board, a picker that closes.
    // A short wait groups many changes into one search.
    let timer: number | undefined;
    const later = (ms: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(search, ms);
    };
    // Wait one frame so the game has drawn. Search again when the font has loaded,
    // and once more after the opening animations.
    let frame = requestAnimationFrame(search);
    document.fonts?.ready.then(() => { frame = requestAnimationFrame(search); });
    const settle = window.setTimeout(search, 700);
    const onResize = () => later(120);
    window.addEventListener("resize", onResize);
    const mo = new MutationObserver(() => later(80));
    mo.observe(el, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.clearTimeout(settle);
      window.removeEventListener("resize", onResize);
      mo.disconnect();
    };
  }, [ref, key]);
}
