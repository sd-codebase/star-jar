import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type TakeRound } from "./generator";
import { Pic } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <TakeTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1700)} />
    </>
  );
}

function TakeTask({ r, onMiss, onSolved }: { r: TakeRound; onMiss: () => void; onSolved: () => void }) {
  const [out, setOut] = useState<Set<number>>(new Set());
  const choice = useChoice<number>();
  const ready = out.size === r.k;
  const tap = (i: number) => {
    if (choice.locked) return;
    const s = new Set(out);
    if (s.has(i)) s.delete(i);
    else if (s.size < r.k) s.add(i);
    else {
      notify(`You crossed out ${r.k}. Now count what is left.`, "info", 1600);
      return;
    }
    sounds.pop();
    setOut(s);
  };
  const pick = (k: number) => {
    if (choice.locked || !ready) return;
    if (k === r.n - r.k) {
      choice.markRight(k);
      notify(`${r.n} take away ${r.k} is ${k}.`, "success", 1800);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(k);
    }
  };
  return (
    <>
      <p className="tt-ask">
        <b>{r.n}</b> take away <b>{r.k}</b>. {ready ? "How many are left?" : `Tap ${r.k} to cross ${r.k === 1 ? "it" : "them"} out.`}
      </p>
      <div className={`play-card tt-card ${r.framed ? "framed" : ""}`}>
        {Array.from({ length: r.framed ? 10 : r.n }, (_, i) =>
          i < r.n ? (
            <button key={i} type="button" className={`tt-item ${out.has(i) ? "out" : ""}`} onClick={() => tap(i)} aria-pressed={out.has(i)} aria-label={out.has(i) ? "Crossed out" : "Picture"}>
              <Pic id={r.pic} size="100%" decorative />
              {out.has(i) && <span className="tt-x">✖</span>}
            </button>
          ) : (
            <span key={i} className="tt-item empty" />
          ),
        )}
      </div>
      <div className={`choices tt-choices ${ready ? "" : "waiting"}`}>
        {r.choices.map((k) => (
          <ChoiceButton key={k} state={choice.stateOf(k)} onClick={() => pick(k)} className="num-choice" label={String(k)}>
            {k}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
