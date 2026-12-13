import { useMemo, useRef } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { STROKES } from "./strokes";
import { TraceBoard } from "./TraceBoard";
import { LETTER_WORDS } from "../../data/alphabet";
import { Pic } from "../../art/Pic";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  // Slips are normal when tracing. Two slips count as one mistake.
  const slips = useRef(0);
  const finish = useMemo(() => (r: { mistakes: number }) => onDone({ mistakes: Math.floor((r.mistakes + slips.current) / 2) }), [onDone]);
  const { round, total, next } = useRounds(puzzle.letters.length, finish);
  const letter = puzzle.letters[round];
  const pic = LETTER_WORDS[letter.toUpperCase()][0];

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="tl-head">
        <span className="tl-letter">{letter}</span>
        <Pic id={pic} size={46} decorative />
      </div>
      <TraceBoard
        key={round}
        strokes={STROKES[letter]}
        tail={letter === letter.toLowerCase()}
        label={`Trace the letter ${letter}.`}
        faint={puzzle.faint}
        tol={puzzle.tol}
        onSlip={() => (slips.current += 1)}
        onFinish={() => {
          notify(`You wrote ${letter === letter.toUpperCase() ? "big" : "small"} ${letter}!`, "success", 1400);
          void next(1300);
        }}
      />
    </>
  );
}
