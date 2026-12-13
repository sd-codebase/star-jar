import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  pointerWithin,
  rectIntersection,
  MeasuringStrategy,
  type CollisionDetection,
  type DragEndEvent,
} from "@dnd-kit/core";
import type { CSSProperties, ReactNode } from "react";

/** The zone under the finger wins. If the finger is between zones, the zone the item overlaps most wins. */
const underFinger: CollisionDetection = (args) => {
  const hits = pointerWithin(args);
  return hits.length ? hits : rectIntersection(args);
};
/** Zones can move when the tray empties (the layout changes). So measure them on every drag. */
const MEASURE = { droppable: { strategy: MeasuringStrategy.Always } };

/**
 * Drag and drop that works with fingers and a mouse.
 * onDrop(dragId, dropId) runs when an item lands on a zone.
 */
/** The third argument has where the item landed, for games that need the exact spot. */
export function DragArea({ children, onDrop }: { children: ReactNode; onDrop: (dragId: string, dropId: string, e?: DragEndEvent) => void }) {
  const sensors = useSensors(
    // Pointer events cover mouse, pen and fingers. Draggables use touch-action: none.
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor),
  );
  const handleEnd = (e: DragEndEvent) => {
    if (e.over) onDrop(String(e.active.id), String(e.over.id), e);
  };
  return (
    <DndContext sensors={sensors} onDragEnd={handleEnd} collisionDetection={underFinger} measuring={MEASURE}>
      {children}
    </DndContext>
  );
}

export function Draggable({ id, children, disabled, className = "" }: { id: string; children: ReactNode; disabled?: boolean; className?: string }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id, disabled });
  const style: CSSProperties = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0) scale(1.08)` : undefined,
    zIndex: isDragging ? 50 : undefined,
    touchAction: "none",
    cursor: disabled ? "default" : "grab",
  };
  return (
    <div ref={setNodeRef} style={style} className={`draggable ${isDragging ? "dragging" : ""} ${className}`} {...listeners} {...attributes}>
      {children}
    </div>
  );
}

export function DropZone({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div ref={setNodeRef} className={`dropzone ${isOver ? "over" : ""} ${className}`}>
      {children}
    </div>
  );
}
