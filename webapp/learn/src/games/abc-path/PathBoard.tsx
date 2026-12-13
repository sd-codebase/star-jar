import { useState } from "react";
import { motion } from "motion/react";
import { ChoiceButton, useChoice } from "../../shared/ui";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";
import { Pic } from "../../art/Pic";

const COLS = 4;

/** Stones go left to right, then right to left, like a snake. */
const spot = (i: number) => {
  const row = Math.floor(i / COLS);
  const col = row % 2 === 0 ? i % COLS : COLS - 1 - (i % COLS);
  return { row, col };
};

export type PathStep = { answer: string; choices: string[] };

/**
 * A walker goes along stones to its home. The first stone shows a label.
 * At each stone the child picks what comes next. Used by ABC Path and Number Path.
 */
export function PathBoard({
  start,
  steps,
  walker,
  walkerName,
  home,
  homeText,
  onDone,
}: {
  start: string;
  steps: PathStep[];
  /** Picture id of the walker. */
  walker: string;
  walkerName: string;
  /** Picture id of its home. */
  home: string;
  homeText: string;
  onDone: (r: { mistakes: number }) => void;
}) {
  const [step, setStep] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const choice = useChoice<string>();
  const labels = [start, ...steps.map((s) => s.answer)];
  const stones = labels.length + 1; // the last one is home
  const done = step >= steps.length;
  const cur = steps[step];

  const pick = (l: string) => {
    if (choice.locked || done) return;
    if (l === cur.answer) {
      choice.markRight(l);
      setTimeout(() => {
        choice.reset();
        const n = step + 1;
        setStep(n);
        if (n >= steps.length) {
          sounds.win();
          notify(homeText, "success", 1600);
          setTimeout(() => onDone({ mistakes }), 1400);
        }
      }, 450);
    } else {
      setMistakes((m) => m + 1);
      choice.markWrong(l);
    }
  };

  const walkerAt = done ? stones - 1 : step;
  const rows = Math.ceil(stones / COLS);
  const long = labels.some((l) => l.length > 1);

  return (
    <>
      <div className={`ap-board ${long ? "long" : ""}`} style={{ gridTemplateRows: `repeat(${rows}, auto)` }}>
        {Array.from({ length: stones }, (_, i) => {
          const { row, col } = spot(i);
          const isHome = i === stones - 1;
          const known = i <= step;
          return (
            <div key={i} className={`ap-stone ${isHome ? "flower" : ""} ${known && !isHome ? "known" : ""} ${i === step + 1 && !isHome ? "next" : ""}`} style={{ gridRow: row + 1, gridColumn: col + 1 }}>
              {isHome ? <Pic id={home} size="1.4em" decorative /> : known ? labels[i] : i === step + 1 ? "?" : ""}
              {walkerAt === i && (
                <motion.span layoutId="walker" className="ap-bee" aria-label={walkerName}>
                  <Pic id={walker} size="1.1em" decorative />
                </motion.span>
              )}
            </div>
          );
        })}
      </div>
      {!done && (
        <div className="choices">
          {cur.choices.map((l) => (
            <ChoiceButton key={`${step}-${l}`} state={choice.stateOf(l)} onClick={() => pick(l)} className={`ap-choice ${long ? "long" : ""}`} label={l}>
              {l}
            </ChoiceButton>
          ))}
        </div>
      )}
    </>
  );
}
