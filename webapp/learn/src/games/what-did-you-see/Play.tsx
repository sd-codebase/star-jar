import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, type SeeRound } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { BigButton, ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

function Round({ r, miss, onRight }: { r: SeeRound; miss: () => void; onRight: () => void }) {
  const [phase, setPhase] = useState<"ready" | "look" | "ask">("ready");
  const { stateOf, markRight, markWrong, locked } = useChoice<string>();
  useEffect(() => {
    if (phase !== "look") return;
    const t = setTimeout(() => setPhase("ask"), r.seconds * 1000);
    return () => clearTimeout(t);
  }, [phase, r.seconds]);
  const pick = (c: string) => {
    if (locked) return;
    if (c === r.answer) {
      markRight(c);
      notify(r.ask === "was" ? `Yes! You saw the ${picLabel(c)}.` : `Yes! The ${picLabel(c)} was not there.`, "success", 1300);
      onRight();
    } else {
      miss();
      markWrong(c);
    }
  };
  if (phase === "ready")
    return (
      <BigButton className="wd-go" onClick={() => setPhase("look")}>
        <Pic id="eye" size="1.3em" decorative /> Ready? Look!
      </BigButton>
    );
  if (phase === "look")
    return (
      <>
        <div className="wd-grid">
          {r.shown.map((id) => (
            <span key={id} className="wd-card">
              <Pic id={id} size="100%" />
            </span>
          ))}
        </div>
        <div className="wd-timer" aria-hidden="true">
          <motion.span initial={{ width: "100%" }} animate={{ width: "0%" }} transition={{ duration: r.seconds, ease: "linear" }} />
        </div>
      </>
    );
  return (
    <>
      <p className="wd-ask">{r.ask === "was" ? "Which one did you see?" : "Which one was NOT there?"}</p>
      <div className="choices">
        {r.choices.map((c) => (
          <ChoiceButton key={c} state={stateOf(c)} onClick={() => pick(c)} label={picLabel(c)} className="wd-choice">
            <Pic id={c} size={84} decorative />
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Round key={round} r={rounds[round]} miss={miss} onRight={() => void next(1400)} />
    </>
  );
}
