import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate, type LongRound } from "./generator";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

const COLOR = { pencil: "#facc15", crayon: "#ef4444", worm: "#f9a8d4", ribbon: "#a855f7" };

/** The thing and a ruler under it. Each unit is 30 wide. */
function Ruler({ r }: { r: LongRound }) {
  const u = 30, x0 = 15, w = r.max * u + 30;
  const x = x0 + r.start * u, len = r.length * u;
  const c = COLOR[r.kind];
  return (
    <svg viewBox={`0 0 ${w} 110`} className="hl-ruler" aria-hidden="true">
      {r.kind === "pencil" && (
        <g>
          <rect x={x} y="18" width={len - 14} height="22" fill={c} stroke="#a16207" strokeWidth="2" rx="3" />
          <polygon points={`${x + len - 14},18 ${x + len},29 ${x + len - 14},40`} fill="#fde68a" stroke="#a16207" strokeWidth="2" />
          <polygon points={`${x + len - 5},26 ${x + len},29 ${x + len - 5},32`} fill="#3f3f46" />
        </g>
      )}
      {r.kind === "crayon" && (
        <g>
          <rect x={x} y="18" width={len - 10} height="22" fill={c} rx="4" />
          <polygon points={`${x + len - 10},20 ${x + len},29 ${x + len - 10},38`} fill={c} />
          <rect x={x + 6} y="22" width={Math.max(8, len - 30)} height="14" fill="#fff" opacity="0.4" rx="3" />
        </g>
      )}
      {r.kind === "worm" && (
        <g>
          <rect x={x} y="20" width={len} height="18" fill={c} rx="9" stroke="#db2777" strokeWidth="2" />
          <circle cx={x + len - 8} cy="26" r="2.5" fill="#3f3f46" />
        </g>
      )}
      {r.kind === "ribbon" && <rect x={x} y="20" width={len} height="18" fill={c} rx="2" />}
      <line x1={x} y1="44" x2={x} y2="58" stroke="#ea580c" strokeWidth="2" strokeDasharray="3 2" />
      <line x1={x + len} y1="44" x2={x + len} y2="58" stroke="#ea580c" strokeWidth="2" strokeDasharray="3 2" />
      <rect x="4" y="58" width={w - 8} height="44" fill="#fef3c7" stroke="#a16207" strokeWidth="2" rx="6" />
      {Array.from({ length: r.max + 1 }, (_, i) => (
        <g key={i}>
          <line x1={x0 + i * u} y1="58" x2={x0 + i * u} y2="74" stroke="#78350f" strokeWidth="2" />
          <text x={x0 + i * u} y="94" fontSize="16" fontWeight="800" textAnchor="middle" fill="#78350f">
            {i}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<number>();
  const r = rounds[round];
  const pick = (n: number) => {
    if (locked) return;
    if (n === r.length) {
      markRight(n);
      notify(r.start ? `Yes! From ${r.start} to ${r.start + r.length} is ${r.length} long.` : `Yes! It is ${r.length} long.`, "success", 1400);
      void next(1500).then(reset);
    } else {
      miss();
      markWrong(n);
      if (r.start) notify(`Count the steps from ${r.start}.`, "error", 1500);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <Ruler key={round} r={r} />
      <p className="hlong-ask">How long is the {r.kind}?</p>
      <div className="choices">
        {r.choices.map((n) => (
          <ChoiceButton key={n} state={stateOf(n)} onClick={() => pick(n)} label={String(n)} className="num-choice">
            {n}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
