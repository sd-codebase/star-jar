import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, question, type NeighRound } from "./generator";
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
      <NeighTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1300)} />
    </>
  );
}

function NeighTask({ r, onMiss, onSolved }: { r: NeighRound; onMiss: () => void; onSolved: () => void }) {
  const [step, setStep] = useState(0);
  const choice = useChoice<number>();
  const done = step >= r.gaps.length;
  const gap = r.gaps[Math.min(step, r.gaps.length - 1)];
  const known = (i: number) => !r.gaps.includes(i) || r.gaps.indexOf(i) < step;
  // One gap: say before, between or after. Two gaps: the stones show it.
  const ask = r.gaps.length === 1 ? question(r.nums, gap) : "Fill the gaps, left to right.";

  const pick = (n: number) => {
    if (choice.locked || done) return;
    if (n === r.nums[gap]) {
      choice.markRight(n);
      setTimeout(() => {
        choice.reset();
        const s = step + 1;
        setStep(s);
        if (s >= r.gaps.length) {
          notify(r.nums.join(", "), "success", 1300);
          onSolved();
        }
      }, 450);
    } else {
      onMiss();
      choice.markWrong(n);
    }
  };

  return (
    <>
      <p className="nb-ask">{ask}</p>
      <div className="nb-row" aria-label={r.nums.map((n, i) => (known(i) ? n : "gap")).join(", ")}>
        {r.nums.map((n, i) => (
          <span key={i} className={`nb-stone ${known(i) ? "known" : ""} ${!done && i === gap ? "now" : ""}`}>
            {known(i) ? n : "?"}
          </span>
        ))}
      </div>
      {!done && (
        <div className="choices">
          {r.choices[step].map((n) => (
            <ChoiceButton key={`${step}-${n}`} state={choice.stateOf(n)} onClick={() => pick(n)} className="num-choice" label={String(n)}>
              {n}
            </ChoiceButton>
          ))}
        </div>
      )}
    </>
  );
}
