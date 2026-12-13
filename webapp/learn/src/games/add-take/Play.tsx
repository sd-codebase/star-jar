import { useMemo, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, type SumRound } from "./generator";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { Pic } from "../../art/Pic";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <SumTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1800)} />
    </>
  );
}

function SumTask({ r, onMiss, onSolved }: { r: SumRound; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<number>();
  const [solved, setSolved] = useState(false);
  const word = r.op === "+" ? "plus" : "take away";

  const pick = (n: number) => {
    if (choice.locked) return;
    if (n === r.answer) {
      choice.markRight(n);
      setSolved(true);
      notify(`${r.a} ${word} ${r.b} is ${r.answer}!`, "success");
      onSolved();
    } else {
      onMiss();
      choice.markWrong(n);
    }
  };

  const sign = r.op === "+" ? "+" : "−";
  return (
    <>
      {r.bare ? (
        <div className="play-card at-sum at-bare" aria-label={`${r.a} ${word} ${r.b}`}>
          <span>{r.a}</span>
          <span className={`at-sign ${r.op === "+" ? "plus" : "minus"}`}>{sign}</span>
          <span>{r.b}</span>
          <span className="at-sign eq">=</span>
          <span className={`at-q ${solved ? "solved" : ""}`}>{solved ? r.answer : "?"}</span>
        </div>
      ) : (
      <div className="play-card at-sum" aria-label={`${r.a} ${word} ${r.b}`}>
        <div className="at-pair">
          {/* In take away, the last b dots of the first box leave. */}
          <DotBox n={r.a} color={r.color} pic={r.pic} gone={solved && r.op === "-" ? r.b : 0} />
          <span className={`at-sign ${r.op === "+" ? "plus" : "minus"}`}>{r.op === "+" ? "+" : "−"}</span>
          <DotBox n={r.b} color={r.color} pic={r.pic} faded={solved && r.op === "+"} />
        </div>
        <div className="at-pair">
          <span className="at-sign eq">=</span>
          <div className={`at-box answer ${solved ? "solved" : ""} ${r.pic ? "pics" : ""} ${r.pic && r.answer > 6 ? "wide" : ""}`}>
            {solved ? (
              <div className="at-dots">
                {Array.from({ length: r.answer }, (_, i) => (
                  <motion.span
                    key={i}
                    className={`at-dot ${r.pic ? "pic" : ""}`}
                    style={r.pic ? undefined : { background: r.color }}
                    initial={{ scale: 0, y: -30 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.08, type: "spring", bounce: 0.5 }}
                  >
                    {r.pic && <Pic id={r.pic} size="100%" decorative />}
                  </motion.span>
                ))}
              </div>
            ) : (
              <span className="at-q">?</span>
            )}
          </div>
        </div>
      </div>
      )}
      <div className="choices">
        {r.choices.map((n) => (
          <ChoiceButton key={n} state={choice.stateOf(n)} onClick={() => pick(n)} className="at-num" label={String(n)}>
            {n}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}

function DotBox({ n, color, pic, gone = 0, faded = false }: { n: number; color: string; pic?: string; gone?: number; faded?: boolean }) {
  return (
    <div className={`at-box ${pic ? "pics" : ""} ${pic && n > 6 ? "wide" : ""}`}>
      <div className="at-dots">
        {Array.from({ length: n }, (_, i) => {
          const leaving = i >= n - gone;
          return (
            <motion.span
              key={i}
              className={`at-dot ${leaving ? "leaving" : ""} ${pic ? "pic" : ""}`}
              style={pic ? undefined : { background: color }}
              animate={leaving ? { opacity: 0.2, scale: 0.6, y: 12 } : faded ? { opacity: 0.35, x: 16 } : { opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ duration: 0.5, delay: leaving ? (n - i) * 0.08 : 0 }}
            >
              {pic && <Pic id={pic} size="100%" decorative />}
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}
