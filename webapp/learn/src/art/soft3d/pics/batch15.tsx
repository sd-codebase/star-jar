import type { FC } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** A round-ended bar from one point to another. Used for arms, legs and handles. */
function Limb({ x1, y1, x2, y2, w, c }: { x1: number; y1: number; x2: number; y2: number; w: number; c: Tone }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return <Box x={x1 - w / 2} y={y1 - w / 2} w={len + w} h={w} r={w / 2} c={c} t={`rotate(${a} ${x1} ${y1})`} />;
}

/** A ring path (outer circle with a hole). */
function ringD(cx: number, cy: number, r: number, ri: number) {
  return `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z M${cx - ri} ${cy} a${ri} ${ri} 0 1 1 ${2 * ri} 0 a${ri} ${ri} 0 1 1 ${-2 * ri} 0 Z`;
}

/** A red "no" ring with a slash, over the whole box. */
function NoSign() {
  return (
    <g>
      <Part d={ringD(50, 50, 42, 33)} c="red" />
      <Box x={10} y={45} w={80} h={10} r={5} c="red" t="rotate(45 50 50)" />
    </g>
  );
}

/** A thick arrow along a circle, from angle a0 to a1 (degrees, 0 = right, going clockwise). */
function arcArrowD(cx: number, cy: number, r: number, w: number, a0: number, a1: number, head = 9) {
  const p = (a: number, rr: number) => {
    const t = (a * Math.PI) / 180;
    return `${(cx + rr * Math.cos(t)).toFixed(1)} ${(cy + rr * Math.sin(t)).toFixed(1)}`;
  };
  const ro = r + w / 2;
  const ri = r - w / 2;
  const large = a1 - a0 > 180 ? 1 : 0;
  return [
    `M${p(a0, ro)}`,
    `A${ro} ${ro} 0 ${large} 1 ${p(a1, ro)}`,
    `L${p(a1, ro + head * 0.6)}`,
    `L${p(a1 + 24, r)}`,
    `L${p(a1, ri - head * 0.6)}`,
    `L${p(a1, ri)}`,
    `A${ri} ${ri} 0 ${large} 0 ${p(a0, ri)}`,
    "Z",
  ].join(" ");
}

/** One ear of wheat, standing at x 50 and ending at y 88. */
function Ear() {
  return (
    <g>
      <Box x={48} y={40} w={4.5} h={48} r={2.2} c="yellow" />
      {[22, 30, 38].map((y) => (
        <g key={y}>
          <Oval cx={44} cy={y} rx={4.6} ry={7} c="yellow" t={`rotate(-28 44 ${y})`} />
          <Oval cx={56.5} cy={y} rx={4.6} ry={7} c="yellow" t={`rotate(28 56.5 ${y})`} />
        </g>
      ))}
      <Oval cx={50.2} cy={14} rx={4.4} ry={7.5} c="yellow" />
    </g>
  );
}

/** A small four point sparkle. */
function Sparkle({ x, y, s = 1, c = "#fff" }: { x: number; y: number; s?: number; c?: string }) {
  return <path d={`M${x} ${y - 7 * s} Q${x + 1.5 * s} ${y - 1.5 * s} ${x + 7 * s} ${y} Q${x + 1.5 * s} ${y + 1.5 * s} ${x} ${y + 7 * s} Q${x - 1.5 * s} ${y + 1.5 * s} ${x - 7 * s} ${y} Q${x - 1.5 * s} ${y - 1.5 * s} ${x} ${y - 7 * s} Z`} fill={c} />;
}

/** The tap from "tap-water", with no water. */
function Tap() {
  return (
    <g>
      <Box x={6} y={20} w={10} h={32} r={3} c="grey" />
      <Box x={12} y={28} w={36} h={14} r={4} c="grey" />
      <Part d="M40 28 L54 28 C66 28 72 36 72 46 L72 54 L58 54 L58 46 C58 43 56 42 54 42 L40 42 Z" c="grey" />
      <Box x={33} y={18} w={8} h={12} r={2} c="grey" />
      <Box x={24} y={12} w={26} h={8} r={4} c="red" />
      <Box x={57} y={53} w={16} h={5} r={2} c="grey" />
    </g>
  );
}

/** A crumpled paper ball centred at x, y. */
function Paper({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Part d="M-21 -6 Q-20 -8 -13 -20 Q-11 -22 -1 -17 Q1 -16 9 -24 Q12 -25 20 -11 Q21 -9 18 5 Q18 7 22 14 Q22 17 8 21 Q6 21 -6 18 Q-8 18 -18 15 Q-21 14 -24 3 Q-24 0 -21 -6 Z" c="grey" />
      <g fill="none" stroke={PAL.grey[2]} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-12 -10 L-2 -4 L-6 8 M-2 -4 L8 -12 M4 2 L12 8 M-14 2 L-8 12 M10 -4 L14 2 M-4 -16 L-2 -4" />
      </g>
    </g>
  );
}

/** A green rubbish bin. */
function Bin({ t }: { t?: string }) {
  return (
    <g transform={t}>
      <Part d="M24 36 L76 36 L70 86 Q50 89 30 86 Z" c="green" />
      <g fill="none" stroke={PAL.green[2]} strokeWidth="3" strokeLinecap="round">
        <path d="M38 44 L40 78 M50 44 L50 79 M62 44 L60 78" />
      </g>
      <Box x={18} y={25} w={64} h={13} r={6.5} c="green" />
      <Box x={40} y={17} w={20} h={10} r={5} c="green" />
    </g>
  );
}

/** A simple face, like the feeling faces. */
function Face({ cx = 50, cy = 50, r = 38, c = "yellow" as Tone }) {
  return <Circle cx={cx} cy={cy} r={r} c={c} />;
}

export const DRAWINGS: Record<string, FC> = {
  wheat: () => (
    <g>
      <g transform="rotate(-20 50 86)">
        <Ear />
      </g>
      <g transform="rotate(20 50 86)">
        <Ear />
      </g>
      <Ear />
      <Box x={40} y={64} w={21} h={8} r={4} c="brown" />
    </g>
  ),
  "golden-egg": () => (
    <g>
      <Part d="M50 14 C66 14 78 38 78 60 C78 78 66 88 50 88 C34 88 22 78 22 60 C22 38 34 14 50 14 Z" c="yellow" />
      <path d="M26 58 C40 64 60 64 75 58" fill="none" stroke={PAL.orange[2]} strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <Shine x={38} y={38} r={7} />
      <Sparkle x={80} y={22} s={1.2} c={PAL.orange[0]} />
      <Sparkle x={16} y={36} s={0.9} c={PAL.orange[0]} />
      <Sparkle x={86} y={48} s={0.7} c={PAL.yellow[2]} />
    </g>
  ),
  "camel-head": () => (
    <g>
      <Part d="M6 88 L36 12 L66 88 Z" c="orange" />
      <Part d="M20 88 L36 40 L52 88 Z" c="brown" />
      <Part d="M36 40 L20 88 L12 88 Z" c="yellow" />
      <Part d="M52 50 C60 50 66 56 70 64 C70 68 72 72 74 76 L68 86 C64 82 61 76 58 70 C56 66 52 62 48 60 Z" c="tan" />
      <Part d="M60 88 C60 80 64 74 72 74 C73 64 78 58 84 58 C90 58 92 66 92 74 L92 88 Z" c="tan" />
      <Part d="M60 46 C57 39 48 40 43 45 L31 52 C26 55 26 62 32 63 L48 62 C56 61 62 54 60 46 Z" c="tan" />
      <Part d="M30 60 C27 66 30 71 36 71 C42 71 45 67 43 62 Z" c="tan" />
      <Oval cx={58} cy={40} rx={2.2} ry={3.2} c="tan" t="rotate(20 58 40)" />
      <ellipse cx="50" cy="48" rx="2.8" ry="2.4" fill={INK} />
      <path d="M47 47.8 C48.5 44.8 51.5 44.8 53 47.8 Z" fill={PAL.tan[0]} />
      <path d="M47 48 C48.5 45.2 51.5 45.2 53 48" fill="none" stroke={PAL.tan[2]} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M30 55 C31 57 33 57 34 56" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M32 63 C36 64 40 64 43 63" fill="none" stroke={PAL.tan[2]} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  ),
  "giving-hands": () => (
    <g>
      <Limb x1={6} y1={86} x2={14} y2={74} w={16} c="blue" />
      <Oval cx={25} cy={38} rx={4.6} ry={4.6} c="brown" />
      <Oval cx={39} cy={38} rx={4.6} ry={4.6} c="brown" />
      <Oval cx={32} cy={58} rx={11} ry={11} c="brown" />
      <Oval cx={32} cy={60} rx={6} ry={6.5} c="tan" />
      <Circle cx={32} cy={43} r={9.5} c="brown" />
      <Oval cx={32} cy={47} rx={4.2} ry={3.2} c="tan" />
      <Eyes x={32} y={41} gap={7.5} s={0.48} />
      <ellipse cx="32" cy="46" rx="1.5" ry="1.1" fill={INK} />
      <Part d="M12 68 C24 64 42 64 52 66 C58 67 60 72 56 74 C44 78 26 79 12 78 Z" c="skin" />
      <Oval cx={18} cy={64} rx={3.4} ry={5.5} c="skin" t="rotate(15 18 64)" />
      <g fill="none" stroke={PAL.skin[2]} strokeWidth="1.8" strokeLinecap="round">
        <path d="M44 71 L55 70 M42 75 L52 74" />
      </g>
      <g transform="rotate(-40 76 68)">
        <Box x={66.5} y={46} w={5} h={18} r={2.5} c="tan" />
        <Box x={72} y={42} w={5} h={22} r={2.5} c="tan" />
        <Box x={77.5} y={43} w={5} h={21} r={2.5} c="tan" />
        <Box x={83} y={48} w={4.6} h={16} r={2.3} c="tan" />
        <Oval cx={77} cy={67} rx={11} ry={10} c="tan" />
        <Limb x1={68} y1={70} x2={63} y2={62} w={6.5} c="tan" />
      </g>
      <Limb x1={94} y1={88} x2={83} y2={75} w={16} c="orange" />
      <g fill="none" stroke={PAL.orange[2]} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 24 C54 16 66 18 70 30" />
        <path d="M64 27 L70 32 L74 25" />
      </g>
    </g>
  ),
  please: () => (
    <g>
      <Box x={20} y={72} w={26} h={16} r={6} c="blue" />
      <Box x={54} y={72} w={26} h={16} r={6} c="blue" />
      <Part d="M49 10 C44 10 40 16 38 26 L32 56 C30 66 32 72 36 76 L49 76 Z" c="skin" />
      <Part d="M51 10 C56 10 60 16 62 26 L68 56 C70 66 68 72 64 76 L51 76 Z" c="skin" />
      <Part d="M36 50 C30 46 26 50 28 56 C30 62 34 64 38 62 Z" c="skin" />
      <Part d="M64 50 C70 46 74 50 72 56 C70 62 66 64 62 62 Z" c="skin" />
      <path d="M50 14 L50 74" stroke={PAL.skin[2]} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),
  handshake: () => (
    <g>
      <Limb x1={8} y1={80} x2={22} y2={66} w={20} c="blue" />
      <Limb x1={92} y1={80} x2={78} y2={66} w={20} c="orange" />
      <Box x={38} y={56} w={46} h={20} r={10} c="brown" />
      <Box x={18} y={50} w={46} h={20} r={10} c="skin" />
      <Box x={27} y={62} w={7} h={14} r={3.5} c="brown" />
      <Box x={35} y={63} w={7} h={14} r={3.5} c="brown" />
      <Box x={43} y={63} w={7} h={13} r={3.5} c="brown" />
      <Oval cx={66} cy={53} rx={11} ry={5} c="skin" t="rotate(-6 66 53)" />
      <Oval cx={35} cy={50} rx={10} ry={4.2} c="brown" t="rotate(8 35 50)" />
      <Sparkle x={50} y={24} s={1.3} c={PAL.yellow[0]} />
      <Sparkle x={34} y={30} s={0.7} c={PAL.yellow[2]} />
      <Sparkle x={66} y={30} s={0.7} c={PAL.yellow[2]} />
    </g>
  ),
  litter: () => (
    <g>
      <Paper x={50} y={64} s={1.25} />
    </g>
  ),
  bin: () => (
    <g>
      <Bin />
    </g>
  ),
  "drop-litter": () => (
    <g>
      <Bin t="translate(34 30) scale(.5)" />
      <Paper x={34} y={66} s={0.5} />
      <g fill="none" stroke={PAL.grey[1]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M28 40 L28 52 M36 38 L36 52" />
      </g>
      <NoSign />
    </g>
  ),
  "no-sign": () => (
    <g>
      <NoSign />
    </g>
  ),
  hourglass: () => (
    <g>
      <Box x={22} y={14} w={8} h={70} r={4} c="brown" />
      <Box x={70} y={14} w={8} h={70} r={4} c="brown" />
      <Part d="M32 18 L68 18 C68 36 56 44 52 50 C56 56 68 64 68 82 L32 82 C32 64 44 56 48 50 C44 44 32 36 32 18 Z" c="glass" />
      <Part d="M38 26 L62 26 C60 36 54 40 50 46 C46 40 40 36 38 26 Z" c="yellow" />
      <Part d="M34 82 C36 72 44 66 50 64 C56 66 64 72 66 82 Z" c="yellow" />
      <path d="M50 46 L50 66" stroke={PAL.yellow[2]} strokeWidth="2.4" strokeLinecap="round" />
      <Box x={14} y={8} w={72} h={11} r={5.5} c="brown" />
      <Box x={14} y={80} w={72} h={11} r={5.5} c="brown" />
    </g>
  ),
  recycle: () => (
    <g>
      {[0, 120, 240].map((a) => (
        <Part key={a} d={arcArrowD(50, 50, 28, 13, a - 82, a - 10, 10)} c="green" />
      ))}
    </g>
  ),
  walk: () => (
    <g>
      <Limb x1={48} y1={58} x2={42} y2={72} w={10} c="blue" />
      <Limb x1={42} y1={72} x2={38} y2={82} w={10} c="blue" />
      <Oval cx={34} cy={85} rx={8} ry={4.5} c="red" />
      <Limb x1={52} y1={58} x2={58} y2={72} w={10} c="blue" />
      <Limb x1={58} y1={72} x2={60} y2={82} w={10} c="blue" />
      <Oval cx={64} cy={85} rx={8} ry={4.5} c="red" />
      <Limb x1={48} y1={38} x2={42} y2={52} w={7} c="skin" />
      <Limb x1={42} y1={52} x2={40} y2={60} w={7} c="skin" />
      <Limb x1={50} y1={36} x2={50} y2={58} w={20} c="green" />
      <Limb x1={54} y1={40} x2={60} y2={52} w={7} c="skin" />
      <Limb x1={60} y1={52} x2={64} y2={58} w={7} c="skin" />
      <Circle cx={52} cy={20} r={13} c="skin" />
      <path d="M39 18 C39 8 47 5 54 6 C61 7 66 12 65 18 C58 13 48 13 39 18 Z" fill={PAL.brown[2]} />
      <Eyes x={57} y={21} gap={9} s={0.65} />
    </g>
  ),
  helmet: () => (
    <g>
      <Part d="M10 66 C10 38 28 20 52 20 C76 20 92 38 90 62 C90 68 86 70 80 70 L16 70 C12 70 10 68 10 66 Z" c="blue" />
      <g fill={PAL.navy[2]}>
        <rect x="30" y="28" width="8" height="18" rx="4" transform="rotate(-25 34 37)" />
        <rect x="47" y="24" width="8" height="20" rx="4" />
        <rect x="64" y="28" width="8" height="18" rx="4" transform="rotate(25 68 37)" />
      </g>
      <Part d="M70 58 L94 54 C96 58 94 64 90 66 L70 68 Z" c="navy" />
      <Shine x={28} y={42} r={6} />
      <g fill="none" stroke={PAL.black[0]} strokeWidth="3" strokeLinecap="round">
        <path d="M24 70 L40 86 L58 70" />
      </g>
      <Box x={35} y={81} w={10} h={8} r={2} c="black" />
    </g>
  ),
  "tap-off": () => (
    <g>
      <Tap />
      <Part d="M65 60 C68 65 70 68 70 71 C70 74 68 76 65 76 C62 76 60 74 60 71 C60 68 62 65 65 60 Z" c="blue" />
      <Part d={arcArrowD(37, 16, 18, 5, 200, 320, 6)} c="green" />
    </g>
  ),
  fist: () => (
    <g>
      <Box x={32} y={72} w={36} h={16} r={5} c="red" />
      <Box x={24} y={30} w={54} h={48} r={16} c="skin" />
      {[25, 38, 51, 64].map((x) => (
        <Box key={x} x={x} y={24} w={13} h={22} r={6.5} c="skin" />
      ))}
      <g fill="none" stroke={PAL.skin[2]} strokeWidth="2.2" strokeLinecap="round">
        <path d="M38 30 L38 44 M51 30 L51 44 M64 30 L64 44" />
      </g>
      <Box x={22} y={48} w={42} h={13} r={6.5} c="skin" />
      <path d="M8 34 L18 38 M6 50 L18 50 M8 66 L18 62" stroke={PAL.grey[1]} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  lie: () => (
    <g>
      <Face cx={40} cy={50} r={33} />
      <ellipse cx="38" cy="42" rx="3.6" ry="4.6" fill={INK} />
      <ellipse cx="56" cy="42" rx="3.6" ry="4.6" fill={INK} />
      <path d="M30 66 C34 62 38 70 42 66 C46 62 50 70 54 66" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <Part d="M58 48 L90 52 C94 53 94 57 90 58 L58 60 C54 58 54 50 58 48 Z" c="orange" />
      <Part d="M78 52 C80 44 86 42 88 44 C88 48 84 52 78 52 Z" c="green" />
    </g>
  ),
  "throw-food": () => (
    <g>
      <path d="M8 66 L22 62 M6 78 L22 74 M12 54 L24 52" stroke={PAL.grey[1]} strokeWidth="3" strokeLinecap="round" />
      <Oval cx={46} cy={66} rx={26} ry={10} c="white" t="rotate(-22 46 66)" />
      <Oval cx={46} cy={64} rx={18} ry={6} c="grey" t="rotate(-22 46 64)" />
      <Part d="M34 62 C30 52 40 44 50 46 C58 40 70 46 66 54 C62 62 44 66 34 62 Z" c="yellow" />
      <Circle cx={50} cy={50} r={6} c="red" />
      <Circle cx={68} cy={30} r={5} c="red" />
      <Circle cx={80} cy={18} r={4} c="yellow" />
      <Circle cx={84} cy={36} r={3.5} c="red" />
      <Circle cx={62} cy={16} r={3.5} c="yellow" />
      <path d="M58 36 C62 30 60 24 66 20" fill="none" stroke={PAL.yellow[2]} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  axe: () => (
    <g>
      <Limb x1={26} y1={84} x2={66} y2={20} w={10} c="brown" />
      <Part d="M54 14 C66 8 80 10 86 18 C92 28 90 42 82 50 C76 42 68 38 60 38 Z" c="grey" />
      <path d="M84 20 C89 28 88 40 82 47" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" />
      <Box x={56} y={16} w={14} h={18} r={4} c="black" t="rotate(32 63 25)" />
    </g>
  ),
};
