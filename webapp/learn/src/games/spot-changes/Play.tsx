import { useId, useMemo, useRef, useState, type PointerEvent } from "react";
import type { PlayProps } from "../types";
import { SCENE_H, SCENE_W, generate, hitRadius, type ItemInfo, type SceneItem, type SpotPuzzle } from "./generator";
import { allItems } from "../../art/registry";
import { Art } from "../../art/Art";
import { RoundDots } from "../../shared/ui";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

// Pictures that clearly face one way. Flipping a round thing (like a ball) shows no change.
const FACES_ONE_WAY = new Set(["fish", "car", "duck", "bee", "banana", "carrot", "bird", "horse", "elephant", "snail", "whale", "dolphin", "shark", "turtle", "bus", "truck", "train", "plane", "boat", "rocket", "giraffe", "crocodile", "squirrel", "mouse", "rabbit", "dog", "pig", "cow", "sheep", "goat", "chick", "hen"]);

/**
 * Themed scenes, like the backdrops in Spot the Differences and Placemats (farm, garden, town, picnic).
 * Every fifth puzzle mixes all pictures, like before.
 */
const SCENE_THEMES: string[][] = [["animal"], ["bug", "nature", "fruit"], ["vehicle", "thing"], ["food", "fruit", "veg"]];
export const themeFor = (seed: number): string[] | null => SCENE_THEMES[seed % 5] ?? null;

function poolFromArt(seed: number): ItemInfo[] {
  const theme = themeFor(seed);
  return allItems()
    .filter((i) => i.id !== "sun" && (!theme || theme.includes(i.category)))
    .map((i) => ({
      id: i.id,
      canFlip: FACES_ONE_WAY.has(i.id) || i.category === "vehicle",
      canRecolor: !i.color || !["white", "grey", "black", "brown"].includes(i.color),
    }));
}

function Scene({
  p,
  items,
  found,
  hint,
  onTap,
}: {
  p: SpotPuzzle;
  items: SceneItem[];
  found: number[];
  hint: number | null;
  onTap: (x: number, y: number) => void;
}) {
  const fid = useId().replace(/:/g, "");
  const ref = useRef<SVGSVGElement>(null);
  const hues = [...new Set(items.map((i) => i.hue).filter(Boolean))];

  const down = (e: PointerEvent<SVGSVGElement>) => {
    const m = ref.current?.getScreenCTM();
    if (!m) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    onTap(pt.x, pt.y);
  };

  return (
    <svg ref={ref} className="sc-scene" viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} onPointerDown={down} role="img" aria-label="Picture">
      <defs>
        {hues.map((h) => (
          <filter key={h} id={`hue-${fid}-${h}`} colorInterpolationFilters="sRGB">
            <feColorMatrix type="hueRotate" values={String(h)} />
          </filter>
        ))}
      </defs>
      <rect width={SCENE_W} height={SCENE_H} fill={p.sky} />
      <path d={`M0 58 Q40 50 80 58 T160 56 V100 H0z`} fill={p.ground} />
      {p.clouds.map((c, i) => (
        <g key={i} fill="#fff" opacity={0.95}>
          <ellipse cx={c.x} cy={c.y} rx={c.s} ry={c.s * 0.55} />
          <ellipse cx={c.x - c.s * 0.8} cy={c.y + 2} rx={c.s * 0.7} ry={c.s * 0.45} />
          <ellipse cx={c.x + c.s * 0.8} cy={c.y + 2} rx={c.s * 0.7} ry={c.s * 0.45} />
        </g>
      ))}
      <g transform={`translate(${p.sunLeft ? 4 : SCENE_W - 26} 3)`}>
        <Art id="sun" size={22} decorative inSvg />
      </g>
      {items.map((it, i) => {
        if (it.hidden) return null;
        const s = it.size * it.scale;
        return (
          <g key={i} transform={`translate(${it.x - s / 2} ${it.y - s / 2})`} filter={it.hue ? `url(#hue-${fid}-${it.hue})` : undefined}>
            <Art id={it.id} size={s} flip={it.flip} decorative inSvg />
          </g>
        );
      })}
      {found.map((i) => (
        <circle key={`f${i}`} className="sc-ring" cx={items[i].x} cy={items[i].y} r={hitRadius(p.a[i], p.b[i]) - 3} />
      ))}
      {hint !== null && <circle className="sc-hint" cx={items[hint].x} cy={items[hint].y} r={hitRadius(p.a[hint], p.b[hint])} />}
    </svg>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty, poolFromArt(seed)), [seed, difficulty]);
  const [found, setFound] = useState<number[]>([]);
  const [hint, setHint] = useState<number | null>(null);
  const foundRef = useRef<number[]>([]);
  const wrong = useRef(0);
  const wrongInARow = useRef(0);
  const finished = useRef(false);
  const total = puzzle.changes.length;

  const tap = (x: number, y: number) => {
    if (finished.current) return;
    let best = -1;
    let bestD = Infinity;
    for (const c of puzzle.changes) {
      const it = puzzle.a[c.index];
      const d = Math.hypot(it.x - x, it.y - y);
      if (d <= hitRadius(it, puzzle.b[c.index]) && d < bestD) {
        best = c.index;
        bestD = d;
      }
    }
    if (best >= 0) {
      if (foundRef.current.includes(best)) return;
      const next = [...foundRef.current, best];
      foundRef.current = next;
      setFound(next);
      setHint(null);
      wrongInARow.current = 0;
      sounds.good();
      if (next.length >= total) {
        finished.current = true;
        notify("You found them all!", "success");
        window.setTimeout(() => onDone({ mistakes: Math.floor(wrong.current / 2) }), 1200);
      } else {
        notify(`Yes! ${total - next.length} more.`, "success");
      }
      return;
    }
    // A tap on nothing that changed. Be gentle.
    wrong.current += 1;
    wrongInARow.current += 1;
    sounds.oops();
    if (wrongInARow.current >= 4) {
      wrongInARow.current = 0;
      const left = puzzle.changes.find((c) => !foundRef.current.includes(c.index));
      if (left) {
        setHint(left.index);
        notify("Look here!", "info");
        window.setTimeout(() => setHint(null), 2200);
      }
    }
  };

  return (
    <div className="sc-wrap">
      <RoundDots total={total} done={found.length} />
      <div className="sc-pair">
        <Scene p={puzzle} items={puzzle.a} found={found} hint={null} onTap={tap} />
        <Scene p={puzzle} items={puzzle.b} found={found} hint={hint} onTap={tap} />
      </div>
      <p className="sc-hint-text">
        Find <b>{total}</b> things that are different!
      </p>
    </div>
  );
}
