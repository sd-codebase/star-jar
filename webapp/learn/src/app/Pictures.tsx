import { Link } from "react-router";
import { PICS } from "../data/pics";
import { Pic } from "../art/Pic";
import { UiIcon } from "../art/soft3d/UiIcon";

/**
 * A grown-up page that shows every picture of the letter and word games.
 * Open it on the child's phone to check how the pictures look.
 */
export function Pictures() {
  const ids = Object.keys(PICS);
  return (
    <div className="page grown">
      <header className="page-bar">
        <Link to="/grown-ups" className="icon-btn" aria-label="Back"><UiIcon name="back" /></Link>
        <h1 className="page-title">Pictures</h1>
        <span className="icon-btn ghost" />
      </header>
      <p className="note">
        {ids.length} pictures. All are drawn by us in the Smooth 3D style. Check that each one looks right.
      </p>
      <div className="pic-grid">
        {ids.map((id) => (
          <figure key={id} className="pic-cell">
            <Pic id={id} size={64} decorative />
            <figcaption>
              {PICS[id].label}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
