import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, type CountdownRound } from "./generator";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";
import { Pic } from "../../art/Pic";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Sky key={round} r={puzzle.rounds[round]} miss={miss} onFinish={() => void next(2000)} />
    </>
  );
}

function Sky({ r, miss, onFinish }: { r: CountdownRound; miss: () => void; onFinish: () => void }) {
  const [step, setStep] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const finished = useRef(false);
  const done = step >= r.order.length;
  const tap = (n: number) => {
    if (finished.current) return;
    const at = r.order.indexOf(n);
    // A star already lit does nothing.
    if (at < step) return;
    if (at === step) {
      const s = step + 1;
      setStep(s);
      if (s >= r.order.length) {
        finished.current = true;
        sounds.win();
        notify("Blast off!", "success", 1800);
        onFinish();
      } else {
        sounds.pop();
      }
      return;
    }
    miss();
    sounds.oops();
    setWrong(n);
    setTimeout(() => setWrong(null), 450);
    notify(`Find ${r.order[step]}.`, "warning", 1300);
  };

  return (
    <div className="play-card rc-card">
      <div className="rc-pad" aria-hidden="true">
        <motion.span className="rc-rocket" animate={done ? { y: -260, opacity: 0 } : { y: 0, opacity: 1 }} transition={done ? { duration: 1.4, ease: "easeIn" } : {}}>
          <Pic id="rocket" size="1.25em" decorative />
        </motion.span>
        {done && <span className="rc-smoke"><Pic id="cloud" size="1em" decorative /></span>}
      </div>
      <div className="rc-trail" aria-label={`Counted ${r.order.slice(0, step).join(", ")}`}>
        {r.order.map((n, i) => (
          <span key={n} className={i < step ? "on" : i === step ? "next" : ""}>
            {i < step ? n : i === step ? "?" : "·"}
          </span>
        ))}
      </div>
      <div className="rc-field">
        {r.spots.map((n) => {
          const lit = r.order.indexOf(n) < step;
          return (
            <motion.button
              key={n}
              type="button"
              className={`rc-star ${lit ? "lit" : ""}`}
              onClick={() => tap(n)}
              animate={wrong === n ? { x: [0, -8, 8, -4, 4, 0] } : lit ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.4 }}
              aria-label={lit ? `${n}, done` : String(n)}
            >
              <span>{n}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
