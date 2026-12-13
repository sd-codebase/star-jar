import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate, numberWord, type NameRound } from "./generator";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <NameTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1200)} />
    </>
  );
}

function NameTask({ r, onMiss, onSolved }: { r: NameRound; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<number>();
  const word = numberWord(r.n);
  const pick = (k: number) => {
    if (choice.locked) return;
    if (k === r.n) {
      choice.markRight(k);
      notify(`${r.n} is ${word}!`, "success", 1300);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(k);
    }
  };
  const asWord = r.ask === "word";
  return (
    <>
      <div className={`play-card nn-card ${asWord ? "digit" : "word"}`} aria-label={asWord ? `The number ${r.n}` : `The word ${word}`}>
        {asWord ? r.n : word}
        {asWord && r.n <= 10 && (
          <span className="nn-dots" aria-hidden="true">
            {Array.from({ length: r.n }, (_, i) => (
              <span key={i} />
            ))}
          </span>
        )}
      </div>
      <div className={`choices nn-choices ${asWord ? "words" : ""}`}>
        {r.choices.map((k) => (
          <ChoiceButton key={k} state={choice.stateOf(k)} onClick={() => pick(k)} className={asWord ? "nn-word" : "nn-num"} label={asWord ? numberWord(k) : String(k)}>
            {asWord ? numberWord(k) : k}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
