import type { FC } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** A stripe across an ellipse, from x0 to x1 (vert) or y0 to y1 (not vert). */
function band(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, vert = true): string {
  const n = 10;
  const top: string[] = [];
  const bot: string[] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    if (vert) {
      const h = ry * Math.sqrt(Math.max(0, 1 - ((a - cx) / rx) ** 2));
      top.push(`${a.toFixed(2)} ${(cy - h).toFixed(2)}`);
      bot.unshift(`${a.toFixed(2)} ${(cy + h).toFixed(2)}`);
    } else {
      const w = rx * Math.sqrt(Math.max(0, 1 - ((a - cy) / ry) ** 2));
      top.push(`${(cx - w).toFixed(2)} ${a.toFixed(2)}`);
      bot.unshift(`${(cx + w).toFixed(2)} ${a.toFixed(2)}`);
    }
  }
  return `M${top.join(" L")} L${bot.join(" L")} Z`;
}

/** An ellipse with a hole (a ring). */
function ring(cx: number, cy: number, rx: number, ry: number, hx: number, hy: number): string {
  return (
    `M${cx - rx} ${cy} A${rx} ${ry} 0 1 1 ${cx + rx} ${cy} A${rx} ${ry} 0 1 1 ${cx - rx} ${cy} Z ` +
    `M${cx - hx} ${cy} A${hx} ${hy} 0 1 0 ${cx + hx} ${cy} A${hx} ${hy} 0 1 0 ${cx - hx} ${cy} Z`
  );
}

/** Shared leg for all four-legged animals. Ends on the ground. */
function Leg({ x, top, c, w = 10 }: { x: number; top: number; c: Tone; w?: number }) {
  return <Box x={x} y={top} w={w} h={88 - top} r={w / 2} c={c} />;
}

/** Shared car-style wheel. */
function Wheel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <Circle cx={cx} cy={cy} r={11} c="black" />
      <circle cx={cx} cy={cy} r="4" fill="#c6cbd6" />
    </g>
  );
}

const MIRROR = "translate(100 0) scale(-1 1)";

export const DRAWINGS: Record<string, FC> = {
  ant: () => (
    <g>
      <g fill="none" stroke={PAL.brown[2]} strokeWidth="3" strokeLinecap="round">
        <path d="M42 62 Q34 70 30 86 M46 64 L46 86 M50 62 Q58 70 62 86" />
        <path d="M22 46 Q18 32 10 28 M30 44 Q32 30 28 22" />
      </g>
      <g fill={PAL.brown[2]}>
        <circle cx="10" cy="28" r="3" />
        <circle cx="28" cy="22" r="3" />
      </g>
      <Oval cx={70} cy={62} rx={20} ry={16} c="brown" />
      <Oval cx={47} cy={62} rx={10} ry={8} c="brown" />
      <Circle cx={27} cy={56} r={14} c="brown" />
      <Eyes x={26} y={55} gap={11} s={0.8} />
    </g>
  ),
  astronaut: () => (
    <g>
      <Box x={24} y={48} w={52} h={30} r={8} c="grey" />
      <Oval cx={27} cy={64} rx={7} ry={13} c="white" />
      <Oval cx={73} cy={64} rx={7} ry={13} c="white" />
      <Box x={33} y={68} w={15} h={20} r={7} c="white" />
      <Box x={52} y={68} w={15} h={20} r={7} c="white" />
      <Box x={30} y={50} w={40} h={28} r={12} c="white" />
      <rect x="43" y="58" width="14" height="9" rx="2.5" fill={PAL.red[0]} />
      <circle cx="64" cy="58" r="3" fill={PAL.blue[0]} />
      <Circle cx={50} cy={31} r={24} c="white" />
      <Oval cx={50} cy={33} rx={18} ry={15} c="navy" />
      <Circle cx={50} cy={35} r={12} c="skin" />
      <Eyes x={50} y={35} gap={9} s={0.7} />
      <ellipse cx="38" cy="24" rx="5" ry="3" fill="#fff" opacity="0.45" transform="rotate(-30 38 24)" />
    </g>
  ),
  alligator: () => {
    const body =
      "M6 61 C6 56 10 54 16 54 L30 52 C33 46 39 44 44 47 C55 46 66 49 76 55 C82 59 86 62 90 66 C84 68 76 68 66 71 C54 75 40 75 30 71 L16 70 C10 70 6 66 6 61 Z";
    const leg = (x: number) =>
      `M${x} 64 L${x + 9} 64 C${x + 12} 72 ${x + 10} 78 ${x + 6} 82 L${x + 4} 86 C${x + 3} 88 ${x} 88 ${x - 3} 88 L${x - 8} 88 C${x - 10} 88 ${x - 10} 84 ${x - 7} 83 L${x - 2} 82 C${x + 1} 78 ${x + 1} 72 ${x} 64 Z`;
    const dark = (d: string) => <path d={d} fill={PAL.black[2]} opacity=".38" />;
    return (
      <g>
        <Part d={leg(34) + leg(66)} c="lime" />
        {dark(leg(34) + leg(66))}
        <path d={leg(34) + leg(66)} fill={PAL.black[2]} opacity=".25" />
        <Part d="M46 50 Q49 40 53 48 Z M56 50 Q60 40 63 49 Z M65 52 Q69 43 72 52 Z M73 55 Q77 47 80 57 Z M80 59 Q84 52 86 62 Z" c="lime" />
        {dark("M46 50 Q49 40 53 48 Z M56 50 Q60 40 63 49 Z M65 52 Q69 43 72 52 Z M73 55 Q77 47 80 57 Z M80 59 Q84 52 86 62 Z")}
        <Part d={body} c="lime" />
        {dark(body)}
        <circle cx="39" cy="47" r="5.5" fill="#6f8f45" />
        <ellipse cx="38.5" cy="46.5" rx="2.6" ry="3.2" fill={INK} />
        <path d="M9 63 L32 63" stroke={PAL.black[2]} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M12 63 L14 67 L16 63 Z M19 63 L21 67 L23 63 Z M26 63 L28 67 L30 63 Z M16 63 L18 59.5 L20 63 Z M23 63 L25 59.5 L27 63 Z" fill="#fff" />
        <ellipse cx="10" cy="56" rx="1.8" ry="1.3" fill={INK} />
        <Part d={leg(42) + leg(74)} c="lime" />
        {dark(leg(42) + leg(74))}
      </g>
    );
  },
  avocado: () => (
    <g>
      <Part d="M50 12 C40 12 35 22 33 34 C22 44 17 58 21 70 C25 82 38 88 50 88 C62 88 75 82 79 70 C83 58 78 44 67 34 C65 22 60 12 50 12 Z" c="green" />
      <Part d="M50 20 C43 20 40 28 39 38 C30 47 26 58 29 68 C32 78 41 82 50 82 C59 82 68 78 71 68 C74 58 70 47 61 38 C60 28 57 20 50 20 Z" c="lime" />
      <Circle cx={50} cy={63} r={13} c="brown" />
      <Shine x={45} y={58} r={4} />
    </g>
  ),
  // Swapped with batch07 at the user's request: the big airliner is the "jet".
  jet: () => (
    <g>
      <Part d="M12 50 L10 14 C10 10 16 9 18 13 L38 46 Z" c="blue" />
      <Part d="M8 54 C8 47 12 44 20 44 L74 44 C84 44 90 50 90 55 C90 60 84 64 74 64 L20 64 C12 64 8 60 8 54 Z" c="white" />
      <path d="M12 58 L86 58" stroke={PAL.blue[0]} strokeWidth="3.5" strokeLinecap="round" />
      <g fill={PAL.navy[0]}>
        {[24, 30, 36, 42, 48, 54, 60, 66, 72].map((x) => (
          <circle key={x} cx={x} cy="51" r="2.2" />
        ))}
      </g>
      <path d="M79 47 L84 47 C86 48 88 50 88.5 52 L79 52 Z" fill={PAL.navy[0]} />
      <Part d="M42 57 L62 57 L38 84 C36 87 29 86 30 82 Z" c="blue" />
      <Box x={50} y={63} w={16} h={8} r={4} c="grey" />
    </g>
  ),
  bee: () => (
    <g>
      <g fill="none" stroke={PAL.black[0]} strokeWidth="3" strokeLinecap="round">
        <path d="M20 46 Q16 34 12 31 M30 45 Q32 34 28 28" />
      </g>
      <g fill={PAL.black[0]}>
        <circle cx="12" cy="31" r="3" />
        <circle cx="28" cy="28" r="3" />
      </g>
      <Oval cx={46} cy={32} rx={11} ry={17} c="glass" t="rotate(-25 46 32)" />
      <Oval cx={64} cy={32} rx={11} ry={17} c="glass" t="rotate(25 64 32)" />
      <Part d="M80 56 L92 62 L80 68 Z" c="black" />
      <Oval cx={56} cy={62} rx={28} ry={21} c="yellow" />
      <g fill={PAL.black[0]}>
        <path d={band(56, 62, 28, 21, 50, 58)} />
        <path d={band(56, 62, 28, 21, 66, 73)} />
      </g>
      <Circle cx={27} cy={60} r={15} c="yellow" />
      <Eyes x={26} y={58} gap={11} s={0.85} />
    </g>
  ),
  bear: () => (
    <g>
      <Part d="M28 88 C22 68 30 54 50 54 C70 54 78 68 72 88 Q50 93 28 88 Z" c="brown" />
      <Oval cx={50} cy={76} rx={13} ry={11} c="tan" />
      <Circle cx={30} cy={18} r={10} c="brown" />
      <Circle cx={70} cy={18} r={10} c="brown" />
      <circle cx="30" cy="18" r="5" fill={PAL.tan[0]} />
      <circle cx="70" cy="18" r="5" fill={PAL.tan[0]} />
      <Part d="M27 36 C27 20 38 14 50 14 C62 14 73 20 73 36 C73 52 62 58 50 58 C38 58 27 52 27 36 Z" c="brown" />
      <Oval cx={50} cy={45} rx={11} ry={8.5} c="tan" />
      <ellipse cx="50" cy="41.5" rx="4.2" ry="3" fill={INK} />
      <Eyes x={50} y={32} gap={20} />
    </g>
  ),
  banana: () => (
    <g>
      <Part d="M12 36 L22 36 L20 27 C19 25 15 25 14 27 Z" c="brown" />
      <Part d="M12 36 C10 70 40 90 68 84 C80 81 88 72 90 60 C80 68 66 70 54 68 C38 64 26 52 22 36 Z" c="yellow" />
      <path d="M19 44 C24 62 40 76 62 78" fill="none" stroke={PAL.yellow[2]} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="89" cy="61" r="2.5" fill={PAL.brown[2]} />
    </g>
  ),
  ball: () => (
    <g>
      <Circle cx={50} cy={56} r={32} c="red" />
      <path d={band(50, 56, 32, 32, 49, 63, false)} fill="#fff" />
      <path d={band(50, 56, 32, 32, 38, 44, false)} fill={PAL.yellow[0]} />
      <path d={band(50, 56, 32, 32, 68, 74, false)} fill={PAL.yellow[0]} />
      <Shine x={36} y={38} r={7} />
    </g>
  ),
  boat: () => (
    <g>
      <Box x={47} y={10} w={5} h={56} r={2.5} c="brown" />
      <path d="M52 10 L63 13.5 L52 17 Z" fill={PAL.red[0]} />
      <Part d="M55 18 C67 28 76 44 80 62 L55 62 Z" c="white" />
      <Part d="M45 24 L45 62 L22 62 C28 48 35 35 45 24 Z" c="yellow" />
      <Part d="M8 62 L92 62 C88 78 78 87 66 87 L34 87 C22 87 12 78 8 62 Z" c="red" />
      <g fill="#fff">
        <circle cx="36" cy="72" r="3.2" />
        <circle cx="50" cy="72" r="3.2" />
        <circle cx="64" cy="72" r="3.2" />
      </g>
    </g>
  ),
  bus: () => (
    <g>
      <Part d="M80 44 L88 44 C92 44 94 47 94 51 L94 72 L80 72 Z" c="yellow" />
      <Box x={6} y={22} w={80} h={50} r={6} c="yellow" />
      <rect x="6" y="54" width="88" height="3.5" fill={PAL.black[0]} />
      <g fill="#e6f3ff">
        <rect x="10" y="28" width="11" height="36" rx="2.5" />
        <rect x="25" y="28" width="10" height="14" rx="2.5" />
        <rect x="38" y="28" width="10" height="14" rx="2.5" />
        <rect x="51" y="28" width="10" height="14" rx="2.5" />
        <rect x="65" y="28" width="11" height="36" rx="2.5" />
        <rect x="79" y="28" width="4" height="14" rx="1.5" />
      </g>
      <path d="M15.5 30 L15.5 62 M70.5 30 L70.5 62" stroke={PAL.yellow[2]} strokeWidth="2" />
      <circle cx="91" cy="60" r="2.4" fill="#fff" />
      <Wheel cx={26} cy={74} />
      <Wheel cx={72} cy={74} />
    </g>
  ),
  balloon: () => (
    <g>
      <path d="M50 64 C44 72 56 78 50 88" fill="none" stroke={PAL.grey[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Part d="M45.5 67 L54.5 67 L50 60 Z" c="red" />
      <Part d="M50 63 C30 63 18 46 18 32 C18 16 32 6 50 6 C68 6 82 16 82 32 C82 46 70 63 50 63 Z" c="red" />
      <Shine x={34} y={22} r={7} />
    </g>
  ),
  bat: () => (
    <g>
      <Part d="M44 46 C36 36 22 30 8 34 C12 40 12 46 10 52 C16 50 20 52 22 58 C26 54 32 54 34 60 C38 54 42 54 46 58 Z" c="purple" />
      <Part d="M44 46 C36 36 22 30 8 34 C12 40 12 46 10 52 C16 50 20 52 22 58 C26 54 32 54 34 60 C38 54 42 54 46 58 Z" c="purple" t={MIRROR} />
      <Oval cx={50} cy={58} rx={11} ry={15} c="purple" />
      <Part d="M41 38 L39 22 L49 33 Z M59 38 L61 22 L51 33 Z" c="purple" />
      <Circle cx={50} cy={40} r={12} c="purple" />
      <Eyes x={50} y={40} gap={10} s={0.8} />
    </g>
  ),
  butterfly: () => (
    <g>
      <path d="M48 30 Q42 18 36 14 M52 30 Q58 18 64 14" fill="none" stroke={PAL.black[0]} strokeWidth="2.5" strokeLinecap="round" />
      <g fill={PAL.black[0]}>
        <circle cx="36" cy="14" r="3" />
        <circle cx="64" cy="14" r="3" />
      </g>
      <Part d="M50 46 C40 22 20 12 11 22 C4 32 16 48 50 52 Z" c="purple" />
      <Part d="M50 46 C40 22 20 12 11 22 C4 32 16 48 50 52 Z" c="purple" t={MIRROR} />
      <Part d="M50 52 C32 52 16 62 22 76 C28 86 44 78 50 58 Z" c="pink" />
      <Part d="M50 52 C32 52 16 62 22 76 C28 86 44 78 50 58 Z" c="pink" t={MIRROR} />
      <g fill="#fff" opacity="0.85">
        <circle cx="24" cy="28" r="5" />
        <circle cx="76" cy="28" r="5" />
        <circle cx="30" cy="70" r="3.5" />
        <circle cx="70" cy="70" r="3.5" />
      </g>
      <Oval cx={50} cy={56} rx={5} ry={22} c="black" />
      <Circle cx={50} cy={32} r={6} c="black" />
    </g>
  ),
  bird: () => (
    <g>
      <path d="M44 76 L42 88 M56 76 L57 88" stroke={PAL.orange[2]} strokeWidth="3.5" strokeLinecap="round" />
      <Part d="M70 52 L92 42 C92 54 88 62 76 66 Z" c="navy" />
      <Oval cx={52} cy={60} rx={27} ry={22} c="blue" />
      <Oval cx={46} cy={68} rx={15} ry={10} c="glass" />
      <Circle cx={34} cy={38} r={16} c="blue" />
      <Part d="M50 56 C60 46 76 50 79 60 C70 70 56 68 50 56 Z" c="navy" />
      <Part d="M19 34 L8 40 L19 45 Z" c="orange" />
      <ellipse cx="30" cy="35" rx="3.3" ry="4.2" fill={INK} />
    </g>
  ),
  cow: () => (
    <g>
      <path d="M86 42 C92 50 91 62 87 70" fill="none" stroke={PAL.grey[2]} strokeWidth="3" strokeLinecap="round" />
      <Oval cx={87} cy={72} rx={3.5} ry={5} c="black" />
      {[32, 44, 68, 80].map((x) => (
        <g key={x}>
          <Leg x={x - 4.5} top={62} c="white" w={9} />
          <rect x={x - 4.5} y={81} width={9} height={7} rx={3.5} fill={PAL.black[0]} />
        </g>
      ))}
      <Oval cx={60} cy={72} rx={9} ry={6} c="pink" />
      <g fill={PAL.pink[2]}>
        <rect x="54.5" y="75" width="3" height="6" rx="1.5" />
        <rect x="58.5" y="76" width="3" height="6" rx="1.5" />
        <rect x="62.5" y="75" width="3" height="6" rx="1.5" />
      </g>
      <Box x={24} y={34} w={66} h={40} r={16} c="white" />
      <g fill={PAL.black[0]}>
        <path d="M42 38 C50 36 62 38 63 45 C64 53 56 58 48 56 C41 54 37 46 42 38 Z" />
        <path d="M70 40 C78 38 86 42 86 50 C86 58 78 61 72 57 C66 53 65 44 70 40 Z" />
        <ellipse cx="40" cy="64" rx="6" ry="5" />
      </g>
      <Part d="M16 26 C12 22 11 16 13 12 L20 22 Z M32 26 C36 22 37 16 35 12 L28 22 Z" c="tan" />
      <Oval cx={12} cy={32} rx={6} ry={3.5} c="white" t="rotate(-20 12 32)" />
      <Oval cx={36} cy={32} rx={6} ry={3.5} c="white" t="rotate(20 36 32)" />
      <Oval cx={24} cy={40} rx={13} ry={16} c="white" />
      <path d="M26 25 C32 24 37 30 36 37 C33 38 29 35 27 31 Z" fill={PAL.black[0]} />
      <Oval cx={24} cy={53} rx={13} ry={9} c="pink" />
      <g fill={PAL.pink[2]}>
        <ellipse cx="19" cy="53" rx="2" ry="2.6" />
        <ellipse cx="29" cy="53" rx="2" ry="2.6" />
      </g>
      <Eyes x={24} y={39} gap={12} s={0.8} />
    </g>
  ),
  carrot: () => (
    <g>
      <Part d="M48 28 C42 18 36 12 30 10 C40 8 48 16 52 26 Z M50 28 C49 16 51 9 56 6 C59 14 57 22 53 28 Z M52 28 C58 18 66 13 74 13 C70 21 62 27 55 30 Z" c="green" />
      <Part d="M32 32 C32 24 68 24 68 32 C68 52 57 76 50 88 C43 76 32 52 32 32 Z" c="orange" />
      <path d="M38 42 L47 42 M54 54 L62 54 M43 66 L51 66" stroke={PAL.orange[2]} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  cake: () => (
    <g>
      <Box x={14} y={50} w={72} h={37} r={8} c="pink" />
      <Part d="M14 60 L14 55 C14 51 18 48 24 48 L76 48 C82 48 86 51 86 55 L86 60 C83 65 79 64 77 59 C73 67 67 67 65 59 C61 67 55 67 53 59 C49 67 43 67 41 59 C37 67 31 67 29 59 C25 66 17 66 14 60 Z" c="white" />
      <g fill={PAL.red[0]}>
        <circle cx="28" cy="76" r="3.5" />
        <circle cx="50" cy="76" r="3.5" />
        <circle cx="72" cy="76" r="3.5" />
      </g>
      <Box x={46} y={26} w={8} h={23} r={3} c="blue" />
      <Part d="M50 8 C57 16 57 24 50 24 C43 24 43 16 50 8 Z" c="orange" />
      <path d="M50 15 C53 19 53 22 50 22 C47 22 47 19 50 15 Z" fill={PAL.yellow[1]} />
    </g>
  ),
  crab: () => (
    <g>
      <g fill="none" stroke={PAL.red[2]} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 66 L16 72 L12 82 M32 72 L22 80 L22 88" />
        <path d="M70 66 L84 72 L88 82 M68 72 L78 80 L78 88" />
        <path d="M34 54 L24 38 M66 54 L76 38" />
        <path d="M42 52 L40 42 M58 52 L60 42" strokeWidth="3" />
      </g>
      <Part d="M14 32 C6 22 14 10 24 14 L22 24 L31 22 C33 32 24 40 14 32 Z" c="red" />
      <Part d="M14 32 C6 22 14 10 24 14 L22 24 L31 22 C33 32 24 40 14 32 Z" c="red" t={MIRROR} />
      <Oval cx={50} cy={64} rx={28} ry={18} c="red" />
      <Circle cx={40} cy={40} r={6} c="red" />
      <Circle cx={60} cy={40} r={6} c="red" />
      <Eyes x={50} y={40} gap={20} s={0.75} />
    </g>
  ),
  cheese: () => (
    <g>
      <Part d="M12 54 L88 42 L88 80 Q88 84 84 84 L16 86 Q12 86 12 82 Z" c="yellow" />
      <path d="M12 54 L56 24 Q60 21 64 24 L88 42 Z" fill={PAL.yellow[1]} />
      <g fill={PAL.yellow[2]}>
        <circle cx="28" cy="70" r="6" />
        <circle cx="54" cy="60" r="5" />
        <circle cx="72" cy="73" r="4" />
        <circle cx="46" cy="78" r="3" />
        <ellipse cx="60" cy="34" rx="5" ry="2.5" />
      </g>
    </g>
  ),
  chicken: () => (
    <g>
      <path d="M44 74 L42 88 M56 74 L58 88" stroke={PAL.orange[2]} strokeWidth="3.5" strokeLinecap="round" />
      <Part d="M66 52 C66 36 76 26 88 26 C89 40 84 56 72 64 Z" c="white" />
      <Part d="M24 40 C24 28 32 20 42 20 C52 20 56 30 54 40 C64 40 78 46 78 60 C78 74 64 82 50 82 C34 82 22 72 22 56 Z" c="white" />
      <Part d="M32 23 C29 15 35 11 38 16 C40 9 47 10 46 16 C50 12 55 16 52 23 Z" c="red" />
      <Part d="M24 33 L13 38 L24 43 Z" c="orange" />
      <Part d="M25 43 C22 51 28 54 31 45 Z" c="red" />
      <Part d="M44 58 C52 50 66 54 67 62 C60 71 48 69 44 58 Z" c="grey" />
      <ellipse cx="34" cy="32" rx="3.3" ry="4.2" fill={INK} />
    </g>
  ),
  dog: () => (
    <g>
      <Part d="M70 82 C86 80 92 66 86 58 C82 58 81 66 72 74 Z" c="tan" />
      <Part d="M28 88 C22 68 30 54 50 54 C70 54 78 68 72 88 Q50 93 28 88 Z" c="tan" />
      <Oval cx={50} cy={74} rx={11} ry={12} c="white" />
      <Part d="M27 36 C27 20 38 14 50 14 C62 14 73 20 73 36 C73 52 62 58 50 58 C38 58 27 52 27 36 Z" c="tan" />
      <Part d="M32 18 C20 18 15 32 17 46 C18 53 27 53 30 46 Z" c="brown" />
      <Part d="M68 18 C80 18 85 32 83 46 C82 53 73 53 70 46 Z" c="brown" />
      <Oval cx={50} cy={45} rx={11} ry={8} c="white" />
      <ellipse cx="50" cy="41.5" rx="4.3" ry="3.1" fill={INK} />
      <Eyes x={50} y={32} gap={20} />
    </g>
  ),
  duck: () => (
    <g>
      <Part d="M20 62 C20 54 30 50 40 52 C46 54 56 54 64 50 C74 46 82 40 88 34 C90 48 86 60 80 68 C74 80 62 87 46 87 C30 87 20 78 20 62 Z" c="yellow" />
      <path d="M46 66 C54 57 70 57 74 65 C68 75 52 75 46 66 Z" fill={PAL.yellow[2]} />
      <Circle cx={36} cy={36} r={16} c="yellow" />
      <Part d="M22 35 C14 34 8 37 8 41 C10 45 18 45 24 43 Z" c="orange" />
      <ellipse cx="32" cy="32" rx="3.3" ry="4.2" fill={INK} />
    </g>
  ),
  dinosaur: () => (
    <g>
      <Leg x={36} top={62} c="green" />
      <Leg x={48} top={62} c="green" />
      <Leg x={64} top={62} c="green" />
      <Leg x={75} top={62} c="green" />
      <Part d="M74 52 C84 56 90 66 90 80 C86 74 80 72 70 70 Z" c="green" />
      <Oval cx={60} cy={56} rx={26} ry={18} c="green" />
      <Part d="M32 62 C32 46 28 34 22 24 L34 20 C40 32 46 46 48 56 Z" c="green" />
      <Oval cx={23} cy={18} rx={14} ry={10} c="green" />
      <g fill={PAL.lime[0]}>
        <circle cx="58" cy="46" r="4" />
        <circle cx="70" cy="50" r="3.5" />
        <circle cx="48" cy="52" r="3" />
      </g>
      <ellipse cx="19" cy="15" rx="3" ry="3.8" fill={INK} />
      <circle cx="11" cy="19" r="1.5" fill={INK} />
    </g>
  ),
  deer: () => (
    <g>
      <Leg x={34} top={60} c="brown" w={9} />
      <Leg x={46} top={60} c="brown" w={9} />
      <Leg x={66} top={60} c="brown" w={9} />
      <Leg x={77} top={60} c="brown" w={9} />
      <Oval cx={86} cy={44} rx={5} ry={4} c="white" />
      <Box x={30} y={40} w={56} h={28} r={14} c="brown" />
      <g fill="#fff" opacity="0.8">
        <circle cx="56" cy="48" r="2.5" />
        <circle cx="67" cy="53" r="2.5" />
        <circle cx="77" cy="47" r="2.5" />
      </g>
      <Part d="M30 52 L25 30 L38 30 L44 48 Z" c="brown" />
      <g fill="none" stroke={PAL.tan[2]} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 18 C20 12 14 10 10 10 M19 13 L17 6" />
        <path d="M36 18 C40 12 46 10 50 10 M41 13 L43 6" />
      </g>
      <Oval cx={15} cy={24} rx={7} ry={4} c="brown" t="rotate(-20 15 24)" />
      <Oval cx={45} cy={24} rx={7} ry={4} c="brown" t="rotate(20 45 24)" />
      <Oval cx={30} cy={28} rx={12} ry={13} c="brown" />
      <Oval cx={30} cy={36} rx={7} ry={5} c="tan" />
      <ellipse cx="30" cy="34" rx="2.8" ry="2" fill={INK} />
      <Eyes x={30} y={26} gap={11} s={0.8} />
    </g>
  ),
  dice: () => (
    <g>
      <Part d="M22 34 L36 18 Q38 16 42 16 L80 16 Q85 16 82 20 L68 34 Z" c="white" />
      <Part d="M68 34 L82 20 Q84 18 84 23 L84 71 Q84 75 82 77 L68 86 Z" c="grey" />
      <Box x={16} y={34} w={52} h={52} r={8} c="white" />
      <g fill={INK}>
        <circle cx="29" cy="47" r="4.5" />
        <circle cx="55" cy="47" r="4.5" />
        <circle cx="42" cy="60" r="4.5" />
        <circle cx="29" cy="73" r="4.5" />
        <circle cx="55" cy="73" r="4.5" />
        <ellipse cx="53" cy="25" rx="5" ry="2.8" />
        <ellipse cx="74" cy="42" rx="2.4" ry="3.8" />
        <ellipse cx="78" cy="64" rx="2.4" ry="3.8" />
      </g>
    </g>
  ),
  dolphin: () => (
    <g>
      <Part d="M46 34 C50 22 58 16 66 16 C62 22 62 28 64 36 Z" c="blue" />
      <Part d="M82 60 C76 64 72 72 74 80 C78 76 82 72 84 70 C86 75 88 79 90 80 C91 70 89 64 82 60 Z" c="blue" />
      <Part d="M8 58 C10 54 16 52 20 50 C30 34 52 26 70 34 C80 40 84 52 84 64 C80 56 72 51 62 51 C48 52 34 58 22 60 C16 62 10 62 8 58 Z" c="blue" />
      <Part d="M40 55 C38 62 34 66 28 69 C31 61 33 57 35 55 Z" c="navy" />
      <ellipse cx="27" cy="46" rx="3" ry="3.8" fill={INK} />
    </g>
  ),
  donut: () => (
    <g>
      <Part d={ring(50, 60, 36, 27, 10, 7)} c="tan" />
      <Part d={ring(50, 57, 31, 21, 13, 9)} c="pink" />
      <g strokeWidth="2.6" strokeLinecap="round">
        <path d="M30 50 L34 47" stroke={PAL.yellow[0]} />
        <path d="M64 46 L68 49" stroke={PAL.blue[0]} />
        <path d="M72 60 L75 64" stroke="#fff" />
        <path d="M28 64 L32 66" stroke={PAL.blue[0]} />
        <path d="M46 42 L50 41" stroke="#fff" />
        <path d="M56 70 L60 71" stroke={PAL.yellow[0]} />
        <path d="M40 70 L43 72" stroke={PAL.green[0]} />
        <path d="M66 68 L70 67" stroke={PAL.green[0]} />
      </g>
      <Shine x={34} y={44} r={5} />
    </g>
  ),
  drum: () => (
    <g>
      <Part d="M16 40 L16 76 A34 11 0 0 0 84 76 L84 40 Z" c="red" />
      <path d="M16 52 L27 70 L39 52 L50 70 L61 52 L73 70 L84 52" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <Oval cx={50} cy={40} rx={34} ry={11} c="white" />
      <Box x={20} y={30} w={44} h={6} r={3} c="tan" t="rotate(-25 42 33)" />
      <Box x={36} y={30} w={44} h={6} r={3} c="tan" t="rotate(25 58 33)" />
      <Circle cx={23} cy={24} r={5} c="tan" />
      <Circle cx={77} cy={24} r={5} c="tan" />
    </g>
  ),
  donkey: () => (
    <g>
      <path d="M86 46 C92 54 92 62 90 68" fill="none" stroke={PAL.grey[2]} strokeWidth="3" strokeLinecap="round" />
      <circle cx="90" cy="69" r="3.5" fill={PAL.black[0]} />
      <Leg x={34} top={60} c="grey" />
      <Leg x={46} top={60} c="grey" />
      <Leg x={66} top={60} c="grey" />
      <Leg x={77} top={60} c="grey" />
      <Box x={30} y={40} w={58} h={28} r={14} c="grey" />
      <Part d="M30 54 L24 30 L38 28 L46 48 Z" c="grey" />
      <path d="M38 26 L46 46" stroke={PAL.black[0]} strokeWidth="5" strokeLinecap="round" />
      <Oval cx={21} cy={15} rx={5} ry={12} c="grey" t="rotate(-15 21 15)" />
      <Oval cx={37} cy={15} rx={5} ry={12} c="grey" t="rotate(15 37 15)" />
      <ellipse cx="21" cy="15" rx="2" ry="7" fill={PAL.pink[0]} transform="rotate(-15 21 15)" />
      <ellipse cx="37" cy="15" rx="2" ry="7" fill={PAL.pink[0]} transform="rotate(15 37 15)" />
      <Oval cx={29} cy={34} rx={12} ry={15} c="grey" />
      <Oval cx={29} cy={44} rx={10} ry={7} c="white" />
      <g fill={INK}>
        <ellipse cx="25" cy="46" rx="1.1" ry="1.5" />
        <ellipse cx="33" cy="46" rx="1.1" ry="1.5" />
      </g>
      <Eyes x={29} y={30} gap={11} s={0.8} />
    </g>
  ),
  elephant: () => (
    <g>
      <path d="M88 50 C92 56 92 62 90 66" fill="none" stroke={PAL.grey[2]} strokeWidth="3" strokeLinecap="round" />
      <Leg x={36} top={60} c="grey" w={13} />
      <Leg x={50} top={60} c="grey" w={13} />
      <Leg x={64} top={60} c="grey" w={13} />
      <Leg x={76} top={60} c="grey" w={13} />
      <Oval cx={62} cy={50} rx={28} ry={22} c="grey" />
      <Part d="M14 40 C8 54 8 70 14 80 C18 84 24 82 22 76 C18 68 20 56 26 46 Z" c="grey" />
      <Circle cx={26} cy={36} r={16} c="grey" />
      <Part d="M20 48 C18 54 14 56 10 56 C14 52 16 50 17 46 Z" c="white" />
      <Oval cx={44} cy={40} rx={14} ry={19} c="grey" />
      <ellipse cx="45" cy="41" rx="8" ry="12" fill={PAL.pink[1]} />
      <ellipse cx="22" cy="32" rx="3" ry="3.8" fill={INK} />
    </g>
  ),
  egg: () => (
    <g>
      <Part d="M50 12 C66 12 79 38 79 60 C79 78 66 88 50 88 C34 88 21 78 21 60 C21 38 34 12 50 12 Z" c="tan" />
      <Shine x={37} y={38} r={7} />
    </g>
  ),
  eggplant: () => (
    <g>
      <Box x={47} y={8} w={6} h={18} r={3} c="green" />
      <Part d="M50 24 C40 24 36 34 34 44 C28 58 23 70 29 80 C35 89 65 89 71 80 C77 70 72 58 66 44 C64 34 60 24 50 24 Z" c="purple" />
      <Part d="M32 34 C36 24 44 20 50 22 C56 20 64 24 68 34 C61 30 57 32 55 39 C53 32 47 32 45 39 C43 32 39 30 32 34 Z" c="green" />
      <Shine x={40} y={58} r={6} />
    </g>
  ),
  eagle: () => (
    <g>
      <Part d="M36 40 C20 34 8 40 6 52 C14 50 18 54 20 60 C26 56 30 60 34 68 Z" c="brown" />
      <Part d="M36 40 C20 34 8 40 6 52 C14 50 18 54 20 60 C26 56 30 60 34 68 Z" c="brown" t={MIRROR} />
      <Part d="M42 76 L58 76 L57 88 L43 88 Z" c="white" />
      <Part d="M34 40 C34 30 66 30 66 40 C70 56 66 76 50 80 C34 76 30 56 34 40 Z" c="brown" />
      <path d="M42 80 L40 85 M46 80 L46 85 M54 80 L54 85 M58 80 L60 85" stroke={PAL.yellow[2]} strokeWidth="3" strokeLinecap="round" />
      <Circle cx={50} cy={26} r={16} c="white" />
      <Part d="M43 30 C45 26 55 26 57 30 C57 36 53 40 50 43 C50 38 48 35 43 33 Z" c="yellow" />
      <Eyes x={50} y={22} gap={14} s={0.8} />
    </g>
  ),
  envelope: () => (
    <g>
      <Box x={10} y={26} w={80} h={54} r={6} c="white" />
      <path d="M13 77 L40 55 M87 77 L60 55" stroke={PAL.white[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Part d="M11 30 L50 59 L89 30 C88 27 86 26 84 26 L16 26 C14 26 12 27 11 30 Z" c="grey" />
      <Circle cx={50} cy={56} r={7} c="red" />
    </g>
  ),
  earth: () => (
    <g>
      <Circle cx={50} cy={52} r={35} c="blue" />
      <g fill={PAL.green[0]}>
        <path d="M30 30 C38 24 50 26 50 34 C48 40 42 40 40 46 C38 54 30 54 26 48 C22 42 24 34 30 30 Z" />
        <path d="M58 50 C66 46 76 50 78 58 C78 68 70 76 62 74 C56 70 58 62 56 58 C54 54 54 52 58 50 Z" />
        <path d="M60 24 C66 22 72 26 75 31 C70 33 64 30 60 24 Z" />
        <path d="M36 70 C40 68 46 72 44 78 C40 80 34 76 36 70 Z" />
      </g>
      <Shine x={34} y={34} r={7} />
    </g>
  ),
  ear: () => (
    <g>
      <Part d="M40 12 C58 4 80 16 80 38 C80 52 70 58 66 66 C62 76 56 86 44 86 C36 86 30 80 32 74 C34 66 40 64 42 58 C36 52 26 46 26 34 C26 24 32 16 40 12 Z" c="skin" />
      <path d="M38 30 C46 20 66 22 66 40 C66 50 56 54 54 62" fill="none" stroke={PAL.skin[2]} strokeWidth="5" strokeLinecap="round" />
      <path d="M46 40 C50 34 56 36 55 42" fill="none" stroke={PAL.skin[2]} strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  fox: () => (
    <g>
      <Part d="M66 66 C76 68 86 62 90 50 C94 38 90 24 82 18 C84 32 78 42 70 46 C60 50 56 60 66 66 Z" c="orange" />
      <Part d="M82 18 C90 22 95 32 93 42 C89 37 85 34 80 34 C83 29 84 24 82 18 Z" c="white" />
      {[34, 43, 60, 69].map((x) => (
        <g key={x}>
          <Box x={x} y={62} w={8} h={26} r={4} c="orange" />
          <rect x={x} y={74} width={8} height={14} rx={4} fill={PAL.black[0]} />
        </g>
      ))}
      <Oval cx={54} cy={60} rx={24} ry={13} c="orange" />
      <Part d="M24 34 L28 10 L38 30 Z M34 32 L42 10 L46 34 Z" c="orange" />
      <path d="M26 22 L28 10 L32.5 19 Z M38.5 19 L42 10 L43 22 Z" fill={PAL.black[0]} />
      <Part d="M46 36 C44 28 36 26 30 30 C24 32 18 38 8 46 C5 48 6 52 9 53 L28 58 C38 60 48 48 46 36 Z" c="orange" />
      <Part d="M8.5 52 L28 58 C34 59 38 56 40 52 C44 58 44 68 38 74 C30 68 20 58 8.5 52 Z" c="white" />
      <ellipse cx="8" cy="49.5" rx="3" ry="2.6" fill={INK} />
      <ellipse cx="30" cy="40" rx="2.8" ry="3.6" fill={INK} />
    </g>
  ),
  flower: () => (
    <g>
      <Box x={47} y={40} w={6} h={48} r={3} c="green" />
      <Part d="M50 72 C42 60 26 60 22 64 C28 74 40 76 50 72 Z" c="green" />
      <Part d="M50 64 C58 52 74 52 78 56 C72 66 60 68 50 64 Z" c="green" />
      {Array.from({ length: 5 }, (_, i) => (
        <Oval key={i} cx={50} cy={22} rx={11} ry={14} c="pink" t={`rotate(${i * 72} 50 36)`} />
      ))}
      <Circle cx={50} cy={36} r={10} c="yellow" />
    </g>
  ),
  frog: () => (
    <g>
      <Oval cx={24} cy={76} rx={16} ry={11} c="green" />
      <Oval cx={76} cy={76} rx={16} ry={11} c="green" />
      <Part d="M24 82 C20 62 30 50 50 50 C70 50 80 62 76 82 Q50 90 24 82 Z" c="green" />
      <Oval cx={50} cy={72} rx={14} ry={11} c="lime" />
      <Oval cx={50} cy={44} rx={29} ry={18} c="green" />
      <Circle cx={34} cy={28} r={11} c="green" />
      <Circle cx={66} cy={28} r={11} c="green" />
      <Eyes x={50} y={28} gap={32} s={0.95} />
      <g fill={INK}>
        <circle cx="46" cy="42" r="1.4" />
        <circle cx="54" cy="42" r="1.4" />
      </g>
      <Oval cx={36} cy={86} rx={8} ry={4} c="green" />
      <Oval cx={64} cy={86} rx={8} ry={4} c="green" />
    </g>
  ),
};
