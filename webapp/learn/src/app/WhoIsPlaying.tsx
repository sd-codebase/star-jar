import { motion } from "motion/react";
import { useChildren } from "../shared/ChildContext";
import { faceOf } from "../shared/faces";
import { loadProgress } from "../shared/offline-store";
import { totalStars } from "../shared/progress-merge";

/** Shown when the app starts and there is more than one child. Each child taps their own face. */
export function WhoIsPlaying() {
  const { children, choose } = useChildren();
  return (
    <div className="center-page who">
      <h1 className="brand">Who is playing?</h1>
      <div className="who-grid">
        {children.map((c, i) => (
          <motion.button
            key={c.id}
            type="button"
            className="who-card"
            onClick={() => choose(c.id)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <span className="avatar who-face" aria-hidden="true">
              {faceOf(c.face).emoji}
            </span>
            <span className="who-name">{c.name}</span>
            <span className="who-stars">★ {totalStars(loadProgress(c.id))}</span>
          </motion.button>
        ))}
      </div>
      <p className="note">Grown-ups can add children in the Grown-ups area.</p>
    </div>
  );
}
