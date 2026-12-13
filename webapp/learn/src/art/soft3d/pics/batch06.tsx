import type { FC } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine } from "../kit";

/** A thick wind band with a curl at the right end (curl goes up). */
function streak(xs: number, xe: number, cy: number, r: number, th: number) {
  const h = th / 2;
  const ri = r - h;
  const ro = r + h;
  return `M${xs} ${cy - h} L${xe} ${cy - h} A${ri} ${ri} 0 1 0 ${xe - ri} ${cy - r} A${h} ${h} 0 0 1 ${xe - ro} ${cy - r} A${ro} ${ro} 0 1 1 ${xe} ${cy + h} L${xs} ${cy + h} A${h} ${h} 0 0 1 ${xs} ${cy - h} Z`;
}

/** Leaf in the same shape as the apple leaf. */
const LEAF = "M0 0 C6 -12 22 -13 26 -9 C20 2 8 5 0 0 Z";

/** A chunky Z for sleep. */
const ZED = "M0 0 L12 0 L12 3.5 L5 10.5 L12 10.5 L12 14 L0 14 L0 10.5 L7 3.5 L0 3.5 Z";

/** One glove, fingers up, thumb on the left. */
function Glove({ t, c }: { t: string; c: "purple" | "pink" }) {
  return (
    <g transform={t}>
      <Box x={-8} y={42} w={10} h={24} r={5} c={c} t="rotate(-35 -3 60)" />
      <Box x={4} y={22} w={9} h={28} r={4.5} c={c} />
      <Box x={13.5} y={15} w={9} h={30} r={4.5} c={c} />
      <Box x={23} y={17} w={9} h={30} r={4.5} c={c} />
      <Box x={32.5} y={25} w={8.5} h={24} r={4.25} c={c} />
      <Box x={3} y={38} w={38} h={36} r={11} c={c} />
      <Box x={2} y={70} w={40} h={16} r={5} c="grey" />
    </g>
  );
}

/** A plain yellow face for feelings. */
function Face({ cx = 50, cy = 50, r = 37 }: { cx?: number; cy?: number; r?: number }) {
  return <Circle cx={cx} cy={cy} r={r} c="yellow" />;
}

export const DRAWINGS: Record<string, FC> = {
  wind: () => (
    <g>
      <Part d={streak(10, 64, 34, 10, 8)} c="teal" />
      <Part d={streak(24, 74, 54, 9, 8)} c="blue" t="translate(0 108) scale(1 -1)" />
      <Part d={streak(10, 46, 80, 8, 8)} c="teal" />
      <Part d={LEAF} c="green" t="translate(70 30) rotate(-20)" />
      <Part d={LEAF} c="lime" t="translate(58 80) rotate(15) scale(.7)" />
    </g>
  ),
  tulip: () => (
    <g>
      <Box x={47} y={46} w={6} h={42} r={3} c="green" />
      <Part d="M48 87 C30 84 20 68 24 50 C38 56 46 70 48 87 Z" c="green" />
      <Part d="M52 87 C70 84 80 68 76 50 C62 56 54 70 52 87 Z" c="green" />
      <Part d="M26 18 L38 28 L50 10 L62 28 L74 18 C80 44 68 56 50 56 C32 56 20 44 26 18 Z" c="red" />
      <path d="M38 30 C40 42 44 50 50 54 M62 30 C60 42 56 50 50 54" fill="none" stroke={PAL.red[2]} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  daisy: () => (
    <g>
      <Box x={47} y={52} w={6} h={36} r={3} c="green" />
      <Part d={LEAF} c="green" t="translate(52 78) rotate(-10)" />
      <Part d={LEAF} c="green" t="translate(48 72) scale(-1 1) rotate(-10)" />
      {Array.from({ length: 10 }, (_, i) => (
        <Oval key={i} cx={50} cy={19} rx={7.5} ry={13} c="pink" t={`rotate(${i * 36} 50 36)`} />
      ))}
      <Circle cx={50} cy={36} r={11} c="yellow" />
    </g>
  ),
  sunflower: () => (
    <g>
      <Box x={46} y={50} w={8} h={38} r={4} c="green" />
      <Part d={LEAF} c="green" t="translate(54 74) rotate(-15) scale(1.1)" />
      <Part d={LEAF} c="green" t="translate(46 66) scale(-1.1 1.1) rotate(-15)" />
      {Array.from({ length: 12 }, (_, i) => (
        <Part key={i} d="M50 6 C57 12 57 22 50 28 C43 22 43 12 50 6 Z" c="yellow" t={`rotate(${i * 30} 50 34)`} />
      ))}
      <Circle cx={50} cy={34} r={14} c="brown" />
      <g fill={PAL.brown[2]}>
        <circle cx="45" cy="30" r="1.8" />
        <circle cx="53" cy="29" r="1.8" />
        <circle cx="49" cy="36" r="1.8" />
        <circle cx="56" cy="37" r="1.8" />
        <circle cx="44" cy="39" r="1.8" />
      </g>
    </g>
  ),
  tennis: () => (
    <g>
      <g transform="rotate(-30 40 60)">
        <Box x={35} y={56} w={10} h={32} r={5} c="navy" />
        <Oval cx={40} cy={32} rx={22} ry={27} c="red" />
        <Oval cx={40} cy={32} rx={16.5} ry={21.5} c="white" />
        <g stroke={PAL.grey[2]} strokeWidth="1.6" strokeLinecap="round">
          <path d="M32 13.5 L32 50.5 M40 10.5 L40 53.5 M48 13.5 L48 50.5" />
          <path d="M25.5 22 L54.5 22 M23.5 32 L56.5 32 M25.5 42 L54.5 42" />
        </g>
      </g>
      <Circle cx={72} cy={72} r={15} c="lime" />
      <path d="M60 64 C68 68 68 78 61 82 M84 62 C76 66 76 78 84 82" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <Shine x={66} y={64} r={4} />
    </g>
  ),
  cricket: () => (
    <g>
      <g transform="rotate(35 50 50)">
        <Box x={46} y={4} w={8} h={28} r={4} c="black" />
        <Part d="M40 30 L60 30 L60 80 C60 86 56 88 50 88 C44 88 40 86 40 80 Z" c="tan" />
        <path d="M50 36 L50 80" stroke={PAL.tan[2]} strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <Circle cx={30} cy={74} r={12} c="red" />
      <path d="M22 66 C26 72 26 78 22 83" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 3" />
      <Shine x={33} y={68} r={4} />
    </g>
  ),
  football: () => (
    <g>
      <Circle cx={50} cy={51} r={36} c="white" />
      <g fill={PAL.black[0]}>
        <path d="M50 37 L62.4 46 L57.6 60.6 L42.4 60.6 L37.6 46 Z" />
        <path d="M50 15.5 L58 17 L56 25 L44 25 L42 17 Z" />
        <path d="M82 42 L84.5 52 L80 58 L72 51 L75 40 Z" />
        <path d="M18 42 L15.5 52 L20 58 L28 51 L25 40 Z" />
        <path d="M66 82 L58 86 L56 78 L66 72 L72 76 Z" />
        <path d="M34 82 L42 86 L44 78 L34 72 L28 76 Z" />
      </g>
      <g stroke={PAL.grey[2]} strokeWidth="2" strokeLinecap="round">
        <path d="M50 37 L50 25 M62.4 46 L73 46 M37.6 46 L27 46 M57.6 60.6 L63 73 M42.4 60.6 L37 73" />
      </g>
      <Shine x={34} y={30} r={6} />
    </g>
  ),
  badminton: () => (
    <g transform="rotate(-30 50 52)">
      <Part d="M38 66 L22 16 Q50 8 78 16 L62 66 Z" c="white" />
      <Oval cx={50} cy={16} rx={28} ry={6} c="grey" />
      <g stroke={PAL.grey[2]} strokeWidth="2" strokeLinecap="round">
        <path d="M44 64 L38 20 M50 64 L50 22 M56 64 L62 20" />
      </g>
      <Box x={36} y={62} w={28} h={8} r={3} c="red" />
      <Part d="M37 69 L63 69 C63 86 37 86 37 69 Z" c="white" />
    </g>
  ),
  hockey: () => (
    <g>
      <g transform="rotate(18 50 50)">
        <Box x={45} y={6} w={9} h={66} r={4.5} c="brown" />
        <Part d="M45 66 L54 66 L54 74 C54 80 59 82 64 79 L68 77 C73 75 77 81 72 84 L66 87 C54 93 45 86 45 76 Z" c="brown" />
        <Box x={44} y={6} w={11} h={20} r={5} c="black" />
      </g>
      <Circle cx={72} cy={80} r={8} c="orange" />
      <Shine x={69} y={77} r={3} />
    </g>
  ),
  fries: () => (
    <g>
      {[
        [30, 22, -10],
        [38, 14, -5],
        [46, 18, 0],
        [54, 12, 4],
        [62, 20, 10],
        [42, 26, -2],
        [58, 26, 6],
      ].map(([x, y, a], i) => (
        <Box key={i} x={x} y={y} w={8} h={40} r={3} c="yellow" t={`rotate(${a} ${x + 4} ${y + 40})`} />
      ))}
      <Part d="M24 44 C40 52 60 52 76 44 L69 85 Q50 89 31 85 Z" c="red" />
      <path d="M44 64 L50 58 L56 64 L50 70 Z" fill={PAL.yellow[0]} />
    </g>
  ),
  burger: () => (
    <g>
      <Part d="M18 72 L82 72 C82 82 76 87 68 87 L32 87 C24 87 18 82 18 72 Z" c="orange" />
      <Box x={14} y={58} w={72} h={15} r={7.5} c="brown" />
      <Part d="M16 54 L84 54 L84 59 L74 59 L67 68 L60 59 L36 59 L28 67 L22 59 L16 59 Z" c="yellow" />
      <Part d="M13 52 Q19 60 25 54 Q31 61 37 54 Q43 61 50 54 Q57 61 63 54 Q69 61 75 54 Q81 60 87 52 L87 48 L13 48 Z" c="green" />
      <Part d="M16 50 C16 24 32 14 50 14 C68 14 84 24 84 50 Q50 54 16 50 Z" c="orange" />
      <g fill="#fff8e6">
        <ellipse cx="36" cy="28" rx="2.6" ry="1.5" transform="rotate(-25 36 28)" />
        <ellipse cx="50" cy="22" rx="2.6" ry="1.5" />
        <ellipse cx="62" cy="30" rx="2.6" ry="1.5" transform="rotate(25 62 30)" />
        <ellipse cx="44" cy="36" rx="2.6" ry="1.5" transform="rotate(10 44 36)" />
        <ellipse cx="70" cy="40" rx="2.6" ry="1.5" transform="rotate(30 70 40)" />
        <ellipse cx="28" cy="40" rx="2.6" ry="1.5" transform="rotate(-30 28 40)" />
      </g>
    </g>
  ),
  shirt: () => (
    <g>
      <Part
        d="M36 14 C40 21 60 21 64 14 L84 24 C88 26 90 30 88 34 L82 45 C80 48 77 48 74 46 L70 43 L70 82 C70 86 68 88 64 88 L36 88 C32 88 30 86 30 82 L30 43 L26 46 C23 48 20 48 18 45 L12 34 C10 30 12 26 16 24 Z"
        c="blue"
      />
      <path d="M37 15 C41 25 59 25 63 15 C58 20 42 20 37 15 Z" fill={PAL.blue[2]} />
      <Box x={52} y={40} w={12} h={12} r={3} c="navy" />
    </g>
  ),
  gloves: () => (
    <g>
      <Glove c="pink" t="translate(82 6) scale(-0.9 0.9)" />
      <Glove c="purple" t="translate(16 10) scale(0.9)" />
    </g>
  ),
  pants: () => (
    <g>
      <Part d="M26 14 L74 14 L81 84 C81 87 79 88 76 88 L60 88 C57 88 56 86 56 84 L51 40 L49 40 L44 84 C44 86 43 88 40 88 L24 88 C21 88 19 87 19 84 Z" c="blue" />
      <Box x={25} y={10} w={50} h={10} r={3} c="navy" />
      <circle cx="50" cy="15" r="2.6" fill={PAL.yellow[0]} />
      <path d="M32 26 C36 32 42 32 44 26 M68 26 C64 32 58 32 56 26" fill="none" stroke={PAL.blue[2]} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  dress: () => (
    <g>
      <Part d="M37 8 L42 8 L44 20 L56 20 L58 8 L63 8 L66 26 C66 34 62 40 60 44 L82 81 C84 86 80 88 75 88 L25 88 C20 88 16 86 18 81 L40 44 C38 40 34 34 34 26 Z" c="pink" />
      <Box x={38} y={40} w={24} h={7} r={3.5} c="purple" />
      <g fill="#fff">
        <circle cx="32" cy="80" r="2.4" />
        <circle cx="44" cy="81" r="2.4" />
        <circle cx="56" cy="81" r="2.4" />
        <circle cx="68" cy="80" r="2.4" />
      </g>
    </g>
  ),
  strawberry: () => (
    <g>
      <Part d="M50 88 C36 84 14 64 14 44 C14 30 26 23 37 25 C43 26 47 28 50 28 C53 28 57 26 63 25 C74 23 86 30 86 44 C86 64 64 84 50 88 Z" c="red" />
      <Part d="M50 33 C44 36 36 36 30 32 C36 28 40 26 44 25 C38 20 36 16 36 12 C42 14 46 18 50 22 C54 18 58 14 64 12 C64 16 62 20 56 25 C60 26 64 28 70 32 C64 36 56 36 50 33 Z" c="green" />
      <Box x={47} y={6} w={6} h={16} r={3} c="brown" />
      <g fill={PAL.yellow[1]}>
        {[[34, 46], [50, 44], [66, 46], [28, 58], [42, 58], [58, 58], [72, 58], [36, 70], [50, 70], [64, 70], [50, 80]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="1.8" ry="2.6" />
        ))}
      </g>
      <Shine x={28} y={40} r={5} />
    </g>
  ),
  cherry: () => (
    <g>
      <Part d="M31 60 C33 42 44 26 55 15 L58 17 C49 28 38 44 35 60 Z" c="brown" />
      <Part d="M64 62 C64 44 62 30 55 15 L58 14 C65 30 68 46 68 62 Z" c="brown" />
      <Part d={LEAF} c="green" t="translate(57 16) scale(1.05)" />
      <Circle cx={33} cy={71} r={16} c="red" />
      <Circle cx={66} cy={72} r={16} c="red" />
      <Shine x={26} y={65} r={4.5} />
      <Shine x={59} y={66} r={4.5} />
    </g>
  ),
  potato: () => (
    <g>
      <Part d="M12 64 C10 46 24 36 42 38 C54 31 76 33 84 48 C92 62 84 82 64 84 C50 90 30 88 20 80 C14 75 12 70 12 64 Z" c="tan" />
      <g fill={PAL.brown[0]} opacity=".7">
        <ellipse cx="34" cy="52" rx="2.4" ry="1.6" />
        <ellipse cx="58" cy="48" rx="2.4" ry="1.6" />
        <ellipse cx="70" cy="66" rx="2.4" ry="1.6" />
        <ellipse cx="44" cy="70" rx="2.4" ry="1.6" />
        <ellipse cx="24" cy="66" rx="2" ry="1.4" />
      </g>
    </g>
  ),
  corn: () => (
    <g>
      <Part d="M50 6 C62 6 67 24 67 44 C67 64 61 76 50 76 C39 76 33 64 33 44 C33 24 38 6 50 6 Z" c="yellow" />
      <g fill={PAL.yellow[2]}>
        {Array.from({ length: 8 }, (_, row) =>
          [-10, -3.5, 3.5, 10].map((dx, k) => {
            const y = 14 + row * 7.5;
            const half = row === 0 ? 7 : 14;
            if (Math.abs(dx) > half) return null;
            return <ellipse key={`${row}-${k}`} cx={50 + dx} cy={y} rx="2.4" ry="2.8" />;
          }),
        )}
      </g>
      <Part d="M50 88 C30 86 20 66 24 40 C34 52 42 66 54 82 Z" c="green" />
      <Part d="M50 88 C70 86 80 66 76 40 C66 52 58 66 46 82 Z" c="green" />
    </g>
  ),
  broccoli: () => (
    <g>
      <Part d="M42 54 L58 54 L61 85 Q50 89 39 85 Z" c="lime" />
      <Circle cx={30} cy={46} r={15} c="green" />
      <Circle cx={70} cy={46} r={15} c="green" />
      <Circle cx={40} cy={30} r={16} c="green" />
      <Circle cx={61} cy={29} r={16} c="green" />
      <Circle cx={50} cy={48} r={14} c="green" />
      <g fill={PAL.green[2]}>
        <circle cx="34" cy="28" r="2" />
        <circle cx="64" cy="24" r="2" />
        <circle cx="26" cy="46" r="2" />
        <circle cx="72" cy="48" r="2" />
        <circle cx="50" cy="44" r="2" />
      </g>
    </g>
  ),
  hot: () => (
    <g>
      <Part d="M50 6 C58 20 78 30 79 54 C80 74 66 88 50 88 C34 88 20 76 21 56 C22 44 31 38 33 27 C40 35 42 41 44 46 C46 34 46 20 50 6 Z" c="red" />
      <Part d="M50 32 C57 43 69 52 69 66 C69 78 61 87 50 87 C39 87 31 78 31 68 C31 58 39 54 41 47 C45 53 48 44 50 32 Z" c="orange" />
      <Part d="M50 55 C56 62 61 68 61 75 C61 82 56 87 50 87 C44 87 39 82 39 76 C39 68 46 63 50 55 Z" c="yellow" />
    </g>
  ),
  cold: () => (
    <g>
      <Box x={14} y={10} w={16} h={64} r={8} c="white" />
      <Box x={19} y={52} w={6} h={24} r={3} c="blue" />
      <Circle cx={22} cy={76} r={11} c="blue" />
      <g stroke={PAL.grey[2]} strokeWidth="2" strokeLinecap="round">
        <path d="M24 20 L28 20 M24 30 L28 30 M24 40 L28 40" />
      </g>
      {[0, 60, 120].map((a) => (
        <Box key={a} x={61} y={22} w={8} h={52} r={4} c="teal" t={`rotate(${a} 65 48)`} />
      ))}
      <g stroke={PAL.teal[2]} strokeWidth="3.5" strokeLinecap="round" fill="none">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={a} d="M58 32 L65 38 L72 32" transform={`rotate(${a} 65 48)`} />
        ))}
      </g>
      <circle cx="65" cy="48" r="5" fill="#fff" />
    </g>
  ),
  small: () => (
    <g>
      <Part d="M62 85 C76 89 88 80 84 66 L81 67 C84 78 74 84 63 81 Z" c="pink" />
      <Circle cx={37} cy={48} r={10} c="grey" />
      <Circle cx={63} cy={48} r={10} c="grey" />
      <circle cx="37" cy="48" r="5.5" fill={PAL.pink[0]} />
      <circle cx="63" cy="48" r="5.5" fill={PAL.pink[0]} />
      <Part d="M32 87 C28 74 36 66 50 66 C64 66 72 74 68 87 Q50 90 32 87 Z" c="grey" />
      <Circle cx={50} cy={62} r={15} c="grey" />
      <Eyes x={50} y={61} gap={11} s={0.7} />
      <circle cx="50" cy="69" r="2.2" fill={PAL.pink[2]} />
    </g>
  ),
  night: () => (
    <g>
      <Box x={8} y={10} w={84} h={78} r={14} c="navy" />
      <Part d="M50 16 C38 18 32 32 36 42 C40 52 54 56 62 50 C52 50 46 42 46 34 C46 26 48 20 50 16 Z" c="yellow" />
      <g fill={PAL.yellow[1]}>
        <path d="M72 18 L74 23 L79 25 L74 27 L72 32 L70 27 L65 25 L70 23 Z" />
        <path d="M22 22 L23.5 25.5 L27 27 L23.5 28.5 L22 32 L20.5 28.5 L17 27 L20.5 25.5 Z" />
        <circle cx="80" cy="42" r="1.8" />
        <circle cx="62" cy="30" r="1.5" />
        <circle cx="26" cy="44" r="1.5" />
      </g>
      <Box x={18} y={60} w={16} h={28} r={3} c="black" />
      <Box x={35} y={50} w={15} h={38} r={3} c="black" />
      <Box x={51} y={64} w={13} h={24} r={3} c="black" />
      <Box x={65} y={56} w={17} h={32} r={3} c="black" />
      <g fill={PAL.yellow[0]}>
        <rect x="22" y="66" width="4" height="5" rx="1" />
        <rect x="28" y="74" width="4" height="5" rx="1" />
        <rect x="39" y="56" width="4" height="5" rx="1" />
        <rect x="43" y="66" width="4" height="5" rx="1" />
        <rect x="55" y="70" width="4" height="5" rx="1" />
        <rect x="69" y="62" width="4" height="5" rx="1" />
        <rect x="75" y="72" width="4" height="5" rx="1" />
      </g>
    </g>
  ),
  happy: () => (
    <g>
      <Face cy={50} r={37} />
      <Eyes x={50} y={40} gap={24} s={1.25} />
      <path d="M30 55 C34 76 66 76 70 55 C60 60 40 60 30 55 Z" fill={INK} />
    </g>
  ),
  sad: () => (
    <g>
      <Face cy={50} r={37} />
      <Eyes x={50} y={42} gap={24} s={1.1} />
      <path d="M30 30 L42 26 M70 30 L58 26" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M36 70 C42 59 58 59 64 70" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <Part d="M33 49 C36 55 39 58 39 62 C39 65 37 67 34 67 C31 67 29 65 29 62 C29 58 31 55 33 49 Z" c="blue" />
    </g>
  ),
  awake: () => (
    <g>
      {Array.from({ length: 8 }, (_, i) => (
        <Part key={i} d="M80 4 C82 4 83 6 83 8 L82 11 L78 11 L77 8 C77 6 78 4 80 4 Z" c="orange" t={`rotate(${i * 45} 80 18)`} />
      ))}
      <Circle cx={80} cy={18} r={8} c="yellow" />
      <Face cx={46} cy={53} r={34} />
      <circle cx="35" cy="47" r="8" fill="#fff" />
      <circle cx="57" cy="47" r="8" fill="#fff" />
      <circle cx="35" cy="48" r="4.5" fill={INK} />
      <circle cx="57" cy="48" r="4.5" fill={INK} />
      <path d="M28 33 C31 30 37 30 40 32 M52 32 C55 30 61 30 64 33" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M36 66 C40 72 52 72 56 66" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  asleep: () => (
    <g>
      <Face cx={44} cy={54} r={34} />
      <path d="M28 50 C31 55 37 55 40 50 M48 50 C51 55 57 55 60 50" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="44" cy="70" rx="4" ry="3" fill={INK} />
      <Part d={ZED} c="blue" t="translate(64 26)" />
      <Part d={ZED} c="blue" t="translate(76 10) scale(.75)" />
    </g>
  ),
  slow: () => (
    <g>
      <Part d="M70 70 L72 36 L75 36 L74 70 Z M78 70 L84 38 L87 39 L82 70 Z" c="tan" />
      <Circle cx={73.5} cy={35} r={3.5} c="tan" />
      <Circle cx={85.5} cy={37} r={3.5} c="tan" />
      <Part d="M8 86 C8 81 13 78 20 78 L64 78 C66 70 66 60 70 54 C74 46 86 46 88 56 C90 64 88 76 82 84 C80 87 78 88 74 88 L12 88 C9 88 8 87 8 86 Z" c="tan" />
      <Circle cx={40} cy={56} r={25} c="orange" />
      <path d="M40 56 C40 52 46 52 46 57 C46 63 36 64 34 56 C32 46 48 42 52 54 C56 66 40 74 30 66" fill="none" stroke={PAL.orange[2]} strokeWidth="3" strokeLinecap="round" />
      <Eyes x={78} y={60} gap={8} s={0.6} />
    </g>
  ),
  fast: () => (
    <g>
      <g stroke={PAL.grey[2]} strokeWidth="3.5" strokeLinecap="round">
        <path d="M7 50 L20 50 M9 60 L22 60 M7 70 L16 70" />
      </g>
      <Box x={20} y={46} w={12} h={6} r={2} c="black" />
      <Part d="M22 76 C20 66 24 60 34 58 L48 56 L54 46 C56 43 59 42 62 42 L70 42 C74 42 76 44 78 48 L82 57 C90 59 94 64 94 72 C94 76 92 77 88 77 Z" c="red" />
      <Box x={24} y={50} w={6} h={10} r={2} c="black" />
      <path d="M57 46 L69 46 C71 46 72 47 73 49 L76 56 L53 56 Z" fill="#e6f3ff" />
      <path d="M34 66 L80 66" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <Circle cx={36} cy={76} r={11} c="black" />
      <Circle cx={80} cy={76} r={11} c="black" />
      <circle cx="36" cy="76" r="4" fill="#c6cbd6" />
      <circle cx="80" cy="76" r="4" fill="#c6cbd6" />
    </g>
  ),
  stop: () => (
    <g>
      <Box x={46} y={66} w={8} h={22} r={3} c="grey" />
      <Part d="M37 8 L63 8 L82 27 L82 53 L63 72 L37 72 L18 53 L18 27 Z" c="red" />
      <text x="50" y="46.5" textAnchor="middle" fontSize="17" fontWeight="800" fontFamily="inherit" fill="#fff">
        STOP
      </text>
    </g>
  ),
  go: () => (
    <g>
      <Box x={46} y={74} w={8} h={14} r={3} c="grey" />
      <Box x={29} y={6} w={42} h={72} r={13} c="black" />
      <g opacity=".3">
        <Circle cx={50} cy={22} r={9.5} c="red" />
        <Circle cx={50} cy={42} r={9.5} c="yellow" />
      </g>
      <Circle cx={50} cy={62} r={11} c="green" />
      <Shine x={46} y={58} r={4} />
    </g>
  ),
  wet: () => (
    <g>
      <Oval cx={50} cy={84} rx={38} ry={5} c="blue" />
      <Part d="M50 14 C58 30 70 42 70 58 C70 70 61 80 50 80 C39 80 30 70 30 58 C30 42 42 30 50 14 Z" c="blue" />
      <Part d="M20 20 C24 28 29 33 29 40 C29 45 25 49 20 49 C15 49 11 45 11 40 C11 33 16 28 20 20 Z" c="blue" />
      <Part d="M80 32 C83 38 87 42 87 47 C87 51 84 54 80 54 C76 54 73 51 73 47 C73 42 77 38 80 32 Z" c="blue" />
      <Shine x={41} y={52} r={5} />
    </g>
  ),
  dry: () => (
    <g>
      <Circle cx={80} cy={18} r={9} c="orange" />
      <Box x={24} y={38} w={11} h={26} r={5.5} c="green" />
      <Box x={24} y={54} w={22} h={11} r={5.5} c="green" />
      <Box x={65} y={30} w={11} h={24} r={5.5} c="green" />
      <Box x={54} y={44} w={22} h={11} r={5.5} c="green" />
      <Box x={41} y={20} w={18} h={64} r={9} c="green" />
      <g stroke={PAL.green[2]} strokeWidth="2" strokeLinecap="round">
        <path d="M46 30 L46 76 M54 30 L54 76" />
      </g>
      <Part d="M10 88 C22 76 78 76 90 88 Z" c="tan" />
    </g>
  ),
  summer: () => (
    <g>
      <Box x={48} y={36} w={4} h={46} r={2} c="brown" />
      <Part d="M12 42 C12 22 30 10 50 10 C70 10 88 22 88 42 C82 38 75 38 69 42 C63 38 56 38 50 42 C44 38 37 38 31 42 C25 38 18 38 12 42 Z" c="red" />
      <Part d="M50 10 C44 14 36 26 31 42 C37 38 44 38 50 42 Z M50 10 C56 14 64 26 69 42 C63 38 56 38 50 42 Z" c="white" />
      <Part d="M8 88 C22 74 78 74 92 88 Z" c="tan" />
      <Circle cx={74} cy={76} r={8} c="yellow" />
      <Shine x={71} y={73} r={3} />
    </g>
  ),
  winter: () => (
    <g>
      <Box x={8} y={12} w={84} h={76} r={14} c="blue" />
      <Part d="M8 74 C24 64 40 70 50 68 C62 66 78 62 92 70 L92 74 C92 82 86 88 78 88 L22 88 C14 88 8 82 8 74 Z" c="white" />
      <Box x={45} y={64} w={10} h={12} r={2} c="brown" />
      <Part d="M50 44 L74 68 L26 68 Z" c="green" />
      <Part d="M50 30 L68 52 L32 52 Z" c="green" />
      <Part d="M50 16 L62 36 L38 36 Z" c="green" />
      <g fill="#fff">
        <path d="M50 16 L57 28 C53 26 48 30 44 27 Z" />
        <path d="M50 30 L60 42 C55 40 48 44 41 41 Z" />
        <path d="M50 44 L63 57 C57 55 48 59 37 56 Z" />
        <circle cx="20" cy="26" r="3" />
        <circle cx="80" cy="24" r="3.5" />
        <circle cx="24" cy="48" r="2.5" />
        <circle cx="78" cy="46" r="3" />
        <circle cx="70" cy="34" r="2" />
      </g>
    </g>
  ),
  sweet: () => (
    <g>
      <Box x={47} y={58} w={6} h={30} r={3} c="white" />
      <Circle cx={50} cy={36} r={28} c="pink" />
      <path d="M50 36 C50 32 56 32 56 37 C56 43 45 44 44 36 C43 27 61 25 62 37 C63 51 40 53 38 36 C36 19 68 16 70 36" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      <Shine x={34} y={20} r={5} />
    </g>
  ),
  sour: () => (
    <g>
      <Part d={LEAF} c="green" t="translate(48 34) rotate(-10)" />
      <Part d="M10 58 C10 54 14 52 18 50 C26 34 66 34 74 50 C78 52 82 54 82 58 C82 62 78 64 74 66 C66 82 26 82 18 66 C14 64 10 62 10 58 Z" c="yellow" />
      <Shine x={30} y={50} r={6} />
      <Circle cx={74} cy={76} r={13} c="yellow" />
      <circle cx="74" cy="76" r="9.5" fill={PAL.yellow[1]} />
      <g stroke={PAL.yellow[0]} strokeWidth="1.8" strokeLinecap="round">
        <path d="M74 67 L74 85 M65 76 L83 76 M67.5 69.5 L80.5 82.5 M80.5 69.5 L67.5 82.5" />
      </g>
    </g>
  ),
  loud: () => (
    <g>
      <Box x={33} y={56} w={8} h={22} r={3} c="black" t="rotate(-10 37 56)" />
      <Box x={8} y={40} w={16} h={20} r={5} c="grey" />
      <Part d="M20 42 L60 22 C64 20 68 24 68 30 L68 70 C68 76 64 80 60 78 L20 58 Z" c="red" />
      <Oval cx={67} cy={50} rx={6} ry={27} c="red" />
      <ellipse cx="68" cy="50" rx="3" ry="21" fill={PAL.red[2]} />
      <g fill="none" stroke={PAL.orange[2]} strokeWidth="3.5" strokeLinecap="round">
        <path d="M77 40 Q81 50 77 60" />
        <path d="M83 32 Q90 50 83 68" />
      </g>
    </g>
  ),
  quiet: () => (
    <g>
      <Face cy={48} r={37} />
      <Eyes x={50} y={38} gap={24} s={1.1} />
      <path d="M36 62 L64 62" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <Box x={36} y={74} w={28} h={14} r={7} c="skin" />
      <Box x={45} y={50} w={10} h={32} r={5} c="skin" />
    </g>
  ),
};
