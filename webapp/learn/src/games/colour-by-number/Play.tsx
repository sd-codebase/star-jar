import { aThing } from "../../shared/words";
import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { COLORS } from "../../data/colors";
import { INK } from "../../art/parts";
import { sounds } from "../../shared/sounds";
import { notify } from "../../shared/notify";
import "./style.css";

/** Colour by Number. */
export const Play = (p: PlayProps) => <Colouring {...p} letters={false} />;

/** Colour by Letter: the parts show letters in a row, like F G H I. */
export const PlayLetters = (p: PlayProps) => <Colouring {...p} letters />;

function Colouring({ seed, difficulty, onDone, letters }: PlayProps & { letters: boolean }) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  // Letters start somewhere in the alphabet and go in order. Up to 5 colours, so start at most at V.
  const start = seed % 22;
  const label = (n: number) => (letters ? String.fromCharCode(64 + start + n) : String(n));
  const { picture, key, numbers } = puzzle;
  const [paint, setPaint] = useState<number | null>(null);
  const [filled, setFilled] = useState<boolean[]>(() => picture.regions.map(() => false));
  const [wobble, setWobble] = useState<number | null>(null);
  const mistakes = useRef(0);
  const done = useRef(false);

  const choosePaint = (n: number) => {
    sounds.tap();
    setPaint(n);
  };

  const tapRegion = (i: number) => {
    if (filled[i]) return;
    if (paint === null) {
      notify("First pick a colour at the bottom.", "warning");
      return;
    }
    if (numbers[i] !== paint) {
      mistakes.current += 1;
      sounds.oops();
      notify(letters ? `This one is ${label(numbers[i])}.` : `This one is number ${numbers[i]}.`, "error");
      setWobble(i);
      setTimeout(() => setWobble(null), 450);
      return;
    }
    sounds.pop();
    const next = filled.slice();
    next[i] = true;
    setFilled(next);
    if (next.every(Boolean) && !done.current) {
      done.current = true;
      notify(`${aThing(picture.name, true)}!`, "success");
      setTimeout(() => onDone({ mistakes: mistakes.current }), 900);
    }
  };

  const left = (n: number) => numbers.some((num, i) => num === n && !filled[i]);

  return (
    <>
      <div className="play-card cbn-card">
        <svg viewBox="0 0 100 100" className="cbn-svg" role="img" aria-label={`Colour the ${picture.name}`}>
          {picture.regions.map((r, i) => (
            <path
              key={i}
              d={r.d}
              fill={filled[i] ? COLORS[key[numbers[i] - 1]] : "#fff"}
              stroke={INK}
              strokeWidth={1.1}
              strokeLinejoin="round"
              className={`cbn-region ${filled[i] ? "done" : ""} ${wobble === i ? "cbn-wobble" : ""}`}
              onClick={() => tapRegion(i)}
            />
          ))}
          {picture.decor?.map((d, i) => (
            <path key={`d${i}`} d={d} fill="none" stroke={INK} strokeWidth={1.1} strokeLinecap="round" pointerEvents="none" />
          ))}
          {picture.dots?.map(([x, y, r], i) => <circle key={`o${i}`} cx={x} cy={y} r={r} fill={INK} pointerEvents="none" />)}
          {picture.regions.map((r, i) =>
            filled[i] ? null : (
              <g key={`n${i}`} pointerEvents="none">
                <circle cx={r.label[0]} cy={r.label[1]} r={4.6} fill="#fff" opacity={0.9} />
                <text x={r.label[0]} y={r.label[1]} className="cbn-num" textAnchor="middle" dominantBaseline="central">
                  {label(numbers[i])}
                </text>
              </g>
            ),
          )}
        </svg>
      </div>
      <div className="cbn-key" role="radiogroup" aria-label="Paints">
        {key.map((c, i) => {
          const n = i + 1;
          return (
            <motion.button
              key={c}
              type="button"
              role="radio"
              aria-checked={paint === n}
              aria-label={`${label(n)}, ${c}`}
              className={`cbn-paint ${paint === n ? "on" : ""} ${left(n) ? "" : "used"}`}
              style={{ background: COLORS[c] }}
              onClick={() => choosePaint(n)}
              whileTap={{ scale: 0.9 }}
              animate={{ y: paint === n ? -8 : 0 }}
            >
              <span>{label(n)}</span>
            </motion.button>
          );
        })}
      </div>
    </>
  );
}
