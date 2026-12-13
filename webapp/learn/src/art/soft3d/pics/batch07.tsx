import type { FC, ReactNode } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/* ---------- helpers for this batch ---------- */

/** A ring shape (a circle with a hole). */
function ring(cx: number, cy: number, R: number, r: number) {
  return (
    `M${cx - R} ${cy} A${R} ${R} 0 1 0 ${cx + R} ${cy} A${R} ${R} 0 1 0 ${cx - R} ${cy} Z ` +
    `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z`
  );
}

/** A padlock. open = shackle lifted up and to the side. */
function Lock({ open }: { open: boolean }) {
  const shackle = "M30 52 L30 34 A20 20 0 0 1 70 34 L70 52 L60 52 L60 34 A10 10 0 0 0 40 34 L40 52 Z";
  return (
    <g>
      <Part d={shackle} c="grey" t={open ? "translate(10 -14) rotate(-18 70 40)" : "translate(0 2)"} />
      <Box x={20} y={46} w={60} h={42} r={10} c="yellow" />
      <circle cx="50" cy="62" r="6" fill={INK} />
      <path d="M47 63 L53 63 L55 76 L45 76 Z" fill={INK} />
    </g>
  );
}

/** A plain feeling face. */
function Face({ c = "yellow", children }: { c?: Tone; children: ReactNode }) {
  return (
    <g>
      <Circle cx={50} cy={50} r={38} c={c} />
      {children}
    </g>
  );
}

/** A child body (shirt). */
const KID_BODY = "M28 88 C26 72 34 64 50 64 C66 64 74 72 72 88 Q50 92 28 88 Z";
/** A grown-up body (shirt), wider and taller. */
const BIG_BODY = "M20 88 C18 66 30 58 50 58 C70 58 82 66 80 88 Q50 92 20 88 Z";

export const DRAWINGS: Record<string, FC> = {
  open: () => <Lock open />,
  closed: () => <Lock open={false} />,

  boy: () => (
    <g>
      <Part d={KID_BODY} c="blue" />
      <Circle cx={50} cy={42} r={22} c="skin" />
      <Part d="M27 42 C24 20 38 14 50 14 C64 14 77 20 73 42 C70 33 62 28 54 30 C48 26 36 30 27 42 Z" c="brown" />
      <Eyes x={50} y={46} gap={15} s={0.8} />
    </g>
  ),
  girl: () => (
    <g>
      <Part d="M30 88 C30 74 38 64 50 64 C62 64 70 74 70 88 Q50 92 30 88 Z" c="pink" />
      <Circle cx={22} cy={40} r={10} c="orange" />
      <Circle cx={78} cy={40} r={10} c="orange" />
      <Circle cx={50} cy={42} r={22} c="skin" />
      <Part d="M27 42 C24 20 38 14 50 14 C62 14 76 20 73 42 C68 32 60 30 50 32 C42 30 32 32 27 42 Z" c="orange" />
      <circle cx="29" cy="31" r="3.5" fill={PAL.pink[2]} />
      <circle cx="71" cy="31" r="3.5" fill={PAL.pink[2]} />
      <Eyes x={50} y={46} gap={15} s={0.8} />
    </g>
  ),
  young: () => (
    <g>
      <Oval cx={50} cy={74} rx={22} ry={15} c="yellow" />
      <Oval cx={32} cy={84} rx={9} ry={5} c="skin" />
      <Oval cx={68} cy={84} rx={9} ry={5} c="skin" />
      <Circle cx={50} cy={40} r={25} c="skin" />
      <Part d="M50 16 C46 8 54 4 58 8 C54 8 52 11 55 15 Z" c="brown" />
      <Eyes x={50} y={44} gap={16} s={0.8} />
      <Oval cx={50} cy={56} rx={6} ry={4} c="blue" />
    </g>
  ),
  old: () => (
    <g>
      <Part d={BIG_BODY} c="brown" />
      <Box x={76} y={58} w={5} h={30} r={2.5} c="black" />
      <Part d="M78 60 C78 50 90 50 90 58 L85 58 C85 55 83 55 83 60 Z" c="black" />
      <Circle cx={50} cy={36} r={20} c="skin" />
      <Part d="M30 40 C26 30 30 24 36 24 C38 30 36 36 34 44 Z M70 40 C74 30 70 24 64 24 C62 30 64 36 66 44 Z" c="white" />
      <Part d="M40 50 C44 46 56 46 60 50 C56 54 44 54 40 50 Z" c="white" />
      <g fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round">
        <circle cx="43" cy="39" r="5.5" />
        <circle cx="57" cy="39" r="5.5" />
        <path d="M48.5 39 L51.5 39" />
      </g>
      <g fill={INK}>
        <circle cx="43" cy="39" r="2.4" />
        <circle cx="57" cy="39" r="2.4" />
      </g>
    </g>
  ),
  man: () => (
    <g>
      <Part d={BIG_BODY} c="navy" />
      <path d="M44 60 L50 70 L56 60 Z" fill="#fff" />
      <Circle cx={50} cy={36} r={20} c="skin" />
      <Part d="M29 38 C26 18 38 13 50 13 C62 13 74 18 71 38 C70 30 64 26 50 26 C38 26 31 30 29 38 Z" c="black" />
      <Part d="M32 42 C32 60 68 60 68 42 C66 52 60 55 50 55 C40 55 34 52 32 42 Z" c="black" />
      <Eyes x={50} y={39} gap={14} s={0.75} />
    </g>
  ),
  woman: () => (
    <g>
      <Part d="M26 70 C18 40 26 12 50 12 C74 12 82 40 74 70 Z" c="brown" />
      <Part d={BIG_BODY} c="purple" />
      <Circle cx={50} cy={37} r={19} c="skin" />
      <Part d="M30 40 C28 20 40 15 50 15 C62 15 72 20 70 40 C64 28 52 24 46 28 C40 30 34 33 30 40 Z" c="brown" />
      <Eyes x={50} y={41} gap={14} s={0.75} />
      <circle cx="31" cy="46" r="2.5" fill={PAL.yellow[0]} />
      <circle cx="69" cy="46" r="2.5" fill={PAL.yellow[0]} />
    </g>
  ),

  laughing: () => (
    <Face>
      <g fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 36 L38 41 L28 46" />
        <path d="M72 36 L62 41 L72 46" />
      </g>
      <path d="M28 54 L72 54 C72 70 62 78 50 78 C38 78 28 70 28 54 Z" fill={INK} />
      <path d="M38 70 C44 66 56 66 62 70 C58 75 54 78 50 78 C46 78 42 75 38 70 Z" fill={PAL.red[0]} />
      <path d="M16 44 C12 52 14 56 18 56 C22 56 23 52 16 44 Z" fill={PAL.blue[0]} />
      <path d="M84 44 C88 52 86 56 82 56 C78 56 77 52 84 44 Z" fill={PAL.blue[0]} />
    </Face>
  ),
  crying: () => (
    <Face>
      <g fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round">
        <path d="M28 40 C32 44 38 44 42 40" />
        <path d="M58 40 C62 44 68 44 72 40" />
        <path d="M38 70 C44 62 56 62 62 70" />
      </g>
      <path d="M31 44 L39 44 L40 86 L30 86 Z" fill={PAL.blue[0]} opacity="0.85" />
      <path d="M61 44 L69 44 L70 86 L60 86 Z" fill={PAL.blue[0]} opacity="0.85" />
    </Face>
  ),
  sick: () => (
    <Face c="lime">
      <g fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round">
        <path d="M30 42 C34 39 40 39 44 42" />
        <path d="M56 42 C60 39 66 39 70 42" />
      </g>
      <ellipse cx="46" cy="64" rx="5" ry="4" fill={INK} />
      <Part d="M48 62 L82 50 Q86 49 87 53 Q88 56 84 58 L50 68 Z" c="white" />
      <circle cx="84" cy="54" r="4" fill={PAL.red[2]} />
      <Part d="M24 18 C18 30 20 36 25 36 C30 36 31 30 24 18 Z" c="blue" />
    </Face>
  ),
  healthy: () => (
    <g>
      <Part d="M30 88 C28 70 36 60 50 60 C64 60 72 70 70 88 Q50 92 30 88 Z" c="green" />
      <Part d="M34 66 C24 58 20 44 24 28 L32 28 C30 42 34 52 42 60 Z" c="skin" />
      <Part d="M66 66 C76 58 80 44 76 28 L68 28 C70 42 66 52 58 60 Z" c="skin" />
      <Box x={14} y={20} w={72} h={6} r={3} c="grey" />
      <Box x={10} y={12} w={10} h={22} r={4} c="black" />
      <Box x={80} y={12} w={10} h={22} r={4} c="black" />
      <Circle cx={50} cy={44} r={16} c="skin" />
      <Part d="M34 42 C33 30 42 26 50 26 C58 26 67 30 66 42 C62 35 56 34 50 34 C44 34 38 35 34 42 Z" c="brown" />
      <Eyes x={50} y={47} gap={12} s={0.7} />
    </g>
  ),

  light: () => (
    <g>
      <g stroke={PAL.yellow[2]} strokeWidth="3" strokeLinecap="round">
        <path d="M50 4 L50 9" />
        <path d="M18 18 L22 22" />
        <path d="M82 18 L78 22" />
        <path d="M8 46 L13 46" />
        <path d="M92 46 L87 46" />
      </g>
      <Part d="M50 12 C68 12 78 26 78 40 C78 52 68 58 64 66 L36 66 C32 58 22 52 22 40 C22 26 32 12 50 12 Z" c="yellow" />
      <Shine x={38} y={30} r={7} />
      <Box x={36} y={64} w={28} h={16} r={4} c="grey" />
      <path d="M37 70 L63 70 M37 75 L63 75" stroke={PAL.grey[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Part d="M42 80 L58 80 C58 86 54 88 50 88 C46 88 42 86 42 80 Z" c="black" />
    </g>
  ),
  dark: () => (
    <g>
      <Box x={8} y={10} w={84} h={78} r={18} c="black" />
      <Part d="M58 22 C40 24 32 40 36 54 C40 68 56 74 70 68 C56 66 48 56 48 44 C48 34 52 26 58 22 Z" c="yellow" />
      <g fill="#fff">
        <circle cx="72" cy="30" r="2.5" />
        <circle cx="24" cy="26" r="2" />
        <circle cx="78" cy="52" r="2" />
        <circle cx="24" cy="70" r="2.5" />
        <circle cx="60" cy="78" r="1.8" />
      </g>
    </g>
  ),

  box: () => (
    <g>
      <Part d="M70 40 L88 30 L88 72 L70 86 Z" c="brown" />
      <Part d="M12 40 L30 28 L88 30 L70 40 Z" c="tan" />
      <Box x={12} y={40} w={58} h={46} r={3} c="orange" />
      <path d="M38 40 L38 58" stroke={PAL.tan[1]} strokeWidth="6" />
      <path d="M38 40 L58 29" stroke={PAL.tan[1]} strokeWidth="6" />
    </g>
  ),
  pie: () => (
    <g>
      <Part d="M8 60 L92 60 L84 84 Q50 91 16 84 Z" c="grey" />
      <Oval cx={50} cy={58} rx={42} ry={18} c="tan" />
      <Oval cx={50} cy={57} rx={34} ry={12} c="red" />
      {[36, 50, 64].map((x) => {
        const h = 12 * Math.sqrt(1 - ((x - 50) / 34) ** 2);
        return <Box key={x} x={x - 3} y={57 - h} w={6} h={2 * h} r={3} c="tan" />;
      })}
      {[51, 57, 63].map((y) => {
        const w = 34 * Math.sqrt(1 - ((y - 57) / 12) ** 2);
        return <Box key={y} x={50 - w} y={y - 2.5} w={2 * w} h={5} r={2.5} c="tan" />;
      })}
      <g fill={PAL.tan[2]}>
        {[14, 24, 36, 50, 64, 76, 86].map((x) => (
          <circle key={x} cx={x} cy={58 + 16 * Math.sqrt(Math.max(0, 1 - ((x - 50) / 42) ** 2))} r="2" />
        ))}
      </g>
    </g>
  ),
  tie: () => (
    <g>
      <Part d="M40 8 L60 8 L56 22 L44 22 Z" c="red" />
      <Part d="M44 22 L56 22 L66 72 L50 88 L34 72 Z" c="red" />
      <g fill={PAL.red[2]}>
        <path d="M45 34 L58 28 L59 33 L46 39 Z" />
        <path d="M42 50 L61 41 L62 47 L43 56 Z" />
        <path d="M39 66 L64 54 L65 61 L40 72 Z" />
      </g>
    </g>
  ),
  mail: () => (
    <g>
      <Box x={44} y={56} w={12} h={32} r={3} c="brown" />
      <Part d="M14 34 C14 20 24 14 36 14 L64 14 C76 14 86 20 86 34 L86 60 L14 60 Z" c="blue" />
      <Part d="M22 34 C22 26 26 22 34 22 C42 22 46 26 46 34 L46 52 L22 52 Z" c="navy" />
      <Box x={26} y={26} w={30} h={20} r={2} c="white" t="rotate(-12 41 36)" />
      <Box x={74} y={18} w={5} h={30} r={2} c="red" />
      <Part d="M76 18 L92 18 L92 28 L76 28 Z" c="red" />
    </g>
  ),
  coat: () => (
    <g>
      <Part d="M34 14 L66 14 L84 26 L90 78 L76 80 L72 44 L72 88 L28 88 L28 44 L24 80 L10 78 L16 26 Z" c="brown" />
      <Part d="M34 14 L50 34 L44 52 L32 26 Z M66 14 L50 34 L56 52 L68 26 Z" c="tan" />
      <path d="M50 34 L50 88" stroke={PAL.brown[2]} strokeWidth="2.5" />
      <g fill={PAL.tan[0]}>
        <circle cx="56" cy="58" r="3.2" />
        <circle cx="56" cy="70" r="3.2" />
        <circle cx="56" cy="82" r="3.2" />
      </g>
    </g>
  ),
  bed: () => (
    <g>
      <Box x={8} y={30} w={12} h={58} r={4} c="brown" />
      <Box x={82} y={52} w={10} h={36} r={4} c="brown" />
      <Box x={14} y={58} w={74} h={18} r={5} c="white" />
      <Oval cx={30} cy={52} rx={12} ry={8} c="white" />
      <Part d="M42 50 L84 50 Q90 50 90 56 L90 76 L42 76 Z" c="blue" />
      <path d="M42 56 L90 56" stroke={PAL.blue[1]} strokeWidth="3" />
    </g>
  ),
  pen: () => (
    <g transform="rotate(40 50 48)">
      <Box x={40} y={2} w={20} h={58} r={8} c="blue" />
      <Box x={56} y={6} w={6} h={30} r={3} c="grey" />
      <Part d="M40 58 L60 58 L54 80 L46 80 Z" c="grey" />
      <path d="M46 80 L54 80 L50 92 Z" fill={INK} />
    </g>
  ),
  can: () => (
    <g>
      <Box x={22} y={20} w={56} h={66} r={8} c="grey" />
      <Box x={22} y={34} w={56} h={38} r={2} c="red" />
      <Oval cx={50} cy={20} rx={28} ry={8} c="white" />
      <ellipse cx="50" cy="20" rx="22" ry="5" fill={PAL.grey[0]} />
      <circle cx="50" cy="53" r="9" fill="#fff" opacity="0.9" />
    </g>
  ),
  pan: () => (
    <g>
      <Box x={56} y={46} w={38} h={10} r={5} c="brown" t="rotate(-20 56 51)" />
      <Circle cx={42} cy={54} r={32} c="black" />
      <circle cx="42" cy="54" r="25" fill={PAL.black[0]} />
      <Part d="M24 52 C20 38 34 32 42 38 C50 30 64 38 60 50 C66 60 54 72 42 68 C30 74 18 64 24 52 Z" c="white" />
      <Circle cx={42} cy={52} r={9} c="yellow" />
      <Shine x={39} y={49} r={3} />
    </g>
  ),
  hook: () => (
    <g transform="translate(0 4)">
      <Part d={ring(57, 14, 9, 4.5)} c="grey" />
      <Part d="M52 21 L62 21 L62 58 A21 21 0 0 1 20 58 L20 44 L32 54 L31 58 A10 10 0 0 0 52 58 Z" c="grey" />
    </g>
  ),
  ham: () => (
    <g>
      <Box x={64} y={22} w={12} h={30} r={5} c="grey" t="rotate(45 70 37)" />
      <Circle cx={80} cy={18} r={7} c="grey" />
      <Circle cx={88} cy={26} r={7} c="grey" />
      <Part d="M64 34 C76 46 70 70 54 80 C38 90 14 88 10 72 C6 54 24 36 42 30 C50 27 58 28 64 34 Z" c="pink" />
      <Part d="M30 60 C32 50 42 46 50 50 C54 58 46 68 38 68 C33 68 29 65 30 60 Z" c="white" o={0.6} />
    </g>
  ),
  wall: () => (
    <g>
      {[
        [8, 12, 26], [36, 12, 28], [66, 12, 26],
        [8, 32, 12], [22, 32, 28], [52, 32, 28], [82, 32, 10],
        [8, 52, 26], [36, 52, 28], [66, 52, 26],
        [8, 72, 12], [22, 72, 28], [52, 72, 28], [82, 72, 10],
      ].map(([x, y, w], i) => (
        <Box key={i} x={x} y={y} w={w} h={17} r={3} c="red" />
      ))}
    </g>
  ),
  bug: () => (
    <g>
      <Circle cx={18} cy={72} r={11} c="lime" />
      <Circle cx={32} cy={62} r={12} c="green" />
      <Circle cx={47} cy={58} r={12} c="lime" />
      <Circle cx={60} cy={64} r={11} c="green" />
      <g stroke={INK} strokeWidth="3" strokeLinecap="round">
        <path d="M18 83 L18 87 M32 74 L32 86 M47 70 L47 86 M60 75 L60 86" />
        <path d="M70 34 L66 22 M82 34 L86 22" />
      </g>
      <Circle cx={76} cy={52} r={18} c="green" />
      <Eyes x={77} y={50} gap={12} s={0.75} />
    </g>
  ),
  mug: () => (
    <g>
      <g fill="none" stroke={PAL.grey[2]} strokeWidth="3" strokeLinecap="round">
        <path d="M36 26 C32 20 40 16 36 8" />
        <path d="M50 26 C46 20 54 16 50 8" />
      </g>
      <Part d={ring(70, 58, 16, 8)} c="red" />
      <Box x={16} y={30} w={56} h={58} r={12} c="red" />
      <ellipse cx="44" cy="34" rx="24" ry="3.5" fill={PAL.brown[2]} />
      <circle cx="44" cy="60" r="8" fill="#fff" opacity="0.85" />
    </g>
  ),
  nut: () => (
    <g transform="rotate(-30 50 50)">
      <Part d="M50 8 C66 8 72 22 66 34 C62 42 62 48 68 58 C76 74 66 92 50 92 C34 92 24 74 32 58 C38 48 38 42 34 34 C28 22 34 8 50 8 Z" c="tan" />
      <g fill={PAL.tan[2]}>
        <circle cx="44" cy="22" r="2.5" />
        <circle cx="56" cy="26" r="2.5" />
        <circle cx="48" cy="34" r="2.5" />
        <circle cx="42" cy="64" r="2.5" />
        <circle cx="56" cy="68" r="2.5" />
        <circle cx="48" cy="78" r="2.5" />
        <circle cx="58" cy="82" r="2.5" />
      </g>
    </g>
  ),
  hut: () => (
    <g>
      <Box x={20} y={50} w={60} h={38} r={4} c="brown" />
      <Part d="M42 88 L42 70 C42 62 58 62 58 70 L58 88 Z" c="black" />
      <Part d="M50 8 C62 20 80 38 92 54 Q50 64 8 54 C20 38 38 20 50 8 Z" c="yellow" />
      <g stroke={PAL.yellow[2]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M28 46 L24 56" />
        <path d="M44 40 L42 58" />
        <path d="M58 40 L60 58" />
        <path d="M74 46 L78 56" />
      </g>
    </g>
  ),
  spoon: () => (
    <g transform="rotate(35 50 50)">
      <Box x={45} y={44} w={10} h={50} r={5} c="grey" />
      <Oval cx={50} cy={26} rx={17} ry={22} c="grey" />
      <ellipse cx="50" cy="26" rx="11" ry="15" fill={PAL.grey[1]} />
    </g>
  ),
  bell: () => (
    <g>
      <Part d={ring(50, 14, 7, 3.5)} c="orange" />
      <Circle cx={50} cy={80} r={8} c="orange" />
      <Part d="M50 18 C30 18 26 36 24 52 C22 64 16 68 12 74 Q50 82 88 74 C84 68 78 64 76 52 C74 36 70 18 50 18 Z" c="yellow" />
      <Shine x={38} y={36} r={6} />
    </g>
  ),
  clock: () => (
    <g>
      <Box x={22} y={76} w={8} h={12} r={3} c="black" t="rotate(25 26 82)" />
      <Box x={70} y={76} w={8} h={12} r={3} c="black" t="rotate(-25 74 82)" />
      <Part d="M14 26 C14 12 30 8 34 16 Z" c="red" />
      <Part d="M86 26 C86 12 70 8 66 16 Z" c="red" />
      <Circle cx={50} cy={50} r={34} c="red" />
      <Circle cx={50} cy={50} r={26} c="white" />
      <g fill={INK}>
        <circle cx="50" cy="29" r="2.5" />
        <circle cx="71" cy="50" r="2.5" />
        <circle cx="50" cy="71" r="2.5" />
        <circle cx="29" cy="50" r="2.5" />
      </g>
      <path d="M50 50 L50 34 M50 50 L62 56" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
  dish: () => (
    <g>
      <Box x={8} y={18} w={8} h={64} r={4} c="grey" />
      <path d="M8 22 L8 34 M12 22 L12 34 M16 22 L16 34" stroke={PAL.grey[2]} strokeWidth="2" />
      <Part d="M84 18 C92 24 92 44 88 50 L88 82 Q86 86 84 82 Z" c="grey" />
      <Circle cx={50} cy={52} r={32} c="blue" />
      <Circle cx={50} cy={52} r={22} c="white" />
    </g>
  ),
  ten: () => (
    <g>
      <Box x={10} y={16} w={80} h={70} r={18} c="blue" />
      <text x="50" y="72" textAnchor="middle" fontSize="54" fontWeight="800" fontFamily="inherit" fill="#fff">
        10
      </text>
    </g>
  ),
  net: () => (
    <g>
      <g stroke={PAL.grey[2]} strokeWidth="2" strokeLinecap="round">
        {[24, 34, 44, 54, 64, 74].map((x) => (
          <path key={x} d={`M${x} 22 L${x} 86`} />
        ))}
        {[32, 42, 52, 62, 72, 82].map((y) => (
          <path key={y} d={`M14 ${y} L86 ${y}`} />
        ))}
      </g>
      <Box x={8} y={14} w={84} h={9} r={4} c="red" />
      <Box x={8} y={14} w={9} h={74} r={4} c="red" />
      <Box x={83} y={14} w={9} h={74} r={4} c="red" />
    </g>
  ),
  web: () => (
    <g>
      <g fill="none" stroke={PAL.grey[2]} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <path key={i} d={`M50 48 L${50 + 42 * Math.cos(a)} ${48 + 40 * Math.sin(a)}`} />;
        })}
        {[12, 24, 36].map((r) => (
          <path
            key={r}
            d={
              Array.from({ length: 9 }, (_, i) => {
                const a = (i * Math.PI) / 4;
                return `${i ? "L" : "M"}${50 + r * Math.cos(a)} ${48 + r * 0.95 * Math.sin(a)}`;
              }).join(" ") + " Z"
            }
          />
        ))}
      </g>
      <path d="M68 6 L68 30" stroke={PAL.grey[2]} strokeWidth="2" />
      <g stroke={INK} strokeWidth="2.5" strokeLinecap="round">
        <path d="M60 34 L76 42 M60 42 L76 34 M62 28 L74 48 M74 28 L62 48" />
      </g>
      <Circle cx={68} cy={38} r={7} c="black" />
    </g>
  ),
  // Swapped with batch01 at the user's request: the small propeller plane is the "aeroplane".
  aeroplane: () => (
    <g>
      <path d="M38 60 L34 78 M60 62 L64 78" stroke={PAL.grey[2]} strokeWidth="3" strokeLinecap="round" />
      <Circle cx={34} cy={80} r={7} c="black" />
      <Circle cx={64} cy={80} r={7} c="black" />
      <circle cx="34" cy="80" r="2.5" fill="#c6cbd6" />
      <circle cx="64" cy="80" r="2.5" fill="#c6cbd6" />
      <Part d="M10 50 L12 26 C12 22 18 22 20 26 L32 46 Z" c="red" />
      <Part d="M10 50 C10 46 14 44 20 43 L50 38 C64 36 78 38 82 46 C86 54 82 64 70 66 L22 60 C14 59 10 56 10 50 Z" c="yellow" />
      <path d="M14 53 L80 58" stroke={PAL.red[0]} strokeWidth="3" strokeLinecap="round" />
      <path d="M50 42 L66 40.5 C70 40.5 72 43 72.5 48 L50 49 Z" fill="#e6f3ff" />
      <path d="M40 36 L44 42 M66 36 L62 41" stroke={PAL.grey[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Box x={26} y={29} w={52} h={8} r={4} c="red" />
      <Part d="M78 44 C83 44 86 48 86 52 C86 56 83 60 78 60 Z" c="red" />
      <ellipse cx="87.5" cy="52" rx="2.5" ry="25" fill={PAL.grey[0]} opacity=".35" />
      <Box x={85} y={28} w={5} h={48} r={2.5} c="grey" />
    </g>
  ),
  pot: () => (
    <g>
      <g fill="none" stroke={PAL.grey[2]} strokeWidth="3" strokeLinecap="round">
        <path d="M38 22 C34 16 42 12 38 6" />
        <path d="M62 22 C58 16 66 12 62 6" />
      </g>
      <Box x={6} y={46} w={14} h={8} r={4} c="black" />
      <Box x={80} y={46} w={14} h={8} r={4} c="black" />
      <Part d="M16 40 L84 40 L80 80 Q78 88 70 88 L30 88 Q22 88 20 80 Z" c="red" />
      <Part d="M12 40 C12 30 30 26 50 26 C70 26 88 30 88 40 Z" c="red" />
      <Oval cx={50} cy={24} rx={7} ry={5} c="black" />
      <Box x={12} y={38} w={76} h={6} r={3} c="red" />
    </g>
  ),
  map: () => (
    <g>
      <Part d="M8 22 L36 14 L36 80 L8 88 Z" c="tan" />
      <Part d="M36 14 L64 22 L64 88 L36 80 Z" c="yellow" />
      <Part d="M64 22 L92 14 L92 80 L64 88 Z" c="tan" />
      <path d="M14 44 C20 34 30 38 32 46 C34 56 22 60 16 56 C12 52 12 48 14 44 Z" fill={PAL.green[0]} />
      <path d="M70 54 C74 46 86 46 88 56 C88 66 76 70 72 64 Z" fill={PAL.green[0]} />
      <path d="M22 72 C34 66 44 58 52 48 C60 38 66 36 74 34" fill="none" stroke={PAL.red[0]} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 6" />
      <path d="M72 28 L80 36 M80 28 L72 36" stroke={PAL.red[2]} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
};
