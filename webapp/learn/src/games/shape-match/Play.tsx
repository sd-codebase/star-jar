import { aThing } from "../../shared/words";
import { useMemo, useRef, useState } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { SHAPES, type Shape } from "./shapes";
import { DragArea, Draggable, DropZone } from "../../shared/dnd";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "../shadow-match/style.css";
import "./style.css";

const byId = Object.fromEntries(SHAPES.map((s) => [s.id, s])) as Record<string, Shape>;

/** A shape with a smiley face, like the stickers in the book. */
function Smiley({ s, size = "100%" }: { s: Shape; size?: string | number }) {
  const [x, y] = s.face;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={s.name}>
      <path d={s.d} fill={s.color} stroke="#3a2e39" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx={x - 9} cy={y - 4} r="3.5" fill="#3a2e39" />
      <circle cx={x + 9} cy={y - 4} r="3.5" fill="#3a2e39" />
      <path d={`M${x - 8} ${y + 5}q8 7 16 0`} fill="none" stroke="#3a2e39" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** The empty outline to drop a shape on. */
function Outline({ s, tilt }: { s: Shape; tilt: number }) {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
      <path d={s.d} fill="#fff" stroke="#a8a29e" strokeWidth="3.5" strokeDasharray="7 5" strokeLinejoin="round" transform={`rotate(${tilt} 50 50)`} />
    </svg>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [shake, setShake] = useState<string | null>(null);
  const mistakes = useRef(0);
  const done = useRef(false);

  const onDrop = (dragId: string, dropId: string) => {
    const id = dragId.slice(2);
    const target = dropId.slice(2);
    if (matched.has(id)) return;
    if (id === target) {
      sounds.good();
      const next = new Set(matched).add(id);
      setMatched(next);
      if (next.size === puzzle.shapes.length && !done.current) {
        done.current = true;
        notify("Every shape found its home!", "success", 1400);
        setTimeout(() => onDone({ mistakes: mistakes.current }), 900);
      }
    } else {
      mistakes.current += 1;
      sounds.oops();
      notify(`That is ${aThing(byId[id].name)}. Find the ${byId[id].name} outline.`, "error", 1800);
      setShake(dropId);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <div className={`sm-board named ${puzzle.shapes.length > 4 ? "many" : ""}`}>
        <div className="sm-col">
          {puzzle.shapes.map((id) =>
            matched.has(id) ? (
              <div key={id} className="sm-cell gone" />
            ) : (
              <Draggable key={id} id={`i:${id}`} className="sm-cell sm-item">
                <Smiley s={byId[id]} />
              </Draggable>
            ),
          )}
        </div>
        <div className="sm-col">
          {puzzle.outlines.map((id) => (
            <DropZone key={id} id={`s:${id}`} className={`sm-cell sm-shadow shp-spot ${shake === `s:${id}` ? "sm-shake" : ""}`}>
              {matched.has(id) ? <Smiley s={byId[id]} /> : <Outline s={byId[id]} tilt={puzzle.tilt[id]} />}
              <span className="sm-name">{byId[id].name}</span>
            </DropZone>
          ))}
        </div>
      </div>
    </DragArea>
  );
}
