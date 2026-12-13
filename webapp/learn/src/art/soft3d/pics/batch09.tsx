import type { FC, ReactNode } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** Same leaf as the other fruit (batch02 LEAF). */
const LEAF = "M0 0 C6 -12 22 -13 26 -9 C20 2 8 5 0 0 Z";
/** Same bodies as the people in batch07. */
const KID_BODY = "M28 88 C26 72 34 64 50 64 C66 64 74 72 72 88 Q50 92 28 88 Z";
const BIG_BODY = "M20 88 C18 66 30 58 50 58 C70 58 82 66 80 88 Q50 92 20 88 Z";

/** A circle with a round bite taken out of it. */
function bitten(cx: number, cy: number, r: number, bx: number, by: number, br: number): string {
  const dx = bx - cx;
  const dy = by - cy;
  const d = Math.hypot(dx, dy);
  const a = (r * r - br * br + d * d) / (2 * d);
  const h = Math.sqrt(r * r - a * a);
  const px = cx + (a * dx) / d;
  const py = cy + (a * dy) / d;
  const p1 = [px + (h * dy) / d, py - (h * dx) / d].map((v) => v.toFixed(2));
  const p2 = [px - (h * dy) / d, py + (h * dx) / d].map((v) => v.toFixed(2));
  return `M${p1[0]} ${p1[1]} A${r} ${r} 0 1 0 ${p2[0]} ${p2[1]} A${br} ${br} 0 0 1 ${p1[0]} ${p1[1]} Z`;
}

/** The football (soccer ball) from batch06, so both balls match. */
function SoccerBall() {
  return (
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
  );
}

/** A jigsaw piece, 36 wide, knobs on the top and right, a hole on the left. */
const PIECE =
  "M0 0 L13 0 C13 -4 10 -6 10 -9 C10 -15 26 -15 26 -9 C26 -6 23 -4 23 0 L36 0 L36 13 C40 13 42 10 45 10 C51 10 51 26 45 26 C42 26 40 23 36 23 L36 36 L0 36 L0 23 C4 23 6 26 9 26 C15 26 15 10 9 10 C6 10 4 13 0 13 Z";

/** One bare footprint, toes up. */
function Print({ x, y, flip, rot }: { x: number; y: number; flip?: boolean; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`}>
      <Part d="M0 -8 C7 -8 9 -2 8 4 C7 10 6 14 0 14 C-6 14 -7 9 -6 4 C-5 -2 -7 -8 0 -8 Z" c="brown" />
      <Circle cx={4.5} cy={-12} r={3.2} c="brown" />
      <Circle cx={-0.5} cy={-14} r={2.5} c="brown" />
      <Circle cx={-4.5} cy={-12.5} r={2.2} c="brown" />
      <Circle cx={-7.5} cy={-9.5} r={1.9} c="brown" />
    </g>
  );
}

/** A playing card with a coloured edge and a white face. */
function Card({ t, children }: { t: string; children?: ReactNode }) {
  return (
    <g transform={t}>
      <Box x={0} y={0} w={38} h={54} r={6} c="blue" />
      <rect x="3.5" y="3.5" width="31" height="47" rx="4" fill="#fff" />
      {children}
    </g>
  );
}
const STAR = "M19 13 L23 22 L32 23 L25.5 29 L27.5 38 L19 33.5 L10.5 38 L12.5 29 L6 23 L15 22 Z";

function Person({ body, children }: { body: Tone; children: ReactNode }) {
  return (
    <g>
      <Part d={BIG_BODY} c={body} />
      {children}
    </g>
  );
}

export const DRAWINGS: Record<string, FC> = {
  candle: () => (
    <g>
      <Box x={36} y={36} w={28} h={48} r={5} c="red" />
      <path
        d="M36 41 C36 38 38 36 41 36 L59 36 C62 36 64 38 64 41 L64 52 C64 56 59 56 59 52 L59 46 L55 46 L55 58 C55 62 50 62 50 58 L50 46 L44 46 L44 50 C44 54 39 54 39 50 L39 46 L36 46 Z"
        fill={PAL.red[1]}
      />
      <path d="M50 37 L50 30" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <Part d="M50 6 C56 16 63 22 61 29 C59 35 41 35 39 29 C37 22 44 16 50 6 Z" c="orange" />
      <Part d="M50 16 C54 22 56 25 55.5 29 C55 32 45 32 44.5 29 C44 25 46 22 50 16 Z" c="yellow" />
      <Oval cx={50} cy={84} rx={30} ry={5} c="yellow" />
      <Part d="M80 82 C90 80 92 90 82 88 Z" c="yellow" />
    </g>
  ),
  candy: () => (
    <g transform="rotate(-15 50 58)">
      <Part d="M34 58 L10 40 C5 48 5 68 10 76 Z" c="pink" />
      <Part d="M66 58 L90 40 C95 48 95 68 90 76 Z" c="pink" />
      <Oval cx={50} cy={58} rx={22} ry={19} c="red" />
      <g fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".85">
        <path d="M38 46 C46 54 46 66 40 72" />
        <path d="M50 40 C58 50 58 66 52 76" />
        <path d="M62 44 C68 52 68 64 64 70" />
      </g>
      <Shine x={40} y={48} r={5} />
    </g>
  ),
  honey: () => (
    <g>
      <Box x={57} y={4} w={6} h={36} r={3} c="tan" t="rotate(22 60 38)" />
      <Part d="M30 40 C16 48 16 78 30 86 C40 90 60 90 70 86 C84 78 84 48 70 40 Z" c="brown" />
      <Box x={25} y={32} w={50} h={12} r={6} c="brown" />
      <Part
        d="M27 37 C27 31 73 31 73 37 L73 46 C73 51 67 51 67 46 L67 43 L62 43 L62 56 C62 62 54 62 54 56 L54 43 L45 43 L45 50 C45 55 38 55 38 50 L38 43 L27 43 Z"
        c="yellow"
      />
      <path d="M50 62 L59 67 L59 77 L50 82 L41 77 L41 67 Z" fill={PAL.yellow[0]} />
    </g>
  ),
  soccer: () => (
    <g>
      <g stroke={PAL.grey[0]} strokeWidth="1.8" strokeLinecap="round">
        <path d="M26 22 L26 84 M38 22 L38 84 M50 22 L50 84 M62 22 L62 84 M74 22 L74 84" />
        <path d="M14 34 L86 34 M14 46 L86 46 M14 58 L86 58 M14 70 L86 70 M14 82 L86 82" />
      </g>
      <Box x={8} y={16} w={84} h={8} r={4} c="white" />
      <Box x={8} y={16} w={8} h={72} r={4} c="white" />
      <Box x={84} y={16} w={8} h={72} r={4} c="white" />
      <g transform="translate(50 66) scale(.6) translate(-50 -51)">
        <SoccerBall />
      </g>
    </g>
  ),
  baby: () => (
    <g>
      <Box x={74} y={60} w={13} h={26} r={5} c="glass" />
      <rect x="76" y="70" width="9" height="14" rx="3" fill="#fff" />
      <Box x={73} y={55} w={15} h={7} r={3} c="pink" />
      <Part d="M77 55 C77 46 84 46 84 55 Z" c="tan" />
      <g transform="translate(-6 0)">
      <Part d="M24 70 C24 52 34 44 50 44 C66 44 76 52 76 70 C76 82 66 88 50 88 C34 88 24 82 24 70 Z" c="blue" />
      <Part d="M26 66 C40 74 58 66 74 56 C76 64 76 72 72 78 C60 84 40 84 28 78 Z" c="blue" />
      <Part d="M28 40 C26 18 38 8 50 8 C62 8 74 18 72 40 C72 50 64 56 50 56 C36 56 28 50 28 40 Z" c="blue" />
      <Circle cx={50} cy={38} r={17} c="skin" />
      <Eyes x={50} y={38} gap={12} s={0.7} />
      <circle cx="50" cy="45.5" r="1.8" fill={PAL.skin[2]} />
      <g fill="#fff" opacity=".8">
        <circle cx="38" cy="74" r="2.2" />
        <circle cx="52" cy="78" r="2.2" />
        <circle cx="64" cy="72" r="2.2" />
      </g>
      </g>
    </g>
  ),
  pear: () => (
    <g>
      <Box x={47} y={6} w={6} h={18} r={3} c="brown" t="rotate(10 50 20)" />
      <Part d={LEAF} c="green" t="translate(53 15)" />
      <Part d="M50 20 C42 20 40 30 40 38 C40 46 24 52 22 66 C20 80 34 88 50 88 C66 88 80 80 78 66 C76 52 60 46 60 38 C60 30 58 20 50 20 Z" c="lime" />
      <Shine x={34} y={64} />
    </g>
  ),
  peach: () => (
    <g>
      <Box x={47} y={12} w={6} h={14} r={3} c="brown" />
      <Part d={LEAF} c="green" t="translate(53 22)" />
      <Part d={LEAF} c="green" t="translate(48 22) scale(-1 1)" />
      <Part d="M50 30 C36 20 12 28 14 54 C16 78 34 88 50 88 C66 88 84 78 86 54 C88 28 64 20 50 30 Z" c="pink" />
      <Part d="M50 30 C36 20 12 28 14 54 C16 74 30 86 44 88 C30 76 28 52 50 30 Z" c="orange" o={0.75} />
      <path d="M50 32 C42 46 42 70 48 86" fill="none" stroke={PAL.pink[2]} strokeWidth="3" strokeLinecap="round" />
      <Shine x={68} y={48} />
    </g>
  ),
  coconut: () => (
    <g>
      <Circle cx={60} cy={50} r={28} c="brown" />
      <g fill="none" stroke={PAL.brown[1]} strokeWidth="2" strokeLinecap="round" opacity=".8">
        <path d="M42 40 L48 44 M72 34 L78 38 M66 60 L72 64 M50 64 L54 70 M78 52 L84 54" />
      </g>
      <g fill={PAL.brown[2]}>
        <circle cx="54" cy="32" r="3" />
        <circle cx="64" cy="32" r="3" />
        <circle cx="59" cy="40" r="3" />
      </g>
      <Part d="M10 64 C10 82 22 88 33 88 C44 88 56 82 56 64 Z" c="brown" />
      <Oval cx={33} cy={64} rx={23} ry={8} c="white" />
      <ellipse cx="33" cy="64" rx="17" ry="5" fill={PAL.white[2]} />
    </g>
  ),
  cabbage: () => (
    <g>
      <Circle cx={50} cy={54} r={34} c="lime" />
      <g fill="none" stroke={PAL.lime[1]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M50 86 L50 26 M50 66 C42 58 36 52 30 44 M50 66 C58 58 64 52 70 44 M50 50 C44 44 42 38 40 32 M50 50 C56 44 58 38 60 32" />
      </g>
      <Part d="M18 52 C14 32 28 20 42 22 C32 32 28 50 32 70 C34 82 22 80 18 52 Z" c="green" />
      <Part d="M82 52 C86 32 72 20 58 22 C68 32 72 50 68 70 C66 82 78 80 82 52 Z" c="green" />
      <Part d="M24 78 C34 72 44 76 50 86 C40 90 30 88 24 78 Z M76 78 C66 72 56 76 50 86 C60 90 70 88 76 78 Z" c="green" />
    </g>
  ),
  garlic: () => (
    <g>
      <Part d="M48 6 L52 6 L54 26 L46 26 Z" c="tan" />
      <Part d="M50 20 C52 28 58 32 68 40 C84 52 84 76 70 84 C62 88 38 88 30 84 C16 76 16 52 32 40 C42 32 48 28 50 20 Z" c="white" />
      <g fill="none" stroke={PAL.purple[1]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M50 32 C40 46 38 70 44 86 M50 32 C60 46 62 70 56 86 M36 44 C26 56 26 74 32 84 M64 44 C74 56 74 74 68 84" />
      </g>
      <g stroke={PAL.tan[2]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M44 87 L41 90 M50 88 L50 91 M56 87 L59 90" />
      </g>
    </g>
  ),
  capsicum: () => (
    <g>
      <Part d="M46 32 C46 22 50 14 58 12 L60 17 C55 19 53 24 54 32 Z" c="lime" />
      <Part d="M30 30 C18 30 14 46 16 60 C18 78 26 88 36 86 C42 85 44 82 50 84 C56 82 58 85 64 86 C74 88 82 78 84 60 C86 46 82 30 70 30 C62 28 58 34 50 32 C42 34 38 28 30 30 Z" c="green" />
      <Part d="M36 32 C40 24 60 24 64 32 C58 36 42 36 36 32 Z" c="lime" />
      <g fill="none" stroke={PAL.green[2]} strokeWidth="3" strokeLinecap="round">
        <path d="M38 42 C34 56 35 72 40 83 M62 42 C66 56 65 72 60 83" />
      </g>
      <Shine x={27} y={50} />
    </g>
  ),
  cucumber: () => (
    <g>
      <Box x={4} y={36} w={82} h={26} r={13} c="green" t="rotate(-30 45 49)" />
      <g fill={PAL.green[1]} transform="rotate(-30 45 49)">
        <circle cx="18" cy="44" r="1.8" />
        <circle cx="30" cy="42" r="1.8" />
        <circle cx="42" cy="44" r="1.8" />
        <circle cx="54" cy="42" r="1.8" />
        <circle cx="66" cy="44" r="1.8" />
        <circle cx="24" cy="52" r="1.8" />
        <circle cx="48" cy="52" r="1.8" />
        <circle cx="72" cy="52" r="1.8" />
      </g>
      <Circle cx={68} cy={72} r={16} c="green" />
      <circle cx="68" cy="72" r="12.5" fill={PAL.lime[1]} />
      <g fill="#fff">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="68" cy="66" rx="1.6" ry="2.8" transform={`rotate(${a} 68 72)`} />
        ))}
      </g>
    </g>
  ),
  chilli: () => (
    <g>
      <Part d="M28 26 C18 44 24 66 42 78 C56 88 76 90 90 82 C76 80 62 72 52 60 C42 48 42 38 46 28 Z" c="red" />
      <Part d="M24 28 C24 20 48 20 48 28 C48 33 24 33 24 28 Z" c="green" />
      <Part d="M33 24 C32 14 38 8 46 6 L48 11 C42 13 39 17 39 24 Z" c="green" />
      <Shine x={34} y={46} r={4} />
    </g>
  ),
  peacock: () => (
    <g>
      <Part d="M50 72 C8 72 2 32 18 16 C32 2 68 2 82 16 C98 32 92 72 50 72 Z" c="teal" />
      <g fill="none" stroke={PAL.teal[2]} strokeWidth="2" strokeLinecap="round" opacity=".7">
        <path d="M50 66 L50 12 M50 66 L24 22 M50 66 L76 22 M50 66 L12 44 M50 66 L88 44" />
      </g>
      {[
        [20, 34],
        [34, 18],
        [50, 12],
        [66, 18],
        [80, 34],
        [14, 52],
        [86, 52],
        [32, 40],
        [68, 40],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="6.2" fill={PAL.lime[0]} />
          <circle cx={x} cy={y} r="3.8" fill={PAL.navy[0]} />
        </g>
      ))}
      <path d="M46 84 L44 88 M54 84 L56 88" stroke={PAL.orange[2]} strokeWidth="3" strokeLinecap="round" />
      <Oval cx={50} cy={72} rx={14} ry={13} c="blue" />
      <Part d="M44 70 C42 54 44 44 50 42 C56 44 58 54 56 70 Z" c="blue" />
      <Circle cx={50} cy={40} r={8.5} c="blue" />
      <g stroke={PAL.navy[2]} strokeWidth="1.8" strokeLinecap="round">
        <path d="M50 32 L44 24 M50 32 L50 22 M50 32 L56 24" />
      </g>
      <g fill={PAL.navy[0]}>
        <circle cx="44" cy="24" r="2.2" />
        <circle cx="50" cy="22" r="2.2" />
        <circle cx="56" cy="24" r="2.2" />
      </g>
      <Eyes x={50} y={39} gap={7} s={0.5} />
      <path d="M48.5 43 L51.5 43 L50 46 Z" fill={PAL.orange[2]} />
    </g>
  ),
  chick: () => (
    <g>
      <g fill="none" stroke={PAL.orange[2]} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 78 L40 87 M34 88 L40 86 L46 88" />
        <path d="M60 78 L60 87 M54 88 L60 86 L66 88" />
      </g>
      <Oval cx={50} cy={64} rx={27} ry={21} c="yellow" />
      <Oval cx={24} cy={62} rx={7} ry={12} c="yellow" t="rotate(25 24 62)" />
      <Oval cx={76} cy={62} rx={7} ry={12} c="yellow" t="rotate(-25 76 62)" />
      <Part d="M46 22 C42 12 48 8 50 15 C53 7 60 11 54 22 Z" c="orange" />
      <Circle cx={50} cy={36} r={17} c="yellow" />
      <Eyes x={50} y={33} gap={14} s={0.85} />
      <path d="M44.5 40 L55.5 40 L50 47 Z" fill={PAL.orange[2]} />
    </g>
  ),
  shrimp: () => (
    <g>
      <g fill="none" stroke={PAL.orange[2]} strokeWidth="2.2" strokeLinecap="round">
        <path d="M22 34 C18 18 34 6 56 8 M27 33 C30 22 46 16 66 20" />
        <path d="M36 56 L30 64 M42 62 L38 70 M48 66 L46 74" />
      </g>
      <Part d="M48 78 L28 76 C26 84 32 90 40 88 Z M48 80 L44 90 C52 92 58 88 56 80 Z" c="orange" />
      <Part d="M21.9 41.1 A32 32 0 1 1 46.4 83.5 L49.6 65.8 A14 14 0 1 0 38.8 47.2 Z" c="orange" />
      <g fill="none" stroke={PAL.orange[2]} strokeWidth="2.4" strokeLinecap="round">
        {[245, 280, 315, 350, 25, 60].map((a) => {
          const r = (a * Math.PI) / 180;
          return <path key={a} d={`M${52 + 16 * Math.cos(r)} ${52 + 16 * Math.sin(r)} L${52 + 30 * Math.cos(r)} ${52 + 30 * Math.sin(r)}`} />;
        })}
      </g>
      <Oval cx={26} cy={46} rx={15} ry={12} c="orange" t="rotate(-20 26 46)" />
      <Part d="M14 42 L7 38 L13 49 Z" c="orange" />
      <ellipse cx="23" cy="42" rx="3" ry="3.8" fill={INK} />
    </g>
  ),
  snowman: () => (
    <g>
      <g fill="none" stroke={PAL.brown[0]} strokeWidth="3" strokeLinecap="round">
        <path d="M32 58 L14 46 M20 50 L16 42 M68 58 L86 46 M80 50 L84 42" />
      </g>
      <Circle cx={50} cy={68} r={21} c="white" />
      <Circle cx={50} cy={38} r={15} c="white" />
      <Box x={34} y={46} w={32} h={8} r={4} c="red" />
      <Box x={54} y={50} w={8} h={18} r={4} c="red" />
      <Box x={33} y={22} w={34} h={6} r={3} c="black" />
      <Box x={38} y={6} w={24} h={19} r={4} c="black" />
      <rect x="38" y="18" width="24" height="4" fill={PAL.red[0]} />
      <ellipse cx="44" cy="36" rx="2.4" ry="3" fill={INK} />
      <ellipse cx="56" cy="36" rx="2.4" ry="3" fill={INK} />
      <path d="M50 40 L60 43 L50 45 Z" fill={PAL.orange[0]} />
      <g fill={INK}>
        <circle cx="50" cy="62" r="2.4" />
        <circle cx="50" cy="71" r="2.4" />
        <circle cx="50" cy="80" r="2.4" />
      </g>
    </g>
  ),
  ghost: () => (
    <g>
      <Part d="M22 84 C20 60 18 46 22 36 C26 18 38 10 50 10 C62 10 74 18 78 36 C82 46 80 60 78 84 C74 88 70 80 64 80 C58 80 56 88 50 88 C44 88 42 80 36 80 C30 80 26 88 22 84 Z" c="white" />
      <Part d="M22 46 C14 46 10 52 12 58 C16 56 20 56 22 58 Z M78 46 C86 46 90 52 88 58 C84 56 80 56 78 58 Z" c="white" />
      <Eyes x={50} y={38} gap={16} s={1.1} />
    </g>
  ),
  chocolate: () => (
    <g transform="rotate(10 50 48)">
      <Box x={26} y={8} w={48} h={74} r={5} c="brown" />
      <Box x={30} y={12} w={18} h={15} r={3} c="brown" />
      <Box x={52} y={12} w={18} h={15} r={3} c="brown" />
      <Box x={30} y={30} w={18} h={15} r={3} c="brown" />
      <Box x={52} y={30} w={18} h={15} r={3} c="brown" />
      <Part d="M24 52 L30 47 L36 52 L42 47 L48 52 L54 47 L60 52 L66 47 L72 52 L76 49 L76 60 L24 60 Z" c="grey" />
      <Box x={23} y={56} w={54} h={28} r={5} c="red" />
      <rect x="23" y="66" width="54" height="7" fill={PAL.yellow[0]} />
    </g>
  ),
  eye: () => (
    <g>
      <Part d="M26 22 C40 12 60 12 74 22 C70 24 60 20 50 20 C40 20 30 24 26 22 Z" c="brown" />
      <Part d="M8 54 C24 26 76 26 92 54 C76 82 24 82 8 54 Z" c="skin" />
      <path d="M17 54 C30 36 70 36 83 54 C70 72 30 72 17 54 Z" fill="#fff" />
      <Circle cx={50} cy={54} r={15} c="blue" />
      <circle cx="50" cy="54" r="7" fill={INK} />
      <Shine x={44} y={48} r={4} />
      <g stroke={INK} strokeWidth="2.6" strokeLinecap="round">
        <path d="M28 42 L22 35 M40 37 L37 29 M60 37 L63 29 M72 42 L78 35" />
      </g>
    </g>
  ),
  tv: () => (
    <g>
      <g stroke={INK} strokeWidth="2.6" strokeLinecap="round">
        <path d="M50 24 L34 8 M50 24 L66 8" />
      </g>
      <circle cx="34" cy="8" r="3" fill={INK} />
      <circle cx="66" cy="8" r="3" fill={INK} />
      <Box x={22} y={76} w={8} h={12} r={3} c="black" />
      <Box x={70} y={76} w={8} h={12} r={3} c="black" />
      <Box x={10} y={22} w={80} h={58} r={10} c="red" />
      <Box x={16} y={28} w={52} h={46} r={8} c="teal" />
      <path d="M22 66 C30 52 38 52 46 62 C52 54 58 54 64 62 L64 70 L22 70 Z" fill={PAL.green[0]} />
      <circle cx="54" cy="40" r="5" fill={PAL.yellow[0]} />
      <Circle cx={79} cy={40} r={5} c="grey" />
      <Circle cx={79} cy={56} r={5} c="grey" />
    </g>
  ),
  trumpet: () => (
    <g>
      <Part d="M30 66 L30 76 C30 80 32 82 36 82 L58 82 C62 82 64 80 64 76 L64 66 L58 66 L58 76 L36 76 L36 66 Z" c="yellow" />
      <Box x={8} y={58} w={10} h={8} r={3} c="orange" />
      <Box x={14} y={58} w={54} h={8} r={4} c="yellow" />
      <Part d="M62 56 C72 54 80 44 88 36 L88 88 C80 80 72 70 62 68 Z" c="yellow" />
      <Oval cx={87} cy={62} rx={4} ry={26} c="orange" />
      <Box x={32} y={40} w={6} h={20} r={2} c="yellow" />
      <Box x={42} y={40} w={6} h={20} r={2} c="yellow" />
      <Box x={52} y={40} w={6} h={20} r={2} c="yellow" />
      <Box x={30} y={34} w={10} h={6} r={3} c="white" />
      <Box x={40} y={34} w={10} h={6} r={3} c="white" />
      <Box x={50} y={34} w={10} h={6} r={3} c="white" />
    </g>
  ),
  cactus: () => (
    <g>
      <Box x={20} y={30} w={13} h={26} r={6.5} c="green" />
      <Box x={20} y={44} w={26} h={12} r={6} c="green" />
      <Box x={67} y={20} w={13} h={28} r={6.5} c="green" />
      <Box x={54} y={36} w={26} h={12} r={6} c="green" />
      <Box x={39} y={12} w={22} h={60} r={11} c="green" />
      <g fill="none" stroke={PAL.green[2]} strokeWidth="2" strokeLinecap="round">
        <path d="M46 20 L46 64 M54 20 L54 64" />
      </g>
      <g fill="#fff">
        <circle cx="42" cy="30" r="1.4" />
        <circle cx="58" cy="40" r="1.4" />
        <circle cx="42" cy="52" r="1.4" />
        <circle cx="26" cy="38" r="1.4" />
        <circle cx="74" cy="30" r="1.4" />
      </g>
      <Circle cx={50} cy={12} r={5} c="pink" />
      <Part d="M28 70 L72 70 L66 88 L34 88 Z" c="orange" />
      <Box x={24} y={64} w={52} h={11} r={5} c="orange" />
    </g>
  ),

  grandpa: () => (
    <Person body="teal">
      <g fill={PAL.white[0]}>
        <circle cx="50" cy="67" r="2.2" />
        <circle cx="50" cy="76" r="2.2" />
      </g>
      <path d="M40 60 L50 72 L60 60" fill="none" stroke={PAL.teal[2]} strokeWidth="3" strokeLinecap="round" />
      <Circle cx={50} cy={38} r={20} c="skin" />
      <Circle cx={30} cy={42} r={7} c="white" />
      <Circle cx={70} cy={42} r={7} c="white" />
      <Part d="M28 30 C28 12 72 12 72 30 C60 26 40 26 28 30 Z" c="grey" />
      <Part d="M62 26 C72 24 82 26 84 31 C78 33 66 32 62 30 Z" c="grey" />
      <Eyes x={50} y={38} gap={14} s={0.7} />
      <Part d="M36 50 C40 44 48 44 50 48 C52 44 60 44 64 50 C58 56 52 52 50 51 C48 52 42 56 36 50 Z" c="white" />
    </Person>
  ),
  grandma: () => (
    <Person body="pink">
      <g fill="#fff">
        {[38, 44, 50, 56, 62].map((x, i) => (
          <circle key={x} cx={x} cy={62 + (i === 2 ? 3 : i === 1 || i === 3 ? 2 : 0)} r="2.4" />
        ))}
      </g>
      <Circle cx={50} cy={12} r={9} c="grey" />
      <Circle cx={50} cy={38} r={20} c="skin" />
      <Part d="M29 42 C26 22 38 18 50 18 C62 18 74 22 71 42 C68 32 60 28 50 28 C40 28 32 32 29 42 Z" c="grey" />
      <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round">
        <circle cx="43" cy="41" r="5.5" />
        <circle cx="57" cy="41" r="5.5" />
        <path d="M48.5 41 L51.5 41" />
      </g>
      <g fill={INK}>
        <ellipse cx="43" cy="41" rx="2.2" ry="2.8" />
        <ellipse cx="57" cy="41" rx="2.2" ry="2.8" />
      </g>
    </Person>
  ),
  dad: () => (
    <Person body="blue">
      <path d="M42 60 L50 68 L58 60 Z" fill="#fff" />
      <Part d="M47 64 L53 64 L56 82 L50 88 L44 82 Z" c="red" />
      <Circle cx={50} cy={36} r={20} c="skin" />
      <Part d="M29 36 C26 16 38 12 50 12 C64 12 75 18 71 36 C70 28 64 24 56 24 C48 24 36 24 29 36 Z" c="brown" />
      <Eyes x={50} y={38} gap={14} s={0.75} />
      <Part d="M41 48 C44 44 48 45 50 46 C52 45 56 44 59 48 C55 50 52 49 50 49 C48 49 45 50 41 48 Z" c="brown" />
    </Person>
  ),
  mum: () => (
    <g>
      <Part d="M26 64 C20 40 28 12 50 12 C72 12 80 40 74 64 C70 66 30 66 26 64 Z" c="black" />
      <Person body="red">
        <Circle cx={50} cy={37} r={19} c="skin" />
        <Part d="M30 40 C28 20 40 15 50 15 C60 15 72 20 70 40 C68 28 58 22 50 24 C42 22 34 28 30 40 Z" c="black" />
        <Circle cx={66} cy={22} r={5} c="pink" />
        <Eyes x={50} y={41} gap={14} s={0.75} />
        <circle cx="50" cy="66" r="3" fill={PAL.yellow[0]} />
      </Person>
    </g>
  ),
  brother: () => (
    <g>
      <Part d={KID_BODY} c="green" />
      <rect x="29" y="74" width="42" height="5" fill={PAL.white[0]} opacity=".8" />
      <Circle cx={50} cy={44} r={21} c="skin" />
      <Part d="M30 40 C30 30 36 28 40 30 L40 36 C36 36 32 38 30 40 Z M70 40 C70 30 64 28 60 30 L60 36 C64 36 68 38 70 40 Z" c="brown" />
      <Part d="M29 36 C27 18 38 12 50 12 C62 12 73 18 71 36 Z" c="red" />
      <Part d="M60 32 C72 30 86 32 88 37 C80 40 66 38 60 36 Z" c="red" />
      <circle cx="50" cy="14" r="2.5" fill={PAL.red[2]} />
      <Eyes x={50} y={46} gap={15} s={0.8} />
    </g>
  ),
  sister: () => (
    <g>
      <Part d="M70 30 C84 30 88 48 84 62 C82 70 76 72 76 64 C78 54 76 42 68 38 Z" c="brown" />
      <Part d="M28 88 C26 72 34 64 50 64 C66 64 74 72 72 88 Q50 92 28 88 Z" c="purple" />
      <Circle cx={50} cy={44} r={21} c="skin" />
      <Part d="M29 44 C26 22 38 16 50 16 C62 16 75 22 71 44 C68 34 60 28 46 30 C40 30 32 34 29 44 Z" c="brown" />
      <Part d="M64 28 L58 18 C62 14 68 18 68 24 Z M70 28 L80 20 C82 26 78 30 72 30 Z" c="red" />
      <Circle cx={67} cy={26} r={3.5} c="red" />
      <Eyes x={50} y={47} gap={15} s={0.8} />
    </g>
  ),

  bow: () => (
    <g>
      <Part d="M46 56 L30 86 L38 82 L42 88 L54 58 Z" c="pink" />
      <Part d="M54 56 L70 86 L62 82 L58 88 L46 58 Z" c="pink" />
      <Part d="M50 48 C40 26 12 20 10 38 C8 58 32 64 50 52 Z" c="pink" />
      <Part d="M50 48 C60 26 88 20 90 38 C92 58 68 64 50 52 Z" c="pink" />
      <path d="M44 46 C36 36 24 34 22 40 C22 46 34 50 44 50 Z" fill={PAL.pink[2]} />
      <path d="M56 46 C64 36 76 34 78 40 C78 46 66 50 56 50 Z" fill={PAL.pink[2]} />
      <Box x={42} y={40} w={16} h={18} r={7} c="red" />
    </g>
  ),
  shorts: () => (
    <g>
      <Part d="M22 26 L78 26 L86 74 C86 77 84 78 81 78 L59 78 C56 78 55 76 55 74 L51 48 L49 48 L45 74 C45 76 44 78 41 78 L19 78 C16 78 14 77 14 74 Z" c="orange" />
      <Box x={20} y={18} w={60} h={12} r={4} c="orange" />
      <g fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
        <path d="M46 26 C44 34 40 36 38 38 M54 26 C56 34 60 36 62 38" />
        <path d="M18 68 L46 68 M54 68 L83 68" opacity=".7" />
      </g>
    </g>
  ),
  boot: () => (
    <g>
      <Part d="M28 16 L60 16 L60 54 C60 60 64 62 72 64 C84 66 90 72 90 80 L90 84 L26 84 L26 76 C28 68 28 58 28 50 Z" c="brown" />
      <Box x={24} y={80} w={68} h={8} r={4} c="black" />
      <Box x={26} y={78} w={16} h={10} r={3} c="black" />
      <Box x={24} y={8} w={40} h={14} r={6} c="tan" />
      <g fill={PAL.yellow[0]}>
        <rect x="50" y="44" width="12" height="6" rx="2" />
      </g>
    </g>
  ),
  shoe: () => (
    <g>
      <Part d="M12 74 C12 62 16 54 26 52 L36 50 C42 48 44 40 52 40 L64 40 C68 54 78 58 86 62 C90 66 90 72 88 76 L12 76 Z" c="blue" />
      <Part d="M70 56 C78 58 86 60 88 66 C88 70 84 72 80 70 C76 66 72 62 70 56 Z" c="white" />
      <Box x={10} y={72} w={80} h={14} r={7} c="white" />
      <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
        <path d="M50 48 L60 52 M48 54 L60 58 M46 60 L58 64" />
      </g>
      <Part d="M54 40 C54 32 64 30 66 36 L64 42 Z" c="blue" />
      <rect x="14" y="78" width="74" height="3" rx="1.5" fill={PAL.blue[0]} />
    </g>
  ),
  puzzle: () => (
    <g>
      <Part d={PIECE} c="blue" t="translate(8 54) scale(.95)" />
      <Part d={PIECE} c="yellow" t="translate(40 22) scale(.95)" />
    </g>
  ),
  footprints: () => (
    <g>
      <Print x={36} y={74} rot={-8} />
      <Print x={58} y={62} flip rot={8} />
      <Print x={40} y={40} rot={-8} />
      <Print x={62} y={26} flip rot={8} />
    </g>
  ),
  palette: () => (
    <g>
      <Part d="M50 14 C76 14 92 30 90 50 C88 68 72 70 66 66 C58 62 52 70 56 78 C60 86 50 90 40 88 C20 84 8 70 10 50 C12 28 28 14 50 14 Z" c="tan" />
      <ellipse cx="66" cy="50" rx="7" ry="6" fill="#fff" />
      <Circle cx={30} cy={36} r={7} c="red" />
      <Circle cx={48} cy={28} r={7} c="yellow" />
      <Circle cx={68} cy={30} r={7} c="blue" />
      <Circle cx={24} cy={56} r={7} c="green" />
      <Circle cx={36} cy={74} r={7} c="purple" />
      <Box x={60} y={44} w={7} h={44} r={3.5} c="brown" t="rotate(40 64 66)" />
      <Box x={60} y={38} w={7} h={9} r={1} c="grey" t="rotate(40 64 66)" />
      <Part d="M60 39 C60 34 62 30 63.5 28 C65 30 67 34 67 39 Z" c="red" t="rotate(40 64 66)" />
    </g>
  ),
  "word-pairs": () => (
    <g>
      <Card t="translate(12 28) rotate(-12)">
        <Part d={STAR} c="yellow" t="translate(0 4)" />
      </Card>
      <Card t="translate(48 22) rotate(10)">
        <Part d={STAR} c="yellow" t="translate(0 4)" />
      </Card>
    </g>
  ),
  bone: () => (
    <g transform="translate(0 8) rotate(-20 50 50)">
      <Box x={22} y={41} w={56} h={18} r={9} c="tan" />
      <Circle cx={22} cy={40} r={11.5} c="tan" />
      <Circle cx={22} cy={60} r={11.5} c="tan" />
      <Circle cx={78} cy={40} r={11.5} c="tan" />
      <Circle cx={78} cy={60} r={11.5} c="tan" />
    </g>
  ),
  cookie: () => (
    <g>
      <Part d={bitten(50, 54, 34, 82, 26, 14)} c="tan" />
      {[
        [36, 40, 4.5],
        [56, 38, 4],
        [30, 62, 4.5],
        [50, 56, 5],
        [68, 58, 4],
        [46, 76, 4.5],
        [64, 76, 3.5],
      ].map(([x, y, r]) => (
        <Circle key={`${x}`} cx={x} cy={y} r={r} c="brown" />
      ))}
    </g>
  ),
  basketball: () => (
    <g>
      <Circle cx={50} cy={52} r={35} c="orange" />
      <g fill="none" stroke={PAL.black[0]} strokeWidth="2.6" strokeLinecap="round">
        <path d="M50 17 L50 87 M15 52 L85 52" />
        <path d="M26 27 C38 40 38 64 26 77 M74 27 C62 40 62 64 74 77" />
      </g>
      <Shine x={34} y={32} r={6} />
    </g>
  ),
};
