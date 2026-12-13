import type { FC } from "react";

export type Pt = [number, number];

/**
 * One picture for Join the Dots. Drawn in a 0 0 100 100 box.
 * outline: the corners, in drawing order. The shape closes back to the first point.
 * smooth: the outline is a curve made of many points. Any of them can be skipped.
 * Details: extra bits shown after the picture is done (eyes, windows).
 */
export type Shape = {
  id: string;
  name: string;
  outline: Pt[];
  smooth?: boolean;
  fill: string;
  Details?: FC;
};

const INK = "#3a2e39";

function Face({ x, y, gap = 10, r = 3 }: { x: number; y: number; gap?: number; r?: number }) {
  return (
    <g>
      <circle cx={x - gap / 2} cy={y} r={r} fill={INK} />
      <circle cx={x + gap / 2} cy={y} r={r} fill={INK} />
      <path d={`M${x - 5} ${y + 7} q5 5 10 0`} stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  );
}

const heart: Pt[] = Array.from({ length: 48 }, (_, i) => {
  const t = (i / 48) * Math.PI * 2 + Math.PI; // start at the bottom tip
  const x = 16 * Math.sin(t) ** 3;
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return [50 + x * 2.6, 46 - y * 2.6] as Pt;
});

const fish: Pt[] = [
  ...Array.from({ length: 30 }, (_, i) => {
    const t = Math.PI * 0.18 + (i / 29) * Math.PI * 1.64; // body ellipse, gap at the tail side
    return [44 + Math.cos(t) * 32, 50 - Math.sin(t) * 24] as Pt;
  }),
  [92, 76],
  [92, 24],
];

const sunny: Pt[] = Array.from({ length: 40 }, (_, i) => {
  const t = (i / 40) * Math.PI * 2 - Math.PI / 2;
  const r = 34; // a plain circle
  return [50 + Math.cos(t) * r, 50 + Math.sin(t) * r] as Pt;
});

export const SHAPES: Shape[] = [
  {
    id: "star",
    name: "star",
    fill: "#facc15",
    outline: [[50, 6], [62, 36], [94, 38], [70, 58], [78, 90], [50, 72], [22, 90], [30, 58], [6, 38], [38, 36]],
    Details: () => <Face x={50} y={50} />,
  },
  {
    id: "house",
    name: "house",
    fill: "#fb923c",
    outline: [[20, 92], [20, 50], [8, 50], [50, 12], [92, 50], [80, 50], [80, 92]],
    Details: () => (
      <g stroke={INK} strokeWidth={2.5}>
        <rect x={42} y={66} width={16} height={26} fill="#a16207" />
        <rect x={27} y={56} width={12} height={12} fill="#bae6fd" />
        <rect x={61} y={56} width={12} height={12} fill="#bae6fd" />
      </g>
    ),
  },
  {
    id: "kite",
    name: "kite",
    fill: "#f472b6",
    outline: [[50, 6], [82, 38], [50, 80], [18, 38]],
    Details: () => (
      <g stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round">
        <path d="M50 6V80M18 38H82" />
        <path d="M50 80q-6 6 0 10t0 8" />
        <path d="M44 88l6 2 6-2M44 96l6 2 6-2" stroke="#ef4444" strokeWidth={3} />
      </g>
    ),
  },
  {
    id: "boat",
    name: "boat",
    fill: "#60a5fa",
    outline: [[22, 86], [8, 66], [46, 66], [46, 10], [82, 60], [52, 60], [52, 66], [92, 66], [78, 86]],
    Details: () => (
      <g>
        <path d="M46 10L82 60H52V66H46z" fill="#fff" stroke={INK} strokeWidth={2} />
        <circle cx={30} cy={76} r={3.5} fill="#fff" stroke={INK} strokeWidth={1.5} />
        <circle cx={50} cy={76} r={3.5} fill="#fff" stroke={INK} strokeWidth={1.5} />
        <circle cx={70} cy={76} r={3.5} fill="#fff" stroke={INK} strokeWidth={1.5} />
      </g>
    ),
  },
  {
    id: "rocket",
    name: "rocket",
    fill: "#ef4444",
    outline: [[50, 6], [64, 24], [64, 62], [80, 80], [64, 78], [60, 88], [40, 88], [36, 78], [20, 80], [36, 62], [36, 24]],
    Details: () => (
      <g>
        <circle cx={50} cy={40} r={8} fill="#bae6fd" stroke={INK} strokeWidth={2.5} />
        <path d="M42 90l8 8 8-8z" fill="#facc15" />
      </g>
    ),
  },
  {
    id: "butterfly",
    name: "butterfly",
    fill: "#a78bfa",
    outline: [[50, 30], [60, 12], [86, 10], [90, 30], [70, 50], [88, 64], [80, 86], [58, 80], [50, 62], [42, 80], [20, 86], [12, 64], [30, 50], [10, 30], [14, 10], [40, 12]],
    Details: () => (
      <g>
        <ellipse cx={50} cy={50} rx={5} ry={22} fill="#3a2e39" />
        <circle cx={72} cy={28} r={6} fill="#facc15" />
        <circle cx={28} cy={28} r={6} fill="#facc15" />
        <circle cx={68} cy={70} r={5} fill="#f472b6" />
        <circle cx={32} cy={70} r={5} fill="#f472b6" />
      </g>
    ),
  },
  {
    id: "tree",
    name: "tree",
    fill: "#4ade80",
    outline: [[44, 92], [44, 72], [16, 72], [32, 54], [22, 54], [38, 36], [30, 36], [50, 8], [70, 36], [62, 36], [78, 54], [68, 54], [84, 72], [56, 72], [56, 92]],
    Details: () => (
      <g>
        <rect x={44} y={72} width={12} height={20} fill="#a16207" stroke={INK} strokeWidth={2} />
        <circle cx={40} cy={60} r={3} fill="#ef4444" />
        <circle cx={60} cy={46} r={3} fill="#ef4444" />
        <circle cx={46} cy={30} r={3} fill="#ef4444" />
      </g>
    ),
  },
  {
    id: "cat",
    name: "cat",
    fill: "#fdba74",
    outline: [[20, 42], [16, 8], [40, 26], [60, 26], [84, 8], [80, 42], [88, 62], [76, 82], [50, 90], [24, 82], [12, 62]],
    Details: () => (
      <g>
        <Face x={50} y={52} gap={22} r={4} />
        <path d="M47 58h6l-3 3z" fill="#f472b6" />
        <path d="M10 60l20 3M10 70l20-3M90 60l-20 3M90 70l-20-3" stroke={INK} strokeWidth={1.5} />
      </g>
    ),
  },
  {
    id: "heart",
    name: "heart",
    fill: "#f43f5e",
    smooth: true,
    outline: heart,
    Details: () => <Face x={50} y={42} gap={16} />,
  },
  {
    id: "fish",
    name: "fish",
    fill: "#38bdf8",
    smooth: true,
    outline: fish,
    Details: () => (
      <g>
        <circle cx={26} cy={44} r={4} fill={INK} />
        <path d="M44 34q6 16 0 32M56 32q6 18 0 36" stroke="#0369a1" strokeWidth={2.5} fill="none" />
      </g>
    ),
  },
  {
    id: "ball",
    name: "ball",
    fill: "#facc15",
    smooth: true,
    outline: sunny,
    Details: () => (
      <g fill="none" stroke="#ef4444" strokeWidth={5}>
        <path d="M18 42q32 14 64 0M20 62q30 12 60 0" />
      </g>
    ),
  },
];
