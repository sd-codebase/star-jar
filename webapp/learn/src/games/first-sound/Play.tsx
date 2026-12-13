import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { moreWords } from "../../data/picture-words";
import { Pic } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty, moreWords()), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const choice = useChoice<string>();
  const r = puzzle.rounds[round];
  const show = (l: string) => (puzzle.upper ? l.toUpperCase() : l);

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
      <div className="play-card fs-picture">
        <Pic id={r.itemId} preferArt size="min(220px, 50vw)" decorative />
        <span className="fs-word">
          <span className="fs-blank">?</span>
          {r.word.slice(1)}
        </span>
      </div>
      <div className="choices">
        {r.choices.map((l) => (
          <ChoiceButton key={l} state={choice.stateOf(l)} onClick={() => pick(l)} className="fs-letter" label={l.toUpperCase()}>
            {show(l)}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
