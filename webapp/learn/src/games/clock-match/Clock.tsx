import type { PointerEvent as RPointerEvent, Ref } from "react";
import { fmt, hourAngle, minuteAngle, words, type Time } from "./time";
import "./clock.css";

const C = 100; // centre of the face, in a 200 by 200 box
const pt = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) };
};

/**
 * A clock with hands, drawn like a wristwatch.
 * The hour hand is short, thick and red. The minute hand is long, thin and blue.
 * ring: the 5, 10, 15… minute numbers round the outside, to help count in fives.
 */
export function AnalogClock({
  time,
  ring = "off",
  strap = false,
  className = "",
  label,
  svgRef,
  onPointerDown,
  onPointerMove,
  onPointerUp,
}: {
  time: Time;
  ring?: "on" | "faint" | "off";
  strap?: boolean;
  className?: string;
  label?: string;
  svgRef?: Ref<SVGSVGElement>;
  onPointerDown?: (e: RPointerEvent<SVGSVGElement>) => void;
  onPointerMove?: (e: RPointerEvent<SVGSVGElement>) => void;
  onPointerUp?: (e: RPointerEvent<SVGSVGElement>) => void;
}) {
  const pad = ring === "off" ? 4 : 22;
  const top = strap ? 40 : 0;
  const hEnd = pt(hourAngle(time), 46);
  const mEnd = pt(minuteAngle(time), 72);
  return (
    <svg
      ref={svgRef}
      className={`clock ${className}`}
      viewBox={`${-pad} ${-pad - top} ${200 + pad * 2} ${200 + pad * 2 + top * 2}`}
      // label "" hides the clock from screen readers. The button around it says the time.
      role={label === "" ? undefined : "img"}
      aria-hidden={label === "" || undefined}
      aria-label={label === "" ? undefined : (label ?? `A clock showing ${fmt(time)}`)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {strap && (
        <g className="clock-strap">
          <rect x={62} y={-pad - top} width={76} height={top + pad + 20} rx={10} />
          <rect x={62} y={180} width={76} height={top + pad + 20} rx={10} />
        </g>
      )}
      <circle cx={C} cy={C} r={96} className="clock-rim" />
      <circle cx={C} cy={C} r={88} className="clock-face" />
      {Array.from({ length: 60 }, (_, i) => {
        const big = i % 5 === 0;
        const a = pt(i * 6, big ? 78 : 82);
        const b = pt(i * 6, 86);
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={big ? "clock-tick big" : "clock-tick"} />;
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const p = pt((i + 1) * 30, 64);
        return (
          <text key={i} x={p.x} y={p.y} className="clock-num">
            {i + 1}
          </text>
        );
      })}
      {ring !== "off" &&
        Array.from({ length: 12 }, (_, i) => {
          const p = pt(i * 30, 108);
          return (
            <text key={i} x={p.x} y={p.y} className={`clock-ring ${ring}`}>
              {i * 5}
            </text>
          );
        })}
      <line x1={C} y1={C} x2={hEnd.x} y2={hEnd.y} className="clock-hour" />
      <line x1={C} y1={C} x2={mEnd.x} y2={mEnd.y} className="clock-minute" />
      <circle cx={C} cy={C} r={7} className="clock-pin" />
    </svg>
  );
}

/** A digital watch screen. Hour digits are red, like the hour hand. Minutes are blue, like the minute hand. */
export function DigitalClock({ time, showWords = false, small = false }: { time: Time; showWords?: boolean; small?: boolean }) {
  const [h, m] = fmt(time).split(":");
  return (
    <span className={`digital ${small ? "small" : ""}`} aria-label={fmt(time)}>
      <span className="digital-screen" aria-hidden="true">
        <span className="digital-h">{h}</span>
        <span className="digital-colon">:</span>
        <span className="digital-m">{m}</span>
      </span>
      {showWords && <span className="digital-words">{words(time)}</span>}
    </span>
  );
}
