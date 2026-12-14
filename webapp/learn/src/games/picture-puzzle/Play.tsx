import { aThing } from "../../shared/words";
import { useMemo, useRef, useState, type CSSProperties } from "react";
import type { PlayProps } from "../types";
import { generate, type PuzzleRound } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { DragArea, Draggable, DropZone } from "../../shared/dnd";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { makeRng } from "../../shared/random";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

/** One piece: a window onto the big picture. Sizes use --pp, the full picture size. */
function Piece({ pic, i, cols, rows }: { pic: string; i: number; cols: number; rows: number }) {
  const c = i % cols, r = Math.floor(i / cols);
  const style: CSSProperties = { left: `calc(var(--pp) * ${-c / cols})`, top: `calc(var(--pp) * ${-r / rows})` };
  return (
    <span className="pp-piece" style={{ width: `calc(var(--pp) / ${cols})`, height: `calc(var(--pp) / ${rows})` }}>
      <span className="pp-whole" style={style}>
        <Pic id={pic} size="100%" decorative />
      </span>
    </span>
  );
}

function Board({ r, seed, miss, onDone }: { r: PuzzleRound; seed: number; miss: () => void; onDone: () => void }) {
  const n = r.cols * r.rows;
  const order = useMemo(() => {
    const m = makeRng(seed).shuffle(Array.from({ length: n }, (_, i) => i));
    return m.every((x, i) => x === i) ? [...m.slice(1), m[0]] : m;
  }, [n, seed]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [shake, setShake] = useState<number | null>(null);
  const done = useRef(false);
  const onDrop = (drag: string, drop: string) => {
    const piece = Number(drag.slice(2)), slot = Number(drop.slice(2));
    if (placed.includes(piece)) return;
    if (piece === slot) {
      sounds.good();
      const p = [...placed, piece];
      setPlaced(p);
      if (p.length === n && !done.current) {
        done.current = true;
        onDone();
      }
    } else {
      miss();
      sounds.oops();
      setShake(slot);
      setTimeout(() => setShake(null), 450);
    }
  };
  return (
    <DragArea onDrop={onDrop}>
      <div className="pp-wrap">
      <div className="pp-frame" style={{ gridTemplateColumns: `repeat(${r.cols}, 1fr)` }} aria-label={`Puzzle of a ${picLabel(r.pic)}`}>
        {r.ghost && (
          <span className="pp-ghost" aria-hidden="true">
            <Pic id={r.pic} size="100%" decorative />
          </span>
        )}
        {Array.from({ length: n }, (_, i) => (
          <DropZone key={i} id={`s:${i}`} className={`pp-slot ${shake === i ? "sb-shake" : ""}`}>
            {placed.includes(i) && <Piece pic={r.pic} i={i} cols={r.cols} rows={r.rows} />}
          </DropZone>
        ))}
      </div>
      <div className="pp-tray">
        {order.map((i) =>
          placed.includes(i) ? (
            <span key={i} className="pp-gap" style={{ width: `calc(var(--pp) / ${r.cols})`, height: `calc(var(--pp) / ${r.rows})` }} />
          ) : (
            <Draggable key={i} id={`p:${i}`} className="pp-drag">
              <Piece pic={r.pic} i={i} cols={r.cols} rows={r.rows} />
            </Draggable>
          ),
        )}
      </div>
      </div>
    </DragArea>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Board
        key={round}
        r={rounds[round]}
        seed={seed + round}
        miss={miss}
        onDone={() => {
          notify(`${aThing(picLabel(rounds[round].pic), true)}! Puzzle done!`, "success", 1300);
          void next(1500);
        }}
      />
    </>
  );
}
