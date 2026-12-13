import { useMemo, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, type ColourPart, type ColourRound } from "./generator";
import { COLORS, type ColorName } from "../../data/colors";
import { INK } from "../../art/parts";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

// The picture box is 200 wide and 160 tall.
const BIG = { x: 62, base: 140, size: 132, left: 0, right: 124 };
const SMALL = { x: 154, base: 140, size: 100, left: 124, right: 200 };

/** Where the ink of a letter starts and stops, top to bottom. So each part gets a fair share. */
function inkSpan(kind: "big" | "small", letter: string) {
  if (kind === "big") return { top: 46, bottom: letter === "Q" ? 154 : 143 };
  const l = letter.toLowerCase();
  const top = "bdfhklt".includes(l) ? 64 : l === "i" || l === "j" ? 70 : 88;
  return { top, bottom: "gjpqy".includes(l) ? 160 : 143 };
}
const DECO = [
  { x: 108, y: 18, d: "M0 -11 L3 -3.5 L11 -3.5 L4.5 1.5 L7 9.5 L0 4.5 L-7 9.5 L-4.5 1.5 L-11 -3.5 L-3 -3.5 Z" },
  { x: 182, y: 22, d: "M0 9 C-14 -1 -9 -12 0 -5 C9 -12 14 -1 0 9 Z" },
  { x: 184, y: 64, d: "M-9 0 A9 9 0 1 0 9 0 A9 9 0 1 0 -9 0 Z" },
];

/** The top and bottom of one band of a letter. */
function band(kind: "big" | "small", letter: string, index: number, count: number) {
  const { top, bottom } = inkSpan(kind, letter);
  const h = (bottom - top) / count;
  return { y: top + h * index, h, left: kind === "big" ? BIG.left : SMALL.left, right: kind === "big" ? BIG.right : SMALL.right };
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const [paint, setPaint] = useState<ColorName | null>(null);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Picture key={round} r={puzzle.rounds[round]} free={puzzle.free} paint={paint} miss={miss} onFinish={() => void next(1300)} />
      <div className="cl-paints" role="radiogroup" aria-label="Paints">
        {puzzle.paints.map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={paint === c}
            aria-label={c}
            className={`cl-paint ${paint === c ? "on" : ""}`}
            style={{ background: COLORS[c] }}
            onClick={() => {
              sounds.tap();
              setPaint(c);
            }}
          />
        ))}
      </div>
    </>
  );
}

function Picture({ r, free, paint, miss, onFinish }: { r: ColourRound; free: boolean; paint: ColorName | null; miss: () => void; onFinish: () => void }) {
  const [fill, setFill] = useState<Record<number, ColorName>>({});
  const [wobble, setWobble] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const counts = { big: r.bigBands, small: r.smallBands };

  const tap = (p: ColourPart) => {
    if (finished) return;
    if (!paint) {
      notify("First pick a paint at the bottom.", "warning");
      return;
    }
    if (!free && fill[p.id]) return;
    if (!free && p.color !== paint) {
      miss();
      sounds.oops();
      notify("Look at the dot. Use that colour.", "error");
      setWobble(p.id);
      setTimeout(() => setWobble(null), 450);
      return;
    }
    sounds.pop();
    const n = { ...fill, [p.id]: paint };
    setFill(n);
    if (r.parts.every((x) => n[x.id]) && !free) {
      setFinished(true);
      notify(`What a colourful ${r.letter}!`, "success", 1500);
      onFinish();
    }
  };

  const allFilled = r.parts.every((x) => fill[x.id]);

  return (
    <>
      <div className="play-card cl-card">
        <svg viewBox="0 0 200 160" className="cl-svg" role="img" aria-label={`Colour the letters ${r.letter} and ${r.letter.toLowerCase()}`}>
          <defs>
            {r.parts
              .filter((p) => p.kind !== "deco")
              .map((p) => {
                const b = band(p.kind as "big" | "small", r.letter, p.index, counts[p.kind as "big" | "small"]);
                return (
                  <clipPath key={p.id} id={`cl-clip-${r.letter}-${p.id}`}>
                    <rect x={b.left} y={b.y} width={b.right - b.left} height={b.h + 0.3} />
                  </clipPath>
                );
              })}
          </defs>
          {/* One thick ink copy of each letter sits under the colours. Only its outer edge shows. */}
          {(["big", "small"] as const).map((k) => {
            const L = k === "big" ? BIG : SMALL;
            return (
              <text key={k} x={L.x} y={L.base} fontSize={L.size} textAnchor="middle" fill={INK} stroke={INK} strokeWidth={7} strokeLinejoin="round" pointerEvents="none">
                {k === "big" ? r.letter : r.letter.toLowerCase()}
              </text>
            );
          })}
          {r.parts.map((p) => {
            const color = fill[p.id] ? COLORS[fill[p.id]] : "#fff";
            const cls = `cl-part ${wobble === p.id ? "cl-wobble" : ""}`;
            if (p.kind === "deco") {
              const d = DECO[p.index];
              return (
                <g key={p.id} transform={`translate(${d.x} ${d.y}) scale(1.15)`}>
                  <motion.path d={d.d} fill={color} stroke={INK} strokeWidth={2} strokeLinejoin="round" className={cls} onClick={() => tap(p)} />
                  {!free && !fill[p.id] && p.color && <circle r={3} fill={COLORS[p.color]} stroke={INK} strokeWidth={0.8} pointerEvents="none" />}
                </g>
              );
            }
            const L = p.kind === "big" ? BIG : SMALL;
            const b = band(p.kind, r.letter, p.index, counts[p.kind]);
            const dotX = p.kind === "big" ? 7 : 193;
            return (
              <g key={p.id}>
                <text
                  x={L.x}
                  y={L.base}
                  fontSize={L.size}
                  textAnchor="middle"
                  className={cls}
                  fill={color}
                  clipPath={`url(#cl-clip-${r.letter}-${p.id})`}
                  onClick={() => tap(p)}
                >
                  {p.kind === "big" ? r.letter : r.letter.toLowerCase()}
                </text>
                {!free && p.color && (
                  <circle cx={dotX} cy={b.y + b.h / 2} r={4.2} fill={COLORS[p.color]} stroke={INK} strokeWidth={0.8} opacity={fill[p.id] ? 0.35 : 1} />
                )}
              </g>
            );
          })}
          {/* Thin lines show where the letter parts meet. */}
          {(["big", "small"] as const).map((k) =>
            Array.from({ length: counts[k] - 1 }, (_, i) => {
              const b = band(k, r.letter, i + 1, counts[k]);
              return <line key={`${k}${i}`} x1={b.left + 4} x2={b.right - 4} y1={b.y} y2={b.y} className="cl-cut" />;
            }),
          )}
        </svg>
      </div>
      {free && allFilled && !finished && (
        <button
          type="button"
          className="big-btn go"
          onClick={() => {
            setFinished(true);
            sounds.good();
            notify(`What a colourful ${r.letter}!`, "success", 1500);
            onFinish();
          }}
        >
          Done ✓
        </button>
      )}
    </>
  );
}
