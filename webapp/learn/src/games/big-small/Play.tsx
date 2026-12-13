import { useMemo, useRef, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type BigSmallRound } from "./generator";
import { DragArea, Draggable, DropZone } from "../../shared/dnd";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { sounds } from "../../shared/sounds";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Board key={round} r={puzzle.rounds[round]} miss={miss} onFinish={() => void next(900)} />
    </>
  );
}

function Board({ r, miss, onFinish }: { r: BigSmallRound; miss: () => void; onFinish: () => void }) {
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [shake, setShake] = useState<string | null>(null);
  const finished = useRef(false);

  const onDrop = (dragId: string, dropId: string) => {
    const big = dragId.slice(2);
    const small = dropId.slice(2);
    if (matched.has(big)) return;
    if (big === small) {
      sounds.good();
      const n = new Set(matched).add(big);
      setMatched(n);
      if (n.size === r.letters.length && !finished.current) {
        finished.current = true;
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      setShake(dropId);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <div className="bs-board">
        <div className="bs-col">
          {r.letters.map((l) =>
            matched.has(l) ? (
              <div key={l} className="bs-tile gone" />
            ) : (
              <Draggable key={l} id={`b:${l}`} className="bs-tile bs-big">
                <span aria-label={`Big ${l}`}>{l}</span>
              </Draggable>
            ),
          )}
        </div>
        <div className="bs-col">
          {r.smallOrder.map((l) => (
            <DropZone key={l} id={`s:${l}`} className={`bs-tile bs-small ${matched.has(l) ? "done" : ""} ${shake === `s:${l}` ? "bs-shake" : ""}`}>
              {matched.has(l) ? (
                <span className="bs-pair">
                  {l}
                  {l.toLowerCase()}
                </span>
              ) : (
                <span aria-label={`Small ${l}`}>{l.toLowerCase()}</span>
              )}
            </DropZone>
          ))}
        </div>
      </div>
    </DragArea>
  );
}
