import { useMemo, useRef, useState, type PointerEvent } from "react";
import type { PlayProps } from "../types";
import { generate, type PathRound } from "./generator";
import { SHAPES } from "./paths";
import { advance, canStart, resample, slipped, strokeDone } from "../trace-letter/trace";
import type { Pt } from "../trace-letter/strokes";
import { Pic } from "../../art/Pic";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "../trace-letter/style.css";
import "./style.css";

const toD = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const slips = useRef(0);
  const finish = useMemo(() => (r: { mistakes: number }) => onDone({ mistakes: Math.floor((r.mistakes + slips.current) / 2) }), [onDone]);
  const { round, total, next } = useRounds(puzzle.rounds.length, finish);
  const r = puzzle.rounds[round];
  return (
    <>
      <RoundDots total={total} done={round} />
      <Board
        key={round}
        r={r}
        tol={puzzle.tol}
        onSlip={() => (slips.current += 1)}
        onFinish={() => {
          notify(r.who ? "Home at last!" : `You drew a ${SHAPES[r.shape].name}!`, "success", 1300);
          void next(1300);
        }}
      />
    </>
  );
}

function Board({ r, tol, onSlip, onFinish }: { r: PathRound; tol: number; onSlip: () => void; onFinish: () => void }) {
  const pts = useMemo(() => resample(SHAPES[r.shape].pts), [r.shape]);
  const [at, setAt] = useState(0);
  const atRef = useRef(0);
  const dragging = useRef(false);
  const done = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const toBox = (e: PointerEvent<SVGSVGElement>): Pt | null => {
    const m = svgRef.current?.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };

  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    if (done.current) return;
    const p = toBox(e);
    if (!p) return;
    if (!canStart(pts, atRef.current, p, tol)) {
      notify(atRef.current === 0 ? "Start at the green dot." : "Go on from the orange dot.", "warning", 1600);
      return;
    }
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* Some browsers refuse capture. Tracing still works inside the box. */
    }
    dragging.current = true;
    onMove(e);
  };

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!dragging.current || done.current) return;
    const p = toBox(e);
    if (!p) return;
    if (slipped(pts, atRef.current, p, tol)) {
      dragging.current = false;
      onSlip();
      sounds.oops();
      notify(atRef.current === 0 ? "Oops! Start at the green dot." : "Oops! Go on from the orange dot.", "error", 1600);
      return;
    }
    const n = advance(pts, atRef.current, p, tol);
    if (n !== atRef.current) {
      atRef.current = n;
      setAt(n);
      if (strokeDone(pts, n)) {
        done.current = true;
        dragging.current = false;
        sounds.good();
        onFinish();
      }
    }
  };

  const onUp = () => {
    dragging.current = false;
  };

  const d = toD(pts);
  const start = pts[0];
  const end = pts[pts.length - 1];
  const head = pts[at];
  const ang = (() => {
    const a = pts[Math.min(4, pts.length - 1)], b = pts[Math.min(10, pts.length - 1)];
    return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  })();
  const arrowAt = pts[Math.min(10, pts.length - 1)];

  return (
    <svg
      ref={svgRef}
      className="tl-board tp-board"
      viewBox="0 0 100 100"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      role="img"
      aria-label={r.who ? `Help the ${r.who} go home` : `Trace the ${SHAPES[r.shape].name}`}
    >
      <path d={d} className="tl-road" strokeWidth={14} />
      <path d={d} className="tl-dots" />
      {at > 0 && <path d={toD(pts.slice(0, at + 1))} className="tl-ink" />}
      {r.home && (
        <g transform={`translate(${end.x - 9} ${end.y - 9})`} pointerEvents="none">
          <Pic id={r.home} size={18} decorative inSvg />
        </g>
      )}
      {at === 0 && (
        <g transform={`translate(${arrowAt.x} ${arrowAt.y}) rotate(${ang})`} className="tl-arrow">
          <path d="M-7 0H0M-3.5 -3.5L0 0L-3.5 3.5" />
        </g>
      )}
      <circle cx={start.x} cy={start.y} r={5.5} className="tl-start" />
      {r.who ? (
        <g transform={`translate(${head.x - 8} ${head.y - 8})`} pointerEvents="none">
          <Pic id={r.who} size={16} decorative inSvg />
        </g>
      ) : (
        at > 0 && <circle cx={head.x} cy={head.y} r={5.5} className="tl-knob pulse" />
      )}
    </svg>
  );
}
