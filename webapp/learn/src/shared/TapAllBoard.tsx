import { useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { notify } from "./notify";
import { sounds } from "./sounds";
import "./tap-all.css";

export type TapThing = { id: string; label: string; view: ReactNode; good: boolean };

/**
 * Tap every right thing. A wrong tap wobbles and adds a mistake.
 * Used by Colour Hunt, Shape Hunt, Pack the Bag, Weather Watch and more.
 */
export function TapAllBoard({
  things,
  cols,
  miss,
  onFinish,
  wrongText,
  size = 104,
}: {
  things: TapThing[];
  cols: number;
  miss: () => void;
  onFinish: () => void;
  wrongText?: (t: TapThing) => string;
  /** Cell size on a big screen, before --fit. */
  size?: number;
}) {
  const [found, setFound] = useState<Set<string>>(new Set());
  const [shake, setShake] = useState<string | null>(null);
  const done = useRef(false);
  const goal = things.filter((t) => t.good).length;

  const tap = (t: TapThing) => {
    if (done.current || found.has(t.id)) return;
    if (t.good) {
      sounds.good();
      const n = new Set(found).add(t.id);
      setFound(n);
      if (n.size === goal) {
        done.current = true;
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      if (wrongText) notify(wrongText(t), "error", 1600);
      setShake(t.id);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <div className="ta-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, calc(${size}px * var(--fit))))` }}>
      {things.map((t) => (
        <motion.button
          key={t.id}
          type="button"
          aria-label={t.label}
          aria-pressed={found.has(t.id)}
          className={`ta-cell ${found.has(t.id) ? "found" : ""}`}
          onClick={() => tap(t)}
          animate={shake === t.id ? { x: [0, -8, 8, -4, 4, 0] } : found.has(t.id) ? { scale: [1, 1.12, 1] } : { x: 0, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          {t.view}
          {found.has(t.id) && <span className="ta-tick" aria-hidden="true">✔</span>}
        </motion.button>
      ))}
    </div>
  );
}
