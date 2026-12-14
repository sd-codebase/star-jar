import { aThing } from "../../shared/words";
import { useMemo, useRef, useState, type PointerEvent } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import type { Pt } from "./shapes";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

const NEXT_HIT = 9; // how close a tap must be to the next dot (in picture units)
const WRONG_HIT = 4.5;

/** Which way to push a number label so it sits outside the corner, away from its neighbours. */
function labelDir(dots: Pt[], i: number, centroid: Pt): Pt {
  const p = dots[i];
  const prev = dots[(i - 1 + dots.length) % dots.length];
  const next = dots[(i + 1) % dots.length];
  let vx = p[0] - (prev[0] + next[0]) / 2;
  let vy = p[1] - (prev[1] + next[1]) / 2;
  if (Math.hypot(vx, vy) < 1) {
    // A straight side. Use the side's normal, pointing away from the middle.
    vx = -(next[1] - prev[1]);
    vy = next[0] - prev[0];
    if (vx * (p[0] - centroid[0]) + vy * (p[1] - centroid[1]) < 0) {
      vx = -vx;
      vy = -vy;
    }
  }
  const len = Math.hypot(vx, vy) || 1;
  return [vx / len, vy / len];
}

/** What each dot shows. "big" is A, B, C. "small" is a, b, c. */
export type DotLabels = "numbers" | "big" | "small";

const labelFor = (kind: DotLabels, i: number) =>
  kind === "numbers" ? String(i + 1) : kind === "big" ? String.fromCharCode(65 + i) : String.fromCharCode(97 + i);

/** Join the Dots with numbers. */
export const Play = (p: PlayProps) => <Dots {...p} labels="numbers" />;

/** ABC Dots: big letters up to level 5, small letters from level 6. */
export const PlayLetters = (p: PlayProps) => <Dots {...p} labels={p.difficulty >= 6 ? "small" : "big"} />;

function Dots({ seed, difficulty, onDone, labels }: PlayProps & { labels: DotLabels }) {
  const { shape, dots } = useMemo(() => generate(seed, difficulty, labels === "numbers" ? 99 : 26), [seed, difficulty, labels]);
  const [joined, setJoined] = useState(0); // how many dots are joined so far
  const [wobble, setWobble] = useState<number | null>(null);
  const joinedRef = useRef(0);
  const mistakes = useRef(0);
  const pressed = useRef(false);
  const finished = joined >= dots.length;
  const svgRef = useRef<SVGSVGElement>(null);

  const centroid = useMemo<Pt>(() => {
    const sx = dots.reduce((a, p) => a + p[0], 0) / dots.length;
    const sy = dots.reduce((a, p) => a + p[1], 0) / dots.length;
    return [sx, sy];
  }, [dots]);

  const toPoint = (e: PointerEvent<SVGSVGElement>): Pt => {
    const svg = svgRef.current!;
    const m = svg.getScreenCTM();
    if (!m) return [-999, -999];
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return [p.x, p.y];
  };

  const join = () => {
    const n = joinedRef.current + 1;
    joinedRef.current = n;
    setJoined(n);
    if (n >= dots.length) {
      sounds.good();
      window.setTimeout(() => notify(`It is ${aThing(shape.name)}!`, "success"), 300);
      window.setTimeout(() => onDone({ mistakes: mistakes.current }), 2000);
    } else {
      sounds.pop();
    }
  };

  const tryAt = (p: Pt, isTap: boolean) => {
    const k = joinedRef.current;
    if (k >= dots.length) return;
    const dNext = Math.hypot(dots[k][0] - p[0], dots[k][1] - p[1]);
    if (dNext <= (isTap ? NEXT_HIT : NEXT_HIT * 0.7)) {
      join();
      return;
    }
    if (!isTap) return;
    // A wrong dot only counts if the tap is right on it and it is not joined yet.
    let wrong = -1;
    let best = WRONG_HIT;
    for (let i = k + 1; i < dots.length; i++) {
      const d = Math.hypot(dots[i][0] - p[0], dots[i][1] - p[1]);
      if (d < best) {
        best = d;
        wrong = i;
      }
    }
    if (wrong >= 0) {
      mistakes.current += 1;
      sounds.oops();
      notify(labels === "numbers" ? `Find number ${k + 1}.` : `Find ${labelFor(labels, k)}.`, "error");
      setWobble(wrong);
      window.setTimeout(() => setWobble(null), 450);
    }
  };

  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    pressed.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* some browsers refuse capture. Dragging still works inside the picture. */
    }
    tryAt(toPoint(e), true);
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    if (pressed.current) tryAt(toPoint(e), false);
  };
  const onUp = () => {
    pressed.current = false;
  };

  const lineTo = finished ? [...dots, dots[0]] : dots.slice(0, joined);
  const fontSize = dots.length > 20 ? 4 : dots.length > 12 ? 4.6 : 5.4;

  return (
    <div className="jd-wrap">
      <svg
        ref={svgRef}
        className="jd-board"
        viewBox="-8 -8 116 116"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        role="application"
        aria-label={`Join the dots from ${labelFor(labels, 0)} to ${labelFor(labels, dots.length - 1)}`}
      >
        {finished && (
          <g className="jd-reveal">
            <polygon points={shape.outline.map((p) => p.join(",")).join(" ")} fill={shape.fill} stroke="#3a2e39" strokeWidth={2.5} strokeLinejoin="round" />
            {shape.Details && <shape.Details />}
          </g>
        )}
        {lineTo.length > 1 && (
          <polyline
            points={lineTo.map((p) => p.join(",")).join(" ")}
            fill="none"
            stroke="#3a2e39"
            strokeWidth={finished ? 0 : 1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {!finished &&
          dots.map((p, i) => {
            const isNext = i === joined;
            const done = i < joined;
            const [vx, vy] = labelDir(dots, i, centroid);
            const lx = p[0] + vx * 6, ly = p[1] + vy * 6;
            return (
              <g key={i} className={wobble === i ? "jd-wobble" : undefined}>
                {isNext && <circle cx={p[0]} cy={p[1]} r={4.5} className="jd-pulse" />}
                <circle cx={p[0]} cy={p[1]} r={isNext ? 2.6 : 2} fill={done ? "#22c55e" : isNext ? "#f97316" : "#3a2e39"} />
                <text
                  x={lx}
                  y={ly}
                  fontSize={isNext ? fontSize * 1.25 : fontSize}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className={isNext ? "jd-num next" : "jd-num"}
                >
                  {labelFor(labels, i)}
                </text>
              </g>
            );
          })}
      </svg>
    </div>
  );
}
