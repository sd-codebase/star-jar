import type { HuntShape } from "../../data/hunts";

/** A plain drawn shape. */
export function ShapeIcon({ shape, size = 64, color = "#8b5cf6" }: { shape: HuntShape; size?: number; color?: string }) {
  const p = { fill: color, stroke: "#3b2f4a", strokeWidth: 3, strokeLinejoin: "round" as const };
  const s = `calc(${size}px * var(--fit))`;
  return (
    <svg viewBox="0 0 100 100" style={{ width: s, height: s, minWidth: 40, minHeight: 40 }} aria-hidden="true" className="shape-icon">
      {shape === "circle" && <circle cx="50" cy="50" r="42" {...p} />}
      {shape === "triangle" && <polygon points="50,8 94,90 6,90" {...p} />}
      {shape === "square" && <rect x="10" y="10" width="80" height="80" {...p} />}
      {shape === "rectangle" && <rect x="4" y="26" width="92" height="48" {...p} />}
      {shape === "star" && <polygon points="50,5 61,38 96,38 68,59 78,93 50,72 22,93 32,59 4,38 39,38" {...p} />}
      {shape === "heart" && <path d="M50 88 C10 60 4 34 22 20 C36 10 48 18 50 28 C52 18 64 10 78 20 C96 34 90 60 50 88 Z" {...p} />}
      {shape === "oval" && <ellipse cx="50" cy="50" rx="30" ry="44" {...p} />}
      {shape === "diamond" && <polygon points="50,4 90,50 50,96 10,50" {...p} />}
    </svg>
  );
}
