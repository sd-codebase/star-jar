import { useMemo, useRef, useState } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { DragArea, Draggable, DropZone } from "../../shared/dnd";
import { sounds } from "../../shared/sounds";
import { INK } from "../../art/parts";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { picture, parts, labels } = puzzle;
  const [placed, setPlaced] = useState<Set<string>>(new Set());
  const [shake, setShake] = useState<string | null>(null);
  const mistakes = useRef(0);
  const done = useRef(false);

  const onDrop = (dragId: string, dropId: string) => {
    const word = dragId.slice(4);
    const target = dropId.slice(5);
    if (placed.has(word)) return;
    if (word === target) {
      sounds.good();
      const next = new Set(placed).add(word);
      setPlaced(next);
      if (next.size === parts.length && !done.current) {
        done.current = true;
        setTimeout(() => onDone({ mistakes: mistakes.current }), 700);
      }
    } else {
      mistakes.current += 1;
      sounds.oops();
      setShake(dropId);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <div className="play-card bp-card">
        <div className="bp-board">
          <svg viewBox="0 0 100 100" className="bp-svg" role="img" aria-label={`A ${picture.name}`}>
            <picture.Svg />
            {parts.map((p) => (
              <g key={p.word}>
                <line x1={p.at[0]} y1={p.at[1]} x2={p.spot[0]} y2={p.spot[1]} stroke={INK} strokeWidth="0.7" strokeDasharray="1.6 1.2" />
                <circle cx={p.at[0]} cy={p.at[1]} r="1.4" fill={INK} />
              </g>
            ))}
          </svg>
          {parts.map((p) => (
            <div key={p.word} className="bp-spot-wrap" data-part={p.word} style={{ left: `${p.spot[0]}%`, top: `${p.spot[1]}%` }}>
              <DropZone id={`spot:${p.word}`} className={`bp-spot ${placed.has(p.word) ? "filled" : ""} ${shake === `spot:${p.word}` ? "bp-shake" : ""}`}>
                {placed.has(p.word) ? <span className="bp-word">{p.word}</span> : <span className="bp-q">?</span>}
              </DropZone>
            </div>
          ))}
        </div>
      </div>
      <div className="bp-labels">
        {labels.map((w) =>
          placed.has(w) ? null : (
            <Draggable key={w} id={`lbl:${w}`} className="bp-chip">
              <span>{w}</span>
            </Draggable>
          ),
        )}
      </div>
    </DragArea>
  );
}
