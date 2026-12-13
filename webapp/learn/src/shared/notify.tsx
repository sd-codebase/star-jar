import { AnimatePresence, motion } from "motion/react";
import { useSyncExternalStore } from "react";
import { UiIcon, type UiIconName } from "../art/soft3d/UiIcon";

/**
 * Short notes that pop up on screen. They replace the old talking voice.
 * success = right. error = wrong. warning = "not yet" or "try this". info = turns and steps.
 * Only one note shows at a time. A new note replaces the old one.
 */
export type NoteKind = "success" | "error" | "warning" | "info";
type Note = { id: number; text: string; kind: NoteKind };

const ICON: Record<NoteKind, UiIconName> = { success: "right", error: "wrong", warning: "warning", info: "point" };

let current: Note | null = null;
let nextId = 1;
let timer: number | undefined;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function notify(text: string, kind: NoteKind = "info", ms = 2400): void {
  current = { id: nextId++, text, kind };
  emit();
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    current = null;
    emit();
  }, ms);
}

export function clearNote(): void {
  window.clearTimeout(timer);
  current = null;
  emit();
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/** Put this once in the app. It shows the current note. */
export function Notes() {
  const note = useSyncExternalStore(subscribe, () => current, () => null);
  return (
    <div className="notes" aria-live="polite" role="status">
      <AnimatePresence>
        {note && (
          <motion.div
            key={note.id}
            className={`note-pop ${note.kind}`}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
          >
            <UiIcon name={ICON[note.kind]} size="1.35em" style={{ marginTop: "-0.2em" }} /> {note.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
