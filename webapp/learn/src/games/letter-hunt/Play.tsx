import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, type HuntRound } from "./generator";
import { generate as generateVowels } from "../vowel-hunt/generator";
import { generate as generateNumbers } from "../number-hunt/generator";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { sounds } from "../../shared/sounds";
import { notify } from "../../shared/notify";
import "./style.css";

const COLORS = ["#ef4444", "#fb923c", "#16a34a", "#3b82f6", "#a855f7", "#db2777"];

/** Letter Hunt: find one letter. */
export const Play = (p: PlayProps) => <Hunt {...p} kind="letters" />;

/** Vowel Hunt: find every a, e, i, o and u. From "Vowels.pdf". */
export const PlayVowels = (p: PlayProps) => <Hunt {...p} kind="vowels" />;

/** Number Hunt: find one number. From "Circle the Number.pdf". */
export const PlayNumbers = (p: PlayProps) => <Hunt {...p} kind="numbers" />;

type Kind = "letters" | "vowels" | "numbers";
const MAKE = { letters: generate, vowels: generateVowels, numbers: generateNumbers };

function Hunt({ seed, difficulty, onDone, kind }: PlayProps & { kind: Kind }) {
  const puzzle = useMemo(() => MAKE[kind](seed, difficulty), [seed, difficulty, kind]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Field key={round} r={puzzle.rounds[round]} both={puzzle.bothCases} kind={kind} miss={miss} onFinish={() => void next(1000)} />
    </>
  );
}

function Field({ r, both, kind, miss, onFinish }: { r: HuntRound; both: boolean; kind: Kind; miss: () => void; onFinish: () => void }) {
  const vowels = kind === "vowels";
  const numbers = kind === "numbers";
  const [found, setFound] = useState<Set<number>>(new Set());
  const [wrong, setWrong] = useState<number | null>(null);
  const finished = useRef(false);
  const ask = numbers ? `Find every ${r.letter}.` : vowels ? "Find every vowel: a, e, i, o, u." : both ? `Find every big ${r.letter} and small ${r.letter}.` : `Find every ${r.letter}.`;

  const tap = (id: number, target: boolean) => {
    if (found.has(id) || finished.current) return;
    if (target) {
      sounds.good();
      const n = new Set(found).add(id);
      setFound(n);
      if (n.size === r.targets) {
        finished.current = true;
        notify("You found them all!", "success", 1500);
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
    <div className="play-card lh-card">
      <div className="lh-ask" aria-label={ask}>
        <span className={`lh-target ${numbers && /^[69]$/.test(r.letter) ? "mark" : ""}`}>{vowels ? "a e i o u" : both ? `${r.letter} ${r.letter.toLowerCase()}` : r.letter}</span>
        <span className="lh-count">
          {found.size} / {r.targets}
        </span>
      </div>
      <div className={`lh-field ${r.tiles.length > 16 ? "many" : ""}`}>
        {r.tiles.map((t) => (
          <motion.button
            key={t.id}
            type="button"
            className={`lh-tile ${found.has(t.id) ? "found" : ""} ${numbers && /^[69]$/.test(t.char) ? "mark" : ""}`}
            style={{ color: found.has(t.id) ? undefined : COLORS[t.color], rotate: t.tilt }}
            animate={wrong === t.id ? { x: [0, -8, 8, -4, 4, 0] } : found.has(t.id) ? { scale: [1, 1.25, 1] } : {}}
            transition={{ duration: 0.4 }}
            onClick={() => tap(t.id, t.target)}
            aria-label={numbers ? t.char : t.char === t.char.toUpperCase() ? `Big ${t.char}` : `Small ${t.char}`}
          >
            {t.char}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
