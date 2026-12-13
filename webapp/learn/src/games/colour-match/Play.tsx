import { useMemo, useRef, useState } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { itemsWithColor } from "../../art/registry";
import { Art } from "../../art/Art";
import { Pic } from "../../art/Pic";
import { COLOUR_THINGS } from "../../data/quiet-book";
import { COLORS, MAIN_COLORS, SHADE, type ColorName } from "../../data/colors";
import { DragArea, Draggable, DropZone } from "../../shared/dnd";
import { sounds } from "../../shared/sounds";
import { notify } from "../../shared/notify";
import "./style.css";

function Pot({ color }: { color: ColorName }) {
  return (
    <svg viewBox="0 0 100 80" className="cm-pot" aria-hidden>
      <path d="M14 30h72l-6 42c-1 5-4 7-9 7H29c-5 0-8-2-9-7z" fill={COLORS[color]} stroke="#3a2e39" strokeWidth="3" strokeLinejoin="round" />
      <path d="M18 30c6-10 14-4 20-10s14 6 22 0 16 4 22 10" fill={COLORS[color]} stroke="#3a2e39" strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="50" cy="30" rx="36" ry="6" fill={SHADE[color]} stroke="#3a2e39" strokeWidth="3" />
      <ellipse cx="32" cy="50" rx="5" ry="10" fill="#fff" opacity=".35" />
    </svg>
  );
}

/** The smiley colour disc from the quiet book. */
function Disc({ color, size }: { color: ColorName; size: number | string }) {
  const ink = color === "black" ? "#fff" : "#3a2e39";
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={`${color} disc`}>
      <circle cx="50" cy="50" r="42" fill={COLORS[color]} stroke="#3a2e39" strokeWidth="4" />
      <circle cx="37" cy="42" r="5" fill={ink} />
      <circle cx="63" cy="42" r="5" fill={ink} />
      <path d="M32 60q18 16 36 0" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

/** A thing to sort: a smiley disc, an emoji, or one of the older drawn pictures. */
function Thing({ id, size, emoji }: { id: string; size: number | string; emoji: boolean }) {
  if (id.startsWith("disc-")) return <Disc color={id.slice(5) as ColorName} size={size} />;
  return emoji ? <Pic id={id} size={size} /> : <Art id={id} size={size} />;
}

/** Odd seeds use the drawn pictures (8 colours). Even seeds use the quiet book things (10 colours, with black and white). */
export const usesBook = (seed: number) => seed % 2 === 0;

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const book = usesBook(seed);
  const puzzle = useMemo(
    () => generate(seed, difficulty, book ? COLOUR_THINGS : itemsWithColor().filter((i) => MAIN_COLORS.includes(i.color))),
    [seed, difficulty, book],
  );
  const [placed, setPlaced] = useState<Record<number, ColorName>>({});
  const [shake, setShake] = useState<string | null>(null);
  const mistakes = useRef(0);
  const done = useRef(false);

  const onDrop = (dragId: string, dropId: string) => {
    const idx = Number(dragId.slice(2));
    const color = dropId.slice(2) as ColorName;
    const item = puzzle.items[idx];
    if (!item || placed[idx]) return;
    if (item.color === color) {
      sounds.good();
      const next = { ...placed, [idx]: color };
      setPlaced(next);
      if (Object.keys(next).length === puzzle.items.length && !done.current) {
        done.current = true;
        setTimeout(() => onDone({ mistakes: mistakes.current }), 600);
      }
    } else {
      mistakes.current += 1;
      sounds.oops();
      notify("Try another colour.", "error");
      setShake(dropId);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <div className="cm-tray play-card">
        {puzzle.items.map((it, i) =>
          placed[i] ? (
            <div key={i} className="cm-slot empty" />
          ) : (
            <Draggable key={i} id={`i:${i}`} className="cm-slot">
              <Thing id={it.id} size="100%" emoji={book} />
            </Draggable>
          ),
        )}
      </div>
      <div className="cm-pots">
        {puzzle.colors.map((c) => (
          <DropZone key={c} id={`c:${c}`} className={`cm-zone ${shake === `c:${c}` ? "cm-shake" : ""}`}>
            <div className="cm-pot-btn" aria-label={c}>
              <Pot color={c} />
              <span className="cm-word" style={{ color: c === "white" ? "#71717a" : SHADE[c] }}>{c}</span>
            </div>
            <div className="cm-in">
              {puzzle.items.map((it, i) => (placed[i] === c ? <Thing key={i} id={it.id} size={34} emoji={book} /> : null))}
            </div>
          </DropZone>
        ))}
      </div>
    </DragArea>
  );
}
