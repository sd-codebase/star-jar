import { useMemo, useState } from "react";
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
  const [filled, setFilled] = useState(false);
  const r = puzzle.rounds[round];
  const rest = r.word.slice(r.blend.length);

  const pick = (b: string) => {
    if (choice.locked) return;
    if (b === r.blend) {
      choice.markRight(b);
      setFilled(true);
      void next(1300).then(() => {
        choice.reset();
        setFilled(false);
      });
    } else {
      miss();
      choice.markWrong(b);
    }
  };

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="play-card bl-card">
        <Pic id={r.pic} size="min(150px, 36vw)" decorative />
        <span className="bl-word" aria-label={filled ? r.word : `blank ${rest}`}>
          <span className={`bl-gap ${filled ? "done" : ""}`} style={{ minWidth: `${r.blend.length * 0.62}em` }}>
            {filled ? r.blend : "?"}
          </span>
          {rest}
        </span>
      </div>
      <div className="choices">
        {r.choices.map((b) => (
          <ChoiceButton key={b} state={choice.stateOf(b)} onClick={() => pick(b)} className="bl-choice" label={b}>
            {b}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
