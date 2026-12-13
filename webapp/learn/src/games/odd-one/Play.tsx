import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate, type OddRound } from "./generator";
import { Pic } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

const WHY: Record<OddRound["kind"], string> = {
  picture: "It is a different picture.",
  colour: "It is a different colour.",
  flip: "It is turned the other way.",
  size: "It is a different size.",
  group: "It does not belong with the others.",
};

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <OddTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1500)} />
    </>
  );
}

function OddTask({ r, onMiss, onSolved }: { r: OddRound; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<number>();
  const pick = (i: number) => {
    if (choice.locked) return;
    if (i === r.odd) {
      choice.markRight(i);
      notify(`Yes! ${WHY[r.kind]}`, "success", 1500);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(i);
    }
  };
  return (
    <div className={`choices oo-row n${r.count}`}>
      {Array.from({ length: r.count }, (_, i) => {
        const odd = i === r.odd;
        const cls = odd && r.kind !== "group" ? `oo-${r.kind}` : "";
        return (
          <ChoiceButton key={i} state={choice.stateOf(i)} onClick={() => pick(i)} className="oo-card" label={`Picture ${i + 1}`}>
            <span className={`oo-pic ${cls}`}>
              <Pic id={r.kind === "group" ? (odd ? r.other : r.group![i < r.odd ? i : i - 1]) : odd && r.kind === "picture" ? r.other : r.pic} size="100%" decorative />
            </span>
          </ChoiceButton>
        );
      })}
    </div>
  );
}
