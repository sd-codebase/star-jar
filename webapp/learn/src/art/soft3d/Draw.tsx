import { useId, type CSSProperties } from "react";
import { SOFT3D } from "./index";
import { Ground } from "./kit";
import { fitSize } from "../../shared/fit";

/** True if this picture has a Smooth 3D drawing. */
export const hasSoft3d = (id: string) => id in SOFT3D;

/** Draws a Smooth 3D picture. Used by Pic and Art. */
export function Soft3d({
  id,
  label,
  size,
  plain,
  className,
  style,
  decorative,
  silhouette,
  flip,
  inSvg,
}: {
  id: string;
  label: string;
  size: number | string;
  plain: boolean;
  className?: string;
  style?: CSSProperties;
  decorative?: boolean;
  silhouette?: boolean;
  flip?: boolean;
  inSvg?: boolean;
}) {
  const fid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const Drawing = SOFT3D[id];
  const a11y = decorative ? { "aria-hidden": true } : { role: "img", "aria-label": label };
  return (
    <svg viewBox="0 0 100 100" width={plain ? size : undefined} height={plain ? size : undefined} className={className} style={plain ? style : { width: fitSize(size), height: fitSize(size), ...style }} {...a11y}>
      {silhouette && (
        <defs>
          <filter id={`ssil-${fid}`}>
            <feFlood floodColor="#3f3f46" />
            <feComposite in2="SourceAlpha" operator="in" />
          </filter>
        </defs>
      )}
      {!silhouette && !inSvg && <Ground />}
      <g filter={silhouette ? `url(#ssil-${fid})` : undefined} transform={flip ? "translate(100 0) scale(-1 1)" : undefined}>
        <Drawing />
      </g>
    </svg>
  );
}
