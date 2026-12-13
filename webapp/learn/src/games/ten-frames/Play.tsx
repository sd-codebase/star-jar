import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type FrameRound } from "./generator";
import { TenFrame, filled } from "../../shared/TenFrame";
import { BigButton, ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const r = puzzle.rounds[round];
  const props = { r, frames: puzzle.frames, onMiss: miss, onSolved: () => void next(1300) };
  return (
    <>
      <RoundDots total={total} done={round} />
      {r.mode === "count" ? <CountTask key={round} {...props} /> : <FillTask key={round} {...props} />}
    </>
  );
}

type TaskProps = { r: FrameRound; frames: 1 | 2; onMiss: () => void; onSolved: () => void };

/** The second frame starts after 10. */
const split = (n: number, frames: number) => (frames === 1 ? [filled(n)] : [filled(Math.min(n, 10)), filled(Math.max(0, n - 10))]);

function CountTask({ r, frames, onMiss, onSolved }: TaskProps) {
  const choice = useChoice<number>();
  const pick = (k: number) => {
    if (choice.locked) return;
    if (k === r.n) {
      choice.markRight(k);
      notify(frames === 2 ? `10 and ${r.n - 10} make ${r.n}!` : `${r.n}!`, "success", 1300);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(k);
    }
  };
  return (
    <>
      <div className="play-card tfg-card" aria-label="How many dots?">
        {split(r.n, frames).map((on, i) => (
          <TenFrame key={i} on={on} color={r.color} pic={r.pic} />
        ))}
      </div>
      <div className="choices">
        {r.choices.map((k) => (
          <ChoiceButton key={k} state={choice.stateOf(k)} onClick={() => pick(k)} className="num-choice" label={String(k)}>
            {k}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}

function FillTask({ r, frames, onMiss, onSolved }: TaskProps) {
  const [on, setOn] = useState<boolean[]>(() => Array(frames * 10).fill(false));
  const [solved, setSolved] = useState(false);
  const count = on.filter(Boolean).length;
  const tap = (i: number) => {
    if (solved) return;
    sounds.pop();
    setOn((o) => o.map((v, j) => (j === i ? !v : v)));
  };
  const check = () => {
    if (solved) return;
    if (count === r.n) {
      setSolved(true);
      sounds.good();
      notify(`Yes! ${r.n} dots.`, "success", 1300);
      onSolved();
    } else {
      onMiss();
      sounds.oops();
      notify(count < r.n ? "Not yet. Put in more dots." : "Too many dots. Tap a dot to take it out.", "warning", 1800);
    }
  };
  return (
    <>
      <div className="play-card tfg-card" aria-label={`Put ${r.n} dots in the boxes`}>
        <div className="tfg-target">
          <span className="tfg-num">{r.n}</span>
          <span className="tfg-have" aria-live="polite">
            {count} / {r.n}
          </span>
        </div>
        {Array.from({ length: frames }, (_, f) => (
          <TenFrame key={f} on={on.slice(f * 10, f * 10 + 10)} color={r.color} onTap={(i) => tap(f * 10 + i)} label={`Ten frame ${f + 1}. Tap a box to put in a dot.`} />
        ))}
      </div>
      <BigButton className="go tfg-check" onClick={check} disabled={count === 0 || solved} aria-label="Check">
        ✔
      </BigButton>
    </>
  );
}
