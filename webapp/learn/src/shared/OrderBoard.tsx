import { useMemo, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { makeRng } from "./random";
import { notify } from "./notify";
import { sounds } from "./sounds";
import "./order-board.css";

export type OrderCard = { id: string; label: string; view: ReactNode };

/**
 * Put cards in order. Tap the card that comes next. It moves into the next numbered slot.
 * `cards` are given in the right order. The board mixes them up.
 */
export function OrderBoard({
  cards,
  seed,
  miss,
  onFinish,
  wrongText,
  wide,
}: {
  cards: OrderCard[];
  seed: number;
  miss: () => void;
  onFinish: () => void;
  wrongText?: (next: OrderCard) => string;
  /** Wider cards, for cards with words. */
  wide?: boolean;
}) {
  const mixed = useMemo(() => {
    const rng = makeRng(seed);
    let m = rng.shuffle(cards);
    // Never start already in order.
    if (m.every((c, i) => c.id === cards[i].id) && cards.length > 1) m = [...m.slice(1), m[0]];
    return m;
  }, [cards, seed]);
  const [done, setDone] = useState(0);
  const [shake, setShake] = useState<string | null>(null);
  const finished = useRef(false);

  const tap = (c: OrderCard) => {
    if (finished.current) return;
    const placed = cards.slice(0, done).some((x) => x.id === c.id);
    if (placed) return;
    if (c.id === cards[done].id) {
      sounds.good();
      const n = done + 1;
      setDone(n);
      if (n === cards.length) {
        finished.current = true;
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      if (wrongText) notify(wrongText(cards[done]), "error", 1600);
      setShake(c.id);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <div className={`ob ${wide ? "wide" : ""}`}>
      <ol className="ob-slots" style={{ gridTemplateColumns: `repeat(${cards.length}, minmax(0, 1fr))` }}>
        {cards.map((c, i) => (
          <li key={c.id} className={`ob-slot ${i < done ? "full" : ""} ${i === done ? "next" : ""}`}>
            <span className="ob-num">{i + 1}</span>
            {i < done && (
              <motion.span className="ob-in" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                {c.view}
              </motion.span>
            )}
          </li>
        ))}
      </ol>
      <div className="ob-tray">
        {mixed.map((c) => {
          const placed = cards.slice(0, done).some((x) => x.id === c.id);
          return (
            <motion.button
              key={c.id}
              type="button"
              className={`ob-card ${placed ? "gone" : ""}`}
              aria-label={c.label}
              disabled={placed}
              onClick={() => tap(c)}
              animate={shake === c.id ? { x: [0, -8, 8, -4, 4, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
            >
              {c.view}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
