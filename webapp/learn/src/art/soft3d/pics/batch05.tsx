import type { FC } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** A rounded bar from one point to another (bike frame, scissor handle). */
function Tube({ x1, y1, x2, y2, w, c }: { x1: number; y1: number; x2: number; y2: number; w: number; c: Tone }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return <Box x={x1 - w / 2} y={y1 - w / 2} w={len + w} h={w} r={w / 2} c={c} t={`rotate(${a} ${x1} ${y1})`} />;
}
/** A ring path (outer circle with a hole). */
function ringD(cx: number, cy: number, r: number, ri: number) {
  return `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z M${cx - ri} ${cy} a${ri} ${ri} 0 1 1 ${2 * ri} 0 a${ri} ${ri} 0 1 1 ${-2 * ri} 0 Z`;
}
/** A wheel like the car wheels. */
function Wheel({ x, y, r = 10 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c="black" />
      <circle cx={x} cy={y} r={r * 0.36} fill="#c6cbd6" />
    </g>
  );
}
/** A soft paint splat for colour words. */
function Splat({ c }: { c: Tone }) {
  return (
    <g>
      <Part
        d="M50 14 C62 12 67 21 75 22 C87 24 91 36 85 45 C81 52 90 61 84 72 C78 83 65 80 56 86 C46 92 36 85 28 82 C15 78 12 65 18 57 C22 51 12 41 18 31 C24 21 38 16 50 14 Z"
        c={c}
      />
      <Circle cx={86} cy={84} r={4.5} c={c} />
      <Circle cx={13} cy={20} r={3.5} c={c} />
    </g>
  );
}
/** A raindrop centred at x, top at y. */
function dropD(x: number, y: number) {
  return `M${x} ${y} C${x + 2} ${y + 4} ${x + 6} ${y + 8} ${x + 6} ${y + 12} C${x + 6} ${y + 16} ${x + 3} ${y + 18} ${x} ${y + 18} C${x - 3} ${y + 18} ${x - 6} ${y + 16} ${x - 6} ${y + 12} C${x - 6} ${y + 8} ${x - 2} ${y + 4} ${x} ${y} Z`;
}
const CLOUD =
  "M22 72 C10 72 6 58 16 51 C14 38 28 30 40 36 C44 22 66 18 74 33 C88 32 96 46 88 56 C94 64 88 74 78 72 Z";
/** A bare foot seen from above, big toe on the right. */
function Foot() {
  return (
    <g>
      <Part d="M34 42 C46 40 50 52 48 64 C46 78 44 88 34 88 C24 88 21 78 23 66 C25 54 24 43 34 42 Z" c="skin" />
      <Circle cx={43} cy={33} r={6} c="skin" />
      <Circle cx={34} cy={30} r={4.2} c="skin" />
      <Circle cx={27.5} cy={32.5} r={3.6} c="skin" />
      <Circle cx={23} cy={37} r={3.2} c="skin" />
    </g>
  );
}

export const DRAWINGS: Record<string, FC> = {
  two: () => (
    <g>
      <Part
        d="M27 33 C27 16 41 8 52 8 C66 8 77 18 77 32 C77 44 69 52 59 60 L47 71 L76 71 Q81 71 81 76 L81 82 Q81 87 76 87 L28 87 Q23 87 23 82 L23 77 C23 73 25 70 28 67 L52 46 C58 41 61 37 61 32 C61 26 57 22 51 22 C45 22 42 26 41 32 Q41 36 37 36 L31 36 Q27 36 27 33 Z"
        c="blue"
      />
    </g>
  ),
  three: () => (
    <g>
      <Part
        d="M26 26 C30 14 40 8 51 8 C66 8 76 17 76 29 C76 37 72 43 66 47 C74 51 79 58 79 67 C79 80 67 88 51 88 C38 88 28 82 24 70 Q23 66 27 65 L34 63 Q38 62 39 66 C41 71 45 74 51 74 C58 74 63 70 63 65 C63 59 58 55 50 55 L46 55 Q43 55 43 52 L43 45 Q43 42 46 42 L50 42 C57 42 61 38 61 33 C61 27 57 23 51 23 C46 23 42 26 40 30 Q38 33 35 32 L29 30 Q25 29 26 26 Z"
        c="green"
      />
    </g>
  ),
  big: () => (
    <g>
      <Part d="M20 88 C16 64 28 50 50 50 C72 50 84 64 80 88 Q50 92 20 88 Z" c="grey" />
      <Box x={27} y={72} w={15} h={16} r={7} c="grey" />
      <Box x={58} y={72} w={15} h={16} r={7} c="grey" />
      <Oval cx={25} cy={36} rx={16} ry={20} c="grey" />
      <Oval cx={75} cy={36} rx={16} ry={20} c="grey" />
      <ellipse cx="26" cy="37" rx="9" ry="12" fill={PAL.pink[0]} />
      <ellipse cx="74" cy="37" rx="9" ry="12" fill={PAL.pink[0]} />
      <Circle cx={50} cy={34} r={21} c="grey" />
      <Part d="M43 42 C43 58 41 68 44 78 Q50 84 56 78 C59 68 57 58 57 42 Z" c="grey" />
      <Eyes x={50} y={31} gap={20} />
    </g>
  ),
  little: () => (
    <g transform="translate(-12.5 -22) scale(1.25)">
      <path d="M64 82 C76 84 84 76 80 68 C78 64 74 66 76 70" fill="none" stroke={PAL.pink[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Part d="M36 87 C32 74 38 64 50 64 C62 64 68 74 64 87 Q50 90 36 87 Z" c="grey" />
      <Circle cx={38} cy={44} r={8} c="grey" />
      <Circle cx={62} cy={44} r={8} c="grey" />
      <circle cx="38" cy="44" r="4.5" fill={PAL.pink[0]} />
      <circle cx="62" cy="44" r="4.5" fill={PAL.pink[0]} />
      <Circle cx={50} cy={56} r={13} c="grey" />
      <Eyes x={50} y={54} gap={10} s={0.65} />
      <circle cx="50" cy="61" r="2" fill={PAL.pink[2]} />
    </g>
  ),
  red: () => <Splat c="red" />,
  blue: () => <Splat c="blue" />,
  green: () => <Splat c="green" />,
  yellow: () => <Splat c="yellow" />,
  "orange-colour": () => <Splat c="orange" />,
  purple: () => <Splat c="purple" />,
  brown: () => <Splat c="brown" />,
  black: () => <Splat c="black" />,
  white: () => (
    <g>
      <g transform="translate(50 50) scale(1.07) translate(-50 -50)">
        <Splat c="grey" />
      </g>
      <Splat c="white" />
    </g>
  ),
  day: () => (
    <g>
      <Box x={8} y={12} w={84} h={76} r={14} c="blue" />
      {Array.from({ length: 8 }, (_, i) => (
        <Part key={i} d="M62 18 C64 18 65 20 64.5 22 L63.5 26 Q62 27.5 60.5 26 L59.5 22 C59 20 60 18 62 18 Z" c="orange" t={`rotate(${i * 45} 62 38)`} />
      ))}
      <Circle cx={62} cy={38} r={12} c="yellow" />
      <Part d="M18 46 C16 40 22 36 27 39 C29 33 38 33 39 39 C44 39 45 46 40 47 L20 47 C19 47 18 47 18 46 Z" c="white" />
      <Part d="M8 70 C24 56 44 58 58 68 C70 60 84 60 92 66 L92 74 Q92 88 78 88 L22 88 Q8 88 8 74 Z" c="green" />
    </g>
  ),
  diamond: () => (
    <g>
      <Part d="M30 24 L70 24 Q73 24 75 26 L90 42 Q92 45 89 45 L11 45 Q8 45 10 42 L25 26 Q27 24 30 24 Z" c="teal" />
      <Part d="M10 48 L90 48 Q92 48 90 51 L53 86 Q50 89 47 86 L10 51 Q8 48 10 48 Z" c="blue" />
      <path d="M38 24 L32 45 L50 86 M62 24 L68 45 L50 86 M50 24 L50 45" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <Shine x={26} y={33} r={5} />
    </g>
  ),
  circle: () => (
    <g>
      <Circle cx={50} cy={50} r={36} c="red" />
    </g>
  ),
  square: () => (
    <g>
      <Box x={16} y={16} w={68} h={68} r={9} c="green" />
    </g>
  ),
  triangle: () => (
    <g>
      <Part d="M50 12 Q54 12 57 18 L89 77 Q92 85 83 85 L17 85 Q8 85 11 77 L43 18 Q46 12 50 12 Z" c="orange" />
    </g>
  ),
  feet: () => (
    <g>
      <g transform="translate(-6 0)">
        <Foot />
      </g>
      <g transform="translate(106 0) scale(-1 1)">
        <Foot />
      </g>
    </g>
  ),
  mouth: () => (
    <g>
      <Part d="M8 52 L92 52 C80 74 64 80 50 80 C36 80 20 74 8 52 Z" c="red" />
      <Part d="M8 50 C20 34 32 26 42 30 Q50 34 58 30 C68 26 80 34 92 50 Z" c="red" />
      <path d="M12 51 Q50 58 88 51" fill="none" stroke={PAL.red[2]} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="34" cy="64" rx="8" ry="3" fill="#fff" opacity=".35" />
    </g>
  ),
  hand: () => (
    <g>
      <Box x={29} y={18} w={11} h={40} r={5.5} c="skin" />
      <Box x={42} y={10} w={11} h={46} r={5.5} c="skin" />
      <Box x={55} y={14} w={11} h={44} r={5.5} c="skin" />
      <Box x={68} y={24} w={10} h={36} r={5} c="skin" />
      <Tube x1={22} y1={46} x2={36} y2={70} w={11} c="skin" />
      <Part d="M28 48 L79 48 C81 70 74 88 54 88 C36 88 28 76 28 62 Z" c="skin" />
    </g>
  ),
  finger: () => (
    <g transform="translate(0 4)">
      <Box x={6} y={42} w={14} h={36} r={5} c="blue" />
      <Box x={16} y={38} w={42} h={42} r={14} c="skin" />
      <Box x={42} y={38} w={48} h={15} r={7.5} c="skin" />
      <rect x="78" y="41" width="9" height="9" rx="4" fill="#fde9d8" />
      <Box x={44} y={54} w={18} h={10} r={5} c="skin" />
      <Box x={44} y={63} w={17} h={10} r={5} c="skin" />
      <Box x={42} y={72} w={16} h={9} r={4.5} c="skin" />
      <Box x={24} y={48} w={26} h={11} r={5.5} c="skin" />
    </g>
  ),
  tongue: () => (
    <g>
      <Oval cx={50} cy={34} rx={36} ry={20} c="red" />
      <ellipse cx="50" cy="35" rx="26" ry="11" fill={INK} />
      <Part d="M30 36 L70 36 C72 56 70 82 50 86 C30 82 28 56 30 36 Z" c="pink" />
      <path d="M50 44 L50 66" fill="none" stroke={PAL.pink[2]} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  leg: () => (
    <g>
      <Part d="M38 24 L62 24 C63 38 60 46 58 54 C57 60 58 66 58 72 L42 72 C42 64 43 58 42 52 C40 44 37 36 38 24 Z" c="skin" />
      <Box x={32} y={8} w={36} h={24} r={6} c="blue" />
      <Box x={40} y={62} w={20} h={13} r={3} c="white" />
      <rect x="40" y="65" width="20" height="3" fill={PAL.red[0]} />
      <Part d="M38 74 L62 74 C64 77 68 78 76 79 C86 80 90 83 90 86 C90 88 88 89 84 89 L40 89 C36 89 35 86 36 82 Z" c="red" />
      <rect x="36" y="85" width="54" height="4" rx="2" fill="#fff" />
    </g>
  ),
  seal: () => (
    <g>
      <Part d="M82 74 C88 68 94 66 94 70 C94 76 90 80 86 82 C90 84 92 88 88 88 C84 88 80 84 78 80 Z" c="grey" />
      <Part d="M18 50 C18 40 28 34 38 38 C46 42 46 56 52 64 C58 72 72 74 84 76 C86 84 80 88 70 88 L28 88 C18 88 14 78 16 68 C17 62 18 56 18 50 Z" c="grey" />
      <Part d="M34 74 C40 74 52 80 54 86 C46 88 36 86 32 82 Z" c="grey" />
      <Circle cx={30} cy={36} r={16} c="grey" />
      <Oval cx={24} cy={45} rx={9} ry={6.5} c="white" />
      <Eyes x={30} y={33} gap={14} s={0.8} />
      <ellipse cx="22" cy="42" rx="3" ry="2.2" fill={INK} />
      <Circle cx={22} cy={13} r={7} c="red" />
      <Shine x={19.5} y={10.5} r={2.5} />
    </g>
  ),
  shark: () => (
    <g>
      <Part d="M38 40 C42 30 48 20 56 14 C58 24 60 34 62 42 Z" c="blue" />
      <Part d="M74 50 C80 42 88 34 93 32 C90 44 90 56 93 68 C88 66 80 60 74 54 Z" c="blue" />
      <Part d="M6 52 C14 40 40 34 66 42 C72 44 76 48 78 52 C72 60 50 66 30 64 C18 63 10 58 6 52 Z" c="blue" />
      <path d="M8 53 C18 60 40 64 62 58 C54 64 40 66 30 64 C18 63 12 58 8 53 Z" fill="#f7f8fb" />
      <Part d="M40 58 C44 62 46 68 44 74 C40 70 36 66 34 60 Z" c="blue" />
      <ellipse cx="20" cy="48" rx="3" ry="3.6" fill={INK} />
      <g fill="none" stroke={PAL.blue[2]} strokeWidth="2.2" strokeLinecap="round">
        <path d="M32 46 Q30 50 32 54 M36 45 Q34 50 36 55" />
      </g>
    </g>
  ),
  castle: () => (
    <g>
      <Box x={26} y={42} w={48} h={46} r={3} c="grey" />
      <g>
        <Box x={26} y={34} w={10} h={12} r={2} c="grey" />
        <Box x={45} y={34} w={10} h={12} r={2} c="grey" />
        <Box x={64} y={34} w={10} h={12} r={2} c="grey" />
      </g>
      <Box x={10} y={34} w={20} h={54} r={3} c="grey" />
      <Box x={70} y={34} w={20} h={54} r={3} c="grey" />
      <Part d="M8 36 L18 10 Q20 6 22 10 L32 36 Z" c="purple" />
      <Part d="M68 36 L78 10 Q80 6 82 10 L92 36 Z" c="purple" />
      <path d="M40 88 L40 70 C40 60 60 60 60 70 L60 88 Z" fill={PAL.brown[2]} />
      <rect x="17" y="50" width="6" height="10" rx="3" fill={INK} />
      <rect x="77" y="50" width="6" height="10" rx="3" fill={INK} />
      <rect x="47" y="48" width="6" height="9" rx="3" fill={INK} />
    </g>
  ),
  sunglasses: () => (
    <g>
      <Box x={6} y={36} w={10} h={7} r={3.5} c="black" />
      <Box x={84} y={36} w={10} h={7} r={3.5} c="black" />
      <Part d="M42 40 Q50 34 58 40 L58 46 Q50 41 42 46 Z" c="black" />
      <Part d="M10 36 L44 36 Q47 36 46 40 C44 58 38 66 28 66 C16 66 10 58 9 44 L9 38 Q9 36 10 36 Z" c="black" />
      <Part d="M56 36 L90 36 Q91 36 91 38 L91 44 C90 58 84 66 72 66 C62 66 56 58 54 40 Q53 36 56 36 Z" c="black" />
      <path d="M16 44 L24 44 M62 44 L70 44" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  shell: () => (
    <g>
      <Part d="M40 76 L60 76 L57 86 Q50 89 43 86 Z" c="pink" />
      <Part d="M50 80 L13 50 C9 44 11 36 18 34 C18 25 26 19 33 22 C37 13 45 11 50 15 C55 11 63 13 67 22 C74 19 82 25 82 34 C89 36 91 44 87 50 Z" c="pink" />
      <g fill="none" stroke={PAL.pink[2]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M50 76 L22 40 M50 76 L35 28 M50 76 L50 22 M50 76 L65 28 M50 76 L78 40" />
      </g>
    </g>
  ),
  truck: () => (
    <g>
      <Box x={6} y={22} w={58} h={52} r={6} c="orange" />
      <Part d="M62 40 L80 40 C84 40 86 42 88 46 L93 57 L93 72 Q93 76 89 76 L62 76 Z" c="red" />
      <path d="M68 45 L79 45 C81 45 82 46 83 48 L86 57 L68 57 Z" fill="#e6f3ff" />
      <rect x="6" y="72" width="87" height="5" rx="2.5" fill={PAL.black[2]} />
      <Wheel x={24} y={77} r={10} />
      <Wheel x={78} y={77} r={10} />
    </g>
  ),
  bicycle: () => (
    <g>
      <Part d={ringD(26, 68, 18, 12.5)} c="black" />
      <Part d={ringD(74, 68, 18, 12.5)} c="black" />
      <Tube x1={26} y1={68} x2={40} y2={42} w={5} c="red" />
      <Tube x1={26} y1={68} x2={48} y2={68} w={5} c="red" />
      <Tube x1={40} y1={42} x2={48} y2={68} w={5} c="red" />
      <Tube x1={40} y1={42} x2={66} y2={42} w={5} c="red" />
      <Tube x1={66} y1={42} x2={48} y2={68} w={5} c="red" />
      <Tube x1={64} y1={34} x2={74} y2={68} w={5} c="red" />
      <Box x={32} y={33} w={16} h={6} r={3} c="black" />
      <Tube x1={58} y1={32} x2={70} y2={32} w={5} c="black" />
      <circle cx="26" cy="68" r="3" fill="#c6cbd6" />
      <circle cx="74" cy="68" r="3" fill="#c6cbd6" />
      <circle cx="48" cy="68" r="4" fill={PAL.black[0]} />
    </g>
  ),
  taxi: () => (
    <g transform="translate(0 10)">
      <Box x={40} y={9} w={20} h={10} r={3} c="orange" />
      <Part d="M8 66 C8 54 14 48 24 46 L32 30 C34 26 38 24 44 24 L62 24 C68 24 72 27 75 32 L82 46 C90 48 94 54 94 66 Q51 71 8 66 Z" c="yellow" />
      <path d="M37 29 L50 29 L50 44 L30 44 Z M55 29 L64 29 C66 29 68 30 69 32 L75 44 L55 44 Z" fill="#e6f3ff" />
      <g fill={INK}>
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={20 + i * 8} y={i % 2 ? 51 : 55} width="4" height="4" />
        ))}
      </g>
      <Wheel x={30} y={66} r={11} />
      <Wheel x={72} y={66} r={11} />
    </g>
  ),
  dove: () => (
    <g>
      <Circle cx={50} cy={48} r={40} c="blue" />
      <Part d="M60 52 C54 40 52 26 56 12 C66 20 72 34 68 50 Z" c="grey" />
      <Part d="M30 62 L10 54 C10 64 14 72 26 71 Z" c="white" />
      <Part d="M24 62 C30 52 50 50 64 52 C72 53 76 58 74 64 C70 74 50 76 36 72 C28 70 22 66 24 62 Z" c="white" />
      <Circle cx={72} cy={47} r={10} c="white" />
      <Part d="M58 58 C46 56 30 48 22 34 C18 26 17 20 18 13 C34 16 52 30 62 52 Z" c="white" />
      <path d="M50 50 C40 44 32 36 26 26 M56 54 C46 48 38 40 32 32" fill="none" stroke={PAL.grey[0]} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M81 45 L90 48 L81 51 Z" fill={PAL.orange[2]} />
      <ellipse cx="74" cy="45" rx="2.6" ry="3.2" fill={INK} />
      <path d="M84 50 Q86 62 78 72" fill="none" stroke={PAL.brown[0]} strokeWidth="2.5" strokeLinecap="round" />
      <Part d="M85 58 C92 56 94 62 90 66 C86 66 84 62 85 58 Z" c="green" />
      <Part d="M80 68 C72 66 70 72 74 76 C78 76 80 72 80 68 Z" c="green" />
    </g>
  ),
  book: () => (
    <g transform="translate(0 6)">
      <Part d="M8 34 Q30 26 50 34 Q70 26 92 34 L92 82 Q70 74 50 82 Q30 74 8 82 Z" c="blue" />
      <Part d="M13 30 Q32 22 49 30 L49 76 Q32 68 13 76 Z" c="white" />
      <Part d="M51 30 Q68 22 87 30 L87 76 Q68 68 51 76 Z" c="white" />
      <g fill="none" stroke={PAL.grey[2]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M19 40 Q31 35 43 40 M19 49 Q31 44 43 49 M19 58 Q31 53 43 58 M57 40 Q69 35 81 40 M57 49 Q69 44 81 49 M57 58 Q69 53 81 58" />
      </g>
    </g>
  ),
  scissors: () => (
    <g>
      <Part d="M47 62 L21 15 Q20 9 25 11 L58 52 Z" c="grey" />
      <Part d="M53 62 L79 15 Q80 9 75 11 L42 52 Z" c="grey" />
      <Tube x1={47} y1={60} x2={36} y2={70} w={8} c="red" />
      <Tube x1={53} y1={60} x2={64} y2={70} w={8} c="red" />
      <Part d={ringD(32, 75, 12, 6)} c="red" />
      <Part d={ringD(68, 75, 12, 6)} c="red" />
      <circle cx="50" cy="55" r="3.2" fill={PAL.black[0]} />
    </g>
  ),
  ruler: () => (
    <g transform="rotate(-25 50 50)">
      <Box x={6} y={38} w={88} h={24} r={4} c="yellow" />
      <g stroke={PAL.brown[2]} strokeWidth="2.2" strokeLinecap="round">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={i} x1={13 + i * 7.4} y1={38.5} x2={13 + i * 7.4} y2={i % 2 ? 45 : 50} />
        ))}
      </g>
    </g>
  ),
  crayon: () => (
    <g transform="rotate(35 50 50)">
      <Part d="M39 26 C42 18 46 11 49 7 Q50 5 51 7 C54 11 58 18 61 26 Z" c="red" />
      <Box x={37} y={24} w={26} h={68} r={5} c="red" />
      <Box x={37} y={40} w={26} h={36} r={2} c="yellow" />
      <g fill="none" stroke={PAL.red[2]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M42 50 L58 50 M42 66 L58 66" />
      </g>
    </g>
  ),
  cloud: () => (
    <g>
      <Box x={8} y={14} w={84} h={74} r={14} c="blue" />
      <g transform="translate(50 54) scale(0.95) translate(-50 -54)">
        <Part d={CLOUD} c="white" />
      </g>
    </g>
  ),
  rain: () => (
    <g>
      <g transform="translate(0 -14)">
        <Part d={CLOUD} c="grey" />
      </g>
      <Part d={dropD(28, 64)} c="blue" />
      <Part d={dropD(50, 69)} c="blue" />
      <Part d={dropD(72, 64)} c="blue" />
    </g>
  ),
  snow: () => (
    <g>
      {[0, 60, 120].map((a) => (
        <Box key={a} x={45} y={9} w={10} h={80} r={5} c="blue" t={`rotate(${a} 50 49)`} />
      ))}
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={a} transform={`rotate(${a} 50 49)`}>
          <path d="M40 18 L50 26 L60 18" fill="none" stroke={PAL.blue[0]} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <Circle cx={50} cy={49} r={9} c="blue" />
    </g>
  ),
};
