import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate, type CompareRound } from "./generator";
import { Pic } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";
import { UiIcon } from "../../art/soft3d/UiIcon";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <CompareTask key={round} r={puzzle.rounds[round]} allowSame={puzzle.allowSame} onMiss={miss} onSolved={() => void next(1500)} />
    </>
  );
}

/** n small pictures in rows of 5. */
function Group({ n, pic }: { n: number; pic: string }) {
  return (
    <span className="ml-group" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <Pic key={i} id={pic} size={34} decorative />
      ))}
    </span>
  );
}

function CompareTask({ r, allowSame, onMiss, onSolved }: { r: CompareRound; allowSame: boolean; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<string>();
  const pick = (k: "left" | "right" | "same") => {
    if (choice.locked) return;
    if (k === r.answer) {
      choice.markRight(k);
      const msg = r.answer === "same" ? `Both have ${r.left}. They are the same!` : `${Math.max(r.left, r.right)} is more than ${Math.min(r.left, r.right)}.`;
      notify(msg, "success", 1700);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(k);
      if (k === "same") notify("Count again. Are they really the same?", "warning", 1800);
    }
  };
  return (
    <>
      <p className="ml-ask">{r.ask === "more" ? "Which has more?" : "Which has fewer?"} <UiIcon name="tap" size="1.2em" /></p>
      <div className="ml-sides">
        <ChoiceButton state={choice.stateOf("left")} onClick={() => pick("left")} className="ml-side" label={`${r.left}`}>
          <Group n={r.left} pic={r.pic} />
        </ChoiceButton>
        <ChoiceButton state={choice.stateOf("right")} onClick={() => pick("right")} className="ml-side" label={`${r.right}`}>
          {r.rightAsNumber ? <span className="ml-num">{r.right}</span> : <Group n={r.right} pic={r.pic} />}
        </ChoiceButton>
      </div>
      {allowSame && (
        <div className="choices">
          <ChoiceButton state={choice.stateOf("same")} onClick={() => pick("same")} className="ml-same" label="The same">
            = Same
          </ChoiceButton>
        </div>
      )}
    </>
  );
}
