import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, PAIRS, type EnoughRound } from "./generator";
import { Pic } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";
import { UiIcon } from "../../art/soft3d/UiIcon";

const plural = (w: string, n: number) => (n === 1 ? w : w === "fish" ? "fish" : w.endsWith("y") ? w : `${w}s`);
const COLORS = ["#fde68a", "#bfdbfe", "#bbf7d0", "#fbcfe8", "#ddd6fe", "#fed7aa", "#a5f3fc", "#fecaca", "#d9f99d", "#e9d5ff"];

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <EnoughTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(2300)} />
    </>
  );
}

function EnoughTask({ r, onMiss, onSolved }: { r: EnoughRound; onMiss: () => void; onSolved: () => void }) {
  const p = PAIRS[r.pair];
  const choice = useChoice<string>();
  const [show, setShow] = useState(false);
  const pick = (yes: boolean) => {
    if (choice.locked) return;
    if (yes === r.enough) {
      choice.markRight(yes ? "yes" : "no");
      setShow(true);
      notify(r.enough ? `Yes! Every ${p.whoName} gets a ${p.whatName}.` : `No. ${r.many - r.each} ${plural(p.whoName, r.many - r.each)} ${r.many - r.each === 1 ? "has" : "have"} no ${p.whatName}.`, "success", 2200);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(yes ? "yes" : "no");
    }
  };
  // After the answer, each pair gets the same colour. Anyone left over has no colour.
  const row = (id: string, n: number, cls: string) => (
    <div className={`en-row ${cls} ${r.spread ? "spread" : ""}`}>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className={`en-item ${show && i >= Math.min(r.many, r.each) ? "left-over" : ""}`} style={show && i < Math.min(r.many, r.each) ? { background: COLORS[i % COLORS.length] } : undefined}>
          <Pic id={id} size={40} decorative />
        </span>
      ))}
    </div>
  );
  return (
    <>
      <p className="en-ask">
        Is there a {p.whatName} for every {p.whoName}?
      </p>
      <div className="play-card en-card" aria-label={`${r.many} ${plural(p.whoName, r.many)} and ${r.each} ${plural(p.whatName, r.each)}`}>
        {row(p.who, r.many, "who")}
        {row(p.what, r.each, "what")}
      </div>
      <div className="choices">
        <ChoiceButton state={choice.stateOf("yes")} onClick={() => pick(true)} className="en-yes" label="Yes">
          <UiIcon name="thumb-up" size="1.3em" /> Yes
        </ChoiceButton>
        <ChoiceButton state={choice.stateOf("no")} onClick={() => pick(false)} className="en-no" label="No">
          <UiIcon name="thumb-down" size="1.3em" /> No
        </ChoiceButton>
      </div>
    </>
  );
}
