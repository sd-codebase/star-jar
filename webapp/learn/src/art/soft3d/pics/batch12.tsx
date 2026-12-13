import type { FC, ReactNode } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/* ---------- helpers for this batch ---------- */

type P = [number, number];

/** Points on a circle arc. Angles in degrees (0 = right, 90 = down). */
function arc(cx: number, cy: number, r: number, a0: number, a1: number, n = 14): P[] {
  const out: P[] = [];
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    out.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return out;
}

/** A filled tube shape (round ends) that follows a line of points. */
function tube(pts: P[], w: number): string {
  const h = w / 2;
  const L: P[] = [];
  const R: P[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(i - 1, 0)];
    const b = pts[Math.min(i + 1, pts.length - 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    L.push([pts[i][0] + nx * h, pts[i][1] + ny * h]);
    R.push([pts[i][0] - nx * h, pts[i][1] - ny * h]);
  }
  const f = (p: P) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
  let d = `M${f(L[0])}`;
  for (let i = 1; i < L.length; i++) d += ` L${f(L[i])}`;
  d += ` A${h} ${h} 0 0 0 ${f(R[R.length - 1])}`;
  for (let i = R.length - 2; i >= 0; i--) d += ` L${f(R[i])}`;
  d += ` A${h} ${h} 0 0 0 ${f(L[0])} Z`;
  return d;
}

/** A ring (circle with a hole). */
function ring(cx: number, cy: number, R: number, r: number) {
  return (
    `M${cx - R} ${cy} A${R} ${R} 0 1 0 ${cx + R} ${cy} A${R} ${R} 0 1 0 ${cx - R} ${cy} Z ` +
    `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z`
  );
}

/** A 5 point star path. */
function star(cx: number, cy: number, R: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = ((-90 + i * 36) * Math.PI) / 180;
    const rr = i % 2 ? r : R;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
}

/** A grown-up body (shirt). Same as the "man" picture. */
const BIG_BODY = "M20 88 C18 66 30 58 50 58 C70 58 82 66 80 88 Q50 92 20 88 Z";
const HAIR_SHORT = "M33 42 C30 24 40 20 50 20 C60 20 70 24 67 42 C66 34 60 30 50 30 C40 30 34 34 33 42 Z";
const HAIR_LONG_BACK = "M28 70 C20 44 28 20 50 20 C72 20 80 44 72 70 Z";
const HAIR_FRINGE = "M33 42 C30 22 40 19 50 19 C62 19 71 24 67 42 C62 32 54 29 46 32 C40 34 36 37 33 42 Z";

/** A person: body, head, hair, eyes. `back` goes behind, `chest` on the shirt, children on top. */
function Person({
  shirt,
  skin = "skin",
  hair = "black",
  hairD = HAIR_SHORT,
  back,
  chest,
  children,
}: {
  shirt: Tone;
  skin?: Tone;
  hair?: Tone | null;
  hairD?: string;
  back?: ReactNode;
  chest?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <g>
      {back}
      <Part d={BIG_BODY} c={shirt} />
      {chest}
      <Circle cx={50} cy={40} r={17} c={skin} />
      {hair && <Part d={hairD} c={hair} />}
      <Eyes x={50} y={44} gap={13} s={0.72} />
      {children}
    </g>
  );
}

/** A small hand. */
function Hand({ x, y, c = "skin" }: { x: number; y: number; c?: Tone }) {
  return <Circle cx={x} cy={y} r={5} c={c} />;
}

/** A spanner (wrench), drawn upright around 0,0. */
function Wrench({ t }: { t: string }) {
  return (
    <g transform={t}>
      <Box x={-4.5} y={-20} w={9} h={44} r={4.5} c="grey" />
      <Part
        d="M-12 -24 C-12 -34 -7 -39 -4 -40 L-4 -30 L4 -30 L4 -40 C7 -39 12 -34 12 -24 C12 -17 6 -14 0 -14 C-6 -14 -12 -17 -12 -24 Z"
        c="grey"
      />
    </g>
  );
}

/** Scissors, small, blades up, centred on 0,0. */
function SmallScissors({ t }: { t: string }) {
  return (
    <g transform={t}>
      <Part d="M-2 2 L-12 -24 Q-12 -28 -9 -26 L4 -2 Z" c="grey" />
      <Part d="M2 2 L12 -24 Q12 -28 9 -26 L-4 -2 Z" c="grey" />
      <Part d={ring(-7, 9, 7, 3.5)} c="teal" />
      <Part d={ring(7, 9, 7, 3.5)} c="teal" />
      <circle cx="0" cy="-1" r="2" fill={INK} />
    </g>
  );
}

/** A music note. */
function Note({ x, y, c }: { x: number; y: number; c: Tone }) {
  return (
    <g>
      <Box x={x + 2} y={y - 18} w={3.5} h={18} r={1.5} c={c} />
      <Part d={`M${x + 4} ${y - 18} C${x + 10} ${y - 16} ${x + 13} ${y - 12} ${x + 11} ${y - 7} C${x + 10} ${y - 11} ${x + 8} ${y - 12} ${x + 4} ${y - 12} Z`} c={c} />
      <Oval cx={x} cy={y} rx={5} ry={4} c={c} t={`rotate(-20 ${x} ${y})`} />
    </g>
  );
}

/** A small fish (same look as the sample fish). */
function FishSmall({ t }: { t: string }) {
  return (
    <g transform={t}>
      <Part d="M66 48 C76 36 88 29 94 31 C91 42 91 54 94 65 C88 67 76 60 66 48 Z" c="teal" />
      <Part d="M6 48 C18 26 52 22 72 48 C52 74 18 70 6 48 Z" c="teal" />
      <ellipse cx="22" cy="44" rx="4" ry="5" fill={INK} />
    </g>
  );
}

const PAPERCLIP: P[] = [
  [44, 36],
  [44, 64],
  ...arc(51, 64, 7, 180, 0),
  [58, 24],
  ...arc(47, 24, 11, 0, -180),
  [36, 72],
  ...arc(50, 72, 14, 180, 0),
  [64, 36],
];

/* ---------- the drawings ---------- */

export const DRAWINGS: Record<string, FC> = {
  basket: () => (
    <g>
      <Part d={tube(arc(50, 46, 30, 180, 360, 20), 7)} c="brown" />
      <Circle cx={38} cy={42} r={11} c="red" />
      <Circle cx={60} cy={40} r={11} c="orange" />
      <Part d="M12 48 L88 48 L80 83 C79 86 77 88 73 88 L27 88 C23 88 21 86 20 83 Z" c="tan" />
      <g stroke={PAL.brown[0]} strokeWidth="2.5" strokeLinecap="round" opacity="0.7">
        <path d="M17 61 L83 61 M20 73 L80 73" />
        <path d="M30 51 L30 61 M44 51 L44 61 M58 51 L58 61 M72 51 L72 61 M37 61 L37 73 M51 61 L51 73 M65 61 L65 73 M30 73 L31 86 M44 73 L44 86 M58 73 L58 86 M71 73 L70 86" />
      </g>
      <Box x={8} y={42} w={84} h={10} r={5} c="brown" />
    </g>
  ),
  backpack: () => (
    <g>
      <Part d={tube(arc(50, 20, 9, 180, 360), 5)} c="navy" />
      <Part d="M22 30 C22 20 34 16 50 16 C66 16 78 20 78 30 L80 80 C80 86 76 88 70 88 L30 88 C24 88 20 86 20 80 Z" c="blue" />
      <Part d="M24 30 C24 23 36 21 50 21 C64 21 76 23 76 30 L76 44 C76 48 72 50 68 50 L32 50 C28 50 24 48 24 44 Z" c="navy" />
      <Box x={30} y={58} w={40} h={26} r={8} c="navy" />
      <rect x="35" y="45" width="7" height="9" rx="2" fill={PAL.yellow[0]} />
      <rect x="58" y="45" width="7" height="9" rx="2" fill={PAL.yellow[0]} />
      <path d="M36 65 L64 65" stroke={PAL.blue[1]} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  books: () => (
    <g>
      <Box x={10} y={68} w={78} h={20} r={4} c="red" />
      <rect x="18" y="68" width="4" height="20" fill={PAL.yellow[0]} />
      <rect x="76" y="68" width="4" height="20" fill={PAL.yellow[0]} />
      <Box x={16} y={47} w={72} h={21} r={4} c="blue" />
      <rect x="20" y="51" width="68" height="13" rx="2" fill="#fff" />
      <path d="M24 55 L84 55 M24 60 L84 60" stroke={PAL.grey[1]} strokeWidth="2" strokeLinecap="round" />
      <g transform="rotate(-5 46 36)">
        <Box x={12} y={26} w={68} h={21} r={4} c="green" />
        <rect x="20" y="26" width="4" height="21" fill={PAL.lime[1]} />
        <rect x="68" y="26" width="4" height="21" fill={PAL.lime[1]} />
      </g>
    </g>
  ),
  abacus: () => {
    const rows: [number, Tone, number][] = [
      [31, "red", 3],
      [43, "yellow", 2],
      [55, "green", 4],
      [66, "blue", 1],
    ];
    return (
      <g>
        <Box x={10} y={80} w={16} h={8} r={4} c="brown" />
        <Box x={74} y={80} w={16} h={8} r={4} c="brown" />
        <g stroke={PAL.grey[2]} strokeWidth="2.5">
          {rows.map(([y]) => (
            <path key={y} d={`M18 ${y} L82 ${y}`} />
          ))}
        </g>
        {rows.map(([y, c, k]) =>
          Array.from({ length: 5 }, (_, i) => {
            const x = i < k ? 24.5 + i * 9 : 75.5 - (4 - i) * 9;
            return <Oval key={`${y}-${i}`} cx={x} cy={y} rx={4.6} ry={5.4} c={c} />;
          }),
        )}
        <Box x={12} y={12} w={8} h={72} r={4} c="brown" />
        <Box x={80} y={12} w={8} h={72} r={4} c="brown" />
        <Box x={10} y={14} w={80} h={9} r={4.5} c="brown" />
        <Box x={10} y={72} w={80} h={9} r={4.5} c="brown" />
      </g>
    );
  },
  paperclip: () => (
    <g transform="rotate(18 50 52)">
      <Part d={tube(PAPERCLIP, 6.5)} c="grey" />
    </g>
  ),
  "set-square": () => (
    <g>
      <Part d="M12 88 L12 14 Q12 10 15 13 L88 85 Q90 88 86 88 Z M26 74 L58 74 L26 42 Z" c="teal" />
      <g stroke="#fff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
        {[20, 28, 36, 44, 52, 60, 68, 76].map((x, i) => (
          <path key={`b${x}`} d={`M${x} 88 L${x} ${i % 2 ? 84 : 82}`} />
        ))}
        {[24, 32, 40, 48, 56, 64, 72, 80].map((y, i) => (
          <path key={`l${y}`} d={`M12 ${y} L${i % 2 ? 16 : 18} ${y}`} />
        ))}
      </g>
    </g>
  ),
  paintbrush: () => (
    <g>
      <Part d="M8 82 C16 70 26 86 36 76 C44 68 52 80 58 74 C60 80 52 88 42 86 C32 84 26 92 16 88 C12 87 9 85 8 82 Z" c="blue" />
      <g transform="rotate(38 54 46)">
        <Part d="M47 46 L61 46 L59 86 C59 90 49 90 49 86 Z" c="red" />
        <Box x={45} y={32} w={18} h={15} r={3} c="grey" />
        <Part d="M46 33 C44 22 48 14 54 6 C60 14 64 22 62 33 Z" c="brown" />
        <Part d="M47.5 20 C49 14 51 10 54 6 C57 10 59 14 60.5 20 Q54 23 47.5 20 Z" c="blue" />
      </g>
    </g>
  ),
  doll: () => (
    <g>
      <Box x={40} y={70} w={8} h={14} r={4} c="skin" />
      <Box x={52} y={70} w={8} h={14} r={4} c="skin" />
      <Oval cx={43} cy={85} rx={7} ry={4} c="red" />
      <Oval cx={57} cy={85} rx={7} ry={4} c="red" />
      <Oval cx={29} cy={56} rx={5} ry={9} c="skin" t="rotate(25 29 56)" />
      <Oval cx={71} cy={56} rx={5} ry={9} c="skin" t="rotate(-25 71 56)" />
      <Part d="M50 44 C40 44 37 50 35 58 L28 76 Q50 82 72 76 L65 58 C63 50 60 44 50 44 Z" c="pink" />
      <g fill="#fff" opacity="0.8">
        <circle cx="44" cy="58" r="2.2" />
        <circle cx="56" cy="58" r="2.2" />
        <circle cx="38" cy="70" r="2.2" />
        <circle cx="50" cy="68" r="2.2" />
        <circle cx="62" cy="70" r="2.2" />
      </g>
      <Circle cx={28} cy={30} r={8} c="yellow" />
      <Circle cx={72} cy={30} r={8} c="yellow" />
      <Circle cx={50} cy={30} r={16} c="skin" />
      <Part d="M34 30 C32 16 40 12 50 12 C60 12 68 16 66 30 C62 22 56 20 50 22 C44 20 38 22 34 30 Z" c="yellow" />
      <Part d="M50 12 L40 6 L40 18 Z M50 12 L60 6 L60 18 Z" c="red" />
      <Eyes x={50} y={32} gap={12} s={0.6} />
    </g>
  ),
  "game-pad": () => (
    <g>
      <Part d="M22 28 L78 28 C92 28 96 50 94 68 C92 86 78 88 70 76 L64 68 L36 68 L30 76 C22 88 8 86 6 68 C4 50 8 28 22 28 Z" c="purple" />
      <g fill={PAL.black[2]}>
        <rect x="13" y="43" width="22" height="8" rx="2.5" />
        <rect x="20" y="36" width="8" height="22" rx="2.5" />
      </g>
      <circle cx="76" cy="37" r="4.6" fill={PAL.yellow[0]} />
      <circle cx="85" cy="46" r="4.6" fill={PAL.red[0]} />
      <circle cx="76" cy="55" r="4.6" fill={PAL.green[0]} />
      <circle cx="67" cy="46" r="4.6" fill={PAL.blue[0]} />
      <rect x="40" y="44" width="8" height="4" rx="2" fill={PAL.purple[2]} />
      <rect x="52" y="44" width="8" height="4" rx="2" fill={PAL.purple[2]} />
    </g>
  ),
  piano: () => (
    <g>
      <Box x={36} y={6} w={28} h={20} r={2} c="white" />
      <g stroke={PAL.grey[2]} strokeWidth="1.6">
        <path d="M40 12 L60 12 M40 16 L60 16 M40 20 L60 20" />
      </g>
      <circle cx="47" cy="20" r="2.4" fill={INK} />
      <path d="M49 20 L49 11" stroke={INK} strokeWidth="1.8" />
      <Box x={14} y={66} w={8} h={22} r={3} c="black" />
      <Box x={78} y={66} w={8} h={22} r={3} c="black" />
      <Box x={8} y={22} w={84} h={48} r={8} c="black" />
      <Box x={12} y={44} w={76} h={22} r={3} c="white" />
      <g stroke={PAL.grey[1]} strokeWidth="1.6">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d={`M${12 + i * 9.5} 44 L${12 + i * 9.5} 66`} />
        ))}
      </g>
      <g fill={INK}>
        {[1, 2, 4, 5, 6].map((i) => (
          <rect key={i} x={12 + i * 9.5 - 3} y="44" width="6" height="13" rx="1.5" />
        ))}
      </g>
    </g>
  ),
  saxophone: () => (
    <g>
      <Part d={tube([[47, 24], [46, 16], [40, 11], [30, 10]], 7)} c="yellow" />
      <Box x={16} y={7} w={14} h={6} r={3} c="black" />
      <Part d="M42 20 L42 70 C42 92 80 92 80 68 L80 50 C86 46 90 42 90 34 L64 34 C64 42 68 46 70 50 L70 68 C70 80 54 80 54 68 L54 20 Z" c="yellow" />
      <ellipse cx="77" cy="34" rx="13" ry="3.6" fill={PAL.orange[2]} />
      <g fill={PAL.orange[2]}>
        <circle cx="48" cy="32" r="3" />
        <circle cx="48" cy="42" r="3" />
        <circle cx="48" cy="52" r="3" />
        <circle cx="48" cy="62" r="3" />
        <circle cx="75" cy="58" r="2.6" />
      </g>
      <g fill={PAL.yellow[1]}>
        <circle cx="47.3" cy="31.3" r="1.2" />
        <circle cx="47.3" cy="41.3" r="1.2" />
        <circle cx="47.3" cy="51.3" r="1.2" />
        <circle cx="47.3" cy="61.3" r="1.2" />
      </g>
    </g>
  ),
  banjo: () => (
    <g>
      <Circle cx={38} cy={62} r={26} c="grey" />
      <Circle cx={38} cy={62} r={20} c="white" />
      <g fill={PAL.grey[2]}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i * 36 * Math.PI) / 180;
          return <circle key={i} cx={38 + 23 * Math.cos(a)} cy={62 + 23 * Math.sin(a)} r="1.6" />;
        })}
      </g>
      <Part d="M36 59 L80 16 L86 22 L42 65 Z" c="brown" />
      <Part d="M76 14 L84 6 Q87 4 89 7 L91 12 Q92 15 90 16 L84 24 Z" c="brown" />
      <g fill={PAL.white[2]}>
        <circle cx="80" cy="9" r="2.4" />
        <circle cx="90" cy="20" r="2.4" />
      </g>
      <g stroke={PAL.grey[2]} strokeWidth="1.2">
        <path d="M30 70 L82 15 M33 73 L84 18 M36 76 L86 20" />
      </g>
      <Box x={26} y={70} w={16} h={5} r={2} c="tan" t="rotate(-45 34 72)" />
    </g>
  ),
  accordion: () => (
    <g>
      <Box x={8} y={22} w={8} h={8} r={3} c="black" />
      <Box x={84} y={22} w={8} h={8} r={3} c="black" />
      {Array.from({ length: 8 }, (_, i) => (
        <Box key={i} x={28 + i * 5.5} y={i % 2 ? 34 : 32} w={5.5} h={i % 2 ? 46 : 50} r={1} c={i % 2 ? "grey" : "white"} />
      ))}
      <Box x={6} y={28} w={26} h={58} r={6} c="red" />
      <Box x={68} y={28} w={26} h={58} r={6} c="red" />
      <rect x="11" y="33" width="16" height="48" rx="2" fill="#fff" />
      <g fill={INK}>
        {[39, 47, 55, 63, 71].map((y) => (
          <rect key={y} x="11" y={y} width="10" height="4" rx="1" />
        ))}
      </g>
      <g fill={PAL.white[0]}>
        {[38, 48, 58, 68, 78].map((y) =>
          [76, 86].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.8" />),
        )}
      </g>
    </g>
  ),
  microscope: () => (
    <g>
      <Part d="M18 88 C18 80 24 76 32 76 L70 76 C78 76 84 80 84 88 Z" c="blue" />
      <Part d={tube([[68, 78], [72, 62], [70, 44], [56, 30]], 11)} c="blue" />
      <Box x={22} y={58} w={44} h={7} r={3.5} c="black" />
      <rect x="34" y="55" width="18" height="4" rx="1" fill={PAL.teal[1]} />
      <g transform="rotate(-28 46 34)">
        <Box x={39} y={6} w={14} h={10} r={2} c="black" />
        <Box x={37} y={14} w={18} h={34} r={5} c="grey" />
        <rect x="37" y="28" width="18" height="4" fill={PAL.blue[2]} />
        <Box x={41} y={46} w={10} h={10} r={2} c="black" />
      </g>
      <Circle cx={72} cy={54} r={6} c="grey" />
    </g>
  ),
  telescope: () => (
    <g>
      <Part d={tube([[52, 60], [26, 88]], 5)} c="brown" />
      <Part d={tube([[52, 60], [52, 88]], 5)} c="brown" />
      <Part d={tube([[52, 60], [78, 88]], 5)} c="brown" />
      <g transform="rotate(-26 50 46)">
        <Box x={8} y={40} w={10} h={12} r={3} c="black" />
        <Box x={16} y={38} w={18} h={16} r={4} c="grey" />
        <Box x={30} y={34} w={46} h={24} r={6} c="navy" />
        <Box x={72} y={30} w={14} h={32} r={5} c="blue" />
        <Oval cx={86} cy={46} rx={3} ry={13} c="glass" />
        <rect x="48" y="34" width="4" height="24" fill={PAL.yellow[0]} />
      </g>
      <Circle cx={52} cy={58} r={5} c="grey" />
    </g>
  ),
  "test-tube": () => (
    <g transform="rotate(14 50 50)">
      <Part d="M38 14 L62 14 L62 72 C62 90 38 90 38 72 Z" c="glass" />
      <Part d="M41 46 L59 46 L59 72 C59 86 41 86 41 72 Z" c="green" />
      <Box x={33} y={9} w={34} h={8} r={4} c="white" />
      <rect x="42" y="20" width="4" height="22" rx="2" fill="#fff" opacity="0.8" />
      <g fill="#fff" opacity="0.7">
        <circle cx="47" cy="62" r="3" />
        <circle cx="54" cy="72" r="2.2" />
        <circle cx="50" cy="53" r="1.8" />
      </g>
      <Circle cx={56} cy={34} r={3} c="green" />
      <Circle cx={48} cy={28} r={2.2} c="green" />
    </g>
  ),
  bottle: () => (
    <g>
      <Part d="M42 20 C42 28 28 30 28 42 L28 82 C28 86 32 88 36 88 L64 88 C68 88 72 86 72 82 L72 42 C72 30 58 28 58 20 Z" c="glass" />
      <Part d="M31 46 Q50 40 69 46 L69 82 C69 84 67 85 64 85 L36 85 C33 85 31 84 31 82 Z" c="blue" />
      <Box x={28} y={58} w={44} h={14} r={1} c="green" />
      <path d="M32 65 Q37 61 42 65 T52 65 T62 65 T68 65" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M31 50 L69 50 M31 78 L69 78" stroke={PAL.blue[2]} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <Box x={40} y={8} w={20} h={13} r={4} c="blue" />
      <path d="M44 10 L44 19 M48 10 L48 19 M52 10 L52 19 M56 10 L56 19" stroke={PAL.blue[2]} strokeWidth="1.6" />
      <Shine x={36} y={44} r={4} />
    </g>
  ),
  "shopping-bags": () => (
    <g>
      <Part d={tube(arc(64, 30, 9, 180, 360), 4.5)} c="teal" />
      <Box x={42} y={28} w={44} h={60} r={4} c="teal" />
      <Part d={tube(arc(36, 44, 10, 180, 360), 4.5)} c="pink" />
      <Box x={12} y={42} w={48} h={46} r={4} c="pink" />
      <rect x="12" y="42" width="48" height="6" rx="3" fill={PAL.pink[1]} />
      <path d={star(36, 66, 9, 4)} fill="#fff" opacity="0.85" />
      <circle cx="74" cy="50" r="5" fill={PAL.teal[1]} />
    </g>
  ),
  butter: () => (
    <g>
      <Oval cx={50} cy={76} rx={42} ry={11} c="blue" />
      <ellipse cx="50" cy="74" rx="34" ry="7" fill={PAL.blue[1]} />
      <Part d="M64 46 L80 36 L80 62 L64 74 Z" c="orange" o={0.85} />
      <Part d="M20 46 L64 46 L64 74 L20 74 Z" c="yellow" />
      <path d="M24 46 L40 36 L80 36 L64 46 Z" fill="#fff2c4" />
      <Part d="M44 40 C42 33 52 30 56 35 C60 31 66 36 62 41 Z" c="yellow" />
      <g transform="rotate(-10 50 86)">
        <Box x={20} y={82} w={36} h={6} r={3} c="grey" />
        <Box x={54} y={82.5} w={24} h={5} r={2.5} c="brown" />
      </g>
    </g>
  ),
  coin: () => (
    <g>
      <Circle cx={53} cy={51} r={35} c="orange" />
      <Circle cx={48} cy={50} r={35} c="yellow" />
      <circle cx="48" cy="50" r="27" fill="none" stroke={PAL.yellow[2]} strokeWidth="3" />
      <path d={star(48, 51, 15, 6.5)} fill={PAL.orange[0]} />
      <Shine x={30} y={32} r={7} />
    </g>
  ),
  tissue: () => (
    <g>
      <Part d="M16 50 L74 50 L74 86 C60 89 30 89 16 86 Z" c="white" />
      <path d="M18 72 L72 72" stroke={PAL.grey[2]} strokeWidth="2.4" strokeDasharray="3 3" />
      <path d="M22 80 Q28 76 34 80 T46 80 T58 80 T70 80" fill="none" stroke={PAL.blue[1]} strokeWidth="2.4" strokeLinecap="round" />
      <Box x={14} y={20} w={64} h={40} r={10} c="white" />
      <g fill="none" stroke={PAL.blue[1]} strokeWidth="2.6" strokeLinecap="round">
        <path d="M20 32 Q26 27 32 32 T44 32 T56 32 T68 32" />
        <path d="M20 46 Q26 41 32 46 T44 46 T56 46 T68 46" />
      </g>
      <Oval cx={78} cy={40} rx={11} ry={20} c="grey" />
      <Oval cx={78} cy={40} rx={9} ry={18} c="white" />
      <ellipse cx="78" cy="40" rx="4.5" ry="8" fill={PAL.brown[1]} />
      <ellipse cx="78" cy="40" rx="2.4" ry="5" fill={PAL.brown[2]} />
    </g>
  ),
  anchor: () => (
    <g>
      <Part d={ring(50, 15, 9, 4.5)} c="navy" />
      <Box x={45} y={22} w={10} h={60} r={5} c="navy" />
      <Box x={28} y={30} w={44} h={9} r={4.5} c="navy" />
      <Part d="M10 50 L26 54 L21 58 C25 72 36 80 50 80 C64 80 75 72 79 58 L74 54 L90 50 L86 66 L83 62 C78 78 66 88 50 88 C34 88 22 78 17 62 L14 66 Z" c="navy" />
    </g>
  ),
  bolt: () => (
    <g>
      <Box x={40} y={26} w={20} h={60} r={4} c="grey" />
      <g stroke={PAL.grey[2]} strokeWidth="2.4" strokeLinecap="round">
        {[34, 40, 46, 74, 80].map((y) => (
          <path key={y} d={`M41 ${y + 3} L59 ${y}`} />
        ))}
      </g>
      <Part d="M26 10 L74 10 L78 15 L78 24 L74 29 L26 29 L22 24 L22 15 Z" c="grey" />
      <rect x="39" y="11" width="3" height="17" fill={PAL.grey[2]} />
      <rect x="58" y="11" width="3" height="17" fill={PAL.grey[2]} />
      <Part d="M28 54 L72 54 L76 58 L76 66 L72 70 L28 70 L24 66 L24 58 Z" c="blue" />
      <rect x="40" y="55" width="3" height="14" fill={PAL.blue[2]} />
      <rect x="57" y="55" width="3" height="14" fill={PAL.blue[2]} />
    </g>
  ),
  police: () => (
    <Person
      shirt="navy"
      chest={
        <g>
          <path d={star(64, 72, 6.5, 3)} fill={PAL.yellow[0]} />
          <rect x="30" y="68" width="12" height="8" rx="2" fill={PAL.navy[2]} />
        </g>
      }
    >
      <Part d="M27 24 C27 11 73 11 73 24 C73 28 69 30 67 32 L33 32 C31 30 27 28 27 24 Z" c="navy" />
      <Box x={33} y={27} w={34} h={7} r={2} c="black" />
      <Part d="M32 33 Q50 41 68 33 L68 32 L32 32 Z" c="black" />
      <path d={star(50, 20, 5.5, 2.5)} fill={PAL.yellow[0]} />
    </Person>
  ),
  firefighter: () => (
    <Person
      shirt="black"
      hair={null}
      chest={
        <g fill={PAL.yellow[0]}>
          <rect x="22" y="72" width="56" height="5" rx="2" />
          <rect x="40" y="60" width="5" height="28" rx="2" />
          <rect x="55" y="60" width="5" height="28" rx="2" />
        </g>
      }
    >
      <Part d="M30 32 C28 12 72 12 70 32 Z" c="red" />
      <Part d="M14 34 C14 27 86 27 86 34 C86 38 72 37 50 37 C28 37 14 38 14 34 Z" c="red" />
      <Part d="M50 12 L59 16 L57 29 L43 29 L41 16 Z" c="yellow" />
    </Person>
  ),
  doctor: () => (
    <Person
      shirt="white"
      skin="tan"
      hair="brown"
      chest={
        <g>
          <Part d="M42 59 L58 59 L50 74 Z" c="teal" />
          <Part d={tube([[37, 59], [36, 70], [42, 78], [56, 80]], 4)} c="black" />
          <Part d={tube([[63, 59], [64, 70], [62, 76]], 4)} c="black" />
          <Circle cx={62} cy={79} r={5} c="grey" />
          <rect x="24" y="76" width="9" height="3" fill={PAL.red[0]} />
          <rect x="27" y="73" width="3" height="9" fill={PAL.red[0]} />
        </g>
      }
    />
  ),
  builder: () => (
    <Person
      shirt="blue"
      skin="brown"
      hair={null}
      chest={
        <g>
          <Part d="M21 88 C19 70 26 62 40 59 L44 88 Z" c="orange" />
          <Part d="M79 88 C81 70 74 62 60 59 L56 88 Z" c="orange" />
          <g fill={PAL.white[0]}>
            <rect x="21" y="74" width="23" height="4" />
            <rect x="56" y="74" width="23" height="4" />
          </g>
        </g>
      }
    >
      <Part d="M31 32 C30 12 70 12 69 32 Z" c="yellow" />
      <Box x={22} y={29} w={56} h={7} r={3.5} c="yellow" />
      <rect x="46" y="14" width="8" height="15" rx="4" fill={PAL.yellow[2]} />
    </Person>
  ),
  teacher: () => (
    <g>
      <Box x={6} y={8} w={58} h={42} r={4} c="brown" />
      <Box x={10} y={12} w={50} h={34} r={2} c="green" />
      <g stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.9">
        <circle cx="22" cy="24" r="5" />
        <path d="M32 21 L50 21 M32 28 L46 28 M18 37 L48 37" />
      </g>
      <g transform="translate(62 88) scale(.84) translate(-50 -88)">
        <Person
          shirt="purple"
          hair="black"
          hairD={HAIR_FRINGE}
          back={<Part d={HAIR_LONG_BACK} c="black" />}
        >
          <g fill="none" stroke={INK} strokeWidth="2">
            <circle cx="43.5" cy="44" r="5.5" />
            <circle cx="56.5" cy="44" r="5.5" />
            <path d="M49 44 L51 44" />
          </g>
        </Person>
      </g>
      <Part d={tube([[40, 72], [28, 42]], 3)} c="brown" />
      <Hand x={40} y={72} />
    </g>
  ),
  chef: () => (
    <Person
      shirt="white"
      skin="tan"
      hair={null}
      chest={
        <g>
          <Part d="M40 58 L60 58 L50 70 Z" c="red" />
          <g fill={PAL.grey[2]}>
            <circle cx="44" cy="74" r="2" />
            <circle cx="44" cy="82" r="2" />
            <circle cx="56" cy="74" r="2" />
            <circle cx="56" cy="82" r="2" />
          </g>
        </g>
      }
    >
      <Circle cx={37} cy={17} r={10} c="white" />
      <Circle cx={63} cy={17} r={10} c="white" />
      <Circle cx={50} cy={12} r={12} c="white" />
      <Box x={33} y={18} w={34} h={14} r={3} c="white" />
    </Person>
  ),
  pilot: () => (
    <Person
      shirt="white"
      chest={
        <g>
          <Part d="M47.5 58 L52.5 58 L55 76 L50 82 L45 76 Z" c="navy" />
          <Box x={23} y={62} w={15} h={6} r={2} c="black" />
          <Box x={62} y={62} w={15} h={6} r={2} c="black" />
          <g fill={PAL.yellow[0]}>
            <rect x="27" y="63" width="2" height="4" />
            <rect x="31" y="63" width="2" height="4" />
            <rect x="67" y="63" width="2" height="4" />
            <rect x="71" y="63" width="2" height="4" />
            <path d="M58 70 L70 68 L68 72 L58 73 Z" />
          </g>
        </g>
      }
    >
      <Part d="M27 24 C27 11 73 11 73 24 C73 28 69 30 67 32 L33 32 C31 30 27 28 27 24 Z" c="white" />
      <Box x={33} y={27} w={34} h={7} r={2} c="navy" />
      <Part d="M32 33 Q50 41 68 33 L68 32 L32 32 Z" c="black" />
      <path d="M38 19 L50 22 L62 19 L60 23 L50 26 L40 23 Z" fill={PAL.yellow[0]} />
      <circle cx="50" cy="22" r="2.6" fill={PAL.yellow[2]} />
    </Person>
  ),
  farmer: () => (
    <Person
      shirt="red"
      skin="tan"
      hair="brown"
      chest={
        <g>
          <g stroke={PAL.red[2]} strokeWidth="2">
            <path d="M24 70 L76 70 M22 78 L78 78 M34 60 L32 88 M66 60 L68 88" />
          </g>
          <Box x={35} y={58} w={6} h={12} r={2} c="blue" />
          <Box x={59} y={58} w={6} h={12} r={2} c="blue" />
          <Part d="M34 66 L66 66 L68 89 Q50 91 32 89 Z" c="blue" />
          <circle cx="38" cy="69" r="2" fill={PAL.yellow[0]} />
          <circle cx="62" cy="69" r="2" fill={PAL.yellow[0]} />
        </g>
      }
    >
      <Oval cx={50} cy={30} rx={35} ry={6} c="tan" />
      <Part d="M35 30 C34 12 66 12 65 30 Z" c="tan" />
      <rect x="35" y="24" width="30" height="5" fill={PAL.red[0]} />
      <path d="M84 88 L82 52" stroke={PAL.lime[2]} strokeWidth="2.5" strokeLinecap="round" />
      <g>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Oval cx={78.5} cy={50 + i * 7} rx={2.6} ry={4} c="yellow" t={`rotate(-30 78.5 ${50 + i * 7})`} />
            <Oval cx={85.5} cy={50 + i * 7} rx={2.6} ry={4} c="yellow" t={`rotate(30 85.5 ${50 + i * 7})`} />
          </g>
        ))}
        <Oval cx={82} cy={44} rx={2.6} ry={4.5} c="yellow" />
      </g>
    </Person>
  ),
  artist: () => (
    <Person shirt="teal" skin="brown" hair="black">
      <Oval cx={47} cy={25} rx={22} ry={8} c="red" t="rotate(-10 47 25)" />
      <Box x={45} y={13} w={4} h={7} r={2} c="red" />
      <Part d="M8 76 C8 64 22 60 34 64 C40 66 40 72 35 74 C31 76 32 81 37 83 C40 86 34 89 24 89 C14 89 8 84 8 76 Z" c="tan" />
      <circle cx="17" cy="72" r="3.4" fill={PAL.red[0]} />
      <circle cx="25" cy="67" r="3.4" fill={PAL.yellow[0]} />
      <circle cx="17" cy="82" r="3.4" fill={PAL.blue[0]} />
      <circle cx="27" cy="83" r="3.4" fill={PAL.green[0]} />
      <g transform="rotate(30 78 64)">
        <Box x={75.5} y={52} w={5} h={28} r={2.5} c="yellow" />
        <Part d="M75 53 C75 46 77 42 78 38 C79 42 81 46 81 53 Z" c="purple" />
      </g>
      <Hand x={76} y={70} c="brown" />
    </Person>
  ),
  mechanic: () => (
    <Person
      shirt="blue"
      chest={
        <g>
          <rect x="30" y="66" width="14" height="7" rx="2" fill="#fff" />
          <rect x="38" y="78" width="24" height="3" rx="1.5" fill={PAL.blue[2]} />
          <circle cx="34" cy="80" r="3" fill={PAL.black[0]} opacity="0.35" />
        </g>
      }
    >
      <Part d="M32 33 C31 16 69 16 68 33 Z" c="red" />
      <Part d="M60 30 C72 28 86 30 86 34 C78 37 66 36 60 34 Z" c="red" />
      <Wrench t="translate(72 58) rotate(28) scale(.9)" />
      <Hand x={68} y={74} />
    </Person>
  ),
  singer: () => (
    <Person
      shirt="pink"
      skin="tan"
      hair="brown"
      hairD={HAIR_FRINGE}
      back={<Part d={HAIR_LONG_BACK} c="brown" />}
      chest={
        <g fill="#fff" opacity="0.9">
          <path d={star(62, 72, 4, 1.8)} />
          <path d={star(70, 80, 3, 1.4)} />
          <path d={star(56, 82, 3, 1.4)} />
        </g>
      }
    >
      <g transform="rotate(25 38 62)">
        <Box x={35} y={58} w={6} h={22} r={3} c="black" />
        <Circle cx={38} cy={55} r={7} c="grey" />
      </g>
      <Hand x={33} y={72} c="tan" />
      <Note x={80} y={30} c="purple" />
      <Note x={20} y={26} c="purple" />
    </Person>
  ),
  scientist: () => (
    <Person
      shirt="white"
      hair="grey"
      chest={
        <g>
          <Part d="M42 59 L58 59 L50 72 Z" c="blue" />
        </g>
      }
    >
      <Circle cx={31} cy={36} r={7} c="grey" />
      <Circle cx={69} cy={36} r={7} c="grey" />
      <Box x={32} y={27} w={36} h={5} r={2} c="black" />
      <Circle cx={42} cy={29} r={7} c="teal" />
      <Circle cx={58} cy={29} r={7} c="teal" />
      <circle cx="42" cy="29" r="4.5" fill={PAL.glass[0]} />
      <circle cx="58" cy="29" r="4.5" fill={PAL.glass[0]} />
      <Box x={72} y={52} w={9} h={12} r={2} c="glass" />
      <Part d="M71 62 L82 62 L92 86 C92 88 91 89 89 89 L64 89 C62 89 61 88 61 86 Z" c="glass" />
      <Part d="M66 74 L87 74 L92 86 C92 88 91 89 89 89 L64 89 C62 89 61 88 61 86 Z" c="green" />
      <circle cx="74" cy="81" r="2" fill="#fff" opacity="0.8" />
      <circle cx="80" cy="78" r="1.5" fill="#fff" opacity="0.8" />
      <Hand x={64} y={76} />
    </Person>
  ),
  hairdresser: () => (
    <Person
      shirt="purple"
      skin="tan"
      hair="pink"
      hairD={HAIR_FRINGE}
      back={<Part d="M30 56 C22 40 28 20 50 20 C72 20 78 40 70 56 Z" c="pink" />}
      chest={<Part d="M36 64 L64 64 L67 89 Q50 91 33 89 Z" c="black" />}
    >
      <SmallScissors t="translate(77 58) rotate(15)" />
      <Hand x={74} y={70} c="tan" />
      <g transform="rotate(-20 22 66)">
        <Box x={10} y={58} w={24} h={7} r={2} c="black" />
        <g fill={PAL.black[1]}>
          {[12, 16, 20, 24, 28].map((x) => (
            <rect key={x} x={x} y="64" width="2.2" height="8" rx="1" />
          ))}
        </g>
      </g>
      <Hand x={30} y={70} c="tan" />
    </Person>
  ),
  stethoscope: () => (
    <g>
      <Part d={tube([[34, 12], [32, 26], [36, 40], [50, 50]], 5)} c="grey" />
      <Part d={tube([[66, 12], [68, 26], [64, 40], [50, 50]], 5)} c="grey" />
      <Part d={tube([[50, 50], [50, 58], ...arc(68, 58, 18, 180, 90)], 6.5)} c="teal" />
      <Circle cx={34} cy={11} r={4.5} c="black" />
      <Circle cx={66} cy={11} r={4.5} c="black" />
      <Circle cx={50} cy={50} r={4.5} c="grey" />
      <Circle cx={72} cy={74} r={13} c="grey" />
      <Circle cx={72} cy={74} r={7.5} c="white" />
    </g>
  ),
  hammer: () => (
    <g transform="rotate(30 50 50)">
      <Box x={44} y={26} w={12} h={64} r={6} c="brown" />
      <Box x={44} y={68} w={12} h={22} r={6} c="red" />
      <Part d="M58 14 C70 14 80 18 86 30 C78 26 68 26 58 30 Z" c="grey" />
      <Box x={36} y={12} w={24} h={20} r={3} c="grey" />
      <Box x={20} y={10} w={18} h={24} r={4} c="grey" />
    </g>
  ),
  microphone: () => (
    <g transform="rotate(30 50 50)">
      <Part d="M40 44 L60 44 L56 86 C56 90 44 90 44 86 Z" c="black" />
      <Box x={37} y={40} w={26} h={7} r={3} c="grey" />
      <Circle cx={50} cy={26} r={17} c="grey" />
      <g stroke={PAL.grey[2]} strokeWidth="1.6" fill="none">
        <path d="M36 20 L64 20 M34 27 L66 27 M36 34 L64 34 M44 10 L44 42 M50 9 L50 43 M56 10 L56 42" />
      </g>
      <Shine x={42} y={17} r={5} />
      <rect x="48" y="60" width="4" height="8" rx="2" fill={PAL.green[0]} />
    </g>
  ),
  "fishing-rod": () => (
    <g>
      <path d="M85 12 L85 60" stroke={INK} strokeWidth="1.5" opacity="0.7" />
      <Part d={tube([[12, 86], [30, 62], [50, 38], [68, 22], [85, 12]], 4.5)} c="brown" />
      <Part d={tube([[11, 88], [24, 71]], 8)} c="black" />
      <Circle cx={28} cy={74} r={8} c="grey" />
      <Box x={30} y={74} w={10} h={3.5} r={1.5} c="black" />
      <Part d="M80 36 A5 5 0 0 1 90 36 Z" c="red" />
      <Part d="M80 36 A5 5 0 0 0 90 36 Z" c="white" />
      <FishSmall t="translate(85 74) rotate(90) scale(.32) translate(-50 -48)" />
    </g>
  ),
};
