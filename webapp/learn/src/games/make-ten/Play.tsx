import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type TenRound } from "./generator";
import { TenFrame } from "../../shared/TenFrame";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

const RED = "#ef4444";
const BLUE = "#3b82f6";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const r = puzzle.rounds[round];
  const props = { onMiss: miss, onSolved: () => void next(1700) };
  return (
    <>
      <RoundDots total={total} done={round} />
      {r.kind === "pair" ? <PairTask key={round} r={r} {...props} /> : <FrameTask key={round} r={r} {...props} />}
    </>
  );
}

type P<K> = { r: K; onMiss: () => void; onSolved: () => void };

function FrameTask({ r, onMiss, onSolved }: P<Extract<TenRound, { kind: "more" | "take" }>>) {
  const choice = useChoice<number>();
  const [solved, setSolved] = useState(false);
  const size = r.kind === "more" ? r.total : 10;
  const pick = (k: number) => {
    if (choice.locked) return;
    if (k === r.answer) {
      choice.markRight(k);
      setSolved(true);
      notify(r.kind === "more" ? `${r.n} and ${r.answer} make ${r.total}!` : `10 take away ${r.k} is ${r.answer}.`, "success", 1800);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(k);
    }
  };
  // "more": red dots, and blue dots fill the rest once solved. "take": 10 dots, the last k crossed out.
  const on = Array.from({ length: size }, (_, i) => (r.kind === "more" ? i < r.n || solved : true));
  const colors = Array.from({ length: size }, (_, i) => (r.kind === "more" && i >= r.n ? BLUE : RED));
  const crossed = Array.from({ length: size }, (_, i) => r.kind === "take" && i >= 10 - r.k);
  return (
    <>
      <p className="mt-ask">{r.kind === "more" ? `How many more make ${r.total}?` : `10 take away ${r.k}. How many are left?`}</p>
      <div className="play-card mt-card">
        <TenFrame on={on} colors={colors} crossed={crossed} label={r.kind === "more" ? `${r.n} dots in a frame of ${r.total}` : `10 dots, ${r.k} crossed out`} />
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

function PairTask({ r, onMiss, onSolved }: P<Extract<TenRound, { kind: "pair" }>>) {
  const [picked, setPicked] = useState<number[]>([]);
  const [wrong, setWrong] = useState(false);
  const [solved, setSolved] = useState(false);
  const tap = (i: number) => {
    if (solved || wrong) return;
    if (picked.includes(i)) return setPicked(picked.filter((p) => p !== i));
    const now = [...picked, i];
    sounds.pop();
    setPicked(now);
    if (now.length < 2) return;
    const sum = r.cards[now[0]] + r.cards[now[1]];
    if (sum === 10) {
      setSolved(true);
      sounds.good();
      notify(`${r.cards[now[0]]} and ${r.cards[now[1]]} make 10!`, "success", 1800);
      onSolved();
    } else {
      onMiss();
      sounds.oops();
      setWrong(true);
      notify(`${r.cards[now[0]]} and ${r.cards[now[1]]} make ${sum}. Try again.`, "warning", 1800);
      setTimeout(() => {
        setPicked([]);
        setWrong(false);
      }, 1000);
    }
  };
  return (
    <>
      <p className="mt-ask">Tap two cards that make 10.</p>
      <div className="mt-cards">
        {r.cards.map((c, i) => (
          <button key={i} type="button" className={`mt-card-btn ${picked.includes(i) ? (solved ? "right" : wrong ? "wrong" : "picked") : ""}`} onClick={() => tap(i)} aria-pressed={picked.includes(i)} aria-label={String(c)}>
            {c}
          </button>
        ))}
      </div>
    </>
  );
}
