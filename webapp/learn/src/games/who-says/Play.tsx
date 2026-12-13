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
  const sound = r.answer.sound;

  const pick = (id: string) => {
    if (choice.locked) return;
    if (id === r.answer.pic) {
      choice.markRight(id);
      notify(`The ${picLabel(id)} says ${sound}!`, "success", 1800);
      void next(1800).then(choice.reset);
    } else {
      miss();
      choice.markWrong(id);
    }
  };

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="ws-bubble">{sound}!</div>
      <div className="choices ws-choices">
        {r.choices.map((id) => (
          <ChoiceButton key={id} state={choice.stateOf(id)} onClick={() => pick(id)} className="ws-animal" label={picLabel(id)}>
            <Pic id={id} size="100%" decorative />
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
