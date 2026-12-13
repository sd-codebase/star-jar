import { motion } from "motion/react";
import { useMemo } from "react";
import { UiIcon } from "../art/soft3d/UiIcon";

const CONFETTI = ["#f472b6", "#facc15", "#4ade80", "#60a5fa", "#fb923c", "#a78bfa"];

export function Celebration({
  stars,
  onAgain,
  onNext,
  onHome,
  isSurprise,
}: {
  stars: 1 | 2 | 3;
  onAgain: () => void;
  onNext?: () => void;
  onHome: () => void;
  isSurprise: boolean;
}) {
  const bits = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        color: CONFETTI[i % CONFETTI.length],
        rot: Math.random() * 360,
      })),
    [],
  );
  return (
    <div className="celebrate" role="dialog" aria-label="Well done">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="confetti"
          style={{ left: `${b.left}%`, background: b.color }}
          initial={{ y: -40, rotate: 0, opacity: 1 }}
          animate={{ y: "105vh", rotate: b.rot + 360, opacity: 0.8 }}
          transition={{ duration: 2.4, delay: b.delay, ease: "easeIn" }}
        />
      ))}
      <motion.div className="celebrate-card" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.5 }}>
        <div className="celebrate-stars">
          {[1, 2, 3].map((n) => (
            <motion.span
              key={n}
              className={n <= stars ? "star on" : "star"}
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3 + n * 0.25, type: "spring", bounce: 0.6 }}
            >
              ★
            </motion.span>
          ))}
        </div>
        <h2>{stars === 3 ? "Super!" : stars === 2 ? "Well done!" : "You did it!"}</h2>
        <div className="celebrate-actions">
          <button type="button" className="big-btn soft" onClick={onHome} aria-label="Home">
            <UiIcon name="home" size="1.5em" />
          </button>
          <button type="button" className="big-btn soft" onClick={onAgain} aria-label={isSurprise ? "New surprise" : "Play again"}>
            {isSurprise ? <><UiIcon name="gift" /> New</> : <><UiIcon name="replay" /> Again</>}
          </button>
          {onNext && (
            <button type="button" className="big-btn go" onClick={onNext} aria-label="Next level">
              Next <UiIcon name="next" />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
