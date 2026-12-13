import { FACES } from "../shared/faces";

/** A grid of faces. The child taps one to make it their profile picture. */
export function FacePicker({ value, onPick }: { value: string | null; onPick: (id: string) => void }) {
  return (
    <div className="face-grid" role="radiogroup" aria-label="Pick a face">
      {FACES.map((f) => (
        <button
          key={f.id}
          type="button"
          role="radio"
          aria-checked={value === f.id}
          aria-label={f.label}
          className={`face-btn${value === f.id ? " on" : ""}`}
          onClick={() => onPick(f.id)}
        >
          {f.emoji}
        </button>
      ))}
    </div>
  );
}

/** The child's profile picture in a round frame. */
export function Avatar({ emoji, size = "1em" }: { emoji: string; size?: string }) {
  return (
    <span className="avatar" style={{ fontSize: size }} aria-hidden="true">
      {emoji}
    </span>
  );
}
