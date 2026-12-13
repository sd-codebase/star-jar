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
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<number>();
  const r = rounds[round];
  const help = difficulty <= 7;
  const pick = (i: number) => {
    if (locked) return;
    if (i === r.answer) {
      markRight(i);
      notify(`Yes! The ${picLabel(r.things[i])} is on the ${r.ask}.`, "success", 1200);
      void next(1300).then(reset);
    } else {
      miss();
      markWrong(i);
      notify(r.ask === "left" ? "Left is the side with the L hand." : "Right is the other side.", "error", 1500);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <p className="lr-ask">
        Tap the one on the <b>{r.ask}</b>.
      </p>
      <div className="lr-row">
        {r.things.map((t, i) => (
          <ChoiceButton key={`${round}-${t}`} state={stateOf(i)} onClick={() => pick(i)} label={picLabel(t)} className="lr-choice">
            <Pic id={t} size="100%" decorative />
          </ChoiceButton>
        ))}
      </div>
      {help && (
        <div className="lr-help" aria-hidden="true">
          <span className="lr-side">
            <span className="lr-hand"><Pic id="hand" size="1em" decorative /></span>
            <span>
              <b>L</b>eft
            </span>
          </span>
          <span className="lr-side">
            Right <span className="lr-hand flip"><Pic id="hand" size="1em" decorative /></span>
          </span>
        </div>
      )}
    </>
  );
}
