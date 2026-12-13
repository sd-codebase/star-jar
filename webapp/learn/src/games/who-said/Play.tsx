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
  const pick = (w: string) => {
    if (locked) return;
    if (w === r.who) {
      markRight(w);
      notify(`Yes! The ${picLabel(w)} said it, in ${r.story}.`, "success", 1500);
      void next(1600).then(reset);
    } else {
      miss();
      markWrong(w);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <p className="ws-story">{r.story}</p>
      <div className="ws-bubble" key={round}>“{r.line}”</div>
      <div className="choices">
        {r.choices.map((w) => (
          <ChoiceButton key={w} state={stateOf(w)} onClick={() => pick(w)} label={picLabel(w)} className="ws-choice">
            <Pic id={w} size={80} decorative />
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
