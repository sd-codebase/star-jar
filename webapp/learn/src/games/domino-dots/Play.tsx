import { useMemo, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, PIPS, type DominoRound } from "./generator";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <DominoTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1100)} />
    </>
  );
}

function DominoTask({ r, onMiss, onSolved }: { r: DominoRound; onMiss: () => void; onSolved: () => void }) {
  const [added, setAdded] = useState(0);
  const [state, setState] = useState<"idle" | "right" | "wrong">("idle");

  const add = () => {
    if (state === "right" || added >= 6) return;
    sounds.pop();
    setAdded(added + 1);
  };
  const remove = () => {
    if (state === "right" || added <= 0) return;
    sounds.tap();
    setAdded(added - 1);
  };
  const check = () => {
    if (state === "right") return;
    if (added === r.need) {
      setState("right");
      sounds.good();
      notify(`Yes! ${r.left} and ${r.need} make ${r.target}.`, "success");
      onSolved();
    } else {
      onMiss();
      sounds.oops();
      setState("wrong");
      notify(added < r.need ? `We need ${r.target}. Add more dots.` : `Too many. We need ${r.target}.`, "warning");
      window.setTimeout(() => setState("idle"), 600);
    }
  };

  return (
    <div className="dd-wrap">
      <div className="dd-target" aria-label={`Make ${r.target}`}>
        {r.target}
      </div>
      <motion.div
        className={`dd-domino ${state}`}
        animate={state === "wrong" ? { x: [0, -10, 10, -6, 6, 0] } : state === "right" ? { scale: [1, 1.08, 1] } : {}}
        transition={{ duration: 0.4 }}
      >
        <svg viewBox="0 0 220 110" className="dd-svg" role="img" aria-label={`Domino with ${r.left} and ${added} dots`}>
          <rect x="3" y="3" width="214" height="104" rx="16" fill="#f5d0a9" stroke="#3a2e39" strokeWidth="4" />
          <line x1="110" y1="12" x2="110" y2="98" stroke="#3a2e39" strokeWidth="3" />
          <Half n={r.left} x={5} />
          <Half n={added} x={115} />
        </svg>
        <button type="button" className="dd-add" onClick={add} aria-label="Add a dot">
          {added === 0 && <span className="dd-tap">tap</span>}
        </button>
      </motion.div>
      <div className="dd-controls">
        <button type="button" className="dd-btn minus" onClick={remove} disabled={added === 0} aria-label="Take away a dot">
          −
        </button>
        <button type="button" className="dd-btn plus" onClick={add} disabled={added >= 6} aria-label="Add a dot">
          +
        </button>
        <button type="button" className="dd-btn check" onClick={check} aria-label="Check">
          ✓
        </button>
      </div>
    </div>
  );
}

function Half({ n, x }: { n: number; x: number }) {
  return (
    <g transform={`translate(${x} 5)`}>
      {PIPS[n].map(([cx, cy], i) => (
        <motion.circle key={`${n}-${i}`} cx={cx} cy={cy} r={9} fill="#3a2e39" initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
      ))}
    </g>
  );
}
