import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { VOWELS } from "../../data/vowel-words";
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

  const pick = (v: string) => {
    if (choice.locked) return;
    if (v === r.answer) {
      choice.markRight(v);
      setFilled(true);
      void next(1300).then(() => {
        choice.reset();
        setFilled(false);
      });
    } else {
      miss();
      choice.markWrong(v);
    }
  };

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="play-card vg-card">
        <Pic id={r.pic} size="min(150px, 36vw)" decorative />
        <span className="vg-word" aria-label={filled ? r.word : `${r.word.slice(0, r.gap)} blank ${r.word.slice(r.gap + 1)}`}>
          {r.word.slice(0, r.gap)}
          <span className={`vg-gap ${filled ? "done" : ""}`}>{filled ? r.answer : "?"}</span>
          {r.word.slice(r.gap + 1)}
        </span>
      </div>
      <div className="choices vg-vowels">
        {VOWELS.map((v) => (
          <ChoiceButton key={v} state={choice.stateOf(v)} onClick={() => pick(v)} className="vg-vowel" label={v}>
            {v}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
