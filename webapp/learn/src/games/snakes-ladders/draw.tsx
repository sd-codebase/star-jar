import { centre, type Link } from "./generator";

type P = { x: number; y: number };

const SNAKE_COLORS = [
  { body: "#4ade80", dark: "#15803d" },
  { body: "#a855f7", dark: "#6b21a8" },
  { body: "#fb923c", dark: "#c2410c" },
  { body: "#f472b6", dark: "#be185d" },
  { body: "#38bdf8", dark: "#0369a1" },
  { body: "#facc15", dark: "#a16207" },
];

/** The S-curve a snake follows, from head to tail. */
function snakeCurve(l: Link): [P, P, P, P] {
  const h = centre(l.from);
  const t = centre(l.to);
  const dx = t.x - h.x;
  const dy = t.y - h.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const k = Math.min(9, 3 + len * 0.18);
  return [
    h,
    { x: h.x + dx * 0.33 + nx * k, y: h.y + dy * 0.33 + ny * k },
    { x: h.x + dx * 0.66 - nx * k, y: h.y + dy * 0.66 - ny * k },
    t,
  ];
}

function bez([a, b, c, d]: [P, P, P, P], t: number): P {
  const u = 1 - t;
  return {
    x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
    y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
  };
}

/** Points along a snake or ladder. Tokens follow them when they slide or climb. */
export function linkPath(l: Link, count = 12): P[] {
  if (l.kind === "ladder") {
    const a = centre(l.from);
    const b = centre(l.to);
    return Array.from({ length: count + 1 }, (_, i) => ({ x: a.x + ((b.x - a.x) * i) / count, y: a.y + ((b.y - a.y) * i) / count }));
  }
  const c = snakeCurve(l);
  return Array.from({ length: count + 1 }, (_, i) => bez(c, i / count));
}

export function Ladder({ l }: { l: Link }) {
  const a = centre(l.from);
  const b = centre(l.to);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const nx = (-dy / len) * 2.2;
  const ny = (dx / len) * 2.2;
  const rungs = Math.max(2, Math.floor(len / 3.4));
  return (
    <g className="sl-ladder">
      {Array.from({ length: rungs }, (_, i) => {
        const t = (i + 0.5) / rungs;
        const x = a.x + dx * t;
        const y = a.y + dy * t;
        return <line key={i} x1={x + nx} y1={y + ny} x2={x - nx} y2={y - ny} stroke="#92400e" strokeWidth="0.9" strokeLinecap="round" />;
      })}
      <line x1={a.x + nx} y1={a.y + ny} x2={b.x + nx} y2={b.y + ny} stroke="#b45309" strokeWidth="1.2" strokeLinecap="round" />
      <line x1={a.x - nx} y1={a.y - ny} x2={b.x - nx} y2={b.y - ny} stroke="#b45309" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );
}

export function Snake({ l, index }: { l: Link; index: number }) {
  const col = SNAKE_COLORS[index % SNAKE_COLORS.length];
  const [h, c1, c2, t] = snakeCurve(l);
  const d = `M${h.x} ${h.y} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${t.x} ${t.y}`;
  // Head points back along the body.
  const near = bez([h, c1, c2, t], 0.06);
  const ang = (Math.atan2(h.y - near.y, h.x - near.x) * 180) / Math.PI;
  return (
    <g className="sl-snake">
      <path d={d} fill="none" stroke={col.dark} strokeWidth="3.4" strokeLinecap="round" />
      <path d={d} fill="none" stroke={col.body} strokeWidth="2.4" strokeLinecap="round" />
      <path d={d} fill="none" stroke={col.dark} strokeWidth="1" strokeDasharray="0.1 2.4" strokeLinecap="round" opacity="0.6" />
      <g transform={`translate(${h.x} ${h.y}) rotate(${ang})`}>
        <path d="M2.6 0 l1.6 -0.5 M2.6 0 l1.6 0.5" stroke="#ef4444" strokeWidth="0.35" strokeLinecap="round" />
        <ellipse cx="0.4" cy="0" rx="2.6" ry="2.1" fill={col.body} stroke={col.dark} strokeWidth="0.5" />
        <circle cx="1.1" cy="-0.9" r="0.6" fill="#fff" />
        <circle cx="1.1" cy="0.9" r="0.6" fill="#fff" />
        <circle cx="1.3" cy="-0.9" r="0.3" fill="#27272a" />
        <circle cx="1.3" cy="0.9" r="0.3" fill="#27272a" />
      </g>
    </g>
  );
}

const PIPS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[25, 25], [50, 50], [75, 75]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]],
  6: [[28, 22], [28, 50], [28, 78], [72, 22], [72, 50], [72, 78]],
};

export function DiceFace({ value }: { value: number }) {
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden>
      <rect x="4" y="4" width="92" height="92" rx="20" fill="#fff" stroke="#3a2e39" strokeWidth="5" />
      {PIPS[value].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="9" fill={value === 6 ? "#ef4444" : "#3a2e39"} />
      ))}
    </svg>
  );
}
