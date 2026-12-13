import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate, type SizeRound } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

/** A glass with water up to `level` (0 to 1). */
function Glass({ level }: { level: number }) {
  const top = 20 + (1 - level) * 70;
  return (
    <svg viewBox="0 0 80 100" className="sw-glass" aria-hidden="true">
      <path d="M12 8 L68 8 L60 94 L20 94 Z" fill="#f1f5f9" stroke="#64748b" strokeWidth="3" />
      {level > 0.05 && <path d={`M${12 + (top - 8) * 0.093} ${top} L${68 - (top - 8) * 0.093} ${top} L60 94 L20 94 Z`} fill="#38bdf8" />}
    </svg>
  );
}

function Thing({ r, s }: { r: SizeRound; s: number }) {
  if (r.axis === "fill") return <Glass level={s === 1 ? 0.95 : s > 0.6 ? 0.55 : 0.08} />;
  const sx = r.axis === "length" || r.axis === "width" ? s : r.axis === "size" ? s : 1;
  const sy = r.axis === "height" || r.axis === "size" ? s : 1;
  return (
    <span className="sw-thing">
      <span style={{ transform: `scale(${sx}, ${sy})`, transformOrigin: "bottom center", display: "block", width: "100%", height: "100%" }}>
        <Pic id={r.thing} size="100%" decorative />
      </span>
    </span>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<number>();
  const r = rounds[round];
  const name = r.axis === "fill" ? "glass" : picLabel(r.thing);
  const pick = (i: number) => {
    if (locked) return;
    if (i === r.answer) {
      markRight(i);
      notify(`Yes! That one is the ${r.words}.`, "success", 1100);
      void next(1200).then(reset);
    } else {
      miss();
      markWrong(i);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <p className="sw-ask">
        Tap the <b>{r.words}</b> {name}.
      </p>
      <div className="choices sw-row">
        {r.sizes.map((s, i) => (
          <ChoiceButton key={`${round}-${i}`} state={stateOf(i)} onClick={() => pick(i)} label={`${name} ${i + 1}`} className="sw-choice">
            <Thing r={r} s={s} />
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
