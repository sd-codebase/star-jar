import type { FC } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** Shared four-legged animal leg, with a dark hoof (same as batch02). */
function Legs({ xs, top, c, w = 8 }: { xs: number[]; top: number; c: Tone; w?: number }) {
  return (
    <g>
      {xs.map((x) => (
        <g key={x}>
          <Box x={x} y={top} w={w} h={88 - top} r={w / 2} c={c} />
          <rect x={x} y={82} width={w} height={6} rx={w / 2} fill={PAL.black[0]} />
        </g>
      ))}
    </g>
  );
}

/** A rounded bar from one point to another (arms, legs). */
function Limb({ x1, y1, x2, y2, w, c }: { x1: number; y1: number; x2: number; y2: number; w: number; c: Tone }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI - 90;
  return <Box x={x1 - w / 2} y={y1 - w / 2} w={w} h={len + w} r={w / 2} c={c} t={`rotate(${ang} ${x1} ${y1})`} />;
}

/** A circle with a round hole. */
function ring(cx: number, cy: number, r: number, h: number): string {
  return (
    `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z ` +
    `M${cx - h} ${cy} A${h} ${h} 0 1 0 ${cx + h} ${cy} A${h} ${h} 0 1 0 ${cx - h} ${cy} Z`
  );
}

/** Leaf like the apple leaf, pointing up from (0,0). */
const LEAF = "M0 0 C-10 -8 -12 -24 0 -36 C12 -24 10 -8 0 0 Z";

/** A "Z" for sleeping. */
const ZED = "M0 0 L12 0 L12 3.5 L5 10.5 L12 10.5 L12 14 L0 14 L0 10.5 L7 3.5 L0 3.5 Z";

const KID_BODY = "M28 88 C26 72 34 64 50 64 C66 64 74 72 72 88 Q50 92 28 88 Z";

export const DRAWINGS: Record<string, FC> = {
  cap: () => (
    <g>
      <Part d="M56 66 C70 60 88 62 92 70 C93 76 86 80 74 79 L54 76 Z" c="navy" />
      <Part d="M12 72 C10 46 26 26 48 26 C70 26 84 44 82 70 Q46 80 12 72 Z" c="red" />
      <g fill="none" stroke={PAL.red[2]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M48 28 C40 40 38 56 40 74 M48 28 C58 40 62 54 62 74" />
      </g>
      <Circle cx={48} cy={26} r={5} c="red" />
      <rect x="12" y="66" width="70" height="5" rx="2.5" fill={PAL.red[2]} opacity=".6" />
    </g>
  ),

  six: () => (
    <g>
      <Part
        d="M24 60 C24 30 36 10 58 10 C64 10 70 12 74 15 Q78 18 76 22 L73 27 Q71 30 67 28 C64 26 61 25 58 25 C47 25 41 34 40 46 C44 41 49 38 55 38 C68 38 78 48 78 62 C78 77 66 88 51 88 C35 88 24 76 24 60 Z M51 52 C45 52 40 57 40 63 C40 69 45 74 51 74 C57 74 62 69 62 63 C62 57 57 52 51 52 Z"
        c="orange"
      />
    </g>
  ),

  log: () => (
    <g>
      <Box x={10} y={44} w={74} h={42} r={20} c="brown" />
      <g fill="none" stroke={PAL.brown[2]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M22 56 L46 56 M30 66 L58 66 M20 76 L40 76" />
      </g>
      <Box x={36} y={30} w={9} h={18} r={4.5} c="brown" t="rotate(-15 40 46)" />
      <Part d={LEAF} c="green" t="translate(38 32) rotate(40) scale(.45)" />
      <Oval cx={80} cy={65} rx={12} ry={21} c="tan" />
      <g fill="none" stroke={PAL.tan[2]} strokeWidth="2.2">
        <ellipse cx="80" cy="65" rx="7.5" ry="14" />
        <ellipse cx="80" cy="65" rx="3.5" ry="7" />
      </g>
    </g>
  ),

  rat: () => (
    <g>
      <path d="M76 78 C88 80 92 68 86 58 C82 52 84 44 90 42" fill="none" stroke={PAL.pink[2]} strokeWidth="4.5" strokeLinecap="round" />
      <Oval cx={36} cy={85} rx={6} ry={3.2} c="pink" />
      <Oval cx={66} cy={85} rx={6} ry={3.2} c="pink" />
      <Part d="M30 84 C22 80 22 62 34 54 C46 46 66 46 76 56 C84 64 84 80 74 84 Q52 88 30 84 Z" c="brown" />
      <Part d="M6 68 C8 60 18 50 30 48 C40 47 46 54 44 64 C42 72 34 76 24 75 C16 74 9 72 6 68 Z" c="brown" />
      <Circle cx={34} cy={45} r={8} c="brown" />
      <circle cx="34" cy="45" r="4.5" fill={PAL.pink[0]} />
      <ellipse cx="25" cy="59" rx="2.6" ry="3.3" fill={INK} />
      <circle cx="7" cy="67" r="3.2" fill={PAL.pink[2]} />
      <g stroke={PAL.brown[2]} strokeWidth="1.8" strokeLinecap="round">
        <path d="M14 70 L8 78 M17 71 L14 80" />
      </g>
    </g>
  ),

  ship: () => (
    <g>
      <Box x={14} y={8} w={8} h={14} r={2} c="yellow" />
      <Box x={9} y={20} w={18} h={38} r={3} c="white" />
      <rect x="11" y="25" width="14" height="5" rx="1.5" fill={PAL.blue[2]} />
      <g fill={PAL.blue[0]}>
        <rect x="12" y="35" width="4" height="4" rx="1" />
        <rect x="20" y="35" width="4" height="4" rx="1" />
        <rect x="12" y="44" width="4" height="4" rx="1" />
        <rect x="20" y="44" width="4" height="4" rx="1" />
      </g>
      {(
        [
          [30, 45, "red"],
          [46, 45, "blue"],
          [62, 45, "green"],
          [78, 45, "orange"],
          [30, 33, "yellow"],
          [46, 33, "teal"],
          [62, 33, "red"],
          [46, 21, "orange"],
          [62, 21, "purple"],
        ] as [number, number, Tone][]
      ).map(([x, y, c]) => (
        <g key={`${x}-${y}`}>
          <Box x={x} y={y} w={15} h={11} r={1.5} c={c} />
          <path d={`M${x + 5} ${y + 2} L${x + 5} ${y + 9} M${x + 10} ${y + 2} L${x + 10} ${y + 9}`} stroke="#fff" strokeOpacity=".4" strokeWidth="1.4" />
        </g>
      ))}
      <Part d="M6 56 L96 50 L88 84 Q50 88 14 84 Z" c="black" />
      <path d="M10 74 L91 72" stroke={PAL.red[0]} strokeWidth="4" />
      <g fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
        <circle cx="80" cy="58.5" r="1.8" />
        <path d="M80 60.5 L80 67.5 M76.5 62.5 L83.5 62.5 M75 64.5 Q80 71 85 64.5" />
      </g>
    </g>
  ),

  camel: () => (
    <g>
      <Legs xs={[30, 40, 64, 74]} top={58} c="tan" />
      <Part d="M84 50 C90 56 90 66 86 72 C84 64 82 58 80 54 Z" c="brown" />
      <Part d="M26 58 C24 48 30 44 34 42 C36 26 46 22 50 32 C52 40 54 40 56 32 C60 20 72 24 74 38 C82 42 86 50 84 58 C82 66 76 68 70 68 L36 68 C30 68 26 64 26 58 Z" c="tan" />
      <Part d="M32 54 C24 54 20 50 18 42 C16 36 16 30 14 24 L24 22 C26 30 26 36 28 40 C30 44 34 46 36 48 Z" c="tan" />
      <Part d="M6 24 C6 16 12 12 20 12 C26 12 28 16 28 22 C28 28 22 30 16 30 C10 30 6 28 6 24 Z" c="tan" />
      <Oval cx={24} cy={12} rx={3} ry={4} c="tan" />
      <ellipse cx="18" cy="19" rx="2.3" ry="2.9" fill={INK} />
      <ellipse cx="8" cy="24" rx="1.6" ry="1.1" fill={PAL.tan[2]} />
    </g>
  ),

  chair: () => (
    <g>
      <Box x={31} y={60} w={7} h={22} r={3} c="brown" />
      <Box x={62} y={60} w={7} h={22} r={3} c="brown" />
      <Box x={24} y={10} w={9} h={50} r={4} c="brown" />
      <Box x={67} y={10} w={9} h={50} r={4} c="brown" />
      <Box x={20} y={8} w={60} h={13} r={6} c="brown" />
      <Box x={27} y={29} w={46} h={8} r={4} c="brown" />
      <Box x={16} y={56} w={68} h={10} r={4} c="brown" />
      <Box x={18} y={64} w={9} h={24} r={4} c="brown" />
      <Box x={73} y={64} w={9} h={24} r={4} c="brown" />
      <Box x={18} y={46} w={64} h={13} r={6} c="red" />
    </g>
  ),

  thumb: () => (
    <g>
      <Box x={70} y={50} w={18} h={34} r={5} c="blue" />
      <Box x={36} y={44} w={40} h={44} r={12} c="skin" />
      <Box x={40} y={12} w={17} h={42} r={8.5} c="skin" t="rotate(-8 48 40)" />
      <rect x="43" y="15" width="10" height="9" rx="4" fill="#fde9d8" transform="rotate(-8 48 40)" />
      {[48, 58, 68, 78].map((y) => (
        <Box key={y} x={22} y={y} w={30} h={10} r={5} c="skin" />
      ))}
      <g fill="none" stroke={PAL.skin[2]} strokeWidth="2" strokeLinecap="round">
        <path d="M26 58 L46 58 M26 68 L46 68 M26 78 L46 78" />
      </g>
    </g>
  ),

  brush: () => (
    <g transform="rotate(-24 50 58)">
      <Box x={34} y={60} w={60} h={16} r={8} c="purple" />
      <Box x={6} y={62} w={44} h={12} r={6} c="purple" />
      <rect x="62" y="63" width="26" height="4" rx="2" fill={PAL.purple[1]} opacity=".7" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Box key={i} x={8 + i * 8} y={42} w={6.5} h={21} r={2.5} c={i % 2 ? "white" : "teal"} />
      ))}
      <Part d="M6 42 C2 36 8 29 15 32 C17 24 28 24 30 31 C36 26 46 30 44 38 C47 42 43 45 38 44 L10 44 C8 44 7 43 6 42 Z" c="blue" />
      <path d="M10 39 C16 34 25 34 31 37 C35 39 38 38 41 36" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),

  bread: () => (
    <g>
      <Part d="M30 60 C28 42 40 34 60 34 C80 34 92 42 90 60 L88 82 Q60 88 32 82 Z" c="orange" />
      <g fill="none" stroke={PAL.orange[1]} strokeWidth="3" strokeLinecap="round">
        <path d="M52 40 L46 50 M66 40 L60 50 M80 42 L74 52" />
      </g>
      <Part d="M10 50 C6 36 14 28 24 30 C28 22 44 22 48 30 C58 28 64 36 58 50 L58 86 Q34 90 12 86 Z" c="brown" />
      <Part d="M15 52 C12 40 18 35 25 36 C29 29 42 29 45 36 C53 35 57 41 53 52 L53 82 Q34 85 16 82 Z" c="tan" />
      <g fill={PAL.tan[2]}>
        <circle cx="26" cy="50" r="1.6" />
        <circle cx="40" cy="58" r="1.6" />
        <circle cx="30" cy="70" r="1.6" />
        <circle cx="44" cy="74" r="1.6" />
      </g>
    </g>
  ),

  clown: () => (
    <g>
      <Part d={KID_BODY} c="yellow" />
      <g fill={PAL.red[0]}>
        <circle cx="40" cy="78" r="3.5" />
        <circle cx="58" cy="74" r="3.5" />
        <circle cx="54" cy="86" r="3" />
      </g>
      {[34, 42, 50, 58, 66].map((x) => (
        <Circle key={x} cx={x} cy={65} r={6} c="white" />
      ))}
      <Circle cx={22} cy={42} r={11} c="orange" />
      <Circle cx={78} cy={42} r={11} c="orange" />
      <Circle cx={26} cy={32} r={8} c="orange" />
      <Circle cx={74} cy={32} r={8} c="orange" />
      <Circle cx={50} cy={42} r={20} c="skin" />
      <Part d="M38 26 L50 2 L62 26 Q50 30 38 26 Z" c="blue" />
      <circle cx="50" cy="4" r="4" fill={PAL.red[0]} />
      <Eyes x={50} y={38} gap={14} s={0.8} />
      <Circle cx={50} cy={47} r={5} c="red" />
    </g>
  ),

  crown: () => (
    <g>
      <Part d="M14 74 L10 30 L32 48 L50 20 L68 48 L90 30 L86 74 Z" c="yellow" />
      <Circle cx={10} cy={28} r={5} c="yellow" />
      <Circle cx={50} cy={18} r={5} c="yellow" />
      <Circle cx={90} cy={28} r={5} c="yellow" />
      <Box x={12} y={68} w={76} h={18} r={5} c="orange" />
      <Circle cx={50} cy={77} r={5} c="red" />
      <Circle cx={30} cy={77} r={4} c="blue" />
      <Circle cx={70} cy={77} r={4} c="green" />
      <Oval cx={50} cy={52} rx={5} ry={7} c="pink" />
    </g>
  ),

  crocodile: () => (
    <g>
      <Part d="M62 78 C76 80 86 76 92 66 C94 74 90 82 80 86 C70 88 62 87 56 85 Z" c="green" />
      <Box x={42} y={72} w={11} h={16} r={5.5} c="green" />
      <Box x={68} y={72} w={11} h={16} r={5.5} c="green" />
      <Part d="M10 30 C20 40 28 52 34 66 C24 70 16 72 10 73 Z" c="pink" />
      <Part d="M28 66 C30 52 44 48 60 50 C74 52 86 58 90 70 C80 78 64 82 46 82 L34 80 C28 78 27 72 28 66 Z" c="green" />
      <g fill={PAL.green[2]}>
        <circle cx="54" cy="55" r="3.2" />
        <circle cx="65" cy="56" r="3.2" />
        <circle cx="76" cy="61" r="3.2" />
      </g>
      <path d="M13 72 L15 65 L18 71 Z M20 71 L22 64 L25 70 Z M27 69 L29 62 L32 68 Z" fill="#fff" />
      <Part d="M34 66 C24 70 14 72 7 73 C4 75 5 80 8 81 C20 81 32 79 42 76 Z" c="green" />
      <path d="M13 35 L12 42 L18 39 Z M18 41 L17 48 L23 46 Z M23 48 L22 55 L28 53 Z" fill="#fff" />
      <Part d="M46 58 C36 42 22 28 8 22 C4 24 4 30 7 33 C18 40 26 52 32 66 Z" c="green" />
      <Circle cx={42} cy={46} r={8} c="green" />
      <circle cx="42" cy="45" r="4.6" fill="#fff" />
      <ellipse cx="42.5" cy="45.5" rx="2.3" ry="3.1" fill={INK} />
      <ellipse cx="9" cy="25" rx="1.6" ry="1.2" fill={PAL.green[2]} />
    </g>
  ),


  dragon: () => (
    <g>
      <Part d="M30 50 C20 40 10 36 6 40 C10 44 8 50 12 54 C10 58 12 62 18 62 C18 66 22 70 28 68 Z" c="orange" />
      <Part d="M36 78 C26 84 14 84 10 76 C8 72 12 70 14 74 C18 78 26 76 32 72 Z" c="red" />
      <Part d="M8 76 L4 68 L14 72 Z" c="red" />
      <Box x={34} y={74} w={11} h={14} r={5} c="red" />
      <Box x={54} y={74} w={11} h={14} r={5} c="red" />
      <Oval cx={48} cy={64} rx={20} ry={20} c="red" />
      <Oval cx={54} cy={68} rx={11} ry={14} c="yellow" />
      <g fill={PAL.yellow[2]}>
        <rect x="46" y="62" width="16" height="2" rx="1" />
        <rect x="46" y="70" width="16" height="2" rx="1" />
      </g>
      <Part d="M50 18 L48 6 L56 14 Z M64 16 L66 4 L70 16 Z" c="tan" />
      <Circle cx={60} cy={30} r={14} c="red" />
      <Oval cx={72} cy={36} rx={10} ry={7} c="red" />
      <circle cx="79" cy="34" r="1.6" fill={PAL.red[2]} />
      <Eyes x={60} y={27} gap={10} s={0.7} />
      <Part d="M82 36 C86 30 90 32 90 28 C92 34 92 42 84 42 C88 40 86 38 82 36 Z" c="orange" />
    </g>
  ),

  flag: () => (
    <g>
      <Box x={22} y={10} w={7} h={78} r={3.5} c="grey" />
      <Circle cx={25.5} cy={10} r={5} c="yellow" />
      <Part d="M29 16 C42 10 54 22 68 16 C76 13 82 13 88 16 L88 52 C80 49 74 51 68 54 C54 60 42 48 29 52 Z" c="red" />
      <Box x={14} y={82} w={23} h={6} r={3} c="grey" />
    </g>
  ),

  glasses: () => (
    <g>
      <path d="M12 44 L6 40 M88 44 L94 40" stroke={PAL.navy[2]} strokeWidth="4" strokeLinecap="round" />
      <circle cx="30" cy="54" r="15" fill={PAL.glass[0]} />
      <circle cx="70" cy="54" r="15" fill={PAL.glass[0]} />
      <ellipse cx="25" cy="48" rx="5" ry="3" fill="#fff" opacity=".8" transform="rotate(-30 25 48)" />
      <ellipse cx="65" cy="48" rx="5" ry="3" fill="#fff" opacity=".8" transform="rotate(-30 65 48)" />
      <Part d={ring(30, 54, 20, 15) + " " + ring(70, 54, 20, 15)} c="navy" />
      <Part d="M44 48 C47 43 53 43 56 48 L56 53 C53 50 47 50 44 53 Z" c="navy" />
      <Box x={6} y={46} w={8} h={7} r={3.5} c="navy" />
      <Box x={86} y={46} w={8} h={7} r={3.5} c="navy" />
    </g>
  ),

  globe: () => (
    <g>
      <Oval cx={50} cy={84} rx={20} ry={5} c="brown" />
      <Box x={46} y={72} w={8} h={12} r={3} c="brown" />
      <Part d="M50 74 C28 74 14 58 14 40 C14 22 28 8 44 6 L44 10 C30 12 18 24 18 40 C18 56 32 70 50 70 Z" c="yellow" />
      <Circle cx={50} cy={40} r={26} c="blue" />
      <Part d="M34 24 C42 18 52 22 50 30 C48 36 40 34 40 42 C40 50 32 50 30 42 C28 34 28 28 34 24 Z M58 46 C64 42 72 44 72 52 C72 58 64 62 60 58 C56 54 54 50 58 46 Z" c="green" />
      <Shine x={38} y={26} r={5} />
    </g>
  ),

  plane: () => (
    <g>
      <Part d="M8 48 C8 42 20 38 44 36 L56 36 C80 38 92 42 92 48 C92 52 84 54 56 54 L44 54 C16 54 8 52 8 48 Z" c="orange" />
      <path d="M14 46 L28 46 M72 46 L86 46" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <Part d="M30 80 C30 76 38 74 44 74 L56 74 C62 74 70 76 70 80 C70 84 62 85 56 85 L44 85 C38 85 30 84 30 80 Z" c="orange" />
      <Box x={42} y={14} w={16} h={72} r={8} c="red" />
      <Oval cx={50} cy={32} rx={5} ry={8} c="glass" />
      <Box x={47} y={66} w={6} h={16} r={3} c="red" />
      <rect x="30" y="9" width="40" height="5" rx="2.5" fill={PAL.black[0]} />
      <circle cx="50" cy="12" r="4" fill={PAL.grey[0]} />
    </g>
  ),

  plant: () => (
    <g>
      <Part d={LEAF} c="green" t="translate(50 58) rotate(-60) scale(1.05)" />
      <Part d={LEAF} c="green" t="translate(50 58) rotate(60) scale(1.05)" />
      <Part d={LEAF} c="lime" t="translate(50 58) rotate(-28) scale(1.15)" />
      <Part d={LEAF} c="lime" t="translate(50 58) rotate(28) scale(1.15)" />
      <Part d={LEAF} c="green" t="translate(50 58) scale(1.3)" />
      <Part d="M28 62 L72 62 L66 86 Q50 90 34 86 Z" c="orange" />
      <Box x={24} y={56} w={52} h={11} r={4} c="orange" />
    </g>
  ),

  planet: () => {
    const front = "M6 0 A44 15 0 0 0 94 0 L84 0 A34 8 0 0 1 16 0 Z";
    const back = "M6 0 A44 15 0 0 1 94 0 L84 0 A34 8 0 0 0 16 0 Z";
    return (
      <g>
        <Part d={back} c="yellow" t="translate(0 50) rotate(-18 50 0)" />
        <Circle cx={50} cy={50} r={27} c="purple" />
        <g fill="none" stroke={PAL.purple[2]} strokeWidth="3" strokeLinecap="round" opacity=".7">
          <path d="M27 38 C40 34 60 32 74 36 M24 60 C40 62 60 60 76 56" />
        </g>
        <Part d={front} c="yellow" t="translate(0 50) rotate(-18 50 0)" />
        <Shine x={38} y={34} r={5} />
      </g>
    );
  },

  prize: () => (
    <g>
      <Part d={ring(24, 34, 12, 6)} c="yellow" />
      <Part d={ring(76, 34, 12, 6)} c="yellow" />
      <Part d="M24 14 L76 14 L76 30 C76 48 64 58 50 58 C36 58 24 48 24 30 Z" c="yellow" />
      <Box x={44} y={54} w={12} h={16} r={3} c="yellow" />
      <Box x={32} y={66} w={36} h={8} r={4} c="orange" />
      <Box x={26} y={72} w={48} h={16} r={4} c="brown" />
      <Part d="M50 22 L53.5 30 L62 30.5 L55.5 36 L57.5 44 L50 39.5 L42.5 44 L44.5 36 L38 30.5 L46.5 30 Z" c="orange" />
      <rect x="38" y="77" width="24" height="5" rx="2.5" fill={PAL.yellow[1]} />
      <Shine x={32} y={24} r={4} />
    </g>
  ),

  princess: () => (
    <g>
      <Part d="M30 46 C26 24 36 14 50 14 C64 14 74 24 70 46 C72 60 76 70 72 76 L28 76 C24 70 28 60 30 46 Z" c="yellow" />
      <Part d="M18 88 C20 72 32 54 42 48 L58 48 C68 54 80 72 82 88 Q50 92 18 88 Z" c="pink" />
      <Part d="M38 60 L62 60 L58 48 L42 48 Z" c="pink" />
      <path d="M22 80 C34 84 66 84 78 80" stroke={PAL.pink[1]} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Circle cx={50} cy={34} r={13} c="skin" />
      <Part d="M37 32 C38 24 44 20 50 20 C56 20 62 24 63 32 C56 26 44 26 37 32 Z" c="yellow" />
      <Part d="M40 22 L42 12 L46 18 L50 9 L54 18 L58 12 L60 22 Z" c="grey" />
      <circle cx="50" cy="15" r="2.4" fill={PAL.pink[2]} />
      <Eyes x={50} y={36} gap={10} s={0.7} />
    </g>
  ),

  pretzel: () => {
    const p =
      "M50 52 C56 62 62 70 66 74 M50 52 C44 62 38 70 34 74 M50 52 C58 40 58 26 46 22 C30 18 14 30 16 52 C18 74 36 86 50 86 C64 86 82 74 84 52 C86 30 70 18 54 22 C42 26 42 40 50 52";
    return (
      <g>
        <path d={p} fill="none" stroke={PAL.brown[2]} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 2)" />
        <path d={p} fill="none" stroke={PAL.brown[0]} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d={p} fill="none" stroke={PAL.brown[1]} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" transform="translate(-1 -2.5)" opacity=".7" />
        <g fill="#fff">
          <rect x="22" y="40" width="3.5" height="3.5" rx="1" />
          <rect x="30" y="76" width="3.5" height="3.5" rx="1" />
          <rect x="74" y="40" width="3.5" height="3.5" rx="1" />
          <rect x="66" y="76" width="3.5" height="3.5" rx="1" />
          <rect x="48" y="84" width="3.5" height="3.5" rx="1" />
          <rect x="36" y="22" width="3.5" height="3.5" rx="1" />
          <rect x="62" y="22" width="3.5" height="3.5" rx="1" />
        </g>
      </g>
    );
  },

  skate: () => (
    <g>
      <path d="M18 78 L78 78 C86 78 90 74 88 68" fill="none" stroke={PAL.grey[2]} strokeWidth="4" strokeLinecap="round" />
      <Box x={28} y={70} w={5} h={10} r={2} c="grey" />
      <Box x={62} y={70} w={5} h={10} r={2} c="grey" />
      <Part d="M14 86 L84 86 C90 86 92 82 90 78 L86 82 L14 82 C10 82 10 86 14 86 Z" c="grey" />
      <Part d="M22 14 L50 14 L50 46 C64 48 80 52 82 62 C84 70 80 72 74 72 L22 72 C18 72 16 70 16 66 L18 20 C18 16 20 14 22 14 Z" c="white" />
      <Box x={18} y={10} w={34} h={10} r={5} c="teal" />
      <g fill="none" stroke={PAL.teal[0]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M44 24 L54 28 M44 32 L56 36 M44 40 L58 44 M50 48 L62 52" />
      </g>
      <rect x="16" y="66" width="66" height="6" rx="3" fill={PAL.teal[0]} />
    </g>
  ),

  ski: () => (
    <g>
      <g transform="rotate(-14 50 50)">
        <Box x={30} y={12} w={12} h={76} r={6} c="red" />
        <Box x={32} y={50} w={8} h={12} r={2} c="black" />
      </g>
      <g transform="rotate(14 50 50)">
        <Box x={58} y={12} w={12} h={76} r={6} c="red" />
        <Box x={60} y={50} w={8} h={12} r={2} c="black" />
      </g>
      <g stroke={PAL.grey[2]} strokeWidth="3.5" strokeLinecap="round">
        <path d="M18 18 L30 84 M82 18 L70 84" />
      </g>
      <Box x={14} y={10} w={8} h={14} r={4} c="blue" />
      <Box x={78} y={10} w={8} h={14} r={4} c="blue" />
      <Oval cx={29} cy={78} rx={6} ry={2.5} c="blue" />
      <Oval cx={71} cy={78} rx={6} ry={2.5} c="blue" />
    </g>
  ),

  skunk: () => (
    <g>
      <Part d="M62 66 C58 46 62 24 76 14 C86 8 94 16 92 30 C90 44 84 56 78 70 Z" c="black" />
      <path d="M66 62 C64 46 68 30 78 20 C82 16 88 18 88 24" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <Box x={30} y={70} w={9} h={18} r={4.5} c="black" />
      <Box x={60} y={70} w={9} h={18} r={4.5} c="black" />
      <Part d="M24 66 C24 54 34 48 48 48 C62 48 72 54 72 66 C72 76 64 80 50 80 L36 80 C28 80 24 74 24 66 Z" c="black" />
      <path d="M28 54 C40 46 56 46 70 56" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <Circle cx={22} cy={40} r={6} c="black" />
      <Part d="M6 54 C6 44 14 38 24 38 C34 38 38 46 36 54 C34 62 26 64 18 64 C10 64 6 60 6 54 Z" c="black" />
      <path d="M22 38 L19 54" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="14" cy="50" rx="2.3" ry="2.9" fill={INK} />
      <ellipse cx="25" cy="50" rx="2.3" ry="2.9" fill={INK} />
      <circle cx="12" cy="59" r="2.5" fill={PAL.pink[2]} />
    </g>
  ),

  sled: () => (
    <g>
      <path d="M12 82 L78 82 C88 82 94 74 90 64 C88 58 82 58 82 64" fill="none" stroke={PAL.grey[2]} strokeWidth="6" strokeLinecap="round" />
      <Box x={24} y={60} w={7} h={22} r={3} c="grey" />
      <Box x={60} y={60} w={7} h={22} r={3} c="grey" />
      <Part d="M8 58 C8 52 11 50 16 50 L80 50 C88 50 90 56 86 62 C84 66 80 68 76 68 L16 68 C11 68 8 64 8 58 Z" c="red" />
      <g fill={PAL.red[2]}>
        <rect x="30" y="50" width="3.5" height="18" />
        <rect x="54" y="50" width="3.5" height="18" />
      </g>
      <path d="M84 54 C90 44 92 36 86 28" fill="none" stroke={PAL.tan[2]} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),


  sloth: () => (
    <g>
      <Box x={6} y={12} w={84} h={10} r={5} c="brown" />
      <Part d={LEAF} c="green" t="translate(16 14) rotate(-120) scale(.4)" />
      <Part d={LEAF} c="green" t="translate(80 14) rotate(130) scale(.4)" />
      <Limb x1={34} y1={20} x2={40} y2={50} w={11} c="tan" />
      <Limb x1={66} y1={20} x2={60} y2={50} w={11} c="tan" />
      <g fill={PAL.black[0]}>
        <rect x="29" y="13" width="3" height="10" rx="1.5" />
        <rect x="34" y="13" width="3" height="10" rx="1.5" />
        <rect x="63" y="13" width="3" height="10" rx="1.5" />
        <rect x="68" y="13" width="3" height="10" rx="1.5" />
      </g>
      <Oval cx={50} cy={64} rx={20} ry={22} c="tan" />
      <Circle cx={50} cy={44} r={15} c="tan" />
      <Oval cx={50} cy={46} rx={12} ry={9} c="white" />
      <ellipse cx="44" cy="45" rx="5" ry="3.5" fill={PAL.brown[2]} transform="rotate(20 44 45)" />
      <ellipse cx="56" cy="45" rx="5" ry="3.5" fill={PAL.brown[2]} transform="rotate(-20 56 45)" />
      <Eyes x={50} y={45} gap={12} s={0.5} />
      <ellipse cx="50" cy="50.5" rx="2.6" ry="1.8" fill={INK} />
      <Oval cx={40} cy={82} rx={7} ry={6} c="tan" />
      <Oval cx={60} cy={82} rx={7} ry={6} c="tan" />
    </g>
  ),

  sleep: () => (
    <g>
      <Oval cx={24} cy={66} rx={19} ry={12} c="white" />
      <Part d="M36 70 C36 60 44 56 58 56 L84 56 C90 56 92 60 92 66 L92 82 C92 86 90 88 86 88 L40 88 C36 88 34 84 36 80 Z" c="purple" />
      <g fill={PAL.yellow[0]}>
        <circle cx="54" cy="70" r="2.6" />
        <circle cx="70" cy="64" r="2.6" />
        <circle cx="82" cy="78" r="2.6" />
        <circle cx="62" cy="80" r="2.6" />
      </g>
      <Circle cx={30} cy={56} r={16} c="skin" />
      <Part d="M14 54 C12 38 24 30 36 32 C48 34 56 42 62 52 C58 54 54 52 50 48 C42 42 28 44 14 54 Z" c="blue" />
      <Circle cx={63} cy={53} r={5} c="white" />
      <path d="M20 60 C22 63.5 26 63.5 28 60 M32 60 C34 63.5 38 63.5 40 60" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <Part d={ZED} c="blue" t="translate(66 26)" />
      <Part d={ZED} c="blue" t="translate(80 12) scale(.7)" />
    </g>
  ),


  smile: () => (
    <g>
      <Circle cx={50} cy={50} r={38} c="yellow" />
      <path d="M28 42 C31 34 39 34 42 42 M58 42 C61 34 69 34 72 42" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M32 60 C40 70 60 70 68 60" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    </g>
  ),

  sneaker: () => (
    <g>
      <Part d="M8 72 C8 64 14 60 24 58 L40 54 C44 46 48 38 54 32 C58 28 62 26 68 26 L80 26 C86 26 90 30 90 38 L90 74 L8 74 Z" c="blue" />
      <Box x={60} y={22} w={26} h={10} r={5} c="red" />
      <g fill="#fff">
        <rect x="42" y="46" width="14" height="4.5" rx="2.25" transform="rotate(-35 49 48)" />
        <rect x="48" y="38" width="14" height="4.5" rx="2.25" transform="rotate(-35 55 40)" />
        <rect x="54" y="31" width="14" height="4.5" rx="2.25" transform="rotate(-35 61 33)" />
      </g>
      <path d="M60 64 C66 52 76 46 88 46" fill="none" stroke={PAL.red[0]} strokeWidth="5" strokeLinecap="round" />
      <Box x={6} y={70} w={88} h={16} r={8} c="white" />
      <path d="M10 79 L90 79" stroke={PAL.grey[0]} strokeWidth="2.5" />
    </g>
  ),


  sponge: () => (
    <g>
      <Box x={12} y={40} w={76} h={46} r={8} c="yellow" />
      <Box x={12} y={30} w={76} h={16} r={6} c="green" />
      <g fill={PAL.yellow[2]}>
        <circle cx="24" cy="58" r="3.5" />
        <circle cx="40" cy="70" r="4" />
        <circle cx="58" cy="56" r="3" />
        <circle cx="74" cy="72" r="4" />
        <circle cx="30" cy="78" r="2.5" />
        <circle cx="62" cy="78" r="2.5" />
        <circle cx="78" cy="56" r="2.5" />
      </g>
      <Circle cx={30} cy={18} r={9} c="glass" />
      <Circle cx={48} cy={12} r={6} c="glass" />
      <Circle cx={64} cy={20} r={7} c="glass" />
      <Shine x={27} y={15} r={3} />
      <Shine x={46} y={10} r={2} />
      <Shine x={62} y={17} r={2.4} />
    </g>
  ),

  straw: () => (
    <g>
      <Part d="M50 46 L50 18 C50 14 52 12 56 12 L72 6 L74 12 L58 18 L58 46 Z" c="blue" />
      <Part d="M24 40 L76 40 L70 86 Q50 90 30 86 Z" c="red" />
      <Part d="M28 56 L72 56 L70 70 L30 70 Z" c="white" />
      <Box x={20} y={32} w={60} h={11} r={5.5} c="white" />
      <Shine x={34} y={50} r={3.5} />
    </g>
  ),


  swan: () => (
    <g>
      <Part d="M48 62 C46 44 56 30 72 24 C80 22 88 26 90 34 C86 34 84 38 86 42 C82 42 80 46 82 50 C78 52 78 58 80 62 Z" c="white" />
      <g fill="none" stroke={PAL.grey[0]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M60 40 C66 36 74 36 80 38 M58 50 C64 46 72 46 78 48" />
      </g>
      <Part d="M22 66 C22 58 32 56 46 58 L76 58 C84 52 90 52 92 54 C92 68 84 80 62 82 L36 82 C26 82 22 74 22 66 Z" c="white" />
      <Part d="M42 68 C29 56 27 44 33 36 C40 24 36 8 22 8 L20 20 C26 20 28 24 23 32 C17 44 19 58 30 72 Z" c="white" />
      <Part d="M16 12 C11 13 7 18 5 23 C10 23 15 21 19 19 Z" c="orange" />
      <Circle cx={22} cy={15} r={8} c="white" />
      <ellipse cx="20" cy="13.5" rx="2.2" ry="2.8" fill={INK} />
      <Part d="M6 82 C14 78 22 86 30 82 C38 78 46 86 54 82 C62 78 70 86 78 82 C84 79 90 82 94 84 L94 88 L6 88 Z" c="blue" />
    </g>
  ),


  swim: () => (
    <g>
      <Limb x1={62} y1={64} x2={68} y2={30} w={10} c="skin" />
      <Limb x1={68} y1={30} x2={82} y2={34} w={9} c="skin" />
      <Circle cx={84} cy={36} r={6} c="skin" />
      <Circle cx={42} cy={48} r={14} c="skin" />
      <Part d="M28 46 C28 34 36 30 44 30 C52 30 58 36 57 46 Z" c="red" />
      <Box x={30} y={46} w={26} h={7} r={3.5} c="glass" />
      <Eyes x={43} y={50} gap={12} s={0.5} />
      <Part d="M6 62 C14 56 22 64 30 58 C38 52 46 62 54 58 C62 54 70 62 78 58 C84 55 90 58 94 60 L94 86 Q50 90 6 86 Z" c="blue" />
      <path d="M14 74 C20 70 26 76 32 72 M56 76 C62 72 68 78 74 74" fill="none" stroke={PAL.blue[1]} strokeWidth="3" strokeLinecap="round" />
      <g fill={PAL.blue[0]}>
        <circle cx="90" cy="46" r="2.5" />
        <circle cx="86" cy="52" r="2" />
        <circle cx="20" cy="50" r="2.5" />
      </g>
    </g>
  ),

  squid: () => (
    <g>
      {[30, 38, 46, 54, 62, 70].map((x, i) => (
        <Part
          key={x}
          d={`M${x - 3.5} 58 C${x - 4} 66 ${x + (i % 2 ? 3 : -3)} 72 ${x - 1} 80 C${x - 2} 84 ${x + 3} 84 ${x + 3} 80 C${x + 5} 72 ${x + 3} 66 ${x + 3.5} 58 Z`}
          c="orange"
        />
      ))}
      <Part d="M34 56 C26 66 20 76 16 82 C13 86 18 89 21 85 C26 78 32 70 38 62 Z" c="orange" />
      <Part d="M66 56 C74 66 80 76 84 82 C87 86 82 89 79 85 C74 78 68 70 62 62 Z" c="orange" />
      <Part d="M50 4 C58 10 64 18 66 26 L80 34 C78 40 72 42 66 40 L66 54 C66 62 60 64 50 64 C40 64 34 62 34 54 L34 40 C28 42 22 40 20 34 L34 26 C36 18 42 10 50 4 Z" c="orange" />
      <g fill={PAL.orange[1]}>
        <circle cx="46" cy="22" r="2.5" />
        <circle cx="54" cy="30" r="2" />
        <circle cx="44" cy="36" r="2" />
      </g>
      <Eyes x={50} y={52} gap={16} s={0.9} />
    </g>
  ),

  wrench: () => (
    <g transform="rotate(-45 50 50)">
      <Box x={42} y={30} w={16} h={56} r={8} c="grey" />
      <Part d="M34 10 C34 6 36 4 40 6 L44 18 L56 18 L60 6 C64 4 66 6 66 10 L70 22 C72 32 64 40 50 40 C36 40 28 32 30 22 Z" c="grey" />
      <circle cx="50" cy="78" r="4" fill={PAL.grey[2]} />
      <rect x="47" y="46" width="6" height="22" rx="3" fill={PAL.grey[2]} opacity=".6" />
    </g>
  ),

  hug: () => (
    <g>
      <Part d="M10 88 C8 70 18 58 34 58 C46 58 54 68 54 88 Q30 92 10 88 Z" c="red" />
      <Part d="M46 88 C46 68 54 58 66 58 C82 58 92 70 90 88 Q70 92 46 88 Z" c="blue" />
      <g transform="rotate(10 36 42)">
        <Circle cx={36} cy={40} r={16} c="skin" />
        <Part d="M20 40 C17 22 29 18 37 18 C47 18 55 24 52 40 C49 32 43 28 37 30 C31 28 23 32 20 40 Z" c="brown" />
        <Eyes x={39} y={43} gap={9} s={0.6} />
      </g>
      <g transform="rotate(-10 64 42)">
        <Circle cx={64} cy={40} r={16} c="skin" />
        <Part d="M48 40 C45 22 55 18 63 18 C71 18 83 22 80 40 C77 34 71 28 63 30 C57 28 51 32 48 40 Z" c="black" />
        <Eyes x={61} y={43} gap={9} s={0.6} />
      </g>
      <Limb x1={72} y1={80} x2={24} y2={64} w={11} c="blue" />
      <Circle cx={22} cy={63} r={6.5} c="skin" />
      <Limb x1={28} y1={80} x2={76} y2={64} w={11} c="red" />
      <Circle cx={78} cy={63} r={6.5} c="skin" />
      <Part d="M50 10 C46 2 36 4 38 12 C40 18 50 22 50 22 C50 22 60 18 62 12 C64 4 54 2 50 10 Z" c="pink" />
    </g>
  ),


  rock: () => (
    <g>
      <Part d="M68 88 L70 78 L80 72 L90 78 L90 88 Z" c="grey" />
      <Part d="M10 86 Q8 76 13 66 L24 50 Q28 44 34 42 L50 34 Q56 32 62 36 L76 46 Q80 50 82 56 L84 74 Q85 80 80 86 Q46 90 10 86 Z" c="grey" />
      <path d="M24 52 L34 44 L50 36 L44 50 L30 58 Z" fill={PAL.grey[1]} />
      <path d="M62 38 L76 48 L80 58 L66 52 Z" fill={PAL.grey[1]} />
      <path d="M44 50 L58 60 L66 52" fill="none" stroke={PAL.grey[2]} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),


  teapot: () => (
    <g>
      <Part d="M24 58 C18 56 12 46 8 38 C6 34 10 32 12 34 C18 40 22 46 28 48 Z" c="teal" />
      <Part d={ring(78, 58, 14, 8)} c="teal" />
      <Part d="M50 32 C70 32 80 46 80 62 C80 78 70 86 50 86 C30 86 20 78 20 62 C20 46 30 32 50 32 Z" c="teal" />
      <g fill="#fff">
        <circle cx="38" cy="54" r="3" />
        <circle cx="56" cy="48" r="3" />
        <circle cx="64" cy="64" r="3" />
        <circle cx="44" cy="72" r="3" />
      </g>
      <Oval cx={50} cy={32} rx={20} ry={5} c="teal" />
      <Part d="M36 32 C36 24 42 20 50 20 C58 20 64 24 64 32 Z" c="teal" />
      <Circle cx={50} cy={17} r={5} c="yellow" />
    </g>
  ),
};
