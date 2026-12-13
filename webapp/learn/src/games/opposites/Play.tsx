import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const choice = useChoice<string>();
  const r = puzzle.rounds[round];
  const { mode } = puzzle;

  const pick = (w: string) => {
    if (choice.locked) return;
    if (w === r.answer) {
      choice.markRight(w);
      notify(`${picLabel(r.prompt)} ↔ ${picLabel(r.answer)}`, "success", 1300);
      void next(1300).then(choice.reset);
    } else {
      miss();
      choice.markWrong(w);
    }
  };

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="play-card op-prompt">
        <Pic id={r.prompt} size={mode === "words" ? 56 : "min(110px, 24vw)"} decorative />
        <span className="op-word">{picLabel(r.prompt)}</span>
        <span className="op-ask">opposite is…</span>
      </div>
      <div className={`op-choices n${r.choices.length}`}>
        {r.choices.map((w) => (
          <ChoiceButton key={w} state={choice.stateOf(w)} onClick={() => pick(w)} className={`op-choice ${mode}`} label={picLabel(w)}>
            {mode !== "words" && <Pic id={w} size="62%" decorative />}
            {mode !== "pics" && <span className="op-choice-word">{picLabel(w)}</span>}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
