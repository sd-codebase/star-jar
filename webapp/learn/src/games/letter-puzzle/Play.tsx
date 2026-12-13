import { useMemo, useRef, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type PuzzleRound } from "./generator";
import { Pic } from "../../art/Pic";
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
      <Board key={round} r={puzzle.rounds[round]} pics={puzzle.pics} picOnPiece={puzzle.picOnPiece} miss={miss} onFinish={() => void next(1000)} />
    </>
  );
}

function Board({ r, pics, picOnPiece, miss, onFinish }: { r: PuzzleRound; pics: Record<string, string>; picOnPiece: boolean; miss: () => void; onFinish: () => void }) {
  const [joined, setJoined] = useState<Set<string>>(new Set());
  const [shake, setShake] = useState<string | null>(null);
  const finished = useRef(false);

  const onDrop = (dragId: string, dropId: string) => {
    const piece = dragId.slice(2);
    const card = dropId.slice(2);
    if (joined.has(card)) return;
    if (piece === card) {
      sounds.good();
      const n = new Set(joined).add(card);
      setJoined(n);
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
      <div className="lp-cards">
        {r.letters.map((l) => (
          <div key={l} className={`lp-card ${joined.has(l) ? "joined" : ""} ${shake === `c:${l}` ? "lp-shake" : ""}`}>
            <div className="lp-left">
              <span className="lp-big">{l}</span>
              <Pic id={pics[l]} size={44} decorative />
            </div>
            <DropZone id={`c:${l}`} className="lp-slot">
              {joined.has(l) ? (
                <span className="lp-small" aria-label={`Big ${l} and small ${l.toLowerCase()}`}>
                  {l.toLowerCase()}
                </span>
              ) : (
                <span className="lp-hole" aria-label={`Empty half for big ${l}`} />
              )}
            </DropZone>
          </div>
        ))}
      </div>
      <div className="lp-pieces">
        {r.pieceOrder.map((l) =>
          joined.has(l) ? (
            <div key={l} className="lp-piece gone" />
          ) : (
            <Draggable key={l} id={`p:${l}`} className="lp-piece">
              <span className="lp-small" aria-label={`Small ${l.toLowerCase()}`}>
                {l.toLowerCase()}
              </span>
              {picOnPiece && <Pic id={pics[l]} size={30} decorative />}
            </Draggable>
          ),
        )}
      </div>
    </DragArea>
  );
}
