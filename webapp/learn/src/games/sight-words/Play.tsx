import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { Pic } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const choice = useChoice<string>();
  const r = puzzle.rounds[round];

  const pick = (w: string) => {
    if (choice.locked) return;
    if (w === r.word) {
      choice.markRight(w);
      void next(1200).then(choice.reset);
    } else {
      miss();
      choice.markWrong(w);
    }
  };

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="play-card sw-pic">
        <Pic id={r.pic} size="min(170px, 40vw)" decorative />
      </div>
      <div className="sw-grid">
        {r.choices.map((w) => (
          <ChoiceButton key={w} state={choice.stateOf(w)} onClick={() => pick(w)} className="sw-word" label={w}>
            {w}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
