import { useState } from "react";
import { useChildren } from "../shared/ChildContext";
import { faceOf } from "../shared/faces";
import { loadProgress } from "../shared/offline-store";
import { totalStars } from "../shared/progress-merge";
import { notify } from "../shared/notify";
import { ChildForm } from "./ChildForm";

/**
 * Grown-ups: every child on this device.
 * Add a child, change a name or face, or remove a child.
 * Each child's stars are their own. Names must be different.
 */
export function ChildrenPanel() {
  const { children, current, add, update, remove } = useChildren();
  const [editing, setEditing] = useState<string | "new" | null>(null);

  return (
    <section className="panel">
      <h2>Children</h2>
      <p className="note">This app is free. There is no account. Each child's stars are saved on this device, apart from the others.</p>

      <ul className="kid-list">
        {children.map((c) =>
          editing === c.id ? (
            <li key={c.id} className="kid-row editing">
              <ChildForm
                start={{ name: c.name, face: c.face }}
                button="Save"
                onCancel={() => setEditing(null)}
                onSave={(name, face) => {
                  const r = update(c.id, { name, face });
                  if (typeof r !== "string") {
                    setEditing(null);
                    notify("Saved.", "success", 1200);
                  }
                  return r;
                }}
              />
            </li>
          ) : (
            <li key={c.id} className="kid-row">
              <span className="avatar kid-face" aria-hidden="true">
                {faceOf(c.face).emoji}
              </span>
              <span className="kid-name">
                {c.name}
                {current?.id === c.id && <span className="kid-now">Playing now</span>}
              </span>
              <span className="kid-stars">★ {totalStars(loadProgress(c.id))}</span>
              <button type="button" className="small-btn" onClick={() => setEditing(c.id)}>
                Change
              </button>
              <button
                type="button"
                className="small-btn danger"
                onClick={() => {
                  if (!window.confirm(`Remove ${c.name}? Their stars, hearts and stories will be deleted. This cannot be undone.`)) return;
                  remove(c.id);
                  notify(`${c.name} was removed.`, "info", 1500);
                }}
              >
                Remove
              </button>
            </li>
          ),
        )}
      </ul>

      {editing === "new" ? (
        <div className="kid-row editing">
          <ChildForm
            button="Add child"
            onCancel={() => setEditing(null)}
            onSave={(name, face) => {
              const r = add(name, face);
              if (typeof r !== "string") {
                setEditing(null);
                notify(`${r.name} was added.`, "success", 1500);
              }
              return r;
            }}
          />
        </div>
      ) : (
        <button type="button" className="small-btn" onClick={() => setEditing("new")}>
          ＋ Add a child
        </button>
      )}
    </section>
  );
}
