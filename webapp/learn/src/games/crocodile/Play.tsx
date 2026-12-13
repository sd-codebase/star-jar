import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type CrocRound, type Sign } from "./generator";
import { Mouth } from "./Mouth";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

const SAY: Record<Sign, string> = { "<": "is less than", ">": "is more than", "=": "is the same as" };

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <CrocTask key={round} r={puzzle.rounds[round]} signs={puzzle.signs} onMiss={miss} onSolved={() => void next(1700)} />
    </>
  );
}

function Side({ n, pics }: { n: number; pics: boolean }) {
  if (!pics) return <span className="cr-num">{n}</span>;
  return (
    <span className="cr-dots" aria-label={String(n)}>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} />
      ))}
    </span>
  );
}

function CrocTask({ r, signs, onMiss, onSolved }: { r: CrocRound; signs: Sign[]; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<Sign>();
  const [done, setDone] = useState(false);
  const pick = (s: Sign) => {
    if (choice.locked) return;
    if (s === r.sign) {
      choice.markRight(s);
      setDone(true);
      notify(`${r.a} ${SAY[s]} ${r.b}.`, "success", 1800);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(s);
      notify(r.sign === "=" ? "Look again. Are they the same?" : "The crocodile eats the bigger number.", "warning", 1800);
    }
  };
  return (
    <>
      <div className="play-card cr-card" aria-label={`${r.a} and ${r.b}`}>
        <Side n={r.a} pics={r.pics} />
        <span className={`cr-slot ${done ? "done" : ""}`}>{done ? <Mouth sign={r.sign} size="100%" /> : "?"}</span>
        <Side n={r.b} pics={r.pics} />
      </div>
      <div className="choices">
        {signs.map((s) => (
          <ChoiceButton key={s} state={choice.stateOf(s)} onClick={() => pick(s)} className="cr-choice" label={s === "<" ? "less than" : s === ">" ? "more than" : "equal"}>
            <Mouth sign={s} size="calc(76px * var(--fit))" />
            <b>{s}</b>
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
