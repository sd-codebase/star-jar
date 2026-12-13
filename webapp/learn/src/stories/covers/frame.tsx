import type { ReactNode } from "react";

/**
 * Book covers for the Story Library shelf.
 *
 * A cover is a tall SVG, 300 wide and 400 tall (a picture-book shape).
 * The shelf puts the title on a ribbon over the top of the cover (in HTML, so long titles wrap).
 * So keep the top 110 px calm (sky, soft shapes). Put the main picture in y 120 to 390.
 *
 * Moves: use the same classes as the story scenes (see stories.css, "Hand-drawn scenes").
 * They only run while the cover is on screen. Keep moves gentle on covers: twinkles, clouds, a blink.
 */

export const CW = 300;
export const CH = 400;

/** The cover picture. */
export function CoverArt({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="st-art st-cover-art" viewBox={`0 0 ${CW} ${CH}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      {children}
    </svg>
  );
}
