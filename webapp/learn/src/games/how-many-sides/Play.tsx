import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { SIDED } from "./shapes";
import { makeRng } from "../../shared/random";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

/**
 * How Many Sides? (Shapes p11-p12). 5 shapes. Tap each corner to count it. Then tap the number.
 * Level 1-3: triangle, square, rectangle. Level 4-7: also pentagon, hexagon, diamond. Level 8-10: also octagon, arrow, L shape.
 */
function generate(seed: number, level: number) {
  const rng = makeRng(seed);
  const pool = SIDED.filter((s) => s.from <= level);
  const order = rng.shuffle([...pool, ...pool]).slice(0, 5);
  return order.map((s) => {
    const n = s.points.length;
    const near = [n - 1, n + 1, n - 2, n + 2].filter((x) => x >= 3);
    return { shape: s, choices: rng.shuffle([n, ...rng.sample(near, level <= 3 ? 2 : 3)]) };
  });
}

const COLORS = ["#a78bfa", "#60a5fa", "#4ade80", "#fbbf24", "#f472b6"];

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const rounds = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<number>();
  const [tapped, setTapped] = useState<number[]>([]);
  const r = rounds[round];
  const n = r.shape.points.length;
  const tapCorner = (i: number) => {
    if (tapped.includes(i)) return;
    sounds.good();
    setTapped([...tapped, i]);
  };
  const pick = (k: number) => {
    if (locked) return;
    if (k === n) {
      markRight(k);
      notify(`Yes! A ${r.shape.name} has ${n} sides and ${n} corners.`, "success", 1400);
      void next(1500).then(() => {
        reset();
        setTapped([]);
      });
    } else {
      miss();
      markWrong(k);
      notify("Tap each corner to count them.", "error", 1400);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <svg viewBox="-6 -6 112 112" className="hs-shape" aria-label={`A ${r.shape.name}`}>
        <polygon points={r.shape.points.map((p) => p.join(",")).join(" ")} fill={COLORS[round % COLORS.length]} stroke="#3b2f4a" strokeWidth="2.5" strokeLinejoin="round" />
        {r.shape.points.map(([x, y], i) => (
          <g key={i} className="hs-corner" onClick={() => tapCorner(i)} role="button" aria-label={`corner ${i + 1}`}>
            <circle cx={x} cy={y} r="12" fill="transparent" />
            <circle cx={x} cy={y} r={tapped.includes(i) ? 6 : 4.5} fill={tapped.includes(i) ? "#16a34a" : "#fff"} stroke="#3b2f4a" strokeWidth="1.5" />
            {tapped.includes(i) && (
              <text x={x} y={y - 9} fontSize="9" fontWeight="800" textAnchor="middle" fill="#16a34a">
                {tapped.indexOf(i) + 1}
              </text>
            )}
          </g>
        ))}
      </svg>
      <p className="hs-ask">How many sides?</p>
      <div className="choices">
        {[...r.choices].sort((a, b) => a - b).map((k) => (
          <ChoiceButton key={k} state={stateOf(k)} onClick={() => pick(k)} label={String(k)} className="num-choice">
            {k}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
