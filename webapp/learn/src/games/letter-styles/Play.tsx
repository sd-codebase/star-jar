import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, type StylesRound } from "./generator";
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
      <Field key={round} r={puzzle.rounds[round]} both={difficulty >= 8} small={difficulty >= 5 && difficulty <= 7} miss={miss} onFinish={() => void next(1100)} />
    </>
  );
}

function Field({ r, both, small, miss, onFinish }: { r: StylesRound; both: boolean; small: boolean; miss: () => void; onFinish: () => void }) {
  const [found, setFound] = useState<Set<number>>(new Set());
  const [wrong, setWrong] = useState<number | null>(null);
  const finished = useRef(false);
  const label = both ? `${r.letter} ${r.letter.toLowerCase()}` : small ? r.letter.toLowerCase() : r.letter;

  const tap = (id: number, target: boolean) => {
    if (found.has(id) || finished.current) return;
    if (target) {
      sounds.good();
      const n = new Set(found).add(id);
      setFound(n);
      if (n.size === r.targets) {
        finished.current = true;
        notify("You found them all!", "success", 1400);
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      setWrong(id);
      setTimeout(() => setWrong(null), 450);
    }
  };

  return (
    <>
      <div className="ls-ask">
        <span className="ls-target">{label}</span>
        <span className="ls-count">
          {found.size} / {r.targets}
        </span>
      </div>
      <div className={`ls-grid ${r.tiles.length > 9 ? "wide" : ""}`}>
        {r.tiles.map((t) => (
          <motion.button
            key={t.id}
            type="button"
            className={`ls-tile ${found.has(t.id) ? "found" : ""}`}
            onClick={() => tap(t.id, t.target)}
            animate={wrong === t.id ? { x: [0, -8, 8, -4, 4, 0] } : found.has(t.id) ? { scale: [1, 1.12, 1] } : {}}
            transition={{ duration: 0.4 }}
            aria-label={t.char === t.char.toUpperCase() ? `Big ${t.char}` : `Small ${t.char}`}
          >
            <span className={`ls-ch ls-${t.style}`}>{t.char}</span>
          </motion.button>
        ))}
      </div>
    </>
  );
}
