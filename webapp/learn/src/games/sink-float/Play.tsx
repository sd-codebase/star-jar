import { useMemo, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { things } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(things.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<"float" | "sink">();
  const [inTub, setInTub] = useState<{ id: string; floats: boolean }[]>([]);
  const t = things[round];
  const name = picLabel(t.id);

  const answer = (k: "float" | "sink") => {
    if (locked) return;
    if ((k === "float") === t.floats) {
      markRight(k);
      setInTub((l) => [...l, { id: t.id, floats: t.floats }]);
      notify(t.floats ? `The ${name} floats!` : `The ${name} sinks!`, "success", 1200);
      void next(1300).then(reset);
    } else {
      miss();
      markWrong(k);
      notify(t.surprise ? `Try again! The ${name} may fool you.` : `Look again. Is the ${name} light or heavy?`, "error", 1600);
    }
  };

  const shown = inTub.some((x) => x.id === t.id);
  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="sf-hold">{!shown && <motion.div key={t.id} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}><Pic id={t.id} size={96} /></motion.div>}</div>
      <div className="sf-tub" aria-label="Tub of water">
        <div className="sf-water" />
        <div className="sf-row top">
          {inTub.filter((x) => x.floats).map((x) => (
            <motion.span key={x.id} initial={{ y: -90 }} animate={{ y: [-90, 6, 0] }} transition={{ duration: 0.8 }}>
              <Pic id={x.id} size={48} />
            </motion.span>
          ))}
        </div>
        <div className="sf-row bottom">
          {inTub.filter((x) => !x.floats).map((x) => (
            <motion.span key={x.id} initial={{ y: -170 }} animate={{ y: 0 }} transition={{ duration: 1 }}>
              <Pic id={x.id} size={48} />
            </motion.span>
          ))}
        </div>
      </div>
      <div className="choices">
        <ChoiceButton state={stateOf("float")} onClick={() => answer("float")} className="sf-btn" label="Floats">
          <span aria-hidden="true">⬆️</span> Floats
        </ChoiceButton>
        <ChoiceButton state={stateOf("sink")} onClick={() => answer("sink")} className="sf-btn" label="Sinks">
          <span aria-hidden="true">⬇️</span> Sinks
        </ChoiceButton>
      </div>
    </>
  );
}
