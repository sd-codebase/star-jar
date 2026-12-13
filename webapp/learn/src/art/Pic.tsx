import { useId, type CSSProperties } from "react";
import { PICS } from "../data/pics";
import { PIC_SVGS } from "./pics";
import { ITEMS } from "./registry";
import { Art, pct } from "./Art";
import { fitSize } from "../shared/fit";
import { Soft3d, hasSoft3d } from "./soft3d/Draw";
import { libraryPic } from "../stories/library";

type Props = {
  id: string;
  size?: number | string;
  className?: string;
  style?: CSSProperties;
  /** Hide from screen readers when the label is said elsewhere. */
  decorative?: boolean;
  /** It sits inside another SVG drawing. Its size is in that drawing's units, so it does not grow with --fit. */
  inSvg?: boolean;
  /** Use the older drawn picture (src/art/items) if there is one. The game cards use this. */
  preferArt?: boolean;
  /** Draw it as a dark shadow. Used by Shadow Match. */
  silhouette?: boolean;
};

const EMOJI_FONT = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';

/** True if we have a picture with this id. */
export const hasPic = (id: string): boolean => id in PICS || id in ITEMS;

/** The word for a picture, like "ice cream". */
export const picLabel = (id: string): string => PICS[id]?.label ?? ITEMS[id]?.label ?? id;

/**
 * Shows a picture by id.
 * Emoji first. Then a hand-drawn SVG from src/art/pics.
 * Then a picture from the older games (src/art/items).
 */
export function Pic({ id, size = 80, className, style, decorative, preferArt, silhouette, inSvg }: Props) {
  const plain = pct(size) || inSvg;
  const fid = useId().replace(/:/g, "");
  const def = PICS[id];
  // A story from the database may use a picture newer than this build.
  const sent = !hasPic(id) ? libraryPic(id) : undefined;
  if (sent) return <span aria-hidden="true" className={className} style={{ display: "inline-block", width: plain ? size : fitSize(size), height: plain ? size : fitSize(size), ...style }} dangerouslySetInnerHTML={{ __html: sent }} />;
  // A Smooth 3D drawing wins over the emoji and the older drawings.
  if (hasSoft3d(id)) return <Soft3d id={id} label={picLabel(id)} size={size} plain={!!plain} className={className} style={style} decorative={decorative} silhouette={silhouette} inSvg={inSvg} />;
  if (!def || (preferArt && id in ITEMS)) return <Art id={id} size={size} className={className} style={style} decorative={decorative} silhouette={silhouette} inSvg={inSvg} />;

  const a11y = decorative ? { "aria-hidden": true } : { role: "img", "aria-label": def.label };
  const drawn = PIC_SVGS[id];
  return (
    <svg viewBox="0 0 100 100" width={plain ? size : undefined} height={plain ? size : undefined} className={className} style={plain ? style : { width: fitSize(size), height: fitSize(size), ...style }} {...a11y}>
      {silhouette && (
        <defs>
          <filter id={`psil-${fid}`}>
            <feFlood floodColor="#3f3f46" />
            <feComposite in2="SourceAlpha" operator="in" />
          </filter>
        </defs>
      )}
      <g filter={silhouette ? `url(#psil-${fid})` : undefined}>
        {def.emoji ? (
          <text x="50" y="54" fontSize="78" textAnchor="middle" dominantBaseline="central" fontFamily={EMOJI_FONT}>
            {def.emoji}
          </text>
        ) : drawn ? (
          <drawn.Svg />
        ) : null}
      </g>
    </svg>
  );
}
