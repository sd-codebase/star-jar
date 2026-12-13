import { useMemo, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, type Track } from "./generator";
import { DragArea, Draggable, DropZone } from "../../shared/dnd";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { sounds } from "../../shared/sounds";
import { makeRng } from "../../shared/random";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.tracks.length, onDone);
  return (
    <>
      {total > 1 && <RoundDots total={total} done={round} />}
      <TrackBoard key={round} track={puzzle.tracks[round]} seed={seed + round} onMiss={miss} onSolved={() => void next(900)} />
    </>
  );
}

function TrackBoard({ track, seed, onMiss, onSolved }: { track: Track; seed: number; onMiss: () => void; onSolved: () => void }) {
  const tiles = useMemo(() => makeRng(seed).shuffle(track.gaps), [track, seed]);
  const [placed, setPlaced] = useState<Set<number>>(new Set());
  const [selected, setSelected] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number | null>(null);
  const gapSet = useMemo(() => new Set(track.gaps), [track]);

  const tryPlace = (tile: number, gap: number) => {
    setSelected(null);
    if (placed.has(gap)) return;
    if (tile === gap) {
      const nextPlaced = new Set(placed).add(gap);
      setPlaced(nextPlaced);
      sounds.good();
      if (nextPlaced.size === track.gaps.length) onSolved();
    } else {
      onMiss();
      sounds.oops();
      setWrong(gap);
      window.setTimeout(() => setWrong(null), 500);
    }
  };

  const onDrop = (dragId: string, dropId: string) => {
    tryPlace(Number(dragId.replace("tile-", "")), Number(dropId.replace("gap-", "")));
  };

  const numbers = Array.from({ length: track.count }, (_, i) => track.start + i);

  return (
    <DragArea onDrop={onDrop}>
      <div className="play-card mn-card">
        <div className={`mn-grid cols-${track.cols}`} style={{ gridTemplateColumns: `repeat(${track.cols}, 1fr)`, ["--cols" as string]: track.cols, ["--rows" as string]: Math.ceil(track.count / track.cols) }}>
          {numbers.map((n) => {
            if (!gapSet.has(n) || placed.has(n)) {
              return (
                <motion.div
                  key={n}
                  className={`mn-cell ${gapSet.has(n) ? "filled" : ""}`}
                  initial={gapSet.has(n) ? { scale: 0.4 } : false}
                  animate={{ scale: 1 }}
                >
                  {n}
                </motion.div>
              );
            }
            return (
              <DropZone key={n} id={`gap-${n}`} className="mn-drop">
                <motion.button
                  type="button"
                  className={`mn-cell gap ${selected !== null ? "ready" : ""}`}
                  aria-label={`Empty box after ${n - 1}`}
                  onClick={() => selected !== null && tryPlace(selected, n)}
                  animate={wrong === n ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  ?
                </motion.button>
              </DropZone>
            );
          })}
        </div>
      </div>
      <p className="mn-hint">Drag a number to its box. Or tap a number, then tap a box.</p>
      <div className="mn-tiles">
        {tiles
          .filter((t) => !placed.has(t))
          .map((t) => (
            <Draggable key={t} id={`tile-${t}`}>
              <button
                type="button"
                className={`mn-tile ${selected === t ? "sel" : ""}`}
                onClick={() => {
                  sounds.tap();
                  setSelected(selected === t ? null : t);
                }}
              >
                {t}
              </button>
            </Draggable>
          ))}
      </div>
    </DragArea>
  );
}
