import type { FC, ReactNode } from "react";
import { Box, Circle, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** Same heart shape as the "heart" picture. */
const HEART =
  "M50 86 C30 72 10 58 10 36 C10 22 20 14 32 14 C40 14 46 18 50 26 C54 18 60 14 68 14 C80 14 90 22 90 36 C90 58 70 72 50 86 Z";

/** A plain feeling face, same as the other feeling faces. */
function Face({ c = "yellow", children }: { c?: Tone; children: ReactNode }) {
  return (
    <g>
      <Circle cx={50} cy={50} r={38} c={c} />
      {children}
    </g>
  );
}

/** A small heart centred at x, y. */
function MiniHeart({ x, y, s = 0.2, c = "red" }: { x: number; y: number; s?: number; c?: Tone }) {
  return <Part d={HEART} c={c} t={`translate(${x - 50 * s} ${y - 50 * s}) scale(${s})`} />;
}

/** A five point star path centred at x, y. */
function starPath(x: number, y: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.48 : r;
    pts.push(`${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`);
  }
  return "M" + pts.join(" L") + " Z";
}

/** A small four point sparkle. */
function sparkle(x: number, y: number, r: number) {
  const q = r * 0.28;
  return `M${x} ${y - r} L${x + q} ${y - q} L${x + r} ${y} L${x + q} ${y + q} L${x} ${y + r} L${x - q} ${y + q} L${x - r} ${y} L${x - q} ${y - q} Z`;
}

/** A small leaf. Base at 0,0, pointing right. */
const LEAF = "M0 0 C6 -7 18 -8 26 -3 C18 4 7 5 0 0 Z";

/** A drop of water, top at x, y. */
function drop(x: number, y: number, s = 1) {
  return `M${x} ${y} C${x + 5 * s} ${y + 8 * s} ${x + 7 * s} ${y + 11 * s} ${x + 7 * s} ${y + 14 * s} C${x + 7 * s} ${y + 18 * s} ${x + 4 * s} ${y + 20 * s} ${x} ${y + 20 * s} C${x - 4 * s} ${y + 20 * s} ${x - 7 * s} ${y + 18 * s} ${x - 7 * s} ${y + 14 * s} C${x - 7 * s} ${y + 11 * s} ${x - 5 * s} ${y + 8 * s} ${x} ${y} Z`;
}

const LINE = { fill: "none", stroke: INK, strokeWidth: 3.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const DRAWINGS: Record<string, FC> = {
  computer: () => (
    <g>
      <Box x={16} y={12} w={68} h={54} r={6} c="black" />
      <Box x={21} y={17} w={58} h={44} r={3} c="blue" />
      <rect x="27" y="23" width="24" height="16" rx="3" fill="#fff" opacity="0.9" />
      <rect x="55" y="23" width="18" height="10" rx="3" fill={PAL.yellow[0]} />
      <rect x="27" y="44" width="46" height="5" rx="2.5" fill="#fff" opacity="0.6" />
      <Part d="M16 66 L84 66 L94 80 Q95 87 88 87 L12 87 Q5 87 6 80 Z" c="grey" />
      <g fill={PAL.grey[2]}>
        {[0, 1, 2, 3, 4, 5, 6].map((k) => (
          <rect key={k} x={22 + k * 8.2} y="69.5" width="6" height="3.5" rx="1.2" />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
          <rect key={"b" + k} x={17 + k * 8.4} y="75" width="6.4" height="3.5" rx="1.2" />
        ))}
        <rect x="40" y="81" width="20" height="3.5" rx="1.5" />
      </g>
    </g>
  ),
  "computer-mouse": () => (
    <g>
      <path d="M50 32 C50 20 60 20 64 14 C68 8 78 8 86 12" fill="none" stroke={PAL.black[0]} strokeWidth="3.5" strokeLinecap="round" />
      <Part d="M50 30 C30 30 24 48 24 62 C24 78 36 88 50 88 C64 88 76 78 76 62 C76 48 70 30 50 30 Z" c="grey" />
      <path d="M50 31 L50 56 M25.5 56 Q50 61 74.5 56" fill="none" stroke={PAL.grey[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Box x={46} y={37} w={8} h={13} r={4} c="black" />
    </g>
  ),
  needle: () => (
    <g>
      <g transform="rotate(40 50 50)">
        <Part d="M50 6 C56 6 57 11 57 16 L57 70 L50 94 L43 70 L43 16 C43 11 44 6 50 6 Z" c="grey" />
        <ellipse cx="50" cy="18" rx="2.6" ry="6.5" fill="#fff" />
      </g>
      <path d="M70 26 C58 12 38 14 32 28 C26 42 42 48 32 62 C26 70 16 68 10 62" fill="none" stroke={PAL.red[0]} strokeWidth="4" strokeLinecap="round" />
      <path d="M71 27 C76 34 82 36 88 32" fill="none" stroke={PAL.red[0]} strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  thread: () => (
    <g>
      <path d="M72 62 C84 66 84 78 78 82 C74 85 80 88 88 86" fill="none" stroke={PAL.red[2]} strokeWidth="3" strokeLinecap="round" />
      <Box x={26} y={24} w={46} h={54} r={4} c="red" />
      <g fill="none" stroke={PAL.red[2]} strokeWidth="2" strokeLinecap="round">
        {[32, 40, 48, 56, 64, 72].map((y) => (
          <path key={y} d={`M28 ${y} Q49 ${y + 3} 70 ${y}`} />
        ))}
      </g>
      <Box x={18} y={14} w={62} h={12} r={5} c="tan" />
      <Box x={18} y={76} w={62} h={12} r={5} c="tan" />
    </g>
  ),
  rails: () => (
    <g>
      <Part d="M38 8 L62 8 L92 86 Q92 88 90 88 L10 88 Q8 88 8 86 Z" c="tan" />
      {[
        [12, 3, 20],
        [22, 4, 28],
        [34, 5, 38],
        [48, 6, 50],
        [64, 7, 64],
        [80, 8, 80],
      ].map(([y, h, w]) => (
        <Box key={y} x={50 - w / 2} y={y} w={w} h={h} r={1.5} c="brown" />
      ))}
      <Part d="M43 8 L46.5 8 L31 88 L22 88 Z" c="grey" />
      <Part d="M53.5 8 L57 8 L78 88 L69 88 Z" c="grey" />
    </g>
  ),
  fuel: () => (
    <g>
      <path d="M66 28 C86 26 90 36 88 52" fill="none" stroke={PAL.black[0]} strokeWidth="5" strokeLinecap="round" />
      <Box x={22} y={12} w={44} h={70} r={8} c="red" />
      <Box x={29} y={19} w={30} h={20} r={4} c="glass" />
      <rect x="33" y="25" width="16" height="4" rx="2" fill={PAL.grey[2]} />
      <rect x="33" y="31" width="10" height="4" rx="2" fill={PAL.grey[2]} />
      <path d={drop(44, 46, 1.1)} fill={PAL.yellow[0]} />
      <Box x={14} y={78} w={60} h={10} r={4} c="grey" />
      <Part d="M80 50 L92 50 Q94 50 94 52 L90 72 Q89 74 87 74 L82 74 Q80 74 80 72 Z" c="black" t="translate(-4 0)" />
      <Box x={78} y={70} w={6} h={10} r={2} c="black" t="rotate(20 81 75)" />
    </g>
  ),
  tooth: () => (
    <g>
      <Part
        d="M28 14 C36 9 44 12 50 15 C56 12 64 9 72 14 C86 22 84 42 78 52 C73 61 73 74 68 84 C66 89 61 89 60 84 L56 66 C54 60 46 60 44 66 L40 84 C39 89 34 89 32 84 C27 74 27 61 22 52 C16 42 14 22 28 14 Z"
        c="glass"
      />
      <Shine x={32} y={28} r={6} />
      <path d={sparkle(84, 74, 6)} fill={PAL.blue[0]} />
      <path d={sparkle(14, 70, 4.5)} fill={PAL.blue[0]} />
    </g>
  ),
  desert: () => (
    <g>
      <Circle cx={74} cy={22} r={12} c="yellow" />
      <Part d="M6 62 C22 46 42 48 58 60 C70 52 84 50 92 56 L92 84 Q92 88 88 88 L10 88 Q6 88 6 84 Z" c="orange" />
      <Box x={36} y={24} w={13} h={50} r={6.5} c="green" />
      <Box x={22} y={38} w={9} h={20} r={4.5} c="green" />
      <Box x={22} y={52} w={18} h={9} r={4.5} c="green" />
      <Box x={55} y={30} w={9} h={20} r={4.5} c="green" />
      <Box x={44} y={44} w={20} h={9} r={4.5} c="green" />
      <Part d="M6 74 C30 62 58 66 92 78 L92 84 Q92 88 88 88 L10 88 Q6 88 6 84 Z" c="tan" />
    </g>
  ),
  hole: () => (
    <g>
      <Oval cx={50} cy={68} rx={44} ry={20} c="green" />
      <Part d="M62 54 C64 38 84 36 88 54 Z" c="brown" />
      <Oval cx={46} cy={68} rx={34} ry={14} c="brown" />
      <Oval cx={46} cy={69} rx={26} ry={9.5} c="black" />
      <ellipse cx="46" cy="71" rx="18" ry="5.5" fill="#1d1824" />
    </g>
  ),
  wave: () => (
    <g>
      <Part d="M6 86 L6 58 C10 30 30 12 54 12 C74 12 88 24 90 38 C91 48 82 52 76 46 C72 42 70 36 62 36 C50 36 44 46 46 58 C48 70 60 76 76 74 L92 72 L92 86 Q92 88 90 88 L8 88 Q6 88 6 86 Z" c="blue" />
      <Part d="M48 15 C66 6 88 16 90 36 C91 46 82 52 76 46 C80 38 76 26 66 22 C60 20 54 20 48 22 Z" c="white" />
      <path d="M56 40 C52 44 52 54 56 60" fill="none" stroke={PAL.blue[2]} strokeWidth="3" strokeLinecap="round" />
      <Part d="M6 86 L6 78 C20 70 34 70 48 78 C60 70 76 70 92 78 L92 86 Q92 88 90 88 L8 88 Q6 88 6 86 Z" c="teal" />
    </g>
  ),
  bamboo: () => (
    <g>
      <Part d={LEAF} c="lime" t="translate(28 34) rotate(200) scale(.9)" />
      <Part d={LEAF} c="lime" t="translate(56 22) rotate(-30)" />
      <Part d={LEAF} c="lime" t="translate(56 26) rotate(10) scale(.8)" />
      <Part d={LEAF} c="lime" t="translate(74 48) rotate(-25) scale(.85)" />
      {[
        [20, 30, 58, "green"],
        [43, 8, 80, "green"],
        [66, 40, 48, "lime"],
      ].map(([x, y, h, c]) => (
        <g key={x as number}>
          <Box x={x as number} y={y as number} w={13} h={h as number} r={5} c={c as Tone} />
          {Array.from({ length: Math.floor(((h as number) - 6) / 16) }, (_, i) => (
            <rect key={i} x={(x as number) - 1} y={(y as number) + 14 + i * 16} width="15" height="3.5" rx="1.75" fill={PAL.green[2]} />
          ))}
        </g>
      ))}
    </g>
  ),

  angry: () => (
    <Face c="red">
      <path d="M24 30 L42 38 M76 30 L58 38" {...LINE} strokeWidth={5} />
      <ellipse cx="36" cy="47" rx="4" ry="5" fill={INK} />
      <ellipse cx="64" cy="47" rx="4" ry="5" fill={INK} />
      <path d="M34 72 C40 62 60 62 66 72" {...LINE} strokeWidth={5} />
    </Face>
  ),
  scared: () => (
    <Face>
      <path d="M15.6 34 A38 38 0 0 1 84.4 34 Z" fill={PAL.blue[0]} opacity="0.85" />
      <path d="M26 30 Q33 24 42 27 M74 30 Q67 24 58 27" {...LINE} />
      <circle cx="36" cy="44" r="8" fill="#fff" />
      <circle cx="64" cy="44" r="8" fill="#fff" />
      <circle cx="36" cy="45" r="3.4" fill={INK} />
      <circle cx="64" cy="45" r="3.4" fill={INK} />
      <path d="M34 74 C34 60 66 60 66 74 Q50 70 34 74 Z" fill={INK} />
      <path d="M38 65 Q50 60 62 65 L61 67 Q50 63 39 67 Z" fill="#fff" />
      <path d="M6 40 L10 44 L6 48 L10 52 M94 40 L90 44 L94 48 L90 52" {...LINE} stroke={PAL.blue[2]} strokeWidth={3} />
    </Face>
  ),
  surprised: () => (
    <Face>
      <path d="M25 30 Q34 18 43 28 M57 28 Q66 18 75 30" {...LINE} />
      <ellipse cx="36" cy="43" rx="5.5" ry="7.5" fill={INK} />
      <ellipse cx="64" cy="43" rx="5.5" ry="7.5" fill={INK} />
      <circle cx="37.5" cy="40" r="1.8" fill="#fff" />
      <circle cx="65.5" cy="40" r="1.8" fill="#fff" />
      <ellipse cx="50" cy="68" rx="8" ry="10" fill={INK} />
    </Face>
  ),
  tired: () => (
    <Face>
      <path d="M27 42 L45 42 M55 42 L73 42" {...LINE} />
      <path d="M29 43 Q36 51 43 43 Z M57 43 Q64 51 71 43 Z" fill={INK} />
      <path d="M30 53 Q36 56 42 53 M58 53 Q64 56 70 53" {...LINE} stroke={PAL.purple[0]} strokeWidth={2.5} />
      <ellipse cx="50" cy="70" rx="9" ry="11" fill={INK} />
      <path d="M43 76 Q50 70 57 76 Q55 81 50 81 Q45 81 43 76 Z" fill={PAL.red[0]} />
    </Face>
  ),
  silly: () => (
    <Face>
      <circle cx="35" cy="40" r="10" fill="#fff" />
      <circle cx="38" cy="43" r="4.5" fill={INK} />
      <ellipse cx="65" cy="40" rx="3" ry="4" fill={INK} />
      <path d="M58 32 L70 30" {...LINE} />
      <path d="M28 56 C34 74 66 74 72 56 Q50 62 28 56 Z" fill={INK} />
      <Part d="M50 64 C50 78 56 88 64 86 C72 84 70 72 66 62 Z" c="pink" />
      <path d="M58 68 L62 80" stroke={PAL.pink[2]} strokeWidth="2.5" strokeLinecap="round" />
    </Face>
  ),
  shy: () => (
    <Face>
      <path d="M28 36 Q34 34 40 36 M60 36 Q66 34 72 36" {...LINE} strokeWidth={3} />
      <ellipse cx="33" cy="48" rx="3.2" ry="3.8" fill={INK} />
      <ellipse cx="59" cy="48" rx="3.2" ry="3.8" fill={INK} />
      <ellipse cx="27" cy="61" rx="9" ry="5.5" fill={PAL.pink[2]} opacity="0.9" />
      <ellipse cx="73" cy="61" rx="9" ry="5.5" fill={PAL.pink[2]} opacity="0.9" />
      <path d="M22 63 L25 58 M27 63 L30 58 M32 63 L35 58 M68 63 L71 58 M73 63 L76 58 M78 63 L81 58" {...LINE} stroke={PAL.red[2]} strokeWidth={1.8} />
      <path d="M43 70 Q46.5 67 50 70 Q53.5 73 57 70" {...LINE} strokeWidth={3} />
    </Face>
  ),
  loving: () => (
    <Face>
      <MiniHeart x={35} y={42} s={0.24} />
      <MiniHeart x={65} y={42} s={0.24} />
      <path d="M33 60 C40 74 60 74 67 60" {...LINE} strokeWidth={4.5} />
      <MiniHeart x={82} y={14} s={0.17} c="pink" />
      <MiniHeart x={16} y={16} s={0.12} c="pink" />
    </Face>
  ),
  excited: () => (
    <Face>
      <Part d={starPath(35, 40, 11)} c="orange" />
      <Part d={starPath(65, 40, 11)} c="orange" />
      <path d="M28 56 L72 56 C72 72 62 80 50 80 C38 80 28 72 28 56 Z" fill={INK} />
      <path d="M38 72 C44 67 56 67 62 72 C58 77 54 80 50 80 C46 80 42 77 38 72 Z" fill={PAL.red[0]} />
      <path d={sparkle(10, 14, 7)} fill={PAL.orange[0]} />
      <path d={sparkle(88, 12, 6)} fill={PAL.orange[0]} />
      <path d={sparkle(90, 82, 5)} fill={PAL.yellow[2]} />
    </Face>
  ),
  calm: () => (
    <Face>
      <path d="M28 44 C32 50 40 50 44 44 M56 44 C60 50 68 50 72 44" {...LINE} />
      <path d="M28 47 L25 50 M72 47 L75 50" {...LINE} strokeWidth={2.5} />
      <path d="M40 64 Q50 71 60 64" {...LINE} />
    </Face>
  ),
  confused: () => (
    <g>
      <Circle cx={46} cy={54} r={34} c="yellow" />
      <path d="M26 36 Q32 30 40 34 M52 38 L64 38" {...LINE} />
      <ellipse cx="34" cy="46" rx="3.6" ry="4.6" fill={INK} />
      <ellipse cx="58" cy="47" rx="3.2" ry="3.6" fill={INK} />
      <path d="M32 72 Q38 66 44 70 Q50 74 58 66" {...LINE} />
      <Part
        d="M25 34 C25 17 37 7 51 7 C66 7 77 17 77 31 C77 43 68 49 62 54 C59 56 59 58 59 62 Q50 67 41 62 L41 55 C41 45 49 41 55 36 C59 33 61 31 61 28 C61 23 56 20 51 20 C45 20 41 24 41 31 Q33 38 25 34 Z"
        c="purple"
        t="translate(64 4) scale(.38)"
      />
      <Circle cx={83} cy={34} r={3.6} c="purple" />
    </g>
  ),
  worried: () => (
    <Face>
      <path d="M26 34 L42 27 M74 34 L58 27" {...LINE} strokeWidth={4} />
      <ellipse cx="36" cy="44" rx="3.6" ry="4.8" fill={INK} />
      <ellipse cx="64" cy="44" rx="3.6" ry="4.8" fill={INK} />
      <path d="M34 70 Q38 64 42 68 Q46 72 50 67 Q54 62 58 67 Q62 72 66 68" {...LINE} />
    </Face>
  ),
  nervous: () => (
    <Face>
      <ellipse cx="38" cy="44" rx="3.6" ry="4.8" fill={INK} />
      <ellipse cx="66" cy="44" rx="3.6" ry="4.8" fill={INK} />
      <path d="M28 34 L40 31 M60 31 L72 34" {...LINE} strokeWidth={3} />
      <rect x="28" y="58" width="44" height="18" rx="7" fill={INK} />
      <rect x="31" y="61" width="38" height="12" rx="4" fill="#fff" />
      <path d="M31 67 L69 67 M40 61 L40 73 M50 61 L50 73 M60 61 L60 73" stroke={INK} strokeWidth="1.8" />
      <path d={drop(78, 18, 0.9)} fill={PAL.blue[0]} />
      <path d={drop(18, 28, 0.6)} fill={PAL.blue[0]} />
    </Face>
  ),
  disgusted: () => (
    <Face c="green">
      <path d="M26 32 L40 37 M74 32 L60 37" {...LINE} />
      <path d="M28 46 Q35 40 42 46 M58 46 Q65 40 72 46" {...LINE} strokeWidth={4} />
      <path d="M32 62 Q41 56 50 62 Q59 68 68 62 Q66 70 50 69 Q36 68 32 62 Z" fill={INK} />
      <Part d="M43 64 L59 64 L59 76 C59 85 43 85 43 76 Z" c="pink" />
      <path d="M51 66 L51 76" stroke={PAL.pink[2]} strokeWidth="2.5" strokeLinecap="round" />
    </Face>
  ),

  clover: () => (
    <g>
      <path d="M50 44 C52 60 54 74 64 88" fill="none" stroke={PAL.green[2]} strokeWidth="5" strokeLinecap="round" />
      {[45, 135, 225, 315].map((a) => (
        <Part key={a} d={HEART} c="green" t={`rotate(${a} 50 44) translate(50 44) scale(.46) translate(-50 -86)`} />
      ))}
      <circle cx="50" cy="44" r="3" fill={PAL.green[2]} />
    </g>
  ),
  "blue-book": () => (
    <g>
      <Part d="M28 14 L80 14 Q84 14 84 18 L84 84 Q84 88 80 88 L28 88 Z" c="white" />
      <g stroke={PAL.grey[0]} strokeWidth="1.5">
        <path d="M78 18 L78 84 M81 18 L81 84" />
      </g>
      <Box x={16} y={8} w={60} h={80} r={6} c="blue" />
      <Box x={16} y={8} w={12} h={80} r={5} c="navy" />
      <rect x="38" y="24" width="28" height="14" rx="4" fill="#fff" opacity="0.9" />
      <rect x="42" y="44" width="20" height="4" rx="2" fill={PAL.blue[1]} />
    </g>
  ),
  "purple-heart": () => (
    <g>
      <Part d={HEART} c="purple" />
      <Shine x={26} y={32} />
    </g>
  ),
  "pink-heart": () => (
    <g>
      <Part d={HEART} c="pink" t="translate(50 52) scale(.88) translate(-50 -50)" />
      <Shine x={29} y={34} />
      <path d={sparkle(84, 12, 7)} fill={PAL.pink[2]} />
      <path d={sparkle(12, 70, 5)} fill={PAL.pink[2]} />
      <path d={sparkle(90, 66, 4)} fill={PAL.pink[0]} />
    </g>
  ),
  "black-heart": () => (
    <g>
      <Part d={HEART} c="black" />
      <Shine x={26} y={32} />
    </g>
  ),
  "crystal-ball": () => (
    <g>
      <Part d="M26 86 L32 70 Q33 68 36 68 L64 68 Q67 68 68 70 L74 86 Q50 91 26 86 Z" c="yellow" />
      <Circle cx={50} cy={42} r={33} c="purple" />
      <path d="M34 52 C40 40 54 38 60 46 C64 52 58 60 50 56" fill="none" stroke={PAL.purple[1]} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <path d={sparkle(62, 30, 7)} fill="#fff" />
      <path d={sparkle(40, 62, 4.5)} fill="#fff" />
      <circle cx="68" cy="56" r="2" fill="#fff" />
      <Shine x={34} y={24} r={8} />
    </g>
  ),
  "black-cat": () => (
    <g>
      <Part d="M70 84 C90 86 96 66 84 58 C79 56 76 61 79 64 C86 70 82 80 70 78 Z" c="black" />
      <Part d="M28 88 C22 68 30 54 50 54 C70 54 78 68 72 88 Q50 93 28 88 Z" c="black" />
      <Part d="M29 30 L30 6 L46 18 Z M71 30 L70 6 L54 18 Z" c="black" />
      <Part d="M27 36 C27 20 38 14 50 14 C62 14 73 20 73 36 C73 52 62 58 50 58 C38 58 27 52 27 36 Z" c="black" />
      <ellipse cx="41" cy="35" rx="4.6" ry="5.6" fill={PAL.yellow[0]} />
      <ellipse cx="59" cy="35" rx="4.6" ry="5.6" fill={PAL.yellow[0]} />
      <ellipse cx="41" cy="35" rx="1.6" ry="4.4" fill="#1d1824" />
      <ellipse cx="59" cy="35" rx="1.6" ry="4.4" fill="#1d1824" />
      <path d="M47 43 L53 43 L50 46.5 Z" fill="#f075a6" />
    </g>
  ),
  "eight-ball": () => (
    <g>
      <Circle cx={50} cy={53} r={35} c="black" />
      <circle cx="50" cy="46" r="15" fill="#fff" />
      <text x="50" y="53.5" textAnchor="middle" fontSize="21" fontWeight="800" fontFamily="inherit" fill={INK}>
        8
      </text>
      <Shine x={30} y={34} r={7} />
    </g>
  ),
  "full-moon": () => (
    <g>
      <circle cx="48" cy="52" r="42" fill={PAL.yellow[1]} opacity="0.45" />
      <Circle cx={48} cy={52} r={34} c="yellow" />
      <g fill={PAL.yellow[2]} opacity="0.75">
        <circle cx="36" cy="42" r="7" />
        <circle cx="60" cy="62" r="9" />
        <circle cx="62" cy="36" r="4.5" />
        <circle cx="34" cy="66" r="4.5" />
        <circle cx="48" cy="54" r="2.8" />
      </g>
      <path d={sparkle(84, 14, 7)} fill={PAL.yellow[2]} />
      <path d={sparkle(14, 14, 5)} fill={PAL.yellow[2]} />
      <path d={sparkle(88, 80, 4.5)} fill={PAL.yellow[2]} />
    </g>
  ),
  warning: () => (
    <g>
      <Part d="M50 10 C54 10 56 12 58 16 L90 76 C92 82 89 86 84 86 L16 86 C11 86 8 82 10 76 L42 16 C44 12 46 10 50 10 Z" c="yellow" />
      <path d="M45 36 Q50 30 55 36 L52.5 62 Q50 65 47.5 62 Z" fill={INK} />
      <circle cx="50" cy="73" r="5" fill={INK} />
    </g>
  ),
  mountain: () => (
    <g>
      <Part d="M42 88 L66 30 Q70 24 74 30 L92 72 L92 88 Z" c="grey" />
      <Part d="M66 30 Q70 24 74 30 L80 44 L75 41 L70 46 L65 40 L61 43 Z" c="white" />
      <Part d="M6 88 L38 18 Q42 11 46 18 L80 88 Z" c="brown" />
      <Part d="M38 18 Q42 11 46 18 L55 38 L49 34 L43 40 L37 33 L30 37 Z" c="white" />
      <Part d="M6 86 C20 76 38 78 50 84 C62 76 80 76 92 82 L92 86 Q92 88 90 88 L8 88 Q6 88 6 86 Z" c="green" />
    </g>
  ),
  "cake-slice": () => (
    <g>
      <Part d="M10 66 L84 34 Q90 32 90 38 L90 84 Q90 88 86 88 L14 88 Q8 88 8 84 L8 70 Q8 67 10 66 Z" c="tan" />
      <path d="M8 74 L90 74 L90 80 L8 80 Z" fill={PAL.pink[0]} />
      <path d="M24 60 L90 60 L90 54 L38 54 Z" fill={PAL.pink[0]} />
      <Part d="M6 66 L84 30 Q92 27 92 34 L92 40 C89 42 88 48 85 46 C82 44 82 40 79 42 L10 72 Q4 72 6 66 Z" c="white" />
      <g transform="translate(-6 6)">
      <Part d="M70 30 C63 24 65 12 73 12 C77 12 79 14 79 14 C79 14 81 12 85 12 C93 12 94 24 88 30 C84 34 74 34 70 30 Z" c="red" />
      <g fill={PAL.yellow[1]}>
        <circle cx="74" cy="20" r="1.3" />
        <circle cx="81" cy="24" r="1.3" />
        <circle cx="87" cy="19" r="1.3" />
        <circle cx="78" cy="29" r="1.3" />
      </g>
      <Part d="M72 14 C72 8 77 6 79 9 C81 6 86 8 86 14 C82 12 76 12 72 14 Z" c="green" />
      </g>
    </g>
  ),
  picture: () => (
    <g>
      <path d="M28 20 L50 7 L72 20" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="50" cy="7" r="3" fill={PAL.grey[2]} />
      <Box x={8} y={18} w={84} h={68} r={7} c="orange" />
      <Box x={17} y={27} w={66} h={50} r={3} c="blue" />
      <Circle cx={66} cy={41} r={7} c="yellow" />
      <Part d="M17 62 C30 48 46 50 58 60 C66 54 76 54 83 58 L83 74 Q83 77 80 77 L20 77 Q17 77 17 74 Z" c="green" />
    </g>
  ),
  waffle: () => (
    <g>
      <Box x={10} y={16} w={80} h={72} r={14} c="orange" />
      <g fill={PAL.orange[2]}>
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((k) => <rect key={r * 4 + k} x={17 + k * 17.5} y={23 + r * 15.5} width="13" height="11" rx="2.5" />),
        )}
      </g>
      <Box x={37} y={40} w={26} h={18} r={4} c="yellow" />
      <rect x="40" y="43" width="12" height="4" rx="2" fill="#fff" opacity="0.6" />
    </g>
  ),
  calendar: () => (
    <g>
      <Box x={12} y={16} w={76} h={72} r={8} c="white" />
      <Part d="M12 38 L12 24 Q12 16 20 16 L80 16 Q88 16 88 24 L88 38 Z" c="red" />
      <Box x={28} y={8} w={7} h={17} r={3.5} c="grey" />
      <Box x={65} y={8} w={7} h={17} r={3.5} c="grey" />
      <g fill={PAL.grey[0]}>
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((k) => <rect key={r * 4 + k} x={19 + k * 16.5} y={44 + r * 13.5} width="12" height="10" rx="2.5" />),
        )}
      </g>
      <rect x="52" y="57.5" width="12" height="10" rx="2.5" fill={PAL.red[0]} />
    </g>
  ),
  phone: () => (
    <g>
      <Box x={25} y={6} w={50} h={82} r={11} c="black" />
      <Box x={30} y={15} w={40} h={63} r={4} c="blue" />
      <rect x="43" y="9.5" width="14" height="2.6" rx="1.3" fill={PAL.black[1]} />
      {(
        [
          ["#ff6b78", "#ffd35c", "#5cc98d"],
          ["#a98bfa", "#ffab5e", "#4cc9c4"],
          ["#ff9ec4", "#fff", "#a3d977"],
        ] as const
      ).map((row, r) =>
        row.map((col, k) => <rect key={r * 3 + k} x={34 + k * 12} y={20 + r * 13} width="8.5" height="8.5" rx="2.5" fill={col} />),
      )}
      <rect x="42" y="82" width="16" height="2.6" rx="1.3" fill={PAL.black[1]} />
    </g>
  ),
};
