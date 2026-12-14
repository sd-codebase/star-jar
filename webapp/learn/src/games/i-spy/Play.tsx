import { aThing } from "../../shared/words";
import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, type SpyRound } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

function Scene({ r, miss, onDone }: { r: SpyRound; miss: () => void; onDone: () => void }) {
  const [found, setFound] = useState<string[]>([]);
  const [shake, setShake] = useState<string | null>(null);
  const done = useRef(false);
  const tap = (id: string, target: boolean) => {
    if (done.current || found.includes(id)) return;
    if (target) {
      sounds.good();
      const n = [...found, id];
      setFound(n);
      if (n.length === r.targets.length) {
        done.current = true;
        onDone();
      }
    } else {
      miss();
      sounds.oops();
      notify(`That is ${aThing(picLabel(id))}. It is not on the list.`, "error", 1500);
      setShake(id);
      setTimeout(() => setShake(null), 450);
    }
  };
  return (
    <>
      <div className="spy-list" aria-label="Find these">
        {r.targets.map((id) => (
          <span key={id} className={`spy-want ${found.includes(id) ? "got" : ""}`}>
            <Pic id={id} size={44} />
            {found.includes(id) && <span className="spy-tick" aria-hidden="true">✔</span>}
          </span>
        ))}
      </div>
      <div className="spy-scene" style={{ aspectRatio: `${r.cols * 1.15} / ${r.rows}` }}>
        {r.spots.map((s) => (
          <motion.button
            key={s.id}
            type="button"
            aria-label={picLabel(s.id)}
            className={`spy-spot ${found.includes(s.id) ? "got" : ""}`}
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${(100 / r.cols) * 0.8 * s.size}%`, y: "-50%", rotate: s.turn }}
            onClick={() => tap(s.id, s.target)}
            animate={shake === s.id ? { x: ["-50%", "-62%", "-38%", "-50%"] } : { x: "-50%" }}
          >
            <Pic id={s.id} size="100%" decorative />
          </motion.button>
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
      <Scene
        key={round}
        r={rounds[round]}
        miss={miss}
        onDone={() => {
          notify("You spied them all!", "success", 1300);
          void next(1400);
        }}
      />
    </>
  );
}
