import { useMemo, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, type MixRound } from "./generator";
import { PAINTS } from "../../data/world";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

function Blob({ c, big }: { c: string | null; big?: boolean }) {
  return (
    <span className={`mx-blob ${big ? "big" : ""} ${c ? "" : "empty"}`} style={c ? { background: PAINTS[c].hex } : undefined}>
      {!c && "?"}
    </span>
  );
}

function Make({ r, miss, onRight }: { r: Extract<MixRound, { kind: "make" }>; miss: () => void; onRight: () => void }) {
  const { stateOf, markRight, markWrong, locked } = useChoice<string>();
  const [done, setDone] = useState(false);
  const pick = (c: string) => {
    if (locked) return;
    if (c === r.makes) {
      markRight(c);
      setDone(true);
      notify(`${PAINTS[r.a].label} and ${PAINTS[r.b].label} make ${PAINTS[r.makes].label}!`, "success", 1500);
      onRight();
    } else {
      miss();
      markWrong(c);
    }
  };
  return (
    <>
      <div className="mx-sum">
        <Blob c={r.a} /> <b>+</b> <Blob c={r.b} /> <b>=</b>
        <motion.span key={String(done)} animate={done ? { scale: [0.6, 1.15, 1] } : {}}>
          <Blob c={done ? r.makes : null} big />
        </motion.span>
      </div>
      <div className="choices">
        {r.choices.map((c) => (
          <ChoiceButton key={c} state={stateOf(c)} onClick={() => pick(c)} label={PAINTS[c].label} className="mx-choice">
            <Blob c={c} />
            <span>{PAINTS[c].label}</span>
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}

function Which({ r, miss, onRight }: { r: Extract<MixRound, { kind: "which" }>; miss: () => void; onRight: () => void }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [shake, setShake] = useState(false);
  const done = picked.length === 2 && picked.includes(r.a) && picked.includes(r.b);
  const tap = (c: string) => {
    if (done || picked.includes(c)) return;
    const n = [...picked, c];
    if (n.length < 2) {
      sounds.good();
      setPicked(n);
      return;
    }
    if (n.includes(r.a) && n.includes(r.b)) {
      sounds.good();
      setPicked(n);
      notify(`Yes! ${PAINTS[r.a].label} and ${PAINTS[r.b].label} make ${PAINTS[r.makes].label}.`, "success", 1500);
      onRight();
    } else {
      miss();
      sounds.oops();
      setShake(true);
      notify(`Those make a different colour. Try again!`, "error", 1500);
      setTimeout(() => {
        setShake(false);
        setPicked([]);
      }, 600);
    }
  };
  return (
    <>
      <div className="mx-sum">
        <Blob c={picked[0] ?? null} /> <b>+</b> <Blob c={picked[1] ?? null} /> <b>=</b> <Blob c={r.makes} big />
      </div>
      <p className="mx-ask">Which two make {PAINTS[r.makes].label}?</p>
      <motion.div className="choices" animate={shake ? { x: [0, -8, 8, -4, 0] } : {}}>
        {r.drops.map((c) => (
          <button key={c} type="button" className={`choice mx-choice ${picked.includes(c) ? "right" : ""}`} aria-label={PAINTS[c].label} aria-pressed={picked.includes(c)} onClick={() => tap(c)}>
            <Blob c={c} />
            <span>{PAINTS[c].label}</span>
          </button>
        ))}
      </motion.div>
    </>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const r = rounds[round];
  const onRight = () => void next(1500);
  return (
    <>
      <RoundDots total={total} done={round} />
      {r.kind === "make" ? <Make key={round} r={r} miss={miss} onRight={onRight} /> : <Which key={round} r={r} miss={miss} onRight={onRight} />}
    </>
  );
}
