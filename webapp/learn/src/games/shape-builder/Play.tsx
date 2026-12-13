import { useMemo, useRef, useState } from "react";
import type { DragEndEvent } from "@dnd-kit/core";
import type { PlayProps } from "../types";
import { MODELS, type Part } from "./models";
import { DragArea, Draggable, DropZone } from "../../shared/dnd";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { makeRng } from "../../shared/random";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

/** One shape, drawn to fill its box. */
function Shape({ p, ghost }: { p: Part; ghost?: boolean }) {
  const fill = ghost ? "none" : p.color;
  const stroke = ghost ? "#a8a29e" : "#3b2f4a";
  const dash = ghost ? "6 5" : undefined;
  const common = { fill, stroke, strokeWidth: 3, strokeDasharray: dash, vectorEffect: "non-scaling-stroke" as const };
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="sbd-shape" aria-hidden="true">
      {p.shape === "circle" && <ellipse cx="50" cy="50" rx="47" ry="47" {...common} />}
      {p.shape === "oval" && <ellipse cx="50" cy="50" rx="48" ry="47" {...common} />}
      {(p.shape === "square" || p.shape === "rect") && <rect x="3" y="3" width="94" height="94" rx="4" {...common} />}
      {p.shape === "triangle" && <polygon points="50,3 97,97 3,97" {...common} />}
    </svg>
  );
}
/** Parts with the same shape and size can swap places (like two wheels). */
const keyOf = (p: Part) => `${p.shape}-${p.w}-${p.h}`;

function Builder({ model, ghostColours, seed, miss, onDone }: { model: (typeof MODELS)[number]; ghostColours: boolean; seed: number; miss: () => void; onDone: () => void }) {
  const tray = useMemo(() => makeRng(seed).shuffle(model.parts.map((_, i) => i)), [model, seed]);
  const [slots, setSlots] = useState<Record<number, number>>({});
  const [shake, setShake] = useState<number | null>(null);
  const done = useRef(false);
  const used = new Set(Object.values(slots));
  const slotEls = useRef<(HTMLSpanElement | null)[]>([]);
  // The board is one drop area. The shape goes to the smallest empty outline under its middle.
  const onDrop = (drag: string, _drop: string, e?: DragEndEvent) => {
    const part = Number(drag.slice(2));
    const r = e?.active.rect.current.translated;
    if (used.has(part) || !r) return;
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let slot = -1, best = Infinity;
    slotEls.current.forEach((el, i) => {
      if (!el || slots[i] !== undefined) return;
      const b = el.getBoundingClientRect();
      if (cx >= b.left && cx <= b.right && cy >= b.top && cy <= b.bottom && b.width * b.height < best) {
        best = b.width * b.height;
        slot = i;
      }
    });
    if (slot < 0) return;
    if (keyOf(model.parts[part]) === keyOf(model.parts[slot])) {
      sounds.good();
      const s = { ...slots, [slot]: part };
      setSlots(s);
      if (Object.keys(s).length === model.parts.length && !done.current) {
        done.current = true;
        onDone();
      }
    } else {
      miss();
      sounds.oops();
      notify("That shape does not fit there. Look at the outline.", "error", 1400);
      setShake(slot);
      setTimeout(() => setShake(null), 450);
    }
  };
  return (
    <DragArea onDrop={onDrop}>
      <div className="sbd-wrap">
        <DropZone id="board" className="sbd-board">
          {model.parts.map((p, i) => (
            <span
              key={i}
              ref={(el) => {
                slotEls.current[i] = el;
              }}
              className={`sbd-pos ${shake === i ? "sb-shake" : ""}`}
              style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%`, background: ghostColours && slots[i] === undefined ? `${p.color}33` : undefined }}
            >
              {slots[i] === undefined ? <Shape p={p} ghost /> : <Shape p={model.parts[slots[i]]} />}
            </span>
          ))}
        </DropZone>
        <div className="sbd-tray">
          {tray.map((i) =>
            used.has(i) ? null : (
              <Draggable key={i} id={`p:${i}`} className="sbd-piece">
                <span className="sbd-piece-in" style={{ width: `calc(${model.parts[i].w}% * 1.6)`, height: `calc(${model.parts[i].h}% * 1.6)` }}>
                  <Shape p={model.parts[i]} />
                </span>
              </Draggable>
            ),
          )}
        </div>
      </div>
    </DragArea>
  );
}

/**
 * Shape Builder. 3 models. Drag each shape onto its dashed outline.
 * Level 1-3: tree, house, snowman. The outlines show a hint of the colour.
 * Level 4-7: also car, rocket, fish. Level 8-10: also robot and boat, and no colour hints.
 */
export function Play({ seed, difficulty, onDone }: PlayProps) {
  const models = useMemo(() => makeRng(seed).sample(MODELS.filter((m) => m.from <= difficulty), 3), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(models.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Builder
        key={round}
        model={models[round]}
        ghostColours={difficulty <= 7}
        seed={seed + round}
        miss={miss}
        onDone={() => {
          notify(`You built a ${models[round].name}!`, "success", 1300);
          void next(1500);
        }}
      />
    </>
  );
}
