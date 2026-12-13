import { useId, type CSSProperties } from "react";
import { getItem } from "./registry";
import { fitSize } from "../shared/fit";
import { Soft3d, hasSoft3d } from "./soft3d/Draw";

type Props = {
  id: string;
  size?: number | string;
  /** Draw it as a dark shadow. Used by the shadow game. */
  silhouette?: boolean;
  /** Flip left to right. */
  flip?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Hide from screen readers when the label is said elsewhere. */
  decorative?: boolean;
  /** It sits inside another SVG drawing. Its size is in that drawing's units, so it does not grow with --fit. */
  inSvg?: boolean;
};

/** Sizes in % follow the box they sit in. Other sizes grow with the screen (--fit). */
export const pct = (s: number | string) => typeof s === "string" && /^[\d.]+%$/.test(s);

export function Art({ id, size = 80, silhouette, flip, className, style, decorative, inSvg }: Props) {
  const plain = pct(size) || inSvg;
  const fid = useId().replace(/:/g, "");
  // A Smooth 3D drawing wins over the older drawing.
  if (hasSoft3d(id)) return <Soft3d id={id} label={getItem(id).label} size={size} plain={!!plain} className={className} style={style} decorative={decorative} silhouette={silhouette} flip={flip} inSvg={inSvg} />;
  const item = getItem(id);
  return (
    <svg
      viewBox="0 0 100 100"
      width={plain ? size : undefined}
      height={plain ? size : undefined}
      className={className}
      style={plain ? style : { width: fitSize(size), height: fitSize(size), ...style }}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : item.label}
    >
      {silhouette && (
        <defs>
          <filter id={`sil-${fid}`}>
            <feFlood floodColor="#3f3f46" />
            <feComposite in2="SourceAlpha" operator="in" />
          </filter>
        </defs>
      )}
      <g filter={silhouette ? `url(#sil-${fid})` : undefined} transform={flip ? "translate(100 0) scale(-1 1)" : undefined}>
        <item.Svg />
      </g>
    </svg>
  );
}
