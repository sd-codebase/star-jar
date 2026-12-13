import { useMemo, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { WEIGHTS } from "../../data/looks";
import { Pic, picLabel } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

/** A see-saw with two things. It tips to the heavy side after the answer. */
function SeeSaw({ a, b, tipped }: { a: string; b: string; tipped: boolean }) {
  const tilt = tipped ? (WEIGHTS[a] > WEIGHTS[b] ? -12 : 12) : 0;
  return (
    <div className="hl-saw" aria-hidden="true">
      <motion.div className="hl-beam" animate={{ rotate: tilt }} transition={{ type: "spring", stiffness: 80, damping: 9 }}>
        <span className="hl-seat left"><Pic id={a} size={64} decorative /></span>
        <span className="hl-seat right"><Pic id={b} size={64} decorative /></span>
      </motion.div>
      <div className="hl-stand" />
    </div>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<string>();
  const [tipped, setTipped] = useState(false);
  const r = rounds[round];
  const pick = (t: string) => {
    if (locked) return;
    if (t === r.answer) {
      markRight(t);
      setTipped(true);
      notify(`Yes! The ${picLabel(t)} is ${r.ask}.`, "success", 1300);
      void next(1600).then(() => {
        reset();
        setTipped(false);
      });
    } else {
      miss();
      markWrong(t);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      {r.things.length === 2 && <SeeSaw key={round} a={r.things[0]} b={r.things[1]} tipped={tipped} />}
      <p className="hl-ask">
        Which is <b>{r.ask}</b>?
      </p>
      <div className="choices">
        {r.things.map((t) => (
          <ChoiceButton key={t} state={stateOf(t)} onClick={() => pick(t)} label={picLabel(t)} className="hl-choice">
            <Pic id={t} size={r.things.length === 2 ? 72 : 96} decorative />
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
