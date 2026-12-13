import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type SudokuRound } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

function Grid({ r, miss, onDone }: { r: SudokuRound; miss: () => void; onDone: () => void }) {
  const [filled, setFilled] = useState<Record<number, number>>({});
  const [sel, setSel] = useState<number>(r.blanks[0]);
  const [shake, setShake] = useState(false);
  const left = r.blanks.filter((b) => filled[b] === undefined);
  const put = (v: number) => {
    if (sel === undefined || filled[sel] !== undefined) return;
    if (r.solution[sel] === v) {
      sounds.good();
      const f = { ...filled, [sel]: v };
      setFilled(f);
      const rest = r.blanks.filter((b) => f[b] === undefined);
      if (rest.length) setSel(rest[0]);
      else onDone();
    } else {
      miss();
      sounds.oops();
      setShake(true);
      setTimeout(() => setShake(false), 450);
      notify(`Look at the row and the column. Is there a ${picLabel(r.pics[v])} there already?`, "error", 1800);
    }
  };
  return (
    <>
      <div className={`sd-grid size${r.size} ${r.boxes ? "boxes" : ""}`} style={{ gridTemplateColumns: `repeat(${r.size}, 1fr)` }}>
        {r.solution.map((v, i) => {
          const blank = r.blanks.includes(i);
          const shown = blank ? filled[i] : v;
          return (
            <button
              key={i}
              type="button"
              className={`sd-cell ${blank ? "blank" : ""} ${blank && filled[i] !== undefined ? "done" : ""} ${sel === i && left.includes(i) ? "sel" : ""} ${sel === i && shake ? "sb-shake" : ""}`}
              disabled={!blank || filled[i] !== undefined}
              aria-label={shown === undefined ? `empty box ${i + 1}` : picLabel(r.pics[shown])}
              onClick={() => setSel(i)}
            >
              {shown !== undefined && <Pic id={r.pics[shown]} size="100%" decorative />}
              {shown === undefined && <span className="sd-q">?</span>}
            </button>
          );
        })}
      </div>
      {r.boxes && <p className="sd-note">Each box of 4 has one of each too.</p>}
      <div className="sd-palette" aria-label="Pictures to put in">
        {r.pics.map((p, v) => (
          <button key={p} type="button" className="sd-pick" aria-label={picLabel(p)} onClick={() => put(v)}>
            <Pic id={p} size="100%" decorative />
          </button>
        ))}
      </div>
    </>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Grid
        key={round}
        r={rounds[round]}
        miss={miss}
        onDone={() => {
          notify("Every row and column is right!", "success", 1300);
          void next(1400);
        }}
      />
    </>
  );
}
