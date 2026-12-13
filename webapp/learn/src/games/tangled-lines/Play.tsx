import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate, type TangleRound } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { makeRng } from "../../shared/random";
import { notify } from "../../shared/notify";
import "./style.css";

const COLOURS = ["#ef4444", "#3b82f6", "#22c55e", "#a855f7"];

/** Wavy lines from the top row to the bottom row. 100 wide per column, 260 tall. */
function Lines({ r, seed }: { r: TangleRound; seed: number }) {
  const n = r.starts.length, W = n * 100;
  const rng = makeRng(seed);
  const paths = r.to.map((t, i) => {
    const x0 = i * 100 + 50, x1 = t * 100 + 50;
    let d = `M ${x0} 0`;
    const steps = 2 + r.wiggle;
    for (let k = 1; k <= steps; k++) {
      const y = (260 * k) / steps;
      const x = k === steps ? x1 : 30 + rng.next() * (W - 60);
      const cy = y - 260 / steps / 2;
      d += ` S ${x + (rng.next() - 0.5) * 60} ${cy} ${x} ${y}`;
    }
    return d;
  });
  return (
    <svg viewBox={`0 -4 ${W} 268`} className="tl-lines" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={i === r.ask ? "#f97316" : r.colours ? COLOURS[i] : "#a8a29e"} strokeWidth={i === r.ask ? 7 : 5} strokeLinecap="round" opacity={r.colours || i === r.ask ? 1 : 0.8} />
      ))}
    </svg>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<number>();
  const r = rounds[round];
  const who = r.starts[r.ask];
  const pick = (g: number) => {
    if (locked) return;
    if (g === r.to[r.ask]) {
      markRight(g);
      notify(`Yes! The ${picLabel(who)} goes to the ${picLabel(r.goals[g])}.`, "success", 1300);
      void next(1400).then(reset);
    } else {
      miss();
      markWrong(g);
      notify("Put your finger on the line. Follow it down.", "error", 1500);
    }
  };
  const cols = { gridTemplateColumns: `repeat(${r.starts.length}, 1fr)` };
  return (
    <>
      <RoundDots total={total} done={round} />
      <p className="tl-ask">Where does the {picLabel(who)} go?</p>
      <div className="tl-board">
        <div className="tl-row" style={cols}>
          {r.starts.map((s, i) => (
            <span key={s} className={`tl-start ${i === r.ask ? "on" : ""}`}>
              <Pic id={s} size="100%" />
            </span>
          ))}
        </div>
        <Lines key={round} r={r} seed={seed + round} />
        <div className="tl-row" style={cols}>
          {r.goals.map((g, i) => (
            <ChoiceButton key={g} state={stateOf(i)} onClick={() => pick(i)} label={picLabel(g)} className="tl-goal">
              <Pic id={g} size="100%" decorative />
            </ChoiceButton>
          ))}
        </div>
      </div>
    </>
  );
}
