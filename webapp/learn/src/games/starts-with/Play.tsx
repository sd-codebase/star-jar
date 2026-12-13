import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, type StartsRound } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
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
      <Grid key={round} r={puzzle.rounds[round]} small={puzzle.small} miss={miss} onFinish={() => void next(1200)} />
    </>
  );
}

/** The word under a picture. The first letter is coloured. */
const Word = ({ id }: { id: string }) => {
  const w = picLabel(id);
  return (
    <span className="sw2-word">
      <b>{w[0]}</b>
      {w.slice(1)}
    </span>
  );
};

function Grid({ r, small, miss, onFinish }: { r: StartsRound; small: boolean; miss: () => void; onFinish: () => void }) {
  const [found, setFound] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<string | null>(null);
  const finished = useRef(false);
  const shown = small ? r.letter.toLowerCase() : r.letter;

  const tap = (id: string) => {
    if (found.has(id) || finished.current) return;
    if (r.targets.includes(id)) {
      sounds.good();
      const n = new Set(found).add(id);
      setFound(n);
      if (n.size === r.targets.length) {
        finished.current = true;
        notify(`You found all the ${shown} pictures!`, "success", 1500);
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      setWrong(id);
      setTimeout(() => setWrong((w) => (w === id ? null : w)), 900);
    }
  };

  return (
    <>
      <div className="sw2-ask">
        <span className="sw2-letter">{shown}</span>
        <span className="sw2-count">
          {found.size} / {r.targets.length}
        </span>
      </div>
      <div className={`sw2-grid n${r.pics.length}`}>
        {r.pics.map((id) => (
          <motion.button
            key={id}
            type="button"
            className={`sw2-pic ${found.has(id) ? "found" : ""} ${wrong === id ? "wrong" : ""}`}
            onClick={() => tap(id)}
            animate={wrong === id ? { x: [0, -8, 8, -4, 4, 0] } : found.has(id) ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.4 }}
            aria-label={picLabel(id)}
          >
            <Pic id={id} size="70%" decorative />
            {(found.has(id) || wrong === id) && <Word id={id} />}
          </motion.button>
        ))}
      </div>
    </>
  );
}
