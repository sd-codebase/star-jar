import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { Scene } from "./Scene";
import { picLabel } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<string>();
  const r = rounds[round];
  const object = r.place === "in" || r.place === "behind" || r.place === "in front of" ? "box" : "table";
  const name = picLabel(r.animal);
  const pick = (p: string) => {
    if (locked) return;
    if (p === r.place) {
      markRight(p);
      notify(`Yes! The ${name} is ${p} the ${object}.`, "success", 1300);
      void next(1400).then(reset);
    } else {
      miss();
      markWrong(p);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <Scene key={round} place={r.place} animal={r.animal} />
      <p className="wi-ask">
        The {name} is <span className="wi-gap">?</span> the {object}.
      </p>
      <div className="choices">
        {r.choices.map((p) => (
          <ChoiceButton key={p} state={stateOf(p)} onClick={() => pick(p)} label={p} className="wi-choice">
            {p}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
