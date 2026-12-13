import { useState, type FormEvent } from "react";
import { cleanName, MAX_NAME, type Child, type ChildError } from "../shared/offline-store";
import { childErrorText } from "../shared/ChildContext";
import { FacePicker } from "./FacePicker";

/**
 * A child's name and face (their profile picture).
 * Used on the first visit, to add a child, and to change one in Grown-ups.
 * `onSave` returns the saved child, or why it could not save (like a name already used).
 */
export function ChildForm({
  start,
  button,
  onSave,
  onCancel,
}: {
  start?: { name: string; face: string };
  button: string;
  onSave: (name: string, face: string) => Child | ChildError;
  onCancel?: () => void;
}) {
  const [name, setName] = useState(start?.name ?? "");
  const [face, setFace] = useState<string | null>(start?.face ?? null);
  const [error, setError] = useState("");
  const ready = !!cleanName(name) && !!face;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!ready || !face) return;
    const r = onSave(name, face);
    if (typeof r === "string") setError(childErrorText(r));
  };

  return (
    <form className="child-form" onSubmit={submit}>
      <label className="field">
        Child's name
        <input
          value={name}
          maxLength={MAX_NAME}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          placeholder="Name"
          required
        />
      </label>
      <div className="field">
        <span>Pick a face</span>
        <FacePicker value={face} onPick={setFace} />
      </div>
      {error && (
        <p className="note warn" role="alert">
          {error}
        </p>
      )}
      <div className="row">
        <button className="big-btn go" disabled={!ready}>
          {button}
        </button>
        {onCancel && (
          <button type="button" className="small-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
