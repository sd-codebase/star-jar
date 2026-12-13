import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const choice = useChoice<string>();
  const r = puzzle.rounds[round];
  const word = picLabel(r.pic);

  const pick = (l: string) => {
    if (choice.locked) return;
    if (l === r.answer) {
      choice.markRight(l);
      void next(1400).then(choice.reset);
    } else {
      miss();
      choice.markWrong(l);
    }
  };

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="play-card ps-card" role="img" aria-label={`Big ${r.big}, for ${word}`}>
        <span className="ps-big">{r.big}</span>
        <Pic id={r.pic} size="min(150px, 34vw)" decorative />
      </div>
      <div className="choices">
        {r.choices.map((l) => (
          <ChoiceButton key={l} state={choice.stateOf(l)} onClick={() => pick(l)} className="ps-letter" label={`Small ${l}`}>
            {l}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
