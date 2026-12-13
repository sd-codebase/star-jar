import { useMemo, useRef } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { numberStrokes } from "./digits";
import { TraceBoard } from "../trace-letter/TraceBoard";
import { numberWord } from "../../data/numbers";
import { Pic } from "../../art/Pic";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "../trace-letter/style.css";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  // Slips are normal when tracing. Two slips count as one mistake.
  const slips = useRef(0);
  const finish = useMemo(() => (r: { mistakes: number }) => onDone({ mistakes: Math.floor((r.mistakes + slips.current) / 2) }), [onDone]);
  const { round, total, next } = useRounds(puzzle.numbers.length, finish);
  const n = puzzle.numbers[round];
  const { strokes, width } = useMemo(() => numberStrokes(n), [n]);

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="tn-head">
        <span className="tn-num">{n}</span>
        {/* Up to 10 pictures show how many. Bigger numbers show the word. */}
        {n >= 1 && n <= 10 ? (
          <span className="tn-pics" aria-label={`${n} ${n === 1 ? "picture" : "pictures"}`}>
            {Array.from({ length: n }, (_, i) => (
              <Pic key={i} id={puzzle.pic} size={26} decorative />
            ))}
          </span>
        ) : (
          <span className="tn-word">{numberWord(n)}</span>
        )}
      </div>
      <TraceBoard
        key={round}
        strokes={strokes}
        width={width}
        faint={puzzle.faint}
        tol={puzzle.tol}
        label={`Trace the number ${n}.`}
        onSlip={() => (slips.current += 1)}
        onFinish={() => {
          notify(`You wrote ${n}!`, "success", 1400);
          void next(1300);
        }}
      />
    </>
  );
}
