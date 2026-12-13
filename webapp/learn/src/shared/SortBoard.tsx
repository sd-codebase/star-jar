import { useRef, useState, type ReactNode } from "react";
import { DragArea, Draggable, DropZone } from "./dnd";
import { notify } from "./notify";
import { sounds } from "./sounds";
import "./sort-board.css";

export type SortItem = { id: string; view: ReactNode; label: string };
export type SortZone = { id: string; head: ReactNode; label: string };

/**
 * Drag each item into its zone. Used by Five Senses, My Family and Number Cards.
 * `fits(itemId, zoneId)` says if an item belongs in a zone.
 * `small` shows placed items smaller inside the zone (for zones that hold more than one).
 */
export function SortBoard({
  items,
  zones,
  fits,
  cols,
  miss,
  onFinish,
  wrongText,
  small,
  compact,
}: {
  items: SortItem[];
  zones: SortZone[];
  fits: (item: string, zone: string) => boolean;
  cols: number;
  miss: () => void;
  onFinish: () => void;
  wrongText?: (item: SortItem, zone: SortZone) => string;
  small?: boolean;
  /** Short zones, for boards with many zones on a phone. */
  compact?: boolean;
}) {
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [shake, setShake] = useState<string | null>(null);
  const finished = useRef(false);

  const onDrop = (dragId: string, dropId: string) => {
    const item = items.find((i) => `i:${i.id}` === dragId);
    const zone = zones.find((z) => `z:${z.id}` === dropId);
    if (!item || !zone || placed[item.id]) return;
    if (fits(item.id, zone.id)) {
      sounds.good();
      const n = { ...placed, [item.id]: zone.id };
      setPlaced(n);
      if (Object.keys(n).length === items.length && !finished.current) {
        finished.current = true;
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      if (wrongText) notify(wrongText(item, zone), "error", 1600);
      setShake(dropId);
      setTimeout(() => setShake(null), 450);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <div className={`sb-zones ${compact ? "compact" : ""}`} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {zones.map((z) => {
          const inside = items.filter((i) => placed[i.id] === z.id);
          return (
            <DropZone key={z.id} id={`z:${z.id}`} className={`sb-zone ${inside.length ? "has" : ""} ${shake === `z:${z.id}` ? "sb-shake" : ""}`}>
              <div className="sb-head" aria-label={z.label}>
                {z.head}
              </div>
              <div className={`sb-in ${small ? "small" : ""}`}>
                {inside.map((i) => (
                  <span key={i.id} className="sb-placed">
                    {i.view}
                  </span>
                ))}
              </div>
            </DropZone>
          );
        })}
      </div>
      <div className="sb-tray">
        {items.map((i) =>
          placed[i.id] ? (
            <div key={i.id} className="sb-item gone" />
          ) : (
            <Draggable key={i.id} id={`i:${i.id}`} className="sb-item">
              <span aria-label={i.label}>{i.view}</span>
            </Draggable>
          ),
        )}
      </div>
    </DragArea>
  );
}
