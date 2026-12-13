import type { FC } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** A rounded bar from point a to point b. Used for legs, sticks and chopsticks. */
function Seg({ a, b, w, c }: { a: [number, number]; b: [number, number]; w: number; c: Tone }) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const deg = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return <Box x={a[0] - w / 2} y={a[1] - w / 2} w={len + w} h={w} r={w / 2} c={c} t={`rotate(${deg} ${a[0]} ${a[1]})`} />;
}

/** A star with soft round tips. */
function starPath(cx: number, cy: number, R: number, r: number) {
  const pts: [number, number][] = [];
  for (let i = 0; i < 10; i++) {
    const ang = (-90 + i * 36) * (Math.PI / 180);
    const rad = i % 2 === 0 ? R : r;
    pts.push([cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)]);
  }
  const lerp = (p: [number, number], q: [number, number], k: number) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  let d = "";
  for (let i = 0; i < 10; i += 2) {
    const p = pts[i];
    const prev = pts[(i + 9) % 10];
    const next = pts[i + 1];
    const s = lerp(p, prev, 0.18);
    const e = lerp(p, next, 0.18);
    d += `${i === 0 ? "M" : "L"}${s[0].toFixed(1)} ${s[1].toFixed(1)} Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)} `;
    d += `L${next[0].toFixed(1)} ${next[1].toFixed(1)} `;
  }
  return d + "Z";
}
const STAR = starPath(50, 52, 42, 20);

/** A fluffy wool cloud around an oval. */
function fluffPath(cx: number, cy: number, rx: number, ry: number, n: number, bump: number) {
  const p = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} `;
  for (let i = 1; i <= n; i++) {
    const q = p[i % n];
    d += `A${bump} ${bump} 0 1 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)} `;
  }
  return d + "Z";
}
const WOOL = fluffPath(58, 55, 25, 14, 13, 6);

/** The apple-style leaf, placed by a transform. */
const LEAF = "M54 18 C60 6 76 5 80 9 C74 20 62 23 54 18 Z";

/** One rainbow band (half ring) around (50, 76). */
function band(R: number, r: number) {
  return `M${50 - R} 76 A${R} ${R} 0 0 1 ${50 + R} 76 L${50 + r} 76 A${r} ${r} 0 0 0 ${50 - r} 76 Z`;
}

const MIRROR = "translate(100 0) scale(-1 1)";

export const DRAWINGS: Record<string, FC> = {
  mango: () => (
    <g>
      <Box x={55} y={14} w={6} h={14} r={3} c="brown" t="rotate(20 58 20)" />
      <Part d={LEAF} c="green" t="translate(6 6)" />
      <Part d="M60 26 C80 26 92 44 86 62 C80 80 60 88 40 86 C20 84 8 72 12 60 C15 52 24 52 34 50 C46 48 48 26 60 26 Z" c="yellow" />
      <Part d="M60 26 C80 26 92 44 86 62 C84 68 80 62 76 56 C70 46 62 38 56 27 Z" c="red" o={0.6} />
      <Shine x={30} y={62} />
    </g>
  ),
  milk: () => (
    <g>
      <Box x={38} y={8} w={24} h={10} r={2} c="white" />
      <Part d="M26 42 L38 16 L62 16 L74 42 Z" c="blue" />
      <Box x={26} y={38} w={48} h={50} r={5} c="white" />
      <rect x="32" y="50" width="36" height="28" rx="5" fill={PAL.blue[0]} />
      <path d="M50 54 C55 61 58 64 58 68 C58 72.5 54.5 75 50 75 C45.5 75 42 72.5 42 68 C42 64 45 61 50 54 Z" fill="#fff" />
    </g>
  ),
  mushroom: () => (
    <g>
      <Part d="M40 54 C38 68 35 80 38 87 Q50 91 62 87 C65 80 62 68 60 54 Z" c="white" />
      <Part d="M8 58 C8 28 30 12 50 12 C70 12 92 28 92 58 C92 66 8 66 8 58 Z" c="red" />
      <g fill="#fff">
        <circle cx="31" cy="33" r="6.5" />
        <circle cx="54" cy="24" r="7" />
        <circle cx="73" cy="40" r="6" />
        <circle cx="48" cy="48" r="5" />
        <circle cx="19" cy="52" r="4" />
      </g>
    </g>
  ),
  mermaid: () => (
    <g>
      <Part d="M28 44 C22 16 34 6 48 6 C62 6 74 16 68 44 C62 48 58 40 58 32 L38 32 C38 40 34 48 28 44 Z" c="orange" />
      <Part d="M62 74 C70 62 84 62 90 66 C84 72 82 80 88 88 C78 90 68 86 62 80 Z" c="teal" />
      <Part d="M34 52 C32 66 40 80 56 84 C62 85 66 82 66 78 C62 70 62 62 60 52 Z" c="teal" />
      <path d="M40 62 q4 3 8 0 q4 3 8 0 M44 72 q4 3 8 0 q4 3 8 0" fill="none" stroke={PAL.teal[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Part d="M35 54 C33 42 38 35 48 35 C58 35 63 42 61 54 Z" c="skin" />
      <Box x={36} y={39} w={24} h={8} r={4} c="purple" />
      <Circle cx={48} cy={22} r={13} c="skin" />
      <Part d="M35 21 C35 11 43 8 48 8 C55 8 62 11 61 21 C54 16 43 16 35 21 Z" c="orange" />
      <Eyes x={48} y={24} gap={10} s={0.7} />
    </g>
  ),
  nose: () => (
    <g>
      <Part d="M50 10 C43 10 42 30 39 48 C28 54 22 68 30 78 C36 86 44 82 50 84 C56 82 64 86 70 78 C78 68 72 54 61 48 C58 30 57 10 50 10 Z" c="skin" />
      <path d="M33 62 C30 68 32 74 36 76" fill="none" stroke={PAL.skin[2]} strokeWidth="3" strokeLinecap="round" />
      <path d="M67 62 C70 68 68 74 64 76" fill="none" stroke={PAL.skin[2]} strokeWidth="3" strokeLinecap="round" />
      <g fill={INK} opacity="0.75">
        <ellipse cx="42" cy="75" rx="5" ry="3" transform="rotate(20 42 75)" />
        <ellipse cx="58" cy="75" rx="5" ry="3" transform="rotate(-20 58 75)" />
      </g>
    </g>
  ),
  notebook: () => (
    <g>
      <Box x={30} y={12} w={54} h={76} r={5} c="white" />
      <Box x={22} y={9} w={56} h={78} r={6} c="purple" />
      <rect x="36" y="24" width="32" height="16" rx="3" fill="#fff" />
      <path d="M41 30 L63 30 M41 35 L57 35" stroke={PAL.grey[2]} strokeWidth="2.5" strokeLinecap="round" />
      <g fill={PAL.grey[2]}>
        {[18, 29, 40, 51, 62, 73].map((y) => (
          <rect key={y} x="15" y={y} width="14" height="5" rx="2.5" />
        ))}
      </g>
    </g>
  ),
  newspaper: () => (
    <g>
      <Box x={22} y={10} w={64} h={70} r={4} c="grey" t="rotate(6 54 45)" />
      <Box x={12} y={16} w={66} h={70} r={4} c="white" />
      <path d="M20 27 L70 27" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <rect x="20" y="37" width="24" height="20" rx="2" fill={PAL.blue[1]} />
      <path d="M50 40 L70 40 M50 47 L70 47 M50 54 L66 54 M20 65 L70 65 M20 72 L70 72 M20 79 L58 79" stroke={PAL.grey[2]} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  noodles: () => (
    <g>
      <Seg a={[54, 50]} b={[80, 8]} w={5} c="brown" />
      <Seg a={[62, 52]} b={[90, 14]} w={5} c="brown" />
      <Part d="M16 56 C20 36 40 32 50 38 C60 32 80 36 84 56 Z" c="yellow" />
      <path d="M24 50 q4 -6 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 M32 42 q4 -6 8 0 t8 0 t8 0 t8 0" fill="none" stroke={PAL.yellow[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Box x={36} y={80} w={28} h={8} r={3} c="red" />
      <Part d="M8 54 L92 54 C92 74 74 86 50 86 C26 86 8 74 8 54 Z" c="red" />
      <path d="M18 64 L82 64" stroke={PAL.red[1]} strokeWidth="3" strokeLinecap="round" strokeDasharray="6 6" />
    </g>
  ),
  octopus: () => {
    const legs = (
      <g>
        <Part d="M26 50 C14 60 8 72 12 82 C14 87 21 86 20 81 C19 72 26 64 34 56 Z" c="purple" />
        <Part d="M36 54 C30 66 28 78 32 86 C35 89 40 87 39 82 C37 74 40 64 46 58 Z" c="purple" />
      </g>
    );
    return (
      <g>
        {legs}
        <g transform={MIRROR}>{legs}</g>
        <Part d="M44 56 C44 68 44 78 48 86 Q50 88 52 86 C56 78 56 68 56 56 Z" c="purple" />
        <Part d="M20 48 C18 22 32 8 50 8 C68 8 82 22 80 48 C80 62 20 62 20 48 Z" c="purple" />
        <g fill={PAL.purple[1]}>
          <circle cx="34" cy="22" r="3.5" />
          <circle cx="64" cy="18" r="2.5" />
          <circle cx="70" cy="30" r="3" />
        </g>
        <Eyes x={50} y={40} gap={20} />
      </g>
    );
  },
  owl: () => (
    <g>
      <Part d="M26 32 L22 8 L42 18 Z M74 32 L78 8 L58 18 Z" c="brown" />
      <Part d="M22 50 C20 26 34 14 50 14 C66 14 80 26 78 50 C78 72 68 88 50 88 C32 88 22 72 22 50 Z" c="brown" />
      <Part d="M35 62 C35 52 42 48 50 48 C58 48 65 52 65 62 C65 76 58 85 50 85 C42 85 35 76 35 62 Z" c="tan" />
      <path d="M43 60 l3 3 l3 -3 M51 60 l3 3 l3 -3 M47 70 l3 3 l3 -3" fill="none" stroke={PAL.tan[2]} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <Part d="M22 48 C12 58 14 76 28 82 C30 68 30 58 22 48 Z" c="brown" />
      <Part d="M78 48 C88 58 86 76 72 82 C70 68 70 58 78 48 Z" c="brown" />
      <circle cx="38" cy="34" r="11" fill="#fff" />
      <circle cx="62" cy="34" r="11" fill="#fff" />
      <Eyes x={50} y={35} gap={24} s={1.1} />
      <path d="M46 42 L54 42 L50 49 Z" fill={PAL.orange[2]} />
    </g>
  ),
  orange: () => (
    <g>
      <Box x={47} y={14} w={6} h={14} r={3} c="brown" />
      <Part d={LEAF} c="green" t="translate(-2 6)" />
      <Circle cx={50} cy={57} r={31} c="orange" />
      <g fill={PAL.orange[2]} opacity="0.5">
        <circle cx="60" cy="50" r="1.5" />
        <circle cx="68" cy="62" r="1.5" />
        <circle cx="52" cy="70" r="1.5" />
        <circle cx="40" cy="62" r="1.5" />
        <circle cx="64" cy="76" r="1.5" />
      </g>
      <Shine x={36} y={44} />
    </g>
  ),
  ostrich: () => (
    <g>
      <Seg a={[46, 60]} b={[42, 84]} w={5} c="skin" />
      <Seg a={[58, 60]} b={[62, 84]} w={5} c="skin" />
      <Box x={34} y={83} w={12} h={5} r={2.5} c="skin" />
      <Box x={58} y={83} w={12} h={5} r={2.5} c="skin" />
      <Part d="M78 44 C86 34 94 40 92 50 C88 54 82 52 78 50 Z" c="white" />
      <Part d="M22 52 C22 36 40 30 58 34 C70 36 80 42 84 52 C80 64 64 68 48 66 C32 66 22 62 22 52 Z" c="black" />
      <path d="M44 46 C52 42 62 44 68 50" fill="none" stroke={PAL.black[1]} strokeWidth="3" strokeLinecap="round" />
      <Part d="M25 48 C23 36 23 24 25 14 L33 14 C32 24 32 36 37 46 Z" c="skin" />
      <Oval cx={30} cy={13} rx={9} ry={7} c="skin" />
      <path d="M37 10 L47 13.5 L37 17 Z" fill={PAL.orange[2]} />
      <ellipse cx="30" cy="11" rx="2.4" ry="3" fill={INK} />
    </g>
  ),
  onion: () => (
    <g>
      <path d="M45 82 L42 88 M50 83 L50 89 M55 82 L58 88" stroke={PAL.tan[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Part d="M50 8 C54 26 84 36 84 60 C84 76 68 84 50 84 C32 84 16 76 16 60 C16 36 46 26 50 8 Z" c="purple" />
      <path d="M40 34 C28 48 28 70 40 82 M60 34 C72 48 72 70 60 82 M50 30 L50 82" fill="none" stroke={PAL.purple[1]} strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      <Part d="M47 16 C48 10 49 6 50 4 C51 6 52 10 53 16 Z" c="tan" />
      <Shine x={30} y={56} r={5} />
    </g>
  ),
  otter: () => (
    // An otter floating on its back in the water, holding a shell on its tummy.
    <g>
      <Oval cx={80} cy={50} rx={5} ry={8} c="brown" t="rotate(25 80 50)" />
      <Oval cx={70} cy={50} rx={5} ry={8} c="brown" t="rotate(10 70 50)" />
      <Oval cx={54} cy={64} rx={34} ry={12} c="brown" />
      <Oval cx={54} cy={59} rx={22} ry={6} c="tan" />
      <Circle cx={13} cy={42} r={4.5} c="brown" />
      <Circle cx={32} cy={39} r={4.5} c="brown" />
      <Circle cx={22} cy={50} r={14} c="brown" />
      <Oval cx={22} cy={56} rx={9} ry={6.5} c="tan" />
      <ellipse cx="22" cy="53" rx="3.2" ry="2.3" fill={INK} />
      <path d="M14 56 L6 54 M14 59 L7 61 M30 56 L38 54 M30 59 L37 61" stroke={PAL.brown[2]} strokeWidth="1.6" strokeLinecap="round" />
      <Eyes x={22} y={46} gap={11} s={0.7} />
      <Part d="M44 54 C46 44 58 44 60 54 Z" c="pink" />
      <path d="M48 53 L50 47 M52 53 L52 46 M56 53 L54 47" stroke={PAL.pink[2]} strokeWidth="1.5" strokeLinecap="round" />
      <Circle cx={43} cy={55} r={4} c="brown" />
      <Circle cx={61} cy={55} r={4} c="brown" />
      <Part d="M6 70 C12 66 18 66 24 70 C30 74 36 74 42 70 C48 66 54 66 60 70 C66 74 72 74 78 70 C82 67 86 66 90 68 L90 84 Q48 90 6 84 Z" c="blue" />
      <path d="M16 78 C20 76 24 76 28 78 M52 80 C56 78 60 78 64 80" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
    </g>
  ),
  penguin: () => (
    <g>
      <Oval cx={40} cy={86} rx={9} ry={4} c="orange" />
      <Oval cx={60} cy={86} rx={9} ry={4} c="orange" />
      <Part d="M27 42 C17 52 15 66 19 72 C25 66 28 56 31 48 Z" c="black" />
      <Part d="M73 42 C83 52 85 66 81 72 C75 66 72 56 69 48 Z" c="black" />
      <Part d="M50 8 C66 8 74 24 74 44 C74 66 72 86 50 86 C28 86 26 66 26 44 C26 24 34 8 50 8 Z" c="black" />
      <Part d="M50 40 C62 40 66 50 66 60 C66 76 62 84 50 84 C38 84 34 76 34 60 C34 50 38 40 50 40 Z" c="white" />
      <circle cx="43" cy="30" r="8" fill="#fff" />
      <circle cx="57" cy="30" r="8" fill="#fff" />
      <rect x="40" y="30" width="20" height="14" fill="#fff" />
      <Eyes x={50} y={30} gap={13} s={0.8} />
      <path d="M45 37 L55 37 L50 44 Z" fill={PAL.orange[2]} />
    </g>
  ),
  pig: () => (
    <g>
      {[30, 43, 64, 77].map((x) => (
        <Box key={x} x={x - 5} y={66} w={10} h={22} r={5} c="pink" />
      ))}
      <path d="M86 54 c6 -2 8 -8 3 -10 c-4 -1 -5 5 0 5" fill="none" stroke={PAL.pink[2]} strokeWidth="3" strokeLinecap="round" />
      <Oval cx={56} cy={58} rx={32} ry={22} c="pink" />
      <Part d="M15 34 L14 16 L28 25 Z M45 34 L46 16 L32 25 Z" c="pink" />
      <Circle cx={30} cy={44} r={19} c="pink" />
      <Oval cx={30} cy={53} rx={9} ry={6.5} c="pink" />
      <ellipse cx="27" cy="53" rx="1.8" ry="2.6" fill={PAL.pink[2]} />
      <ellipse cx="33" cy="53" rx="1.8" ry="2.6" fill={PAL.pink[2]} />
      <Eyes x={30} y={40} gap={14} s={0.8} />
    </g>
  ),
  pumpkin: () => (
    <g>
      <Box x={46} y={12} w={8} h={18} r={3} c="brown" t="rotate(8 50 20)" />
      <Part d="M48 24 C40 12 26 12 22 16 C28 26 40 30 48 24 Z" c="green" />
      <Oval cx={30} cy={59} rx={21} ry={27} c="orange" />
      <Oval cx={70} cy={59} rx={21} ry={27} c="orange" />
      <Oval cx={50} cy={58} rx={20} ry={30} c="orange" />
      <path d="M58 20 c6 -6 12 -2 8 2" fill="none" stroke={PAL.green[2]} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  pizza: () => (
    <g>
      <Part d="M14 26 L86 26 L54 86 Q50 92 46 86 Z" c="yellow" />
      <Part d="M10 24 C10 14 22 10 50 10 C78 10 90 14 90 24 C90 32 10 32 10 24 Z" c="orange" />
      <Circle cx={36} cy={42} r={7} c="red" />
      <Circle cx={63} cy={42} r={7} c="red" />
      <Circle cx={50} cy={63} r={6} c="red" />
      <g fill={PAL.green[0]}>
        <rect x="47" y="37" width="6" height="3" rx="1.5" transform="rotate(30 50 38)" />
        <rect x="38" y="56" width="6" height="3" rx="1.5" transform="rotate(-20 41 57)" />
        <rect x="58" y="56" width="6" height="3" rx="1.5" transform="rotate(40 61 57)" />
      </g>
    </g>
  ),
  pineapple: () => (
    <g>
      <Part d="M48 38 C36 32 28 22 26 12 C38 16 46 24 52 34 Z" c="green" />
      <Part d="M52 38 C64 32 72 22 74 12 C62 16 54 24 48 34 Z" c="green" />
      <Part d="M50 36 C44 24 44 14 50 4 C56 14 56 24 50 36 Z" c="green" />
      <Oval cx={50} cy={61} rx={25} ry={27} c="yellow" />
      <g fill={PAL.orange[2]} opacity="0.7">
        {[
          [42, 44], [58, 44], [34, 56], [50, 56], [66, 56], [42, 68], [58, 68], [34, 78], [50, 80], [66, 78],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x - 3} ${y} L${x} ${y + 3} L${x + 3} ${y} L${x} ${y - 3} Z`} />
        ))}
      </g>
      <path d="M32 50 L68 80 M68 50 L32 80 M40 42 L72 68 M60 42 L28 68" stroke={PAL.yellow[2]} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    </g>
  ),
  parrot: () => (
    <g>
      <Part d="M52 60 C60 70 68 78 76 88 L66 88 C58 80 52 72 46 64 Z" c="blue" />
      <Part d="M30 42 C30 26 40 16 50 16 C62 16 66 30 64 44 C62 60 56 74 44 76 C34 76 30 60 30 42 Z" c="red" />
      <Part d="M46 40 C58 38 66 48 62 62 C58 70 50 72 46 68 C44 58 42 48 46 40 Z" c="blue" />
      <path d="M47 48 C54 46 60 50 62 56" fill="none" stroke={PAL.yellow[0]} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="40" cy="30" rx="7" ry="6" fill="#fff" />
      <ellipse cx="40" cy="29.5" rx="2.6" ry="3.2" fill={INK} />
      <Part d="M33 26 C22 24 18 34 22 42 C24 38 27 36 33 36 Z" c="grey" />
      <Box x={10} y={78} w={80} h={9} r={4.5} c="brown" />
      <Oval cx={42} cy={78} rx={4} ry={3} c="grey" />
      <Oval cx={51} cy={78} rx={4} ry={3} c="grey" />
    </g>
  ),
  pencil: () => (
    <g transform="rotate(-40 50 50)">
      <Part d="M8 50 L27 39 L27 61 Z" c="tan" />
      <path d="M8 50 L15 46 L15 54 Z" fill={INK} />
      <Box x={26} y={39} w={50} h={22} r={2} c="yellow" />
      <path d="M28 46.5 L74 46.5 M28 53.5 L74 53.5" stroke={PAL.yellow[2]} strokeWidth="2" />
      <Box x={74} y={38} w={9} h={24} r={2} c="grey" />
      <Box x={80} y={39} w={13} h={22} r={6} c="pink" />
    </g>
  ),
  panda: () => (
    <g>
      <Part d="M28 88 C22 68 30 54 50 54 C70 54 78 68 72 88 Q50 93 28 88 Z" c="white" />
      <Oval cx={34} cy={82} rx={11} ry={7} c="black" />
      <Oval cx={66} cy={82} rx={11} ry={7} c="black" />
      <Part d="M25 68 C25 58 36 53 50 54 C64 53 75 58 75 68 C75 76 69 79 65 77 C63 70 58 64 50 64 C42 64 37 70 35 77 C31 79 25 76 25 68 Z" c="black" />
      <Circle cx={30} cy={18} r={8} c="black" />
      <Circle cx={70} cy={18} r={8} c="black" />
      <Part d="M27 36 C27 20 38 14 50 14 C62 14 73 20 73 36 C73 52 62 58 50 58 C38 58 27 52 27 36 Z" c="white" />
      <Oval cx={41} cy={36} rx={6} ry={8} c="black" t="rotate(25 41 36)" />
      <Oval cx={59} cy={36} rx={6} ry={8} c="black" t="rotate(-25 59 36)" />
      <circle cx="42" cy="34.5" r="2.4" fill="#fff" />
      <circle cx="58" cy="34.5" r="2.4" fill="#fff" />
      <ellipse cx="50" cy="45" rx="3.5" ry="2.5" fill={INK} />
    </g>
  ),
  pigeon: () => (
    <g>
      <Box x={42} y={74} w={4} h={13} r={2} c="pink" />
      <Box x={54} y={74} w={4} h={13} r={2} c="pink" />
      <Box x={38} y={84} w={10} h={4} r={2} c="pink" />
      <Box x={50} y={84} w={10} h={4} r={2} c="pink" />
      <Part d="M62 56 L90 64 L88 74 L58 68 Z" c="grey" />
      <Part d="M22 46 C22 34 34 32 44 38 C56 44 72 50 70 62 C68 74 56 80 44 78 C30 76 22 62 22 46 Z" c="grey" />
      <path d="M40 50 C50 48 64 54 66 64 C58 68 46 64 40 50 Z" fill={PAL.grey[2]} />
      <path d="M48 56 L56 58 M50 61 L60 63" stroke={PAL.black[1]} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 40 C24 48 34 50 40 44 C34 46 26 44 20 40 Z" fill={PAL.teal[0]} opacity="0.8" />
      <Circle cx={27} cy={28} r={12} c="grey" />
      <path d="M16 26 L7 29 L16 32 Z" fill={PAL.black[1]} />
      <ellipse cx="25" cy="26" rx="2.6" ry="3.2" fill={INK} />
    </g>
  ),
  queen: () => (
    <g>
      <Part d="M30 44 C24 22 36 14 50 14 C64 14 76 22 70 44 C68 52 62 50 60 46 L40 46 C38 50 32 52 30 44 Z" c="brown" />
      <Part d="M28 88 C28 70 36 52 42 46 L58 46 C64 52 72 70 72 88 Q50 92 28 88 Z" c="purple" />
      <Circle cx={39} cy={51} r={6.5} c="purple" />
      <Circle cx={61} cy={51} r={6.5} c="purple" />
      <rect x="40" y="62" width="20" height="4" rx="2" fill={PAL.yellow[0]} />
      <Circle cx={50} cy={32} r={13} c="skin" />
      <Part d="M37 30 C38 22 44 19 50 19 C56 19 62 22 63 30 C56 26 44 26 37 30 Z" c="brown" />
      <Part d="M36 22 L35 6 L43 13 L50 3 L57 13 L65 6 L64 22 Z" c="yellow" />
      <circle cx="50" cy="15" r="2.6" fill={PAL.red[0]} />
      <Eyes x={50} y={34} gap={10} s={0.7} />
    </g>
  ),
  "question-mark": () => (
    <g>
      <Part d="M25 34 C25 17 37 7 51 7 C66 7 77 17 77 31 C77 43 68 49 62 54 C59 56 59 58 59 62 Q50 67 41 62 L41 55 C41 45 49 41 55 36 C59 33 61 31 61 28 C61 23 56 20 51 20 C45 20 41 24 41 31 Q33 38 25 34 Z" c="purple" />
      <Circle cx={50} cy={79} r={9} c="purple" />
    </g>
  ),
  rabbit: () => (
    <g>
      <Part d="M36 34 C28 18 28 4 35 4 C42 4 46 18 46 34 Z" c="white" />
      <Part d="M64 34 C72 18 72 4 65 4 C58 4 54 18 54 34 Z" c="white" />
      <ellipse cx="37" cy="18" rx="3" ry="9" fill={PAL.pink[1]} />
      <ellipse cx="63" cy="18" rx="3" ry="9" fill={PAL.pink[1]} />
      <Part d="M28 88 C22 68 30 54 50 54 C70 54 78 68 72 88 Q50 93 28 88 Z" c="white" />
      <Oval cx={38} cy={86} rx={10} ry={4} c="white" />
      <Oval cx={62} cy={86} rx={10} ry={4} c="white" />
      <Oval cx={50} cy={42} rx={21} ry={17} c="white" />
      <Eyes x={50} y={40} gap={17} s={0.8} />
      <path d="M47 47 L53 47 L50 50.5 Z" fill={PAL.pink[2]} />
    </g>
  ),
  rocket: () => (
    <g>
      <Part d="M40 70 L60 70 C60 79 56 85 50 88 C44 85 40 79 40 70 Z" c="orange" />
      <Part d="M44 70 L56 70 C56 76 54 80 50 82 C46 80 44 76 44 70 Z" c="yellow" />
      <Part d="M35 46 C24 54 22 66 24 76 L37 68 Z" c="red" />
      <Part d="M65 46 C76 54 78 66 76 76 L63 68 Z" c="red" />
      <Part d="M50 6 C64 16 68 34 66 56 L64 72 L36 72 L34 56 C32 34 36 16 50 6 Z" c="white" />
      <Part d="M50 6 C57 11 61 17 63 24 L37 24 C39 17 43 11 50 6 Z" c="red" />
      <Circle cx={50} cy={42} r={9.5} c="grey" />
      <Circle cx={50} cy={42} r={6.5} c="blue" />
      <Shine x={48} y={40} r={3} />
      <Box x={47} y={58} w={6} h={18} r={3} c="red" />
    </g>
  ),
  rainbow: () => (
    <g>
      <Part d={band(44, 37)} c="red" />
      <Part d={band(37, 30)} c="orange" />
      <Part d={band(30, 23)} c="yellow" />
      <Part d={band(23, 16)} c="green" />
      <Part d={band(16, 9)} c="blue" />
      <Part d="M6 86 C2 80 6 72 14 74 C16 66 28 66 30 74 C36 74 38 84 32 87 Q18 89 6 86 Z" c="white" />
      <Part d="M94 86 C98 80 94 72 86 74 C84 66 72 66 70 74 C64 74 62 84 68 87 Q82 89 94 86 Z" c="white" />
    </g>
  ),
  rose: () => (
    <g>
      <Box x={47} y={46} w={6} h={42} r={3} c="green" />
      <Part d="M50 72 C40 62 26 64 22 68 C28 78 42 80 50 72 Z" c="green" />
      <Part d="M50 62 C60 52 74 54 78 58 C72 68 58 70 50 62 Z" c="green" />
      <Part d="M36 28 C36 14 45 8 50 8 C55 8 64 14 64 28 C60 34 40 34 36 28 Z" c="red" />
      <Part d="M26 24 C26 40 36 54 50 54 C64 54 74 40 74 24 C68 28 61 27 58 20 C54 25 46 25 42 20 C39 27 32 28 26 24 Z" c="red" />
      <path d="M44 22 C45 14 56 13 57 20 C57 25 50 27 48 22" fill="none" stroke={PAL.red[2]} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  ring: () => (
    <g>
      <Part d="M50 36 a26 26 0 1 1 0 52 a26 26 0 1 1 0 -52 Z M50 45 a17 17 0 1 0 0 34 a17 17 0 1 0 0 -34 Z" c="yellow" />
      <Box x={43} y={32} w={14} h={8} r={2} c="yellow" />
      <Part d="M36 22 L43 10 L57 10 L64 22 L50 38 Z" c="blue" />
      <path d="M36 22 L64 22 M46 10 L43 22 L50 38 M54 10 L57 22 L50 38" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.6" strokeLinejoin="round" />
      <Shine x={32} y={52} r={5} />
    </g>
  ),
  robot: () => (
    <g>
      <path d="M50 16 L50 9" stroke={PAL.grey[2]} strokeWidth="3" strokeLinecap="round" />
      <Circle cx={50} cy={8} r={4} c="red" />
      <Box x={34} y={72} w={12} h={16} r={4} c="grey" />
      <Box x={54} y={72} w={12} h={16} r={4} c="grey" />
      <Box x={16} y={46} w={10} h={24} r={5} c="grey" />
      <Box x={74} y={46} w={10} h={24} r={5} c="grey" />
      <Box x={28} y={44} w={44} h={30} r={8} c="blue" />
      <g>
        <circle cx="40" cy="58" r="3.5" fill={PAL.red[0]} />
        <circle cx="50" cy="58" r="3.5" fill={PAL.yellow[0]} />
        <circle cx="60" cy="58" r="3.5" fill={PAL.green[0]} />
      </g>
      <Box x={25} y={22} w={6} h={12} r={3} c="grey" />
      <Box x={69} y={22} w={6} h={12} r={3} c="grey" />
      <Box x={30} y={14} w={40} h={28} r={8} c="grey" />
      <rect x="36" y="20" width="28" height="16" rx="5" fill={PAL.glass[2]} />
      <Eyes x={50} y={28} gap={13} s={0.8} />
    </g>
  ),
  rooster: () => (
    <g>
      <Box x={42} y={72} w={4} h={14} r={2} c="orange" />
      <Box x={54} y={72} w={4} h={14} r={2} c="orange" />
      <Box x={37} y={84} w={11} h={4} r={2} c="orange" />
      <Box x={49} y={84} w={11} h={4} r={2} c="orange" />
      <Part d="M60 52 C64 30 78 16 90 20 C84 30 80 44 74 62 Z" c="green" />
      <Part d="M62 58 C72 42 84 38 90 44 C82 50 78 60 72 68 Z" c="navy" />
      <Part d="M22 40 C22 30 32 30 40 38 C50 48 66 46 74 56 C78 70 64 78 48 78 C32 78 24 62 22 40 Z" c="white" />
      <Part d="M40 54 C50 48 62 52 64 62 C58 70 46 68 40 54 Z" c="grey" />
      <Circle cx={28} cy={30} r={11} c="white" />
      <Part d="M19 22 C16 13 23 11 26 17 C26 8 34 7 34 15 C37 9 43 12 40 22 Z" c="red" />
      <Part d="M22 37 C19 44 23 49 28 45 L28 38 Z" c="red" />
      <path d="M18 27 L9 30.5 L18 34 Z" fill={PAL.yellow[2]} />
      <ellipse cx="26" cy="28" rx="2.6" ry="3.2" fill={INK} />
    </g>
  ),
  snake: () => (
    <g>
      <Part d="M8 82 C16 72 28 68 38 74 C48 80 56 80 62 70 C67 62 62 52 64 44 L80 46 C78 56 82 70 72 82 C62 92 46 90 36 86 C28 82 20 84 12 88 Q5 88 8 82 Z" c="green" />
      <g fill={PAL.lime[1]}>
        <circle cx="26" cy="76" r="2.5" />
        <circle cx="46" cy="83" r="2.5" />
        <circle cx="66" cy="80" r="2.5" />
        <circle cx="73" cy="62" r="2.5" />
      </g>
      <path d="M86 38 L93 38 M93 38 L96 35 M93 38 L96 41" fill="none" stroke={PAL.red[2]} strokeWidth="2" strokeLinecap="round" />
      <Oval cx={72} cy={38} rx={15} ry={12} c="green" />
      <Eyes x={72} y={35} gap={12} s={0.75} />
    </g>
  ),
  spider: () => {
    const legs = (
      <g>
        <Seg a={[44, 58]} b={[28, 44]} w={4.5} c="black" />
        <Seg a={[28, 44]} b={[16, 54]} w={4.5} c="black" />
        <Seg a={[44, 62]} b={[24, 56]} w={4.5} c="black" />
        <Seg a={[24, 56]} b={[12, 68]} w={4.5} c="black" />
        <Seg a={[44, 66]} b={[26, 68]} w={4.5} c="black" />
        <Seg a={[26, 68]} b={[16, 82]} w={4.5} c="black" />
        <Seg a={[46, 70]} b={[32, 78]} w={4.5} c="black" />
        <Seg a={[32, 78]} b={[26, 88]} w={4.5} c="black" />
      </g>
    );
    return (
      <g>
        <path d="M50 6 L50 40" stroke={PAL.grey[2]} strokeWidth="2" strokeLinecap="round" />
        {legs}
        <g transform={MIRROR}>{legs}</g>
        <Circle cx={50} cy={66} r={17} c="black" />
        <Circle cx={50} cy={46} r={11} c="black" />
        <circle cx="45" cy="45" r="3.6" fill="#fff" />
        <circle cx="55" cy="45" r="3.6" fill="#fff" />
        <circle cx="45" cy="45.5" r="2" fill={INK} />
        <circle cx="55" cy="45.5" r="2" fill={INK} />
      </g>
    );
  },
  star: () => (
    <g>
      <Part d={STAR} c="yellow" />
      <Shine x={38} y={42} r={5} />
    </g>
  ),
  squirrel: () => (
    <g>
      <Part d="M54 86 C78 90 92 72 88 54 C85 40 92 28 86 16 C80 6 64 4 58 12 C54 18 58 26 64 24 C70 22 74 28 70 38 C64 50 56 62 50 76 Z" c="brown" />
      <path d="M62 78 C76 76 82 64 80 52 C78 40 84 30 78 20 C74 14 66 12 62 16" stroke={PAL.brown[1]} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9" />
      <Part d="M28 88 C22 70 28 52 44 50 C58 50 66 64 62 88 Q46 92 28 88 Z" c="brown" />
      <Part d="M36 86 C34 74 38 62 46 62 C54 62 56 74 54 86 Q46 89 36 86 Z" c="tan" />
      <Part d="M36 26 L42 8 L48 26 Z" c="brown" />
      <Oval cx={38} cy={36} rx={16} ry={14} c="brown" />
      <Oval cx={27} cy={41} rx={7} ry={5.5} c="tan" />
      <ellipse cx="36" cy="33" rx="2.6" ry="3.2" fill={INK} />
      <ellipse cx="21.5" cy="40" rx="2" ry="1.6" fill={INK} />
      <Oval cx={44} cy={66} rx={6} ry={7} c="orange" />
      <Part d="M37 62 C37 54 51 54 51 62 Z" c="brown" />
      <Box x={43} y={51} w={2.5} h={5} r={1} c="brown" />
      <Circle cx={37} cy={68} r={4} c="brown" />
      <Circle cx={51} cy={68} r={4} c="brown" />
    </g>
  ),
  snail: () => (
    <g>
      <path d="M24 52 L19 32 M29 52 L32 32" stroke={PAL.tan[2]} strokeWidth="3" strokeLinecap="round" />
      <Circle cx={19} cy={31} r={4} c="tan" />
      <Circle cx={32} cy={31} r={4} c="tan" />
      <circle cx="19.5" cy="31" r="1.8" fill={INK} />
      <circle cx="32.5" cy="31" r="1.8" fill={INK} />
      <Part d="M10 86 C8 76 14 66 20 60 C20 50 32 46 34 56 L36 68 C46 74 64 76 82 76 C90 78 92 86 84 88 Q46 90 10 86 Z" c="tan" />
      <Circle cx={60} cy={52} r={25} c="orange" />
      <path d="M62 54 C58 57 53 53 55 49 C57 43 67 45 67 53 C67 63 53 65 47 57 C41 47 49 35 61 35 C73 35 81 45 79 57" fill="none" stroke={PAL.orange[2]} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  sock: () => (
    <g>
      <Part d="M34 10 L66 10 L66 50 C66 58 68 62 74 64 C86 68 92 76 88 84 C84 90 72 88 62 84 L44 78 C36 74 32 66 34 56 Z" c="red" />
      <rect x="35" y="32" width="30" height="6" rx="2" fill="#fff" opacity="0.9" />
      <rect x="35" y="44" width="30" height="6" rx="2" fill="#fff" opacity="0.9" />
      <Box x={31} y={6} w={38} h={14} r={5} c="white" />
    </g>
  ),
  sheep: () => (
    <g>
      {[34, 46, 66, 78].map((x) => (
        <Box key={x} x={x - 4.5} y={64} w={9} h={24} r={4.5} c="black" />
      ))}
      <Part d={WOOL} c="white" />
      <Oval cx={26} cy={46} rx={12} ry={15} c="black" />
      <Oval cx={13} cy={40} rx={6} ry={3.5} c="black" t="rotate(-20 13 40)" />
      <Oval cx={39} cy={40} rx={6} ry={3.5} c="black" t="rotate(20 39 40)" />
      <Circle cx={26} cy={33} r={8} c="white" />
      <circle cx="21" cy="45" r="3.2" fill="#fff" />
      <circle cx="31" cy="45" r="3.2" fill="#fff" />
      <circle cx="21" cy="45.5" r="1.8" fill={INK} />
      <circle cx="31" cy="45.5" r="1.8" fill={INK} />
    </g>
  ),
  tiger: () => (
    <g>
      {[32, 45, 66, 79].map((x) => (
        <Box key={x} x={x - 5} y={66} w={10} h={22} r={5} c="orange" />
      ))}
      <Part d="M84 56 C92 50 95 40 91 30 C89 27 86 29 87 33 C89 41 86 47 80 51 Z" c="orange" />
      <Oval cx={58} cy={58} rx={31} ry={20} c="orange" />
      <g fill={INK}>
        <path d="M50 39 L56 39 L52 54 Z" />
        <path d="M62 38 L68 39 L64 56 Z" />
        <path d="M74 41 L80 44 L74 56 Z" />
        <path d="M84 52 L88 56 L80 60 Z" />
      </g>
      <Circle cx={17} cy={29} r={6} c="orange" />
      <Circle cx={43} cy={29} r={6} c="orange" />
      <Circle cx={30} cy={45} r={19} c="orange" />
      <g fill={INK}>
        <path d="M26 27 L30 27 L28 34 Z" />
        <path d="M13 42 L13 48 L19 45 Z" />
        <path d="M47 42 L47 48 L41 45 Z" />
      </g>
      <Oval cx={30} cy={54} rx={10} ry={7} c="white" />
      <path d="M27 50 L33 50 L30 53.5 Z" fill={PAL.pink[2]} />
      <Eyes x={30} y={42} gap={14} s={0.8} />
    </g>
  ),
};
