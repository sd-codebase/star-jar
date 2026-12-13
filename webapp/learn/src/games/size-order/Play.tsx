import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type SizeRound } from "./generator";
import { Pic } from "../../art/Pic";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <SizeTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1500)} />
    </>
  );
}

function SizeTask({ r, onMiss, onSolved }: { r: SizeRound; onMiss: () => void; onSolved: () => void }) {
  // The order to tap: index of each picture, smallest first (or biggest first for "biggest").
  const order = useMemo(() => r.sizes.map((s, i) => [s, i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i), [r]);
  const want = r.ask === "biggest" ? [order[order.length - 1]] : r.ask === "smallest" ? [order[0]] : order;
  const [done, setDone] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const finished = done.length >= want.length;
  const tap = (i: number) => {
    if (finished || done.includes(i)) return;
    if (i === want[done.length]) {
      const d = [...done, i];
      setDone(d);
      if (d.length >= want.length) {
        sounds.good();
        notify(r.ask === "order" ? "Small to big. Well done!" : `Yes! That is the ${r.ask} one.`, "success", 1500);
        onSolved();
      } else sounds.pop();
    } else {
      onMiss();
      sounds.oops();
      setWrong(i);
      setTimeout(() => setWrong(null), 450);
    }
  };
  const ask = r.ask === "smallest" ? "Tap the smallest one." : r.ask === "biggest" ? "Tap the biggest one." : "Tap them from small to big.";
  return (
    <>
      <p className="so-ask">{ask}</p>
      <div className="so-row">
        {r.sizes.map((s, i) => {
          const at = done.indexOf(i);
          return (
            <button key={i} type="button" className={`so-item ${at >= 0 ? "done" : ""} ${wrong === i ? "wrong" : ""}`} onClick={() => tap(i)} aria-label={`Picture ${i + 1}`}>
              <span className="so-pic" style={{ width: `${s * 100}%`, height: `${s * 100}%` }}>
                <Pic id={r.pic} size="100%" decorative />
              </span>
              {at >= 0 && r.ask === "order" && <b className="so-badge">{at + 1}</b>}
            </button>
          );
        })}
      </div>
    </>
  );
}
