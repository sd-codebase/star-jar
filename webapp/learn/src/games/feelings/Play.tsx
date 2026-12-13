import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<string>();
  const r = rounds[round];
  const pick = (c: string) => {
    if (locked) return;
    if (c === r.feeling) {
      markRight(c);
      notify(`Yes! That face looks ${picLabel(c)}.`, "success", 1100);
      void next(1200).then(reset);
    } else {
      miss();
      markWrong(c);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="fe-ask" key={round}>
        {r.mode === "face" ? <Pic id={r.feeling} size={150} decorative /> : <span className="fe-word big">{picLabel(r.feeling)}</span>}
        {r.mode === "word" && <span className="fe-hint">Tap the face that looks {picLabel(r.feeling)}.</span>}
      </div>
      <div className="choices fe-choices">
        {r.choices.map((c) => (
          <ChoiceButton key={c} state={stateOf(c)} onClick={() => pick(c)} label={picLabel(c)} className={r.mode === "face" ? "fe-word-btn" : "fe-face-btn"}>
            {r.mode === "face" ? <span className="fe-word">{picLabel(c)}</span> : <Pic id={c} size={84} decorative />}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
