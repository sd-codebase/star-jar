import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type PatternRound } from "./generator";
import { TokenView, tokenName } from "./Token";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";
import { Pic } from "../../art/Pic";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <TrainTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1800)} />
    </>
  );
}

function TrainTask({ r, onMiss, onSolved }: { r: PatternRound; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<string>();
  const [solved, setSolved] = useState(false);
  const pick = (t: string) => {
    if (choice.locked) return;
    if (t === r.cars[r.gap]) {
      choice.markRight(t);
      setSolved(true);
      notify("Choo choo! The pattern is right.", "success", 1600);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(t);
      notify("Look at the pattern again. What repeats?", "warning", 1800);
    }
  };
  return (
    <>
      <div className={`pt-train ${solved ? "go" : ""}`} aria-label={r.cars.map((c, i) => (i === r.gap && !solved ? "empty car" : tokenName(c))).join(", ")}>
        <span className="pt-engine" aria-hidden="true">
          <Pic id="train" size="1.3em" decorative />
        </span>
        {r.cars.map((c, i) => (
          <span key={i} className={`pt-car ${i === r.gap ? "gap" : ""}`}>
            {i === r.gap && !solved ? <b>?</b> : <TokenView t={c} />}
          </span>
        ))}
      </div>
      <div className="choices">
        {r.choices.map((t) => (
          <ChoiceButton key={t} state={choice.stateOf(t)} onClick={() => pick(t)} className="pt-choice" label={tokenName(t)}>
            <TokenView t={t} />
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
