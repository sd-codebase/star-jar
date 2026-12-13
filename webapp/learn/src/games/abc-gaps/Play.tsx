import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { DragArea, Draggable, DropZone } from "../../shared/dnd";
import { sounds } from "../../shared/sounds";
import "./style.css";

/**
 * Drag a letter tile to its gap. Small children can also tap a tile, then tap a gap.
 */
export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const [placed, setPlaced] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [shake, setShake] = useState<string | null>(null);
  const mistakes = useRef(0);
  const finished = useRef(false);

  const tryPlace = (tile: string, gap: string) => {
    if (placed.includes(tile)) return;
    if (tile === gap) {
      sounds.good();
      const now = [...placed, tile];
      setPlaced(now);
      setSelected(null);
      if (now.length === puzzle.gaps.length && !finished.current) {
        finished.current = true;
        window.setTimeout(() => onDone({ mistakes: mistakes.current }), 700);
      }
    } else {
      mistakes.current += 1;
      sounds.oops();
      setShake(tile);
      window.setTimeout(() => setShake(null), 500);
    }
  };

  const onDrop = (dragId: string, dropId: string) => tryPlace(dragId.replace("tile-", ""), dropId.replace("gap-", ""));

  const tapTile = (t: string) => {
    sounds.tap();
    setSelected((s) => (s === t ? null : t));
  };
  const tapGap = (g: string) => {
    if (selected) tryPlace(selected, g);
  };

  const left = puzzle.tiles.filter((t) => !placed.includes(t));

  return (
    <DragArea onDrop={onDrop}>
      <div className="play-card abc-grid" style={{ ["--cols" as string]: puzzle.letters.length > 16 ? 6 : 5 }}>
        {puzzle.letters.map((l) => {
          const isGap = puzzle.gaps.includes(l);
          if (!isGap || placed.includes(l)) {
            return (
              <div key={l} className={`abc-cell ${isGap ? "filled" : ""}`}>
                {l}
              </div>
            );
          }
          return (
            <DropZone key={l} id={`gap-${l}`} className="abc-cell-wrap">
              <button type="button" className={`abc-cell gap ${selected ? "ready" : ""}`} onClick={() => tapGap(l)} aria-label="Empty box" />
            </DropZone>
          );
        })}
      </div>
      <div className="abc-tiles" aria-label="Letters to place">
        {left.map((t) => (
          <motion.div key={t} animate={shake === t ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }} transition={{ duration: 0.4 }}>
            <Draggable id={`tile-${t}`}>
              <button type="button" className={`abc-tile ${selected === t ? "selected" : ""}`} onClick={() => tapTile(t)}>
                {t}
              </button>
            </Draggable>
          </motion.div>
        ))}
      </div>
    </DragArea>
  );
}
