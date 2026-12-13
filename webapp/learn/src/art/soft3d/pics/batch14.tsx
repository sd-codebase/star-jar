import type { FC } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** A rounded bar from one point to another (same as the bicycle frame). */
function Tube({ x1, y1, x2, y2, w, c }: { x1: number; y1: number; x2: number; y2: number; w: number; c: Tone }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return <Box x={x1 - w / 2} y={y1 - w / 2} w={len + w} h={w} r={w / 2} c={c} t={`rotate(${a} ${x1} ${y1})`} />;
}
/** A ring path (outer circle with a hole). */
function ringD(cx: number, cy: number, r: number, ri: number) {
  return `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z M${cx - ri} ${cy} a${ri} ${ri} 0 1 1 ${2 * ri} 0 a${ri} ${ri} 0 1 1 ${-2 * ri} 0 Z`;
}
/** A heart path centred on x, y. s = size. */
function heartD(x: number, y: number, s: number) {
  const k = (n: number) => n * s;
  return `M${x} ${y + k(9)} C${x - k(4)} ${y + k(5)} ${x - k(11)} ${y + k(1)} ${x - k(11)} ${y - k(4)} C${x - k(11)} ${y - k(9)} ${x - k(4)} ${y - k(11)} ${x} ${y - k(5)} C${x + k(4)} ${y - k(11)} ${x + k(11)} ${y - k(9)} ${x + k(11)} ${y - k(4)} C${x + k(11)} ${y + k(1)} ${x + k(4)} ${y + k(5)} ${x} ${y + k(9)} Z`;
}
/** A soft star path: n points, all corners rounded. */
function softStarD(cx: number, cy: number, R: number, r: number, n = 5, rot = -90) {
  const pts: [number, number][] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    const rr = i % 2 === 0 ? R : r;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2].map((v) => v.toFixed(1)).join(" ");
  let d = `M${mid(pts[pts.length - 1], pts[0])}`;
  pts.forEach((p, i) => {
    d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(p, pts[(i + 1) % pts.length])}`;
  });
  return d + " Z";
}

/** An open hand, fingers up, wrist at the bottom (50, 88). */
function Hand() {
  return (
    <g>
      <Box x={33} y={26} w={8} h={28} r={4} c="skin" />
      <Box x={41.5} y={20} w={8} h={34} r={4} c="skin" />
      <Box x={50} y={22} w={8} h={32} r={4} c="skin" />
      <Box x={58.5} y={30} w={7.5} h={24} r={3.75} c="skin" />
      <Tube x1={36} y1={66} x2={26} y2={52} w={8} c="skin" />
      <Part d="M33 46 L66 46 C67 64 63 78 54 82 L45 82 C37 78 32 64 33 46 Z" c="skin" />
      <Box x={42} y={76} w={16} h={14} r={5} c="skin" />
    </g>
  );
}

export const DRAWINGS: Record<string, FC> = {
  money: () => (
    <g>
      <Box x={8} y={30} w={70} h={42} r={6} c="green" t="rotate(-10 43 51)" />
      <Box x={14} y={40} w={70} h={42} r={6} c="green" />
      <rect x="19" y="45" width="60" height="32" rx="4" fill="none" stroke={PAL.green[1]} strokeWidth="2.5" />
      <ellipse cx="49" cy="61" rx="10" ry="11" fill={PAL.green[1]} />
      <ellipse cx="49" cy="61" rx="5" ry="6" fill={PAL.green[2]} />
      <circle cx="27" cy="52" r="3" fill={PAL.green[1]} />
      <circle cx="71" cy="70" r="3" fill={PAL.green[1]} />
      <Circle cx={76} cy={74} r={14} c="yellow" />
      <circle cx="76" cy="74" r="9.5" fill="none" stroke={PAL.yellow[2]} strokeWidth="2.5" />
      <Shine x={70} y={68} r={4} />
    </g>
  ),
  "love-letter": () => (
    <g>
      <Box x={10} y={34} w={80} h={52} r={6} c="pink" />
      <path d="M13 83 L40 63 M87 83 L60 63" stroke={PAL.pink[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Part d="M11 38 L50 66 L89 38 C88 35 86 34 84 34 L16 34 C14 34 12 35 11 38 Z" c="white" />
      <Part d={heartD(50, 60, 1.05)} c="red" />
      <Part d={heartD(72, 16, 0.75)} c="red" />
      <Part d={heartD(30, 18, 0.5)} c="pink" />
    </g>
  ),
  "diamond-suit": () => (
    <g>
      <Part d="M50 8 C58 24 70 38 86 48 C70 58 58 72 50 88 C42 72 30 58 14 48 C30 38 42 24 50 8 Z" c="red" />
    </g>
  ),
  battery: () => (
    <g>
      <Box x={41} y={8} w={18} h={10} r={3} c="grey" />
      <Box x={26} y={15} w={48} h={73} r={10} c="green" />
      <Part d="M26 64 L74 64 L74 78 C74 84 70 88 64 88 L36 88 C30 88 26 84 26 78 Z" c="black" />
      <path d="M54 22 L38 44 L50 44 L44 60 L62 36 L50 36 Z" fill="#fff" />
    </g>
  ),
  alien: () => (
    <g>
      <Tube x1={36} y1={24} x2={28} y2={10} w={4} c="lime" />
      <Tube x1={64} y1={24} x2={72} y2={10} w={4} c="lime" />
      <Circle cx={27} cy={9} r={5} c="pink" />
      <Circle cx={73} cy={9} r={5} c="pink" />
      <Part d="M34 88 C30 70 38 60 50 60 C62 60 70 70 66 88 Q50 92 34 88 Z" c="lime" />
      <Oval cx={30} cy={74} rx={5} ry={9} c="lime" t="rotate(25 30 74)" />
      <Oval cx={70} cy={74} rx={5} ry={9} c="lime" t="rotate(-25 70 74)" />
      <Part d="M50 18 C72 18 82 30 80 44 C78 58 64 66 50 66 C36 66 22 58 20 44 C18 30 28 18 50 18 Z" c="lime" />
      <g fill={INK}>
        <ellipse cx="38" cy="42" rx="7" ry="9" transform="rotate(20 38 42)" />
        <ellipse cx="62" cy="42" rx="7" ry="9" transform="rotate(-20 62 42)" />
      </g>
      <circle cx="40" cy="38" r="2.2" fill="#fff" />
      <circle cx="64" cy="38" r="2.2" fill="#fff" />
    </g>
  ),
  seed: () => (
    <g>
      <Part d="M50 14 C66 26 72 44 70 58 C68 70 58 76 50 76 C42 76 32 70 30 58 C28 44 34 26 50 14 Z" c="brown" t="rotate(-15 50 50)" />
      <path d="M50 22 C44 36 42 52 46 70" fill="none" stroke={PAL.brown[2]} strokeWidth="3" strokeLinecap="round" transform="rotate(-15 50 50)" />
      <ellipse cx="40" cy="38" rx="4" ry="9" fill="#fff" opacity="0.35" transform="rotate(-5 40 38)" />
      <Part d="M8 88 C12 74 28 66 50 66 C72 66 88 74 92 88 Z" c="brown" />
      <g fill={PAL.brown[2]}>
        <circle cx="26" cy="80" r="2.2" />
        <circle cx="46" cy="76" r="2.2" />
        <circle cx="66" cy="81" r="2.2" />
        <circle cx="78" cy="78" r="1.8" />
      </g>
    </g>
  ),
  "tap-water": () => (
    <g>
      <Box x={6} y={20} w={10} h={32} r={3} c="grey" />
      <Box x={12} y={28} w={36} h={14} r={4} c="grey" />
      <Part d="M40 28 L54 28 C66 28 72 36 72 46 L72 54 L58 54 L58 46 C58 43 56 42 54 42 L40 42 Z" c="grey" />
      <Box x={33} y={18} w={8} h={12} r={2} c="grey" />
      <Box x={24} y={12} w={26} h={8} r={4} c="red" />
      <Box x={57} y={53} w={16} h={5} r={2} c="grey" />
      <Part d="M59 58 L71 58 C71 68 72 76 73 82 L57 82 C58 76 59 68 59 58 Z" c="blue" />
      <Oval cx={65} cy={84} rx={20} ry={5} c="blue" />
      <Circle cx={44} cy={74} r={3.5} c="blue" />
      <Circle cx={86} cy={72} r={3} c="blue" />
    </g>
  ),
  "rub-hands": () => (
    <g>
      <g transform="translate(-14 -2) rotate(10 50 88)">
        <Hand />
      </g>
      <g transform="translate(114 -2) scale(-1 1) rotate(10 50 88)">
        <Hand />
      </g>
      <g fill="#fff">
        <circle cx="50" cy="46" r="6" />
        <circle cx="46" cy="56" r="5" />
        <circle cx="55" cy="57" r="5.5" />
        <circle cx="50" cy="66" r="4.5" />
      </g>
      <Circle cx={16} cy={24} r={8} c="glass" />
      <Circle cx={84} cy={20} r={7} c="glass" />
      <Circle cx={50} cy={10} r={5} c="glass" />
      <Shine x={13} y={21} r={2.6} />
      <Shine x={82} y={18} r={2.4} />
    </g>
  ),
  fairy: () => (
    <g>
      <Part d="M48 52 C34 30 14 26 10 34 C6 44 24 58 46 58 Z" c="teal" o={0.85} />
      <Part d="M52 52 C66 30 86 26 90 34 C94 44 76 58 54 58 Z" c="teal" o={0.85} />
      <Part d="M46 60 C34 62 22 66 18 70 C22 76 36 72 46 64 Z" c="teal" o={0.85} />
      <Part d="M54 60 C66 62 78 66 82 70 C78 76 64 72 54 64 Z" c="teal" o={0.85} />
      <Part d="M30 88 C32 72 38 54 44 48 L56 48 C62 54 68 72 70 88 Q50 92 30 88 Z" c="pink" />
      <Tube x1={68} y1={66} x2={82} y2={30} w={3} c="brown" />
      <Part d={softStarD(83, 25, 10, 5)} c="yellow" />
      <Circle cx={66} cy={66} r={5} c="skin" />
      <Circle cx={50} cy={22} r={8} c="yellow" />
      <Circle cx={50} cy={36} r={13} c="skin" />
      <Part d="M37 35 C37 26 43 22 50 22 C57 22 63 26 63 35 C57 30 43 30 37 35 Z" c="yellow" />
      <Eyes x={50} y={38} gap={10} s={0.7} />
    </g>
  ),
  prince: () => (
    <g>
      <Part d="M22 88 C22 70 30 56 50 56 C70 56 78 70 78 88 Z" c="red" />
      <Part d="M32 88 C32 72 38 60 50 60 C62 60 68 72 68 88 Z" c="blue" />
      <rect x="32" y="74" width="36" height="5" rx="2.5" fill={PAL.yellow[0]} />
      <circle cx="50" cy="66" r="2.2" fill={PAL.yellow[0]} />
      <Circle cx={50} cy={40} r={17} c="skin" />
      <Part d="M33 40 C31 26 40 20 50 20 C60 20 69 26 67 40 C64 32 58 30 54 32 C48 28 38 32 33 40 Z" c="yellow" />
      <Part d="M38 26 L37 15 L44 20 L50 12 L56 20 L63 15 L62 26 C56 23 44 23 38 26 Z" c="yellow" />
      <circle cx="50" cy="20" r="2.2" fill={PAL.blue[0]} />
      <Eyes x={50} y={43} gap={12} s={0.7} />
    </g>
  ),
  bag: () => (
    <g>
      <Part d="M30 42 C30 12 70 12 70 42 L62 42 C62 22 38 22 38 42 Z" c="brown" />
      <Part d="M18 38 L82 38 C86 38 88 40 88 44 L90 82 C90 86 87 88 83 88 L17 88 C13 88 10 86 10 82 L12 44 C12 40 14 38 18 38 Z" c="purple" />
      <Part d="M14 40 C14 38 16 38 18 38 L82 38 C84 38 86 38 86 40 L86 54 C72 64 28 64 14 54 Z" c="purple" />
      <path d="M14 54 C28 64 72 64 86 54" fill="none" stroke={PAL.purple[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Box x={44} y={56} w={12} h={10} r={3} c="yellow" />
      <rect x="20" y="70" width="60" height="4" rx="2" fill={PAL.purple[1]} />
    </g>
  ),
  bike: () => (
    <g>
      <Part d={ringD(26, 68, 18, 12.5)} c="black" />
      <Part d={ringD(74, 68, 18, 12.5)} c="black" />
      <Tube x1={26} y1={68} x2={40} y2={42} w={5} c="blue" />
      <Tube x1={26} y1={68} x2={48} y2={68} w={5} c="blue" />
      <Tube x1={40} y1={42} x2={48} y2={68} w={5} c="blue" />
      <Tube x1={40} y1={42} x2={66} y2={42} w={5} c="blue" />
      <Tube x1={66} y1={42} x2={48} y2={68} w={5} c="blue" />
      <Tube x1={64} y1={34} x2={74} y2={68} w={5} c="blue" />
      <Box x={32} y={33} w={16} h={6} r={3} c="black" />
      <Tube x1={58} y1={32} x2={70} y2={32} w={5} c="black" />
      <circle cx="26" cy="68" r="3" fill="#c6cbd6" />
      <circle cx="74" cy="68" r="3" fill="#c6cbd6" />
      <circle cx="48" cy="68" r="4" fill={PAL.black[0]} />
    </g>
  ),
  cone: () => (
    <g>
      <Part d="M28 40 L46 86 C48 90 52 90 54 86 L72 40 Z" c="orange" />
      <path d="M34 50 L58 80 M40 42 L64 64 M54 42 L68 52 M66 50 L42 80 M60 42 L36 64 M46 42 L32 52" stroke={PAL.orange[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Part d="M26 42 C24 36 28 32 32 32 L68 32 C72 32 76 36 74 42 C72 46 28 46 26 42 Z" c="orange" />
      <Part d="M30 34 C28 20 38 10 50 10 C62 10 72 20 70 34 C66 38 62 34 58 37 C54 40 46 40 42 37 C38 34 34 38 30 34 Z" c="brown" />
      <Shine x={40} y={20} r={4} />
    </g>
  ),
  cup: () => (
    <g>
      <Oval cx={48} cy={83} rx={40} ry={7} c="white" />
      <Part d={ringD(78, 52, 12, 6)} c="teal" />
      <Part d="M16 38 L80 38 C80 62 68 80 48 80 C28 80 16 62 16 38 Z" c="teal" />
      <ellipse cx="48" cy="38" rx="32" ry="5" fill={PAL.brown[0]} />
      <rect x="22" y="50" width="52" height="4" rx="2" fill={PAL.white[0]} opacity="0.8" />
      <g fill="none" stroke={PAL.grey[2]} strokeWidth="3" strokeLinecap="round">
        <path d="M40 28 C36 22 44 18 40 10" />
        <path d="M54 28 C50 22 58 18 54 10" />
      </g>
    </g>
  ),
  jam: () => (
    <g>
      <Box x={22} y={30} w={56} h={58} r={14} c="glass" />
      <Box x={26} y={38} w={48} h={46} r={11} c="red" />
      <Box x={24} y={14} w={52} h={16} r={5} c="yellow" />
      <g fill={PAL.yellow[2]}>
        <rect x="32" y="16" width="3" height="12" rx="1.5" />
        <rect x="42" y="16" width="3" height="12" rx="1.5" />
        <rect x="52" y="16" width="3" height="12" rx="1.5" />
        <rect x="62" y="16" width="3" height="12" rx="1.5" />
      </g>
      <Box x={30} y={50} w={40} h={26} r={6} c="white" />
      <Part d="M50 72 C42 68 40 58 45 56 C47 55 49 56 50 57 C51 56 53 55 55 56 C60 58 58 68 50 72 Z" c="red" />
      <Part d="M45 56 C46 51 49 51 50 54 C51 51 54 51 55 56 C53 55 47 55 45 56 Z" c="green" />
      <Shine x={31} y={44} r={4} />
    </g>
  ),
  peas: () => (
    <g>
      <Part d="M8 74 C20 42 70 30 92 42 C80 48 30 60 8 74 Z" c="green" />
      <Circle cx={23} cy={64} r={10} c="lime" />
      <Circle cx={41} cy={58} r={10.5} c="lime" />
      <Circle cx={59} cy={52} r={10.5} c="lime" />
      <Circle cx={76} cy={47} r={9.5} c="lime" />
      <Shine x={20} y={60} r={3} />
      <Shine x={38} y={54} r={3.2} />
      <Shine x={56} y={48} r={3.2} />
      <Shine x={73} y={43} r={3} />
      <Part d="M8 74 C30 78 72 62 92 42 C90 64 66 84 38 86 C22 87 11 81 8 74 Z" c="green" />
      <path d="M92 42 C95 34 92 28 86 27" fill="none" stroke={PAL.green[2]} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
  starfish: () => (
    <g>
      <Part d={softStarD(50, 52, 46, 20)} c="orange" />
      <g fill={PAL.orange[1]}>
        <circle cx="50" cy="22" r="2.6" />
        <circle cx="50" cy="32" r="2.4" />
        <circle cx="22" cy="44" r="2.6" />
        <circle cx="78" cy="44" r="2.6" />
        <circle cx="32" cy="76" r="2.6" />
        <circle cx="68" cy="76" r="2.6" />
      </g>
      <Eyes x={50} y={52} gap={12} s={0.8} />
    </g>
  ),
};
