import type { FC } from "react";
import { Box, Circle, INK, Oval, PAL, Part, Shine, type Tone } from "../soft3d/kit";
import { SOFT3D } from "../soft3d";

/** Draw an existing Smooth 3D picture, top-left at (x, y), at size s. */
const P = ({ id, x, y, s }: { id: string; x: number; y: number; s: number }) => {
  const D = SOFT3D[id];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <D />
    </g>
  );
};

/** A soft five-point star path, with rounded tips. */
function starPath(cx: number, cy: number, R: number, r: number): string {
  const pts: [number, number][] = [];
  for (let i = 0; i < 10; i++) {
    const a = ((-90 + i * 36) * Math.PI) / 180;
    const k = i % 2 === 0 ? R : r;
    pts.push([cx + k * Math.cos(a), cy + k * Math.sin(a)]);
  }
  const lerp = (p: [number, number], q: [number, number], t: number) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  let d = "";
  for (let i = 0; i < 10; i += 2) {
    const p = pts[i];
    const s = lerp(p, pts[(i + 9) % 10], 0.2);
    const e = lerp(p, pts[i + 1], 0.2);
    d += `${i === 0 ? "M" : "L"}${s[0].toFixed(1)} ${s[1].toFixed(1)} Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)} `;
    d += `L${pts[i + 1][0].toFixed(1)} ${pts[i + 1][1].toFixed(1)} `;
  }
  return d + "Z";
}
const Star = ({ x, y, r, c = "yellow" }: { x: number; y: number; r: number; c?: Tone }) => <Part d={starPath(x, y, r, r * 0.5)} c={c} />;

/** Big chunky white letter or number. */
const Big = ({ x, y, size, text, fill = "#fff" }: { x: number; y: number; size: number; text: string; fill?: string }) => (
  <text x={x} y={y} fontSize={size} fontWeight={800} fontFamily="inherit" fill={fill} textAnchor="middle" dominantBaseline="central">
    {text}
  </text>
);

/** A toy letter block. */
function Block({ x, y, s, c, text, rot = 0 }: { x: number; y: number; s: number; c: Tone; text: string; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x + s / 2} ${y + s / 2})`}>
      <Box x={x} y={y} w={s} h={s} r={s * 0.2} c={c} />
      <Big x={x + s / 2} y={y + s / 2 + 2} size={s * 0.66} text={text} />
    </g>
  );
}

/** A balloon with a number, its string going to (tx, ty). */
function Balloon({ x, y, c, text, tx, ty, ink = "#fff" }: { x: number; y: number; c: Tone; text: string; tx: number; ty: number; ink?: string }) {
  return (
    <g>
      <path d={`M${x} ${y + 22} Q${(x + tx) / 2 + 5} ${(y + ty) / 2 + 6} ${tx} ${ty}`} fill="none" stroke={PAL.grey[2]} strokeWidth={2.5} strokeLinecap="round" />
      <Part d={`M${x - 4.5} ${y + 24} L${x + 4.5} ${y + 24} L${x} ${y + 16} Z`} c={c} />
      <Oval cx={x} cy={y} rx={16} ry={19.5} c={c} />
      <Shine x={x - 8} y={y - 9} r={5} />
      <Big x={x} y={y + 2} size={24} text={text} fill={ink} />
    </g>
  );
}

/** A jigsaw piece with side s at (x, y). Tabs stick out; a notch goes in. */
function piece(x: number, y: number, s: number, top: "tab" | "flat", right: "tab" | "flat", left: "notch" | "flat") {
  const k = s * 0.28;
  let d = `M${x} ${y} `;
  d += top === "tab" ? `H${x + s * 0.36} C${x + s * 0.26} ${y - k} ${x + s * 0.74} ${y - k} ${x + s * 0.64} ${y} H${x + s} ` : `H${x + s} `;
  d += right === "tab" ? `V${y + s * 0.36} C${x + s + k} ${y + s * 0.26} ${x + s + k} ${y + s * 0.74} ${x + s} ${y + s * 0.64} V${y + s} ` : `V${y + s} `;
  d += `H${x} `;
  d += left === "notch" ? `V${y + s * 0.64} C${x + k} ${y + s * 0.74} ${x + k} ${y + s * 0.26} ${x} ${y + s * 0.36} Z` : "Z";
  return d;
}

/** A game pawn standing on (x, by). */
function Pawn({ x, by, c }: { x: number; by: number; c: Tone }) {
  return (
    <g>
      <Part d={`M${x - 13} ${by} Q${x - 14} ${by - 8} ${x - 6} ${by - 10} L${x - 4} ${by - 24} H${x + 4} L${x + 6} ${by - 10} Q${x + 14} ${by - 8} ${x + 13} ${by} Q${x} ${by + 3} ${x - 13} ${by} Z`} c={c} />
      <Circle cx={x} cy={by - 30} r={9.5} c={c} />
      <Shine x={x - 3.5} y={by - 34} r={3.5} />
    </g>
  );
}

/** A round game counter. */
function Counter({ x, y, c }: { x: number; y: number; c: Tone }) {
  return (
    <g>
      <Circle cx={x} cy={y} r={10} c={c} />
      <circle cx={x} cy={y} r={5.5} fill={PAL[c][2]} />
    </g>
  );
}

/** The 8 home page tiles. Each is a small scene on a transparent ground. */
export const CATEGORY_ICONS: Record<string, FC> = {
  // ABC: three letter blocks stacked up, and a pencil.
  letters: () => (
    <g>
      <Block x={8} y={56} s={34} c="red" text="A" rot={-4} />
      <Block x={45} y={57} s={34} c="blue" text="B" rot={3} />
      <Block x={26} y={21} s={34} c="green" text="C" rot={8} />
      <P id="pencil" x={52} y={6} s={0.46} />
      <Star x={14} y={20} r={9} c="yellow" />
    </g>
  ),

  // Words & Stories: an open storybook with a rainbow and stars coming out.
  words: () => (
    <g>
      <P id="rainbow" x={12} y={4} s={0.76} />
      <Part d="M6 64 Q28 56 50 64 Q72 56 94 64 L94 92 Q72 86 50 92 Q28 86 6 92 Z" c="purple" />
      <Part d="M11 60 Q31 53 49 61 L49 87 Q31 80 11 86 Z" c="white" />
      <Part d="M51 61 Q69 53 89 60 L89 86 Q69 80 51 87 Z" c="white" />
      <path d="M17 68 Q31 63 43 68 M17 76 Q31 71 43 76 M57 68 Q69 63 83 68 M57 76 Q69 71 83 76" fill="none" stroke={PAL.grey[2]} strokeWidth={2.5} strokeLinecap="round" />
      <Star x={13} y={18} r={8} c="yellow" />
      <Star x={87} y={16} r={9} c="pink" />
    </g>
  ),

  // Numbers: three number balloons, 1 2 3, tied together.
  numbers: () => (
    <g>
      <Balloon x={24} y={34} c="red" text="1" tx={50} ty={88} />
      <Balloon x={76} y={34} c="navy" text="3" tx={50} ty={88} />
      <Balloon x={50} y={26} c="yellow" text="2" tx={50} ty={88} ink={INK} />
      <Part d="M41 84 Q50 88 50 88 Q50 88 59 84 Q61 92 59 94 Q50 90 50 90 Q50 90 41 94 Q39 92 41 84 Z" c="pink" />
      <Circle cx={50} cy={89} r={3.5} c="pink" />
    </g>
  ),

  // Maths & Measuring: a clock, a ruler, and plus and minus tiles.
  maths: () => (
    <g>
      <P id="clock" x={2} y={2} s={0.66} />
      <Box x={8} y={70} w={84} h={17} r={4} c="yellow" t="rotate(-8 50 78)" />
      <g stroke={PAL.brown[2]} strokeWidth={2.2} strokeLinecap="round" transform="rotate(-8 50 78)">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={16 + 9 * i} y1={71} x2={16 + 9 * i} y2={i % 2 ? 76 : 80} />
        ))}
      </g>
      <Box x={67} y={8} w={26} h={26} r={7} c="pink" />
      <Big x={80} y={22} size={28} text="+" />
      <Box x={68} y={39} w={24} h={24} r={7} c="green" />
      <Big x={80} y={51} size={28} text="−" />
    </g>
  ),

  // Colours & Shapes: a paint palette with blobs and a brush, and three shapes.
  colours: () => (
    <g>
      <P id="palette" x={6} y={18} s={0.8} />
      <Part d="M17 4 Q20 0 23 4 L33 22 Q35 27 30 27 L10 27 Q5 27 7 22 Z" c="green" />
      <Circle cx={53} cy={15} r={10} c="yellow" />
      <Box x={72} y={6} w={20} h={20} r={5} c="blue" />
    </g>
  ),

  // My World: a sunny hill with a tree, a cloud and a bunny.
  world: () => (
    <g>
      {Array.from({ length: 8 }, (_, i) => (
        <Part key={i} d="M78 6 C81 6 82 8 81.5 10 L80 15 Q78 17 76 15 L74.5 10 C74 8 75 6 78 6 Z" c="orange" t={`rotate(${i * 45} 78 23)`} />
      ))}
      <Circle cx={78} cy={23} r={11} c="yellow" />
      <Part d="M44 34 C37 34 36 25 43 23 C43 15 53 12 57 19 C61 12 72 15 71 23 C78 24 77 34 70 34 Z" c="white" />
      <Part d="M6 94 V70 Q28 56 52 66 Q74 56 94 66 V94 Q50 97 6 94 Z" c="green" />
      <P id="tree" x={-2} y={18} s={0.54} />
      <P id="rabbit" x={50} y={44} s={0.48} />
    </g>
  ),

  // Puzzles: two jigsaw pieces that fit, a memory card and a bright idea bulb.
  puzzles: () => (
    <g>
      <Part d={piece(46, 54, 36, "flat", "flat", "notch")} c="pink" />
      <Part d={piece(8, 54, 36, "tab", "tab", "flat")} c="yellow" />
      <Box x={10} y={8} w={28} h={36} r={6} c="green" t="rotate(-10 24 26)" />
      <Part d={starPath(24, 27, 9, 4.5)} c="white" t="rotate(-10 24 26)" />
      {[-150, -110, -70, -30].map((a) => (
        <Box key={a} x={64} y={4} w={5} h={8} r={2.5} c="orange" t={`rotate(${a + 90} 66.5 27)`} />
      ))}
      <Part d="M58 40 Q49 32 51 22 Q54 10 66.5 10 Q79 10 82 22 Q84 32 75 40 Z" c="yellow" />
      <Shine x={59} y={21} r={4.5} />
      <Box x={59} y={39} w={15} h={10} r={3} c="grey" />
    </g>
  ),

  // Play Together: two pawns, two dice and some counters.
  play: () => (
    <g>
      <Oval cx={50} cy={86} rx={44} ry={7} c="lime" />
      <P id="dice" x={2} y={36} s={0.52} />
      <Box x={38} y={58} w={24} h={24} r={6} c="red" t="rotate(14 50 70)" />
      <g fill="#fff" transform="rotate(14 50 70)">
        <circle cx={44} cy={64} r={2.6} />
        <circle cx={50} cy={70} r={2.6} />
        <circle cx={56} cy={76} r={2.6} />
      </g>
      <Pawn x={70} by={84} c="blue" />
      <Pawn x={86} by={86} c="yellow" />
      <Counter x={18} y={20} c="green" />
      <Counter x={40} y={28} c="pink" />
      <Star x={76} y={20} r={11} c="yellow" />
    </g>
  ),
};
