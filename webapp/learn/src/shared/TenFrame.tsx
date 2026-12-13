import { motion } from "motion/react";
import { Pic } from "../art/Pic";
import "./ten-frame.css";

/**
 * A ten frame: 2 rows of 5 boxes. Dots fill the top row first, like in "Counting.pdf".
 * on[i] says if box i has a dot. Give onTap to let the child put dots in or take them out.
 */
export function TenFrame({
  on,
  color = "#ef4444",
  onTap,
  small = false,
  label,
  colors,
  crossed,
  pic,
}: {
  on: boolean[];
  color?: string;
  onTap?: (i: number) => void;
  small?: boolean;
  label?: string;
  /** A colour for each box. Used to show 7 + 3 in two colours. */
  colors?: (string | undefined)[];
  /** Boxes whose dot is crossed out, for take away. */
  crossed?: boolean[];
  /** Show this picture in place of each dot, like "Ten Frame Cards.pdf". */
  pic?: string;
}) {
  const count = on.filter(Boolean).length;
  return (
    <div className={`tf ${small ? "small" : ""} ${onTap ? "tap" : ""}`} role={onTap ? "group" : "img"} aria-label={label ?? `A ten frame with ${count} ${count === 1 ? "dot" : "dots"}`}>
      {on.map((has, i) => {
        const dot =
          has &&
          (pic ? (
            <motion.span className="tf-pic" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5, duration: 0.35 }}>
              <Pic id={pic} size="100%" decorative />
            </motion.span>
          ) : (
            <motion.span className={`tf-dot ${crossed?.[i] ? "crossed" : ""}`} style={{ background: colors?.[i] ?? color }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5, duration: 0.35 }} />
          ));
        return onTap ? (
          <button key={i} type="button" className="tf-box" onClick={() => onTap(i)} aria-label={has ? `Box ${i + 1}, has a dot` : `Box ${i + 1}, empty`}>
            {dot}
          </button>
        ) : (
          <span key={i} className="tf-box">
            {dot}
          </span>
        );
      })}
    </div>
  );
}

/** n dots in a frame, top row first. */
export const filled = (n: number): boolean[] => Array.from({ length: 10 }, (_, i) => i < n);

/** A dice face with 1 to 6 spots. */
const SPOTS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[25, 25], [50, 50], [75, 75]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]],
  6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]],
};
export function DiceFace({ n, size }: { n: number; size: string }) {
  return (
    <svg viewBox="0 0 100 100" style={{ width: size, height: size, flex: "none" }} role="img" aria-label={`A dice with ${n}`}>
      <rect x="4" y="4" width="92" height="92" rx="18" fill="#fff" stroke="#3a2e39" strokeWidth="5" />
      {SPOTS[n].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="9" fill="#3a2e39" />
      ))}
    </svg>
  );
}
