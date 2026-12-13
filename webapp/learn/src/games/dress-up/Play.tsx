import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, MIN_WORN } from "./generator";
import type { Slot } from "../../data/quiet-book";
import { Kid } from "./Kid";
import { Pic, picLabel } from "../../art/Pic";
import { DragArea, Draggable, DropZone } from "../../shared/dnd";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

type Worn = Record<Slot, string | undefined>;
const empty = (): Worn => ({ head: undefined, eyes: undefined, body: undefined, legs: undefined, feet: undefined });

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const [worn, setWorn] = useState<Worn[]>(() => puzzle.kids.map(empty));
  const [finished, setFinished] = useState(false);
  const slotOf = Object.fromEntries(puzzle.clothes.map((c) => [c.id, c.slot])) as Record<string, Slot>;
  const onKid = new Set(worn.flatMap((w) => Object.values(w).filter(Boolean) as string[]));
  const ready = worn.every((w) => Object.values(w).filter(Boolean).length >= MIN_WORN);

  const onDrop = (dragId: string, dropId: string) => {
    const id = dragId.slice(2);
    const k = Number(dropId.slice(2));
    const slot = slotOf[id];
    sounds.pop();
    // Putting on a new hat takes the old hat off. It goes back to the tray.
    setWorn((all) => all.map((w, i) => (i === k ? { ...w, [slot]: id } : w)));
  };

  const takeOff = (k: number, slot: Slot) => {
    sounds.tap();
    setWorn((all) => all.map((w, i) => (i === k ? { ...w, [slot]: undefined } : w)));
  };

  return (
    <DragArea onDrop={onDrop}>
      <div className={`du-kids n${puzzle.kids.length}`}>
        {puzzle.kids.map((kind, k) => (
          <DropZone key={k} id={`k:${k}`} className="du-kid">
            <Kid kind={kind} />
            {(Object.keys(worn[k]) as Slot[]).map((slot) =>
              worn[k][slot] ? (
                <button key={slot} type="button" className={`du-wear du-${slot}`} onClick={() => takeOff(k, slot)} aria-label={`Take off the ${picLabel(worn[k][slot]!)}`}>
                  <Pic id={worn[k][slot]!} size="100%" decorative />
                </button>
              ) : null,
            )}
          </DropZone>
        ))}
      </div>
      {/* Always shown, so the tray never jumps. It wakes up when every child wears 3 things. */}
      {(
        <button
          type="button"
          className="big-btn go du-done"
          disabled={!ready || finished}
          onClick={() => {
            setFinished(true);
            sounds.good();
            notify(puzzle.kids.length > 1 ? "They look great!" : "Looking great!", "success", 1400);
            setTimeout(() => onDone({ mistakes: 0 }), 1200);
          }}
        >
          Done ✓
        </button>
      )}
      <div className="du-tray">
        {puzzle.clothes.map((c) =>
          onKid.has(c.id) ? null : (
            <Draggable key={c.id} id={`c:${c.id}`} className="du-item">
              <span aria-label={picLabel(c.id)}>
                <Pic id={c.id} size="100%" decorative />
              </span>
            </Draggable>
          ),
        )}
      </div>
    </DragArea>
  );
}
