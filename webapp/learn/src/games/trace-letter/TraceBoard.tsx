import { useMemo, useRef, useState, type PointerEvent } from "react";
import { BASE, MID, TAIL, TOP, type Pt, type Stroke } from "./strokes";
import { advance, canStart, isDot, resample, slipped, strokeDone } from "./trace";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";

const toD = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");

/**
 * A box with writing lines and dotted strokes to trace with a finger.
 * Used by Trace a Letter and Trace a Number.
 * width: the box width (100 for a letter). tail: show the line for tails (g, j, p…).
 */
export function TraceBoard({
  strokes,
  width = 100,
  tail = false,
  faint,
  tol,
  label,
  onSlip,
  onFinish,
}: {
  strokes: Stroke[];
  width?: number;
  tail?: boolean;
  faint: boolean;
  tol: number;
  label: string;
  onSlip: () => void;
  onFinish: () => void;
}) {
  const paths = useMemo(() => strokes.map((s) => resample(s)), [strokes]);
  const [cur, setCur] = useState(0);
  const [at, setAt] = useState(0);
  const atRef = useRef(0);
  const curRef = useRef(0);
  const dragging = useRef(false);
  const finished = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const toBox = (e: PointerEvent<SVGSVGElement>): Pt | null => {
    const m = svgRef.current?.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };

  const endStroke = () => {
    dragging.current = false;
    const n = curRef.current + 1;
    curRef.current = n;
    atRef.current = 0;
    setCur(n);
    setAt(0);
    if (n >= strokes.length) {
      finished.current = true;
      sounds.good();
      onFinish();
    } else {
      sounds.pop();
    }
  };

  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    if (finished.current) return;
    const p = toBox(e);
    if (!p) return;
    const pts = paths[curRef.current];
    if (isDot(strokes[curRef.current])) {
      if (canStart(pts, 0, p, tol)) endStroke();
      else notify("Tap the green dot.", "warning", 1600);
      return;
    }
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
    if (!dragging.current || finished.current) return;
    const p = toBox(e);
    if (!p) return;
    const pts = paths[curRef.current];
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
      if (strokeDone(pts, n)) endStroke();
    }
  };

  const onUp = () => {
    dragging.current = false;
  };

  const roadW = faint ? 11 : 14;
  return (
    <svg
      ref={svgRef}
      className={`tl-board ${faint ? "faint" : ""} ${width > 100 ? "wide" : ""}`}
      viewBox={`0 0 ${width} ${tail ? 122 : 100}`}
      style={{ ["--ratio" as string]: width / (tail ? 122 : 100) }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      role="img"
      aria-label={`${label} ${strokes.length} ${strokes.length === 1 ? "line" : "lines"}.`}
    >
      {/* Writing lines */}
      <line x1="2" x2={width - 2} y1={TOP} y2={TOP} className="tl-rule" />
      <line x1="2" x2={width - 2} y1={MID} y2={MID} className="tl-rule mid" />
      <line x1="2" x2={width - 2} y1={BASE} y2={BASE} className="tl-rule base" />
      {tail && <line x1="2" x2={width - 2} y1={TAIL} y2={TAIL} className="tl-rule mid" />}

      {paths.map((pts, i) => {
        const dot = isDot(strokes[i]);
        const d = toD(pts);
        const s = pts[0];
        if (dot) {
          return (
            <g key={i}>
              <circle cx={s.x} cy={s.y} r={roadW / 2} className="tl-road-dot" />
              {i < cur && <circle cx={s.x} cy={s.y} r={4.5} className="tl-done-dot" />}
              {i === cur && <circle cx={s.x} cy={s.y} r={5} className="tl-start pulse" />}
            </g>
          );
        }
        return (
          <g key={i}>
            <path d={d} className="tl-road" strokeWidth={roadW} />
            {!faint && i >= cur && <path d={d} className="tl-dots" />}
            {i < cur && <path d={d} className="tl-ink" />}
            {i === cur && at > 0 && <path d={toD(pts.slice(0, at + 1))} className="tl-ink" />}
            {i > cur && !faint && (
              <text x={s.x} y={s.y} className="tl-num later">
                {i + 1}
              </text>
            )}
          </g>
        );
      })}

      {/* The stroke to trace now: start dot with its number, an arrow, and the orange finger dot. */}
      {cur < paths.length && !isDot(strokes[cur]) && (
        <g>
          {at === 0 && <Arrow pts={paths[cur]} />}
          <circle cx={paths[cur][0].x} cy={paths[cur][0].y} r={5.5} className="tl-start" />
          <text x={paths[cur][0].x} y={paths[cur][0].y} className="tl-num">
            {cur + 1}
          </text>
          {at > 0 && <circle cx={paths[cur][at].x} cy={paths[cur][at].y} r={5.5} className="tl-knob pulse" />}
        </g>
      )}
    </svg>
  );
}

/** A small arrow that shows which way to go. It sits just after the start. */
function Arrow({ pts }: { pts: Pt[] }) {
  const a = pts[Math.min(5, pts.length - 1)];
  const b = pts[Math.min(13, pts.length - 1)];
  const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  return (
    <g transform={`translate(${b.x} ${b.y}) rotate(${ang})`} className="tl-arrow">
      <path d="M-7 0H0M-3.5 -3.5L0 0L-3.5 3.5" />
    </g>
  );
}
