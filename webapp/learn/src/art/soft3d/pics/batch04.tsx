import { useId, type FC, type ReactNode } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** A thick rounded bar from (x1,y1) to (x2,y2). Used for legs, arms, sticks. */
function Limb({ x1, y1, x2, y2, w, c, r }: { x1: number; y1: number; x2: number; y2: number; w: number; c: Tone; r?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI - 90;
  return <Box x={x1 - w / 2} y={y1 - w / 2} w={w} h={len + w} r={r ?? w / 2} c={c} t={`rotate(${ang} ${x1} ${y1})`} />;
}

/** A star path with n points. */
function star(cx: number, cy: number, R: number, r: number, n = 5, rot = -90) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    const rr = i % 2 ? r : R;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return "M" + pts.join(" L") + " Z";
}

/** Same leg style for every four-legged animal. */
function Legs({ xs, y, h, c }: { xs: number[]; y: number; h: number; c: Tone }) {
  return (
    <g>
      {xs.map((x) => (
        <Box key={x} x={x - 4.5} y={y} w={9} h={h} r={4.5} c={c} />
      ))}
    </g>
  );
}

/** Same wheel as the car. */
function Wheel({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c="black" />
      <circle cx={x} cy={y} r={r * 0.36} fill="#c6cbd6" />
    </g>
  );
}

const HORSE_BODY = { cx: 46, cy: 56, rx: 26, ry: 14 };
const HORSE_NECK =
  "M58 50 C58 40 62 30 66 24 C70 18 78 16 84 20 L90 30 C92 34 90 38 86 38 L78 36 C74 40 72 48 72 56 Z";

/** A horse shape for unicorn and zebra. */
function Horse({ body, mane, tail, extra }: { body: Tone; mane: Tone; tail: Tone; extra?: ReactNode }) {
  return (
    <g>
      <Part d="M22 50 C10 48 6 62 10 76 C14 68 18 62 26 60 Z" c={tail} />
      <Legs xs={[25, 35, 55, 65]} y={60} h={28} c={body} />
      <Oval {...HORSE_BODY} c={body} />
      <Part d="M70 21 L70 9 L77 19 Z" c={body} />
      <Part d={HORSE_NECK} c={body} />
      <Part d="M67 17 C58 21 54 34 56 50 L62 47 C60 37 62 28 70 23 Z" c={mane} />
      {extra}
      <ellipse cx="79" cy="25" rx="2.8" ry="3.6" fill={INK} />
      <ellipse cx="87.5" cy="33" rx="1.3" ry="1.1" fill={INK} />
    </g>
  );
}

function Zebra() {
  const id = "zb" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const neck = "M28 58 C26 44 24 34 20 26 L34 17 C40 28 45 40 52 50 Z";
  const head = "M8 37 C4 29 10 16 22 13 C31 11 37 16 35 23 C33 29 28 35 20 39 C14 41 9 40 8 37 Z";
  const legX = [36, 47, 67, 77];
  return (
    <g>
      <defs>
        <clipPath id={id + "b"}>
          <ellipse cx="57" cy="54" rx="27" ry="15" />
        </clipPath>
        <clipPath id={id + "n"}>
          <path d={neck} />
        </clipPath>
        <clipPath id={id + "h"}>
          <path d={head} />
        </clipPath>
      </defs>
      <path d="M82 46 C88 52 89 62 86 70" fill="none" stroke={PAL.grey[2]} strokeWidth="3" strokeLinecap="round" />
      <Oval cx={86} cy={72} rx={3.5} ry={5.5} c="black" />
      <Legs xs={legX} y={60} h={28} c="white" />
      <g fill={INK}>
        {legX.map((x) => (
          <g key={x}>
            <rect x={x - 4.5} y={68} width={9} height={3.5} />
            <rect x={x - 4.5} y={75} width={9} height={3.5} />
            <rect x={x - 4.5} y={82} width={9} height={6} rx={3} />
          </g>
        ))}
      </g>
      <Oval cx={57} cy={54} rx={27} ry={15} c="white" />
      <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" clipPath={`url(#${id}b)`}>
        <path d="M44 36 C40 48 44 60 40 72" />
        <path d="M56 36 C52 48 56 60 52 72" />
        <path d="M68 36 C65 48 69 60 66 72" />
        <path d="M78 40 C76 50 80 58 78 70" />
      </g>
      <Part d="M27 14 L28 4 L35 12 Z" c="white" />
      <Part d={neck} c="white" />
      <Part d="M32 13 L39.5 11.9 L38.1 16.3 L42.7 17.1 L41.3 21.5 L45.8 22.2 L44.4 26.6 L49 27.3 L47.6 31.7 L52.1 32.5 L50.7 36.9 L55.3 37.6 L53.8 42 L58.4 42.8 L54 49 L50.6 51.1 L29.4 14.6 Z" c="black" />
      <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" clipPath={`url(#${id}n)`}>
        <path d="M16 31 L40 24" />
        <path d="M20 42 L46 33" />
        <path d="M24 53 L52 44" />
      </g>
      <Part d={head} c="white" />
      <g clipPath={`url(#${id}h)`}>
        <path d="M10 22 L28 38 M28 8 L42 22" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="10" cy="35" rx="8" ry="7" fill={PAL.black[0]} />
      </g>
      <ellipse cx="25" cy="21" rx="2.4" ry="3" fill={INK} />
    </g>
  );
}

/** A toy block with a white letter or digit on it. */
function Block({ x, y, s, c, ch }: { x: number; y: number; s: number; c: Tone; ch: string }) {
  return (
    <g>
      <Box x={x} y={y} w={s} h={s} r={6} c={c} />
      <text
        x={x + s / 2}
        y={y + s / 2 + s * 0.24}
        textAnchor="middle"
        fontSize={s * 0.66}
        fontWeight={800}
        fontFamily="inherit"
        fill="#fff"
      >
        {ch}
      </text>
    </g>
  );
}

/** Simple person: body bump + head. */
function Person({ x, top, w, head, skin, shirt, hair }: { x: number; top: number; w: number; head: number; skin: Tone; shirt: Tone; hair?: string }) {
  const hy = top - head * 0.85;
  return (
    <g>
      <Part d={`M${x - w / 2} 88 C${x - w / 2} ${top} ${x + w / 2} ${top} ${x + w / 2} 88 Z`} c={shirt} />
      <Circle cx={x} cy={hy} r={head} c={skin} />
      {hair && <path d={hair} fill={PAL.brown[2]} />}
      <Eyes x={x} y={hy + head * 0.1} gap={head * 0.75} s={head / 16} />
    </g>
  );
}

export const DRAWINGS: Record<string, FC> = {
  turtle: () => (
    <g>
      <Part d="M70 64 C74 54 80 50 86 52 C92 54 92 64 86 68 C82 70 76 70 70 70 Z" c="lime" />
      <Box x={16} y={70} w={13} h={18} r={6} c="lime" />
      <Box x={52} y={70} w={13} h={18} r={6} c="lime" />
      <Part d="M8 74 C8 44 24 30 42 30 C60 30 76 44 76 74 Q42 80 8 74 Z" c="green" />
      <Box x={6} y={70} w={72} h={9} r={4.5} c="lime" />
      <g fill={PAL.green[2]}>
        <path d="M34 42 L50 42 L55 52 L50 62 L34 62 L29 52 Z" />
        <path d="M14 60 L22 52 L24 66 L14 68 Z M70 60 L62 52 L60 66 L70 68 Z" />
      </g>
      <ellipse cx="84" cy="58" rx="2.6" ry="3.4" fill={INK} />
    </g>
  ),
  teddy: () => (
    <g>
      <Oval cx={23} cy={60} rx={8} ry={14} c="tan" t="rotate(55 23 60)" />
      <Oval cx={77} cy={60} rx={8} ry={14} c="tan" t="rotate(-55 77 60)" />
      <Part d="M30 84 C26 62 36 50 50 50 C64 50 74 62 70 84 Q50 90 30 84 Z" c="tan" />
      <Oval cx={50} cy={69} rx={13} ry={12} c="white" />
      <ellipse cx="50" cy="69" rx="9.5" ry="8.5" fill="none" stroke={PAL.tan[2]} strokeWidth="1.6" strokeDasharray="2.4 2.4" strokeLinecap="round" />
      <Circle cx={30} cy={80} r={10} c="tan" />
      <Circle cx={70} cy={80} r={10} c="tan" />
      <circle cx="30" cy="80" r="6" fill={PAL.pink[1]} />
      <circle cx="70" cy="80" r="6" fill={PAL.pink[1]} />
      <Circle cx={32} cy={15} r={9} c="tan" />
      <Circle cx={68} cy={15} r={9} c="tan" />
      <circle cx="32" cy="15" r="5" fill={PAL.pink[1]} />
      <circle cx="68" cy="15" r="5" fill={PAL.pink[1]} />
      <Circle cx={50} cy={32} r={20} c="tan" />
      <Oval cx={50} cy={40} rx={9} ry={7} c="white" />
      <ellipse cx="50" cy="37.5" rx="3.4" ry="2.4" fill={INK} />
      <path d="M50 39.5 L50 44" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <Eyes x={50} y={29} gap={16} s={0.75} />
      <Part d="M50 52 L39 46 C36 45 35 47 35 49 L35 56 C35 58 36 60 39 59 Z M50 52 L61 46 C64 45 65 47 65 49 L65 56 C65 58 64 60 61 59 Z" c="red" />
      <Circle cx={50} cy={52.5} r={4} c="red" />
    </g>
  ),
  tomato: () => (
    <g>
      <Part d="M50 30 C26 22 8 40 10 60 C12 80 32 88 50 88 C68 88 88 80 90 60 C92 40 74 22 50 30 Z" c="red" />
      <Part d="M50 22 L56 30 L70 28 L60 36 L64 44 L52 38 L50 46 L48 38 L36 44 L40 36 L30 28 L44 30 Z" c="green" />
      <Box x={47} y={12} w={6} h={16} r={3} c="green" />
      <Shine x={28} y={48} />
    </g>
  ),
  train: () => (
    <g>
      <Box x={18} y={22} w={12} h={26} r={3} c="black" />
      <Box x={14} y={16} w={20} h={8} r={4} c="black" />
      <Box x={10} y={42} w={52} h={28} r={13} c="blue" />
      <Box x={56} y={30} w={30} h={42} r={5} c="red" />
      <Box x={52} y={24} w={38} h={9} r={4.5} c="black" />
      <rect x="62" y="38" width="18" height="14" rx="3" fill="#e6f3ff" />
      <Box x={6} y={64} w={84} h={9} r={4.5} c="black" />
      <rect x="22" y="44" width="4" height="24" rx="2" fill={PAL.blue[2]} />
      <rect x="40" y="44" width="4" height="24" rx="2" fill={PAL.blue[2]} />
      <Wheel x={22} y={77} r={9} />
      <Wheel x={44} y={77} r={9} />
      <Wheel x={72} y={76} r={11} />
    </g>
  ),
  tent: () => (
    <g>
      <Part d="M50 10 C52 10 54 12 55 14 L90 84 Q50 90 10 84 L45 14 C46 12 48 10 50 10 Z" c="orange" />
      <path d="M50 34 C56 50 60 70 64 87 L36 87 C40 70 44 50 50 34 Z" fill={PAL.brown[2]} />
      <path d="M50 34 C44 52 40 70 36 87 L30 87 C34 66 42 48 50 34 Z" fill={PAL.orange[1]} />
      <path d="M50 14 L50 34" stroke={PAL.orange[2]} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  turkey: () => (
    <g>
      {[-60, -30, 0, 30, 60].map((a, i) => (
        <Oval key={a} cx={50} cy={34} rx={9} ry={24} c={(["red", "orange", "yellow", "orange", "red"] as Tone[])[i]} t={`rotate(${a} 50 60)`} />
      ))}
      <path d="M44 80 L42 88 M56 80 L58 88" stroke={PAL.orange[2]} strokeWidth="3" strokeLinecap="round" />
      <Oval cx={50} cy={64} rx={19} ry={19} c="brown" />
      <Circle cx={50} cy={40} r={11} c="brown" />
      <Eyes x={50} y={38} gap={9} s={0.6} />
      <path d="M46.5 43 L53.5 43 L50 48 Z" fill={PAL.yellow[2]} />
      <path d="M52 46 C56 48 56 54 52 54 C50 52 50 48 52 46 Z" fill={PAL.red[2]} />
    </g>
  ),
  umbrella: () => (
    <g>
      <Box x={47} y={44} w={6} h={36} r={3} c="brown" />
      <Part d="M47 76 L53 76 L53 80 C53 92 34 92 34 80 L34 77 L40 77 L40 80 C40 85 47 85 47 80 Z" c="brown" />
      <Part d="M10 50 C10 26 30 12 50 12 C70 12 90 26 90 50 C84 44 76 44 70 50 C64 44 56 44 50 50 C44 44 36 44 30 50 C24 44 16 44 10 50 Z" c="purple" />
      <path d="M50 12 C42 22 34 34 30 50 M50 12 C58 22 66 34 70 50 M50 12 L50 50" stroke={PAL.purple[2]} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <Circle cx={50} cy={10} r={3.5} c="purple" />
    </g>
  ),
  unicorn: () => (
    <Horse
      body="white"
      mane="purple"
      tail="purple"
      extra={
        <g>
          <Part d="M22 52 C12 52 8 64 12 78 C15 70 19 64 26 61 Z" c="pink" />
          <Part d="M64 20 C58 26 56 36 58 48 L62 47 C61 38 62 30 68 24 Z" c="pink" />
          <g fill={PAL.purple[2]}>
            <rect x="20.5" y="82" width="9" height="6" rx="3" />
            <rect x="30.5" y="82" width="9" height="6" rx="3" />
            <rect x="50.5" y="82" width="9" height="6" rx="3" />
            <rect x="60.5" y="82" width="9" height="6" rx="3" />
          </g>
          <Part d="M71 21 L86 6 L80 24 Z" c="yellow" />
          <path d="M74 18 L80 17 M77 13 L82 12" stroke={PAL.yellow[2]} strokeWidth="2" strokeLinecap="round" />
        </g>
      }
    />
  ),
  ufo: () => (
    <g>
      <Part d="M40 58 L26 88 L74 88 L60 58 Z" c="yellow" o={0.45} />
      <Part d="M30 46 C30 22 70 22 70 46 Z" c="teal" />
      <path d="M38 40 C38 32 44 28 50 28" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
      <Oval cx={50} cy={50} rx={40} ry={13} c="grey" />
      <Oval cx={50} cy={56} rx={24} ry={6} c="purple" />
      <g fill={PAL.yellow[0]}>
        <circle cx="22" cy="50" r="3.5" />
        <circle cx="36" cy="53" r="3.5" />
        <circle cx="50" cy="54" r="3.5" />
        <circle cx="64" cy="53" r="3.5" />
        <circle cx="78" cy="50" r="3.5" />
      </g>
    </g>
  ),
  violin: () => (
    <g transform="rotate(18 50 50)">
      <Box x={46} y={6} w={8} h={34} r={3} c="black" />
      <Circle cx={50} cy={8} r={5} c="black" />
      <Part d="M50 32 C40 32 36 38 37 46 C37 50 40 52 41 56 C41 60 34 62 33 70 C32 82 42 88 50 88 C58 88 68 82 67 70 C66 62 59 60 59 56 C60 52 63 50 63 46 C64 38 60 32 50 32 Z" c="brown" />
      <path d="M44 62 C43 65 43 68 44 71 M56 62 C57 65 57 68 56 71" stroke={INK} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <rect x="45" y="74" width="10" height="9" rx="3" fill={PAL.black[0]} />
      <path d="M48 12 L48 76 M52 12 L52 76" stroke="#fff" strokeWidth="1.2" opacity="0.8" />
      <rect x="44" y="66" width="12" height="2.5" rx="1.2" fill={PAL.tan[0]} />
      <Limb x1={12} y1={72} x2={86} y2={40} w={4} c="tan" />
    </g>
  ),
  volcano: () => (
    <g>
      <Circle cx={42} cy={16} r={8} c="grey" />
      <Circle cx={56} cy={13} r={7} c="grey" />
      <Circle cx={50} cy={22} r={8} c="grey" />
      <Part d="M8 88 L34 34 Q50 28 66 34 L92 88 Q50 92 8 88 Z" c="brown" />
      <Part d="M34 34 Q50 28 66 34 L62 46 C60 52 56 52 55 46 C54 58 48 60 47 50 C45 56 40 56 39 48 Z" c="orange" />
      <Oval cx={50} cy={34} rx={14} ry={4} c="red" />
    </g>
  ),
  van: () => (
    <g>
      <Part d="M10 74 L10 24 C10 20 13 18 17 18 L56 18 C60 18 62 20 64 23 L74 42 L84 45 C89 47 91 51 91 57 L91 74 Q50 78 10 74 Z" c="teal" />
      <rect x="10" y="52" width="81" height="5" fill="#fff" opacity=".9" />
      <g fill="#e6f3ff">
        <rect x="15" y="24" width="11" height="12" rx="2.5" />
        <rect x="29" y="24" width="11" height="12" rx="2.5" />
        <path d="M57 23 L59 23 C60.5 23 61.5 24 62.3 25.3 L71 42 L57 42 Z" />
      </g>
      <rect x="43" y="26" width="13" height="40" rx="2" fill="none" stroke={PAL.teal[2]} strokeWidth="1.4" opacity=".6" />
      <rect x="45.5" y="44" width="5" height="2.6" rx="1.3" fill={PAL.black[0]} />
      <rect x="10" y="68" width="81" height="6" rx="3" fill={PAL.grey[2]} />
      <circle cx="88" cy="56" r="2.4" fill={PAL.yellow[0]} />
      <Wheel x={28} y={74} />
      <Wheel x={73} y={74} />
    </g>
  ),
  whale: () => (
    <g>
      <Part d="M32 60 C22 54 16 44 16 34 C10 32 6 26 6 20 C14 22 20 26 22 32 C24 26 30 22 38 22 C36 30 30 34 26 38 C26 46 32 54 40 58 Z" c="navy" />
      <Part d="M92 58 C92 40 78 32 62 32 C44 32 32 44 26 56 C22 66 26 78 42 82 C64 88 92 80 92 58 Z" c="navy" />
      <path d="M40 72 C54 80 74 80 88 68 C86 78 70 86 52 84 C46 84 42 80 40 72 Z" fill={PAL.blue[1]} />
      <ellipse cx="76" cy="56" rx="3.2" ry="4" fill={INK} />
      <path d="M68 30 C68 22 70 16 72 12 M68 30 C64 22 58 18 54 16 M68 30 C72 24 80 20 84 20" stroke={PAL.blue[0]} strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
  ),
  watermelon: () => (
    <g transform="translate(0 6)">
      <Part d="M8 38 A42 42 0 0 0 92 38 Z" c="green" />
      <path d="M13 38 A37 37 0 0 0 87 38 Z" fill="#f4fbe8" />
      <Part d="M16 38 A34 34 0 0 0 84 38 Z" c="red" />
      <g fill={INK}>
        <ellipse cx="34" cy="48" rx="2" ry="3" />
        <ellipse cx="50" cy="52" rx="2" ry="3" />
        <ellipse cx="66" cy="48" rx="2" ry="3" />
        <ellipse cx="42" cy="62" rx="2" ry="3" />
        <ellipse cx="58" cy="62" rx="2" ry="3" />
      </g>
    </g>
  ),
  // A grey wolf sitting and howling: long snout up, tall ears, big bushy tail.
  wolf: () => (
    <g>
      <Part d="M60 86 C76 90 92 84 92 70 C92 62 86 60 84 66 C82 74 74 78 60 78 Z" c="grey" />
      <Part d="M30 88 C28 72 32 56 40 46 C46 38 58 38 62 48 C74 54 80 70 76 84 Q56 92 30 88 Z" c="grey" />
      <Part d="M48 44 C56 40 62 44 64 50 C72 54 76 62 76 70 C70 60 60 54 50 52 Z" c="black" o={0.35} />
      <Oval cx={63} cy={74} rx={14} ry={13} c="grey" />
      <Box x={33} y={58} w={10} h={30} r={5} c="grey" />
      <Box x={45} y={60} w={10} h={28} r={5} c="grey" />
      <Part d="M30 58 C26 46 28 36 32 28 L50 26 C52 36 54 46 54 54 Z" c="grey" />
      <Part d="M32 62 C28 52 30 42 37 36 C42 44 42 54 38 66 Z" c="white" />
      <Part d="M42 18 L52 6 L54 24 Z" c="grey" />
      <Part d="M36 16 L40 6 L47 18 Z" c="grey" />
      <Circle cx={40} cy={25} r={12} c="grey" />
      <Part d="M36 15 L15 6 C10 5 8 11 12 13 L32 32 Z" c="grey" />
      <ellipse cx="12" cy="8.5" rx="3" ry="2.4" fill={INK} transform="rotate(25 12 8.5)" />
      <path d="M16 15 L28 26" stroke={PAL.grey[2]} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="40" cy="21" rx="2.5" ry="3.3" fill={INK} />
    </g>
  ),
  watch: () => (
    <g>
      <Box x={38} y={8} w={24} h={80} r={8} c="blue" />
      <Box x={72} y={42} w={8} h={10} r={3} c="grey" />
      <Circle cx={50} cy={48} r={25} c="grey" />
      <circle cx="50" cy="48" r="19" fill="#fff" />
      <g fill={PAL.grey[2]}>
        <circle cx="50" cy="33" r="2" />
        <circle cx="65" cy="48" r="2" />
        <circle cx="50" cy="63" r="2" />
        <circle cx="35" cy="48" r="2" />
      </g>
      <path d="M50 48 L50 37 M50 48 L58 52" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="48" r="2.5" fill={INK} />
    </g>
  ),
  wand: () => (
    <g>
      <Limb x1={20} y1={84} x2={56} y2={44} w={9} c="black" />
      <Limb x1={20} y1={84} x2={24} y2={79.5} w={9} c="white" />
      <Part d={star(62, 34, 26, 11)} c="yellow" />
      <Part d={star(20, 24, 9, 3, 4, 0)} c="yellow" />
      <Part d={star(82, 72, 8, 2.6, 4, 0)} c="yellow" />
    </g>
  ),
  walrus: () => (
    <g>
      <Part d="M14 86 C10 62 24 42 48 42 C72 42 86 62 88 86 Q50 92 14 86 Z" c="brown" />
      <Oval cx={20} cy={82} rx={12} ry={6} c="brown" t="rotate(-20 20 82)" />
      <Oval cx={80} cy={82} rx={12} ry={6} c="brown" t="rotate(20 80 82)" />
      <Circle cx={48} cy={34} r={20} c="brown" />
      <Part d="M40 46 L44 46 L42 70 C41 72 39 72 39 70 Z M52 46 L56 46 L57 70 C57 72 55 72 54 70 Z" c="white" />
      <Circle cx={41} cy={44} r={8} c="tan" />
      <Circle cx={55} cy={44} r={8} c="tan" />
      <ellipse cx="48" cy="38" rx="3.4" ry="2.4" fill={INK} />
      <g fill={PAL.brown[2]}>
        <circle cx="38" cy="44" r="1" />
        <circle cx="42" cy="47" r="1" />
        <circle cx="54" cy="44" r="1" />
        <circle cx="58" cy="47" r="1" />
      </g>
      <Eyes x={48} y={28} gap={16} s={0.75} />
    </g>
  ),
  xylophone: () => (
    <g>
      <Part d="M8 44 L92 52 L92 58 L8 50 Z" c="brown" />
      <Part d="M8 78 L92 70 L92 76 L8 84 Z" c="brown" />
      {(["red", "orange", "yellow", "green", "blue", "purple"] as Tone[]).map((c, i) => {
        const h = 50 - i * 5;
        const x = 11 + i * 13.5;
        const cy = 64;
        return <Box key={c} x={x} y={cy - h / 2} w={11} h={h} r={4} c={c} />;
      })}
      {Array.from({ length: 6 }, (_, i) => {
        const x = 16.5 + i * 13.5;
        return (
          <g key={i} fill="#fff" opacity="0.8">
            <circle cx={x} cy={47.5 + (x - 8) * 0.095} r="1.6" />
            <circle cx={x} cy={80.5 - (x - 8) * 0.095} r="1.6" />
          </g>
        );
      })}
      <Limb x1={58} y1={34} x2={80} y2={16} w={4} c="tan" />
      <Circle cx={82} cy={14} r={6} c="red" />
    </g>
  ),
  "yo-yo": () => (
    <g>
      <path d="M50 58 L50 12" stroke={PAL.grey[2]} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="10" r="4" fill="none" stroke={PAL.grey[2]} strokeWidth="2.5" />
      <Circle cx={50} cy={60} r={28} c="red" />
      <circle cx="50" cy="60" r="19" fill={PAL.red[2]} opacity="0.5" />
      <Circle cx={50} cy={60} r={7} c="yellow" />
      <Shine x={34} y={46} />
    </g>
  ),
  yarn: () => (
    <g>
      <path d="M68 80 C76 86 82 80 88 86" stroke={PAL.pink[2]} strokeWidth="3" strokeLinecap="round" fill="none" />
      <Circle cx={48} cy={56} r={31} c="pink" />
      <g stroke={PAL.pink[2]} strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M22 42 C38 36 60 38 76 48" />
        <path d="M18 56 C36 48 62 50 79 60" />
        <path d="M22 70 C38 62 58 64 72 76" />
        <path d="M40 26 C30 40 30 64 38 84" />
        <path d="M56 26 C66 40 66 66 58 86" />
      </g>
      <Limb x1={30} y1={14} x2={70} y2={50} w={4} c="tan" />
      <Circle cx={28} cy={12} r={4} c="yellow" />
    </g>
  ),
  yak: () => (
    <g>
      <Legs xs={[28, 40, 64, 76]} y={70} h={18} c="black" />
      <Part d="M84 40 C92 44 92 58 89 70 C86 62 84 54 80 48 Z" c="brown" />
      <Part
        d="M18 50 C18 30 28 18 42 18 C54 18 60 26 70 28 C82 30 88 38 88 50 L88 78 Q85 85 82 79 Q79 86 76 80 Q73 86 70 80 Q67 86 64 80 Q61 86 58 80 Q55 86 52 80 Q49 86 46 80 Q43 86 40 80 Q37 86 34 80 Q31 86 28 80 Q25 85 22 79 Q19 84 18 78 Z"
        c="brown"
      />
      <g fill="none" stroke={PAL.brown[2]} strokeWidth="2.2" strokeLinecap="round" opacity=".8">
        <path d="M34 48 Q31 62 35 76" />
        <path d="M48 44 Q45 60 49 76" />
        <path d="M62 42 Q59 58 63 76" />
        <path d="M76 44 Q73 60 77 76" />
      </g>
      <Part d="M17 46 C9 46 6 38 9 28 C11 35 14 38 21 40 Z" c="grey" />
      <Part d="M27 46 C35 46 38 38 35 28 C33 35 30 38 23 40 Z" c="grey" />
      <Part d="M13 58 Q10 70 14 78 Q16 73 18 79 Q20 73 22 79 Q24 73 26 79 Q28 73 30 78 Q34 70 31 58 Z" c="brown" />
      <Oval cx={22} cy={52} rx={11} ry={13} c="brown" />
      <path d="M12 46 C12 38 32 38 32 46 Q29 51 26 46 Q22 52 19 46 Q15 51 12 46 Z" fill={PAL.brown[2]} />
      <Oval cx={22} cy={60} rx={8} ry={6} c="tan" />
      <g fill={INK}>
        <ellipse cx="19" cy="60" rx="1.4" ry="1.9" />
        <ellipse cx="25" cy="60" rx="1.4" ry="1.9" />
      </g>
      <Eyes x={22} y={50} gap={10} s={0.65} />
    </g>
  ),
  zebra: Zebra,
  zipper: () => (
    <g>
      <Box x={20} y={8} w={60} h={80} r={8} c="blue" />
      <path d="M50 40 L38 10 L62 10 Z" fill={PAL.navy[2]} />
      <g fill={PAL.grey[0]}>
        {Array.from({ length: 6 }, (_, i) => {
          const y = 12 + i * 5;
          const dx = ((40 - y) / 30) * 12;
          return (
            <g key={"o" + i}>
              <rect x={50 - dx - 7} y={y} width="7" height="3" rx="1.5" />
              <rect x={50 + dx} y={y + 2} width="7" height="3" rx="1.5" />
            </g>
          );
        })}
        {Array.from({ length: 9 }, (_, i) => {
          const y = 46 + i * 4.5;
          return <rect key={"c" + i} x={i % 2 ? 50 : 45} y={y} width="5" height="3.2" rx="1.5" />;
        })}
      </g>
      <Part d="M42 34 L58 34 C60 34 60 36 59 38 L54 48 L46 48 L41 38 C40 36 40 34 42 34 Z" c="grey" />
      <Box x={45} y={46} w={10} h={20} r={5} c="grey" />
      <rect x="48" y="52" width="4" height="9" rx="2" fill={PAL.grey[2]} />
    </g>
  ),
  zero: () => (
    <g>
      <Part d="M50 10 C70 10 82 28 82 48 C82 68 70 86 50 86 C30 86 18 68 18 48 C18 28 30 10 50 10 Z M50 26 C40 26 35 36 35 48 C35 60 40 70 50 70 C60 70 65 60 65 48 C65 36 60 26 50 26 Z" c="blue" />
    </g>
  ),
  up: () => (
    <g>
      <Part d="M46 10 C48 8 52 8 54 10 L86 42 C88 44 87 47 84 47 L66 47 L66 82 C66 86 63 88 60 88 L40 88 C37 88 34 86 34 82 L34 47 L16 47 C13 47 12 44 14 42 Z" c="green" />
    </g>
  ),
  down: () => (
    <g>
      <Part d="M46 86 C48 88 52 88 54 86 L86 54 C88 52 87 49 84 49 L66 49 L66 14 C66 10 63 8 60 8 L40 8 C37 8 34 10 34 14 L34 49 L16 49 C13 49 12 52 14 54 Z" c="orange" />
    </g>
  ),
  look: () => (
    <g>
      <Oval cx={30} cy={50} rx={18} ry={24} c="white" />
      <Oval cx={70} cy={50} rx={18} ry={24} c="white" />
      <Circle cx={36} cy={52} r={10} c="blue" />
      <Circle cx={76} cy={52} r={10} c="blue" />
      <circle cx="37" cy="53" r="5" fill={INK} />
      <circle cx="77" cy="53" r="5" fill={INK} />
      <circle cx="39.5" cy="49" r="2.2" fill="#fff" />
      <circle cx="79.5" cy="49" r="2.2" fill="#fff" />
    </g>
  ),
  run: () => (
    <g>
      <path d="M10 40 L24 40 M6 52 L22 52 M12 64 L24 64" stroke={PAL.grey[1]} strokeWidth="3" strokeLinecap="round" />
      <Limb x1={50} y1={40} x2={40} y2={48} w={7} c="skin" />
      <Limb x1={40} y1={48} x2={36} y2={58} w={7} c="skin" />
      <Limb x1={50} y1={58} x2={42} y2={70} w={10} c="blue" />
      <Limb x1={42} y1={70} x2={30} y2={74} w={10} c="blue" />
      <Oval cx={28} cy={76} rx={7} ry={4.5} c="red" t="rotate(-20 28 76)" />
      <Limb x1={54} y1={58} x2={66} y2={68} w={10} c="blue" />
      <Limb x1={66} y1={68} x2={62} y2={82} w={10} c="blue" />
      <Oval cx={66} cy={85} rx={8} ry={4.5} c="red" />
      <Limb x1={56} y1={38} x2={52} y2={58} w={18} c="yellow" r={8} />
      <Limb x1={58} y1={40} x2={68} y2={48} w={7} c="skin" />
      <Limb x1={68} y1={48} x2={76} y2={40} w={7} c="skin" />
      <Circle cx={60} cy={22} r={12} c="skin" />
      <path d="M48 20 C48 10 56 8 62 9 C68 10 72 14 72 20 C66 16 58 16 48 20 Z" fill={PAL.brown[2]} />
      <Eyes x={64} y={23} gap={8} s={0.6} />
    </g>
  ),
  water: () => (
    <g>
      <Part d="M50 8 C50 8 20 42 20 60 C20 76 33 88 50 88 C67 88 80 76 80 60 C80 42 50 8 50 8 Z" c="blue" />
      <Shine x={34} y={60} r={7} />
    </g>
  ),
  time: () => (
    <g>
      <Box x={26} y={78} w={7} h={10} r={3.5} c="black" t="rotate(25 29 83)" />
      <Box x={67} y={78} w={7} h={10} r={3.5} c="black" t="rotate(-25 70 83)" />
      <Circle cx={24} cy={22} r={10} c="yellow" />
      <Circle cx={76} cy={22} r={10} c="yellow" />
      <Circle cx={50} cy={52} r={32} c="red" />
      <circle cx="50" cy="52" r="24" fill="#fff" />
      <g fill={PAL.grey[2]}>
        <circle cx="50" cy="33" r="2.2" />
        <circle cx="69" cy="52" r="2.2" />
        <circle cx="50" cy="71" r="2.2" />
        <circle cx="31" cy="52" r="2.2" />
      </g>
      <path d="M50 52 L50 38 M50 52 L60 58" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="52" r="2.6" fill={INK} />
    </g>
  ),
  funny: () => (
    <g>
      <Circle cx={50} cy={50} r={38} c="yellow" />
      <path d="M28 34 L40 39 L28 44 M72 34 L60 39 L72 44" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M28 54 L72 54 C72 70 62 78 50 78 C38 78 28 70 28 54 Z" fill={INK} />
      <path d="M38 72 C42 66 58 66 62 72 C58 77 42 77 38 72 Z" fill={PAL.red[0]} />
      <path d="M32 55 L68 55 L67 59 L33 59 Z" fill="#fff" />
    </g>
  ),
  find: () => (
    <g>
      <Limb x1={60} y1={60} x2={84} y2={84} w={12} c="brown" />
      <Circle cx={42} cy={42} r={30} c="grey" />
      <Circle cx={42} cy={42} r={22} c="glass" />
      <Shine x={32} y={32} r={7} />
    </g>
  ),
  first: () => (
    <g>
      <Part d="M30 6 L44 6 L56 46 L44 50 Z" c="blue" />
      <Part d="M70 6 L56 6 L44 46 L56 50 Z" c="red" />
      <Circle cx={50} cy={62} r={25} c="yellow" />
      <circle cx="50" cy="62" r="18" fill={PAL.yellow[2]} opacity="0.6" />
      <text x="50" y="72" textAnchor="middle" fontSize="28" fontWeight={800} fontFamily="inherit" fill="#fff">
        1
      </text>
    </g>
  ),
  call: () => (
    <g>
      <Part d="M18 86 L26 52 C28 46 32 44 38 44 L62 44 C68 44 72 46 74 52 L82 86 Q50 90 18 86 Z" c="red" />
      <g fill="#fff" opacity="0.85">
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((k) => <circle key={r * 3 + k} cx={40 + k * 10} cy={56 + r * 9} r="3" />),
        )}
      </g>
      <Part d="M8 38 C8 26 12 20 22 20 L78 20 C88 20 92 26 92 38 C92 42 90 44 86 44 L76 44 C72 44 72 40 72 34 L28 34 C28 40 28 44 24 44 L14 44 C10 44 8 42 8 38 Z" c="red" />
    </g>
  ),
  write: () => (
    <g>
      <Box x={8} y={54} w={66} h={34} r={4} c="white" />
      <path d="M16 72 C20 64 24 78 28 70 C32 62 36 78 40 74" stroke={PAL.blue[2]} strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M16 81 L60 81" stroke={PAL.grey[1]} strokeWidth="2.5" strokeLinecap="round" />
      <Limb x1={48} y1={64} x2={78} y2={25} w={12} c="yellow" r={2} />
      <Limb x1={78} y1={25} x2={83} y2={18} w={12} c="pink" r={4} />
      <Limb x1={77} y1={26} x2={79} y2={23} w={12.5} c="grey" r={1} />
      <path d="M43.2 60.4 L52.8 67.6 L39.5 75.1 Z" fill={PAL.tan[0]} />
      <path d="M41.6 71.4 L44.4 73.5 L39.5 75.1 Z" fill={INK} />
    </g>
  ),
  number: () => (
    <g>
      <Block x={34} y={22} s={32} c="green" ch="1" />
      <Block x={14} y={56} s={32} c="red" ch="2" />
      <Block x={54} y={56} s={32} c="blue" ch="3" />
    </g>
  ),
  people: () => (
    <g>
      <Person
        x={73}
        top={50}
        w={30}
        head={12}
        skin="tan"
        shirt="red"
        hair="M60 34 C58 20 66 16 73 16 C80 16 88 20 86 34 L88 48 L82 46 C84 38 82 30 78 26 C72 30 64 30 62 36 L60 48 L58 46 Z"
      />
      <Person x={27} top={50} w={30} head={12} skin="skin" shirt="blue" hair="M15 30 C15 20 22 16 27 16 C34 16 40 20 39 30 C34 25 22 25 15 30 Z" />
      <Person x={50} top={66} w={20} head={9} skin="brown" shirt="yellow" hair="M41 56 C41 48 46 45 50 45 C55 45 59 48 59 56 C55 52 46 52 41 56 Z" />
    </g>
  ),
  word: () => (
    <g>
      <Block x={10} y={58} s={26} c="red" ch="C" />
      <Block x={37} y={58} s={26} c="yellow" ch="A" />
      <Block x={64} y={58} s={26} c="green" ch="T" />
    </g>
  ),
  one: () => (
    <g>
      <Part d="M44 12 L56 12 C59 12 62 15 62 18 L62 72 L70 72 C73 72 76 75 76 78 L76 82 C76 85 73 88 70 88 L32 88 C29 88 26 85 26 82 L26 78 C26 75 29 72 32 72 L42 72 L42 34 L34 37 C31 38 28 36 28 33 L28 28 C28 26 29 24 31 23 Z" c="red" />
    </g>
  ),
};
