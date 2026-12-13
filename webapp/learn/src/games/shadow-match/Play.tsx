import { useMemo, useRef, useState } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { allItems } from "../../art/registry";
import { Pic, picLabel } from "../../art/Pic";
import { SHADOW_PAGES } from "../../data/quiet-book";
import { DragArea, Draggable, DropZone } from "../../shared/dnd";
import { sounds } from "../../shared/sounds";
import "./style.css";

/**
 * Which page a puzzle uses. Like a sticker book: Fruits, Vegetables, Birds, Sea Animals,
 * or the first mixed page with our drawn pictures.
 */
export const pageFor = (seed: number) => {
  const k = seed % (SHADOW_PAGES.length + 1);
  return k < SHADOW_PAGES.length ? SHADOW_PAGES[k] : null;
};

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const page = pageFor(seed);
  const puzzle = useMemo(
    () =>
      generate(
        seed,
        difficulty,
        page ? page.items.map((id) => ({ id, category: page.name })) : allItems().map((i) => ({ id: i.id, category: i.category })),
      ),
    [seed, difficulty, page],
  );
  // On a theme page we use the emojis, so the page looks the same. The mixed page keeps the drawn pictures.
  const art = !page;
  const names = difficulty >= 4;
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
      if (next.size === puzzle.items.length && !done.current) {
        done.current = true;
        setTimeout(() => onDone({ mistakes: mistakes.current }), 600);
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
      {page && (
        <div className="sm-page">
          <Pic id={page.icon} size={36} decorative /> {page.name}
        </div>
      )}
      <div className={`sm-board ${names ? "named" : ""} ${puzzle.items.length > 4 ? "many" : ""}`}>
        <div className="sm-col">
          {puzzle.items.map((id) =>
            matched.has(id) ? (
              <div key={id} className="sm-cell gone" />
            ) : (
              <Draggable key={id} id={`i:${id}`} className="sm-cell sm-item">
                <Pic id={id} preferArt={art} size="100%" />
              </Draggable>
            ),
          )}
        </div>
        <div className="sm-col">
          {puzzle.shadows.map((id) => (
            <DropZone key={id} id={`s:${id}`} className={`sm-cell sm-shadow ${shake === `s:${id}` ? "sm-shake" : ""}`}>
              {matched.has(id) ? <Pic id={id} preferArt={art} size="100%" className="sm-pop" /> : <Pic id={id} preferArt={art} size="100%" silhouette decorative />}
              {names && <span className="sm-name">{picLabel(id)}</span>}
            </DropZone>
          ))}
        </div>
      </div>
    </DragArea>
  );
}
