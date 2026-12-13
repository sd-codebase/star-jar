import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type GraphRound } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { BigButton, ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

const BAR = ["#f87171", "#60a5fa", "#4ade80", "#facc15"];

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <GraphTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1800)} />
    </>
  );
}

function GraphTask({ r, onMiss, onSolved }: { r: GraphRound; onMiss: () => void; onSolved: () => void }) {
  const [heights, setHeights] = useState<number[]>(() => r.kinds.map(() => 0));
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const [phase, setPhase] = useState<"graph" | "most" | "done">("graph");
  const choice = useChoice<number>();

  const setBar = (k: number, h: number) => {
    if (phase !== "graph") return;
    sounds.pop();
    // Tap the top box again to take it away.
    setHeights((hs) => hs.map((x, i) => (i === k ? (x === h ? h - 1 : h) : x)));
  };
  const tick = (i: number) => setTicked((t) => (t.has(i) ? new Set([...t].filter((x) => x !== i)) : new Set(t).add(i)));

  const check = () => {
    if (phase !== "graph") return;
    const bad = r.kinds.findIndex((_, k) => heights[k] !== r.counts[k]);
    if (bad < 0) {
      sounds.good();
      if (r.most) {
        setPhase("most");
        notify("Good graph! Now, which has the most?", "success", 1800);
      } else {
        setPhase("done");
        notify("Good graph!", "success", 1500);
        onSolved();
      }
      return;
    }
    onMiss();
    sounds.oops();
    notify(`Count the ${picLabel(r.kinds[bad])} pictures again.`, "warning", 2000);
  };
  const most = r.counts.indexOf(Math.max(...r.counts));
  const pickMost = (k: number) => {
    if (choice.locked) return;
    if (k === most) {
      choice.markRight(k);
      setPhase("done");
      notify(`Yes! ${r.counts[k]} is the tallest bar.`, "success", 1600);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(k);
    }
  };

  return (
    <>
      <div className="pg-wrap">
        <div className="play-card pg-scene" aria-label="Pictures to count. Tap a picture to tick it.">
          {r.scene.map((s, i) => (
            <button key={i} type="button" className={`pg-thing ${ticked.has(i) ? "ticked" : ""}`} onClick={() => tick(i)} style={{ rotate: `${s.tilt}deg` }} aria-label={picLabel(r.kinds[s.kind])}>
              <Pic id={r.kinds[s.kind]} size="100%" decorative />
            </button>
          ))}
        </div>
        <div className="play-card pg-graph" style={{ gridTemplateColumns: `auto repeat(${r.kinds.length}, 1fr)` }}>
          {Array.from({ length: r.rows }, (_, row) => {
            const h = r.rows - row;
            return [
              <span key={`n${row}`} className="pg-axis">
                {h}
              </span>,
              ...r.kinds.map((id, k) => (
                <button
                  key={`${row}-${k}`}
                  type="button"
                  className="pg-cell"
                  style={heights[k] >= h ? { background: BAR[k] } : undefined}
                  onClick={() => setBar(k, h)}
                  aria-label={`${picLabel(id)} bar to ${h}`}
                />
              )),
            ];
          })}
          <span />
          {r.kinds.map((id, k) => (
            <button key={id} type="button" className="pg-key" onClick={() => heights[k] < r.rows && setBar(k, heights[k] + 1)} aria-label={`Add one to the ${picLabel(id)} bar`}>
              <Pic id={id} size="100%" decorative />
            </button>
          ))}
        </div>
      </div>
      {phase === "graph" && (
        <BigButton className="go pg-check" onClick={check} aria-label="Check">
          ✔
        </BigButton>
      )}
      {phase !== "graph" && r.most && (
        <div className="choices">
          {r.kinds.map((id, k) => (
            <ChoiceButton key={id} state={choice.stateOf(k)} onClick={() => pickMost(k)} className="pg-most" label={`${picLabel(id)} has the most`}>
              <Pic id={id} size="100%" decorative />
            </ChoiceButton>
          ))}
        </div>
      )}
    </>
  );
}
