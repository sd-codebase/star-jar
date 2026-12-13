import { useMemo, useRef, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type FamilyRound } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { DragArea, Draggable, DropZone } from "../../shared/dnd";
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
      <Houses key={round} r={puzzle.rounds[round]} miss={miss} onFinish={() => void next(1200)} />
    </>
  );
}

/** A word with its family ending in colour. */
const Word = ({ id, ending }: { id: string; ending: string }) => {
  const w = picLabel(id);
  return (
    <span className="wf-word">
      {w.slice(0, w.length - ending.length)}
      <b>{ending}</b>
    </span>
  );
};

function Houses({ r, miss, onFinish }: { r: FamilyRound; miss: () => void; onFinish: () => void }) {
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [shake, setShake] = useState<string | null>(null);
  const finished = useRef(false);

  const onDrop = (dragId: string, dropId: string) => {
    const id = dragId.slice(2);
    const house = dropId.slice(2);
    const pic = r.pics.find((p) => p.id === id);
    if (!pic || placed[id]) return;
    if (pic.ending === house) {
      sounds.good();
      const n = { ...placed, [id]: house };
      setPlaced(n);
      if (Object.keys(n).length === r.pics.length && !finished.current) {
        finished.current = true;
        notify("Every word is in its family house!", "success", 1400);
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      notify(`${picLabel(id)} does not end with “${house}”.`, "error", 1600);
      setShake(dropId);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <div className={`wf-houses n${r.endings.length}`}>
        {r.endings.map((e) => (
          <DropZone key={e} id={`h:${e}`} className={`wf-house ${shake === `h:${e}` ? "wf-shake" : ""}`}>
            <div className="wf-roof">
              <span>_{e}</span>
            </div>
            <div className="wf-room">
              {r.pics
                .filter((p) => placed[p.id] === e)
                .map((p) => (
                  <span key={p.id} className="wf-in">
                    <Pic id={p.id} size={34} decorative />
                    <Word id={p.id} ending={p.ending} />
                  </span>
                ))}
            </div>
          </DropZone>
        ))}
      </div>
      <div className="wf-tray">
        {r.pics.map((p) =>
          placed[p.id] ? (
            <div key={p.id} className="wf-card gone" />
          ) : (
            <Draggable key={p.id} id={`p:${p.id}`} className="wf-card">
              <span aria-label={picLabel(p.id)}>
                <Pic id={p.id} size={48} decorative />
              </span>
              <Word id={p.id} ending={p.ending} />
            </Draggable>
          ),
        )}
      </div>
    </DragArea>
  );
}
