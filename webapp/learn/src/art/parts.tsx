// Small shared parts for pictures. Keeps the style the same everywhere.

export const INK = "#3a2e39";
export const SW = 3; // outline width

/** A cute eye with a shine. */
export function Eye({ x, y, r = 5 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={INK} />
      <circle cx={x + r * 0.35} cy={y - r * 0.35} r={r * 0.35} fill="#fff" />
    </g>
  );
}

/** A happy mouth. w is its width. */
export function Smile({ x, y, w = 10 }: { x: number; y: number; w?: number }) {
  return <path d={`M${x - w / 2} ${y} q${w / 2} ${w * 0.6} ${w} 0`} fill="none" stroke={INK} strokeWidth={SW * 0.8} strokeLinecap="round" />;
}

export function Cheek({ x, y, r = 4 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill="#fb7185" opacity={0.45} />;
}

/** Default outline props for a shape. */
export const ol = { stroke: INK, strokeWidth: SW, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
