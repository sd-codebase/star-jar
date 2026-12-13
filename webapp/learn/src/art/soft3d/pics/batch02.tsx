import type { FC } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** Four legs, the same for every hoofed animal. Dark hoof at the bottom. */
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

/** A round shape with bumps all around (a lion mane). */
function scallop(cx: number, cy: number, R: number, n: number): string {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  });
  const chord = 2 * R * Math.sin(Math.PI / n);
  const r = (chord * 0.56).toFixed(2);
  let d = `M${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
  for (let i = 1; i <= n; i++) {
    const p = pts[i % n];
    d += ` A${r} ${r} 0 0 1 ${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
  }
  return d + " Z";
}

/** A spiral line (lollipop swirl). */
function spiral(cx: number, cy: number, turns: number, maxR: number): string {
  const steps = turns * 24;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2;
    const r = 2 + t * (maxR - 2);
    d += `${i ? "L" : "M"}${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)} `;
  }
  return d;
}

/** Fruit leaf, the same shape as the apple leaf. */
const LEAF = "M0 0 C6 -12 22 -13 26 -9 C20 2 8 5 0 0 Z";

export const DRAWINGS: Record<string, FC> = {
  feather: () => (
    <g transform="rotate(32 50 50)">
      <Part d="M50 6 C66 16 70 44 60 70 C57 76 54 78 50 78 C46 78 43 76 40 70 C30 44 34 16 50 6 Z" c="purple" />
      <path d="M45 40 L37 36 M44 54 L36 51 M55 32 L63 28 M56 48 L64 44" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".7" />
      <path d="M50 14 L50 92" stroke={PAL.purple[2]} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  flamingo: () => (
    <g>
      <Box x={55} y={56} w={4} h={32} r={2} c="pink" />
      <Part d="M64 58 L68 58 L74 70 L64 74 L63 71 L69 69 Z" c="pink" />
      <Oval cx={54} cy={87} rx={7} ry={2.5} c="pink" />
      <Part d="M34 46 C34 34 46 30 60 32 C76 34 88 40 90 46 C84 56 70 62 54 60 C42 58 34 54 34 46 Z" c="pink" />
      <Part d="M42 48 C30 40 30 30 34 22 C37 16 34 13 30 15 L27 9 C38 3 46 12 42 24 C40 32 42 38 50 44 Z" c="pink" />
      <Circle cx={31} cy={13} r={7} c="pink" />
      <Part d="M25 12 C18 14 15 20 17 26 C19 22 22 19 28 18 Z" c="black" />
      <ellipse cx="32" cy="11" rx="1.8" ry="2.3" fill={INK} />
      <Part d="M58 40 C66 36 78 38 84 44 C76 50 64 50 58 40 Z" c="red" o={0.6} />
    </g>
  ),
  giraffe: () => (
    <g>
      <Legs xs={[44, 54, 72, 80]} top={58} c="yellow" w={7} />
      <path d="M86 46 C90 52 90 58 88 64" stroke={PAL.yellow[2]} strokeWidth="3" strokeLinecap="round" fill="none" />
      <Part d="M40 50 C40 42 46 40 54 40 L76 40 C84 40 88 46 88 52 C88 60 84 64 76 64 L52 64 C44 64 40 60 40 50 Z" c="yellow" />
      <Part d="M42 52 L28 22 L40 16 L56 46 Z" c="yellow" />
      <Box x={27} y={6} w={3} h={10} r={1.5} c="brown" />
      <Box x={36} y={6} w={3} h={10} r={1.5} c="brown" />
      <circle cx="28.5" cy="6.5" r="3" fill={PAL.brown[2]} />
      <circle cx="37.5" cy="6.5" r="3" fill={PAL.brown[2]} />
      <Oval cx={33} cy={20} rx={12} ry={9} c="yellow" />
      <Oval cx={25} cy={25} rx={8} ry={6} c="tan" />
      <ellipse cx="34" cy="17" rx="2.2" ry="2.8" fill={INK} />
      <g fill={PAL.brown[0]}>
        <circle cx="52" cy="48" r="4" />
        <circle cx="64" cy="54" r="4.5" />
        <circle cx="78" cy="47" r="4" />
        <circle cx="72" cy="58" r="3" />
        <circle cx="38" cy="34" r="3" />
        <circle cx="45" cy="44" r="2.6" />
      </g>
    </g>
  ),
  grapes: () => (
    <g>
      <Box x={47} y={10} w={6} h={18} r={3} c="brown" />
      <Part d={LEAF} c="green" t="translate(53 18)" />
      {[
        [23, 34], [41, 34], [59, 34], [77, 34],
        [32, 50], [50, 50], [68, 50],
        [41, 65], [59, 65],
        [50, 79],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <Circle cx={x} cy={y} r={9.5} c="purple" />
          <Shine x={x - 3} y={y - 4} r={2.5} />
        </g>
      ))}
    </g>
  ),
  goat: () => (
    <g>
      <Legs xs={[38, 47, 67, 76]} top={58} c="tan" w={6} />
      <Part d="M80 46 C79 38 82 31 86 30 C89 31 88 40 84 48 Z" c="tan" />
      <Oval cx={60} cy={52} rx={25} ry={12} c="tan" />
      <Part d="M34 58 C32 46 28 36 22 28 L34 20 C40 30 44 42 50 50 Z" c="tan" />
      <Part d="M25 22 C22 10 34 3 46 8 C50 10 50 14 46 13 C38 11 32 15 32 22 Z" c="brown" />
      <Oval cx={35} cy={25} rx={7} ry={2.8} c="tan" t="rotate(25 35 25)" />
      <Part d="M9 36 L18 38 L12 50 Z" c="white" />
      <Oval cx={20} cy={28} rx={13} ry={7.5} c="tan" t="rotate(-35 20 28)" />
      <ellipse cx="22" cy="24" rx="2.3" ry="2.9" fill={INK} />
      <ellipse cx="10.5" cy="34" rx="1.4" ry="1" fill={PAL.brown[2]} />
    </g>
  ),
  gorilla: () => (
    <g>
      <Part d="M22 88 C16 62 28 42 50 42 C72 42 84 62 78 88 Q50 92 22 88 Z" c="black" />
      <Part d="M26 50 C12 56 8 76 12 88 L26 88 C24 76 28 64 34 58 Z" c="black" />
      <Part d="M74 50 C88 56 92 76 88 88 L74 88 C76 76 72 64 66 58 Z" c="black" />
      <Oval cx={50} cy={68} rx={14} ry={13} c="grey" />
      <Part d="M30 34 C30 16 40 8 50 8 C60 8 70 16 70 34 C70 46 62 54 50 54 C38 54 30 46 30 34 Z" c="black" />
      <Part d="M37 34 C37 26 63 26 63 34 C65 44 59 51 50 51 C41 51 35 44 37 34 Z" c="grey" />
      <path d="M36 28 C42 24 58 24 64 28 C58 26 42 26 36 28 Z" fill={PAL.black[2]} />
      <Eyes x={50} y={33} gap={12} s={0.8} />
      <g fill={INK}>
        <ellipse cx="47" cy="42" rx="1.8" ry="1.4" />
        <ellipse cx="53" cy="42" rx="1.8" ry="1.4" />
      </g>
    </g>
  ),
  gift: () => (
    <g>
      <Box x={18} y={44} w={64} h={44} r={6} c="red" />
      <Box x={44} y={44} w={12} h={44} r={2} c="yellow" />
      <Part d="M50 34 C42 18 22 18 26 28 C29 35 40 36 50 34 Z" c="yellow" />
      <Part d="M50 34 C58 18 78 18 74 28 C71 35 60 36 50 34 Z" c="yellow" />
      <Box x={14} y={32} w={72} h={15} r={5} c="red" />
      <Box x={43} y={32} w={14} h={15} r={2} c="yellow" />
      <Circle cx={50} cy={33} r={5.5} c="orange" />
    </g>
  ),
  guitar: () => (
    <g transform="rotate(32 50 50)">
      <Box x={46} y={8} w={8} h={46} r={3} c="brown" />
      <Box x={43} y={2} w={14} h={13} r={4} c="brown" />
      <g fill={PAL.grey[0]}>
        <circle cx="41" cy="6" r="2" />
        <circle cx="59" cy="6" r="2" />
        <circle cx="41" cy="12" r="2" />
        <circle cx="59" cy="12" r="2" />
      </g>
      <Part d="M50 32 C62 32 67 38 65 46 C64 51 63 54 67 58 C74 64 72 88 50 88 C28 88 26 64 33 58 C37 54 36 51 35 46 C33 38 38 32 50 32 Z" c="orange" />
      <circle cx="50" cy="58" r="6.5" fill={PAL.brown[2]} />
      <rect x="42" y="75" width="16" height="4" rx="2" fill={PAL.brown[2]} />
      <path d="M48 16 L48 76 M52 16 L52 76" stroke="#fff" strokeWidth="1.2" opacity=".75" />
    </g>
  ),
  goose: () => (
    <g>
      <Box x={50} y={72} w={4} h={14} r={2} c="orange" />
      <Box x={60} y={72} w={4} h={14} r={2} c="orange" />
      <Part d="M44 88 C44 84 48 84 52 84 C56 84 58 86 58 88 Z" c="orange" />
      <Part d="M54 88 C54 84 58 84 62 84 C66 84 68 86 68 88 Z" c="orange" />
      <Part d="M28 62 C28 48 40 42 56 44 C70 46 80 42 90 32 C92 54 82 72 60 75 C42 77 28 72 28 62 Z" c="white" />
      <Part d="M30 60 C26 48 30 38 32 30 C33 24 30 20 31 16 L43 16 C44 22 45 28 43 36 C41 44 42 50 48 56 Z" c="white" />
      <Oval cx={37} cy={16} rx={9} ry={8} c="white" />
      <Part d="M30 12 C22 12 12 15 8 20 C16 23 24 22 31 20 Z" c="orange" />
      <ellipse cx="38" cy="14" rx="2.3" ry="2.9" fill={INK} />
      <Part d="M46 56 C58 46 76 48 84 54 C76 68 56 68 46 56 Z" c="grey" />
      <path d="M56 58 C62 60 70 60 76 58" stroke={PAL.grey[2]} strokeWidth="2" strokeLinecap="round" fill="none" />
    </g>
  ),
  horse: () => (
    <g>
      <Legs xs={[34, 44, 68, 78]} top={56} c="brown" />
      <Part d="M84 44 C94 48 94 66 88 78 C86 68 84 58 80 50 Z" c="black" />
      <Part d="M30 50 C30 40 38 38 48 38 L72 38 C82 38 88 44 88 52 C88 60 82 64 72 64 L46 64 C36 64 30 60 30 50 Z" c="brown" />
      <Part d="M30 52 C28 40 26 30 22 22 L36 14 C42 24 46 36 48 46 Z" c="brown" />
      <Part d="M30 12 L32 3 L37 12 Z" c="brown" />
      <Part d="M12 30 C8 22 14 11 26 9 C35 8 41 13 38 20 C36 26 30 32 22 35 C16 37 13 34 12 30 Z" c="brown" />
      <Part d="M34 9 C43 13 49 26 51 40 L45 41 C43 30 39 20 32 14 Z" c="black" />
      <ellipse cx="28" cy="17" rx="2.3" ry="2.9" fill={INK} />
      <ellipse cx="15" cy="29" rx="1.6" ry="1.2" fill={PAL.brown[2]} />
    </g>
  ),
  hat: () => (
    <g>
      <Oval cx={50} cy={80} rx={40} ry={8} c="black" />
      <Box x={27} y={16} w={46} h={66} r={7} c="black" />
      <Box x={27} y={60} w={46} h={11} r={2} c="red" />
      <Oval cx={50} cy={19} rx={20} ry={3} c="black" />
    </g>
  ),
  heart: () => (
    <g>
      <Part d="M50 86 C30 72 10 58 10 36 C10 22 20 14 32 14 C40 14 46 18 50 26 C54 18 60 14 68 14 C80 14 90 22 90 36 C90 58 70 72 50 86 Z" c="red" />
      <Shine x={26} y={32} />
    </g>
  ),
  hedgehog: () => (
    <g>
      <Oval cx={30} cy={86} rx={6} ry={3} c="tan" />
      <Oval cx={66} cy={86} rx={6} ry={3} c="tan" />
      <Part d="M24 74 L18 62 L27 60 L22 48 L33 49 L32 37 L43 42 L46 30 L54 39 L62 30 L66 41 L76 35 L77 47 L87 47 L84 58 L92 63 L86 74 C70 86 40 86 24 74 Z" c="brown" />
      <Part d="M8 72 C12 62 24 54 36 56 C46 58 48 76 40 84 C34 88 22 88 16 84 C10 80 7 76 8 72 Z" c="tan" />
      <Circle cx={9} cy={71} r={3.5} c="black" />
      <ellipse cx="24" cy="66" rx="2.3" ry="2.9" fill={INK} />
    </g>
  ),
  helicopter: () => (
    <g>
      <Box x={22} y={84} w={50} h={4} r={2} c="grey" />
      <Box x={32} y={70} w={4} h={16} r={2} c="grey" />
      <Box x={58} y={70} w={4} h={16} r={2} c="grey" />
      <Part d="M64 48 L86 42 L90 52 L64 62 Z" c="red" />
      <Part d="M82 44 L84 30 L92 32 L90 52 Z" c="red" />
      <Circle cx={88} cy={34} r={3.5} c="grey" />
      <Box x={43} y={22} w={6} h={12} r={2} c="grey" />
      <Part d="M14 56 C14 40 28 32 46 32 C62 32 72 42 72 56 C72 68 62 76 46 76 L30 76 C20 76 14 68 14 56 Z" c="red" />
      <path d="M20 54 C20 44 28 38 40 38 L40 56 Z" fill="#e6f3ff" />
      <Box x={8} y={18} w={78} h={6} r={3} c="black" />
    </g>
  ),
  house: () => (
    <g>
      <Box x={64} y={16} w={11} h={24} r={3} c="brown" />
      <Box x={18} y={46} w={64} h={42} r={4} c="yellow" />
      <Part d="M10 50 C10 47 11 45 13 43 L46 14 C48 12 52 12 54 14 L87 43 C89 45 90 47 90 50 C90 53 88 55 85 55 L15 55 C12 55 10 53 10 50 Z" c="red" />
      <Box x={42} y={62} w={16} h={26} r={6} c="brown" />
      <circle cx="54" cy="76" r="1.6" fill={PAL.yellow[0]} />
      <g fill="#e6f3ff">
        <rect x="23" y="61" width="13" height="13" rx="2.5" />
        <rect x="64" y="61" width="13" height="13" rx="2.5" />
      </g>
    </g>
  ),
  hen: () => (
    <g>
      <Box x={40} y={76} w={4} h={12} r={2} c="orange" />
      <Box x={54} y={76} w={4} h={12} r={2} c="orange" />
      <Part d="M64 56 C62 40 70 24 84 20 C90 32 90 50 82 60 Z" c="brown" />
      <Part d="M27 30 C24 22 30 19 33 24 C33 17 41 17 41 24 C43 19 49 23 45 30 Z" c="red" />
      <Part d="M18 46 C18 32 28 26 38 30 C46 34 46 46 54 50 C62 54 74 50 82 52 C86 66 74 80 54 80 C34 80 18 66 18 46 Z" c="brown" />
      <Part d="M19 38 L8 43 L19 47 Z" c="yellow" />
      <Part d="M20 48 C17 54 21 59 25 55 C25 52 23 49 20 48 Z" c="red" />
      <ellipse cx="29" cy="38" rx="2.3" ry="2.9" fill={INK} />
      <Part d="M42 60 C52 54 66 56 72 62 C64 72 50 72 42 60 Z" c="tan" />
    </g>
  ),
  "ice-cream": () => (
    <g>
      <Part d="M30 46 L46 86 C48 90 52 90 54 86 L70 46 Z" c="tan" />
      <path d="M38 52 L56 76 M50 52 L62 66 M62 52 L66 57 M62 52 L44 76 M50 52 L38 66" stroke={PAL.tan[2]} strokeWidth="2" strokeLinecap="round" />
      <Part d="M27 48 C23 36 32 26 50 26 C68 26 77 36 73 48 C69 53 65 47 61 51 C57 55 53 49 49 53 C45 55 41 49 37 53 C33 53 29 51 27 48 Z" c="pink" />
      <Circle cx={50} cy={24} r={13} c="white" />
      <Circle cx={50} cy={11} r={5} c="red" />
      <Shine x={48} y={9} r={2} />
    </g>
  ),
  igloo: () => (
    <g>
      <Part d="M8 88 C8 50 28 28 50 28 C72 28 92 50 92 88 Z" c="glass" />
      <g stroke={PAL.blue[1]} strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M17 54 L83 54" />
        <path d="M11 71 L36 71 M64 71 L89 71" />
        <path d="M50 30 L50 54 M34 54 L34 71 M66 54 L66 71 M38 34 L32 54 M62 34 L68 54 M22 71 L22 88 M78 71 L78 88" />
      </g>
      <Part d="M34 88 L34 74 C34 60 66 60 66 74 L66 88 Z" c="glass" />
      <path d="M41 88 L41 76 C41 66 59 66 59 76 L59 88 Z" fill={PAL.navy[2]} />
    </g>
  ),
  ice: () => (
    <g>
      <Part d="M50 18 L84 32 L84 70 L50 86 Z" c="blue" o={0.85} />
      <Part d="M50 18 L16 32 L16 70 L50 86 Z" c="blue" o={0.5} />
      <Part d="M50 16 L86 31 L50 46 L14 31 Z" c="glass" />
      <path d="M50 46 L50 86" stroke="#fff" strokeWidth="2" opacity=".8" />
      <path d="M22 42 L22 60 M28 44 L28 50" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  island: () => (
    <g>
      <Oval cx={50} cy={82} rx={42} ry={7} c="blue" />
      <Part d="M16 82 C22 64 78 64 84 82 Z" c="tan" />
      <Part d="M48 72 C46 54 48 38 56 26 L61 28 C55 40 53 54 56 72 Z" c="brown" />
      <Part d="M58 26 C46 14 28 16 20 30 C34 22 46 22 58 26 Z" c="green" />
      <Part d="M58 26 C48 22 32 30 30 44 C40 32 50 28 58 26 Z" c="green" />
      <Part d="M58 26 C68 12 84 12 90 22 C78 18 68 20 58 26 Z" c="green" />
      <Part d="M58 26 C72 22 86 30 86 44 C78 34 68 28 58 26 Z" c="green" />
      <Circle cx={54} cy={30} r={3.5} c="brown" />
      <Circle cx={61} cy={31} r={3.5} c="brown" />
    </g>
  ),
  jacket: () => (
    <g>
      <Box x={10} y={22} w={16} h={56} r={8} c="red" t="rotate(12 18 22)" />
      <Box x={74} y={22} w={16} h={56} r={8} c="red" t="rotate(-12 82 22)" />
      <Box x={26} y={16} w={48} h={72} r={9} c="red" />
      <path d="M40 16 L50 32 L60 16 Z" fill="#fff" />
      <path d="M38 16 L50 34 L44 38 Z M62 16 L50 34 L56 38 Z" fill={PAL.red[2]} />
      <path d="M50 36 L50 84" stroke={PAL.red[2]} strokeWidth="2.5" strokeLinecap="round" />
      <g fill={PAL.red[2]}>
        <rect x="31" y="62" width="13" height="4" rx="2" />
        <rect x="56" y="62" width="13" height="4" rx="2" />
      </g>
    </g>
  ),
  jeans: () => (
    <g>
      <Part d="M28 14 L72 14 L80 82 C80 86 78 88 74 88 L60 88 C57 88 56 86 56 83 L50 42 L44 83 C44 86 43 88 40 88 L26 88 C22 88 20 86 20 82 Z" c="blue" />
      <Box x={27} y={10} w={46} h={10} r={3} c="navy" />
      <circle cx="50" cy="15" r="2.5" fill={PAL.yellow[0]} />
      <g stroke={PAL.blue[2]} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M50 20 L50 40" />
        <path d="M30 22 C36 24 40 28 41 34 M70 22 C64 24 60 28 59 34" />
      </g>
    </g>
  ),
  juice: () => (
    <g>
      <Part d="M58 24 L58 12 L68 4 L71 8 L63 14 L63 24 Z" c="pink" />
      <Box x={24} y={22} w={52} h={66} r={7} c="green" />
      <path d="M28 30 L72 30" stroke={PAL.green[2]} strokeWidth="2" strokeLinecap="round" />
      <Circle cx={50} cy={60} r={15} c="orange" />
      <Part d={LEAF} c="lime" t="translate(52 46) scale(.55)" />
      <Shine x={44} y={55} r={3.5} />
    </g>
  ),
  kite: () => (
    <g>
      <path d="M50 68 C44 74 56 78 50 84 C46 88 40 86 36 88" stroke={PAL.grey[2]} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <Part d="M44 74 L50 78 L44 82 Z M56 74 L50 78 L56 82 Z" c="blue" t="rotate(-10 50 78)" />
      <g transform="rotate(-12 50 38)">
        <Part d="M50 6 C52 6 53 7 54 8 L76 32 C78 34 78 36 76 38 L54 68 C52 71 48 71 46 68 L24 38 C22 36 22 34 24 32 L46 8 C47 7 48 6 50 6 Z" c="red" />
        <path d="M50 8 L76 35 L50 35 Z M50 35 L24 35 L50 69 Z" fill={PAL.yellow[0]} />
      </g>
    </g>
  ),
  king: () => (
    <g>
      <Part d="M24 88 C24 66 34 54 50 54 C66 54 76 66 76 88 Z" c="red" />
      <Part d="M30 60 C38 54 62 54 70 60 C66 66 34 66 30 60 Z" c="white" />
      <Box x={47} y={64} w={6} h={24} r={3} c="yellow" />
      <Circle cx={50} cy={40} r={16} c="skin" />
      <Part d="M34 38 C33 28 40 24 50 24 C60 24 67 28 66 38 C62 32 38 32 34 38 Z" c="brown" />
      <Part d="M34 28 L33 10 L42 18 L50 7 L58 18 L67 10 L66 28 C56 26 44 26 34 28 Z" c="yellow" />
      <circle cx="50" cy="20" r="2.6" fill={PAL.red[0]} />
      <circle cx="40" cy="23" r="1.8" fill={PAL.blue[0]} />
      <circle cx="60" cy="23" r="1.8" fill={PAL.blue[0]} />
      <Eyes x={50} y={42} gap={12} s={0.7} />
    </g>
  ),
  koala: () => (
    <g>
      <Box x={60} y={6} w={14} h={82} r={6} c="brown" />
      <Oval cx={80} cy={14} rx={10} ry={6} c="green" t="rotate(-25 80 14)" />
      <Oval cx={84} cy={30} rx={9} ry={5} c="green" t="rotate(20 84 30)" />
      <Oval cx={56} cy={10} rx={8} ry={5} c="green" t="rotate(25 56 10)" />
      <Part d="M24 86 C18 70 24 54 40 52 C54 50 64 60 64 74 C64 82 58 88 50 88 Z" c="grey" />
      <Oval cx={40} cy={72} rx={10} ry={12} c="white" />
      <Oval cx={62} cy={80} rx={9} ry={6} c="grey" />
      <Oval cx={60} cy={58} rx={12} ry={6.5} c="grey" t="rotate(-15 60 58)" />
      <Part d={scallop(16, 26, 11, 9)} c="grey" />
      <Part d={scallop(60, 26, 11, 9)} c="grey" />
      <Part d={scallop(16, 27, 6.5, 8)} c="white" />
      <Part d={scallop(60, 27, 6.5, 8)} c="white" />
      <Oval cx={38} cy={38} rx={21} ry={18} c="grey" />
      <Eyes x={38} y={34} gap={20} s={0.7} />
      <Oval cx={38} cy={45} rx={6.5} ry={8.5} c="black" />
    </g>
  ),
  kiwi: () => (
    <g>
      <Oval cx={64} cy={58} rx={26} ry={24} c="brown" />
      <Circle cx={40} cy={61} r={27} c="brown" />
      <Circle cx={40} cy={61} r={23} c="lime" />
      <ellipse cx="40" cy="61" rx="8" ry="6" fill="#fdf8dc" />
      <g fill={INK}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          const x = 40 + 13 * Math.cos(a);
          const y = 61 + 12 * Math.sin(a);
          return <ellipse key={i} cx={x} cy={y} rx="1.4" ry="2.2" transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} />;
        })}
      </g>
    </g>
  ),
  key: () => (
    <g transform="rotate(35 50 50)">
      <Box x={40} y={44} w={48} h={10} r={5} c="yellow" />
      <Box x={70} y={50} w={7} h={14} r={2.5} c="yellow" />
      <Box x={80} y={50} w={7} h={10} r={2.5} c="yellow" />
      <Part d="M8 49 A18 18 0 1 1 44 49 A18 18 0 1 1 8 49 Z M19 49 A7 7 0 1 0 33 49 A7 7 0 1 0 19 49 Z" c="yellow" />
    </g>
  ),
  kangaroo: () => (
    <g>
      {/* Standing tall on big feet, long tail on the ground, a baby in the pouch. */}
      <Part d="M56 76 C68 78 82 82 90 88 L62 88 C58 86 54 84 52 82 Z" c="brown" />
      <Oval cx={42} cy={85} rx={18} ry={3.6} c="brown" />
      <Part d="M34 30 C28 44 28 62 34 74 C40 84 56 86 62 78 C68 68 64 50 56 38 C52 30 42 26 34 30 Z" c="brown" />
      <Oval cx={58} cy={72} rx={12} ry={12} c="brown" />
      <Part d="M33 16 L35 6 L41 15 Z" c="brown" />
      <Part d="M39 17 L45 6 L47 18 Z" c="brown" />
      <Oval cx={33} cy={22} rx={12} ry={8.5} c="brown" t="rotate(-12 33 22)" />
      <Oval cx={23} cy={26} rx={6} ry={4.5} c="tan" />
      <ellipse cx="33" cy="19" rx="2.3" ry="2.9" fill={INK} />
      <ellipse cx="18.5" cy="25" rx="1.8" ry="1.4" fill={INK} />
      <Part d="M42 56 L44 49 L47 55 Z M47 55 L51 49 L51 56 Z" c="brown" />
      <Circle cx={46} cy={61} r={6} c="brown" />
      <ellipse cx="44.5" cy="60" rx="1.4" ry="1.8" fill={INK} />
      <ellipse cx="40.5" cy="62" rx="1.1" ry="0.9" fill={INK} />
      <Part d="M33 64 C34 76 44 80 56 76 C58 70 56 66 52 64 C46 66 40 66 33 64 Z" c="tan" />
      <Part d="M36 44 C30 48 28 54 30 56 C33 56 36 52 40 48 Z" c="brown" />
    </g>
  ),
  lion: () => (
    <g>
      <Part d="M28 88 C24 72 34 62 50 62 C66 62 76 72 72 88 Q50 92 28 88 Z" c="yellow" />
      <Oval cx={40} cy={86} rx={7} ry={4} c="yellow" />
      <Oval cx={60} cy={86} rx={7} ry={4} c="yellow" />
      <Part d={scallop(50, 38, 25, 12)} c="orange" />
      <Circle cx={35} cy={24} r={6} c="yellow" />
      <Circle cx={65} cy={24} r={6} c="yellow" />
      <Circle cx={50} cy={40} r={19} c="yellow" />
      <Oval cx={50} cy={49} rx={9} ry={6} c="tan" />
      <Eyes x={50} y={37} gap={14} s={0.75} />
      <path d="M46 45 L54 45 L50 49 Z" fill={PAL.brown[2]} />
    </g>
  ),
  lemon: () => (
    <g>
      <Part d={LEAF} c="green" t="translate(52 32)" />
      <Part d="M10 60 C10 56 14 54 16 52 C24 36 42 32 56 34 C68 36 78 44 82 54 C84 56 90 58 88 62 C86 66 84 66 82 68 C74 82 56 88 42 86 C30 84 20 76 16 68 C13 66 10 64 10 60 Z" c="yellow" />
      <Shine x={30} y={50} />
    </g>
  ),
  leaf: () => (
    <g>
      <path d="M20 80 L10 88" stroke={PAL.green[2]} strokeWidth="3.5" strokeLinecap="round" />
      <Part d="M16 82 C12 46 36 14 88 10 C90 56 62 86 16 82 Z" c="green" />
      <g stroke={PAL.green[2]} strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M20 78 C40 60 56 40 78 20" />
        <path d="M38 60 L36 44 M52 46 L52 30 M38 60 L56 64 M52 46 L70 50" />
      </g>
    </g>
  ),
  llama: () => (
    <g>
      <Legs xs={[30, 40, 66, 76]} top={58} c="tan" w={8} />
      <Part d="M82 46 C88 42 90 48 86 54 Z" c="tan" />
      <Part d="M24 52 C24 44 30 42 38 42 L74 42 C82 42 86 46 86 54 C86 62 80 66 72 66 L36 66 C28 66 24 60 24 52 Z" c="tan" />
      <Box x={44} y={40} w={24} h={16} r={4} c="red" />
      <path d="M44 47 L68 47" stroke={PAL.yellow[0]} strokeWidth="3" />
      <Box x={22} y={24} w={17} h={36} r={8} c="tan" />
      <Part d="M22 18 C18 10 20 4 24 4 C27 6 27 12 26 18 Z" c="tan" />
      <Part d="M38 18 C42 10 40 4 36 4 C33 6 33 12 34 18 Z" c="tan" />
      <Oval cx={30} cy={23} rx={11} ry={11} c="tan" />
      <Oval cx={30} cy={30} rx={6.5} ry={5} c="white" />
      <Eyes x={30} y={20} gap={10} s={0.65} />
    </g>
  ),
  lobster: () => (
    <g>
      <g stroke={PAL.red[2]} strokeWidth="3" strokeLinecap="round">
        <path d="M40 44 L30 50 M40 52 L30 58 M40 60 L32 66 M60 44 L70 50 M60 52 L70 58 M60 60 L68 66" />
        <path d="M45 22 L40 12 M55 22 L60 12" />
      </g>
      <circle cx="40" cy="11" r="3" fill={INK} />
      <circle cx="60" cy="11" r="3" fill={INK} />
      <Box x={22} y={30} w={6} h={22} r={3} c="red" t="rotate(-40 42 34)" />
      <Box x={72} y={30} w={6} h={22} r={3} c="red" t="rotate(40 58 34)" />
      <Part d="M50 84 L38 88 C36 84 40 80 46 78 L54 78 C60 80 64 84 62 88 Z" c="red" />
      <Box x={42} y={60} w={16} h={8} r={4} c="red" />
      <Box x={43} y={67} w={14} h={8} r={4} c="red" />
      <Box x={44} y={74} w={12} h={7} r={3.5} c="red" />
      <Oval cx={50} cy={42} rx={12} ry={20} c="red" />
      <Part d="M30 40 C16 40 8 26 14 10 C20 14 22 20 28 22 L24 10 C34 8 42 18 40 30 C38 36 34 40 30 40 Z" c="red" />
      <Part d="M70 40 C84 40 92 26 86 10 C80 14 78 20 72 22 L76 10 C66 8 58 18 60 30 C62 36 66 40 70 40 Z" c="red" />
    </g>
  ),
  lollipop: () => (
    <g>
      <Box x={47} y={50} w={6} h={38} r={3} c="white" />
      <Circle cx={50} cy={36} r={28} c="pink" />
      <path d={spiral(50, 36, 3, 24)} stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity=".9" />
      <Shine x={36} y={22} r={5} />
    </g>
  ),
  ladybug: () => (
    <g>
      <g stroke={PAL.black[2]} strokeWidth="3" strokeLinecap="round">
        <path d="M36 80 L32 88 M54 80 L54 88 M72 80 L76 88" />
        <path d="M14 62 C10 54 6 52 4 52 M20 60 C20 52 18 48 14 46" fill="none" />
      </g>
      <Circle cx={22} cy={70} r={13} c="black" />
      <Part d="M26 82 C26 54 40 38 58 38 C76 38 90 54 90 82 C90 84 88 85 86 85 L30 85 C28 85 26 84 26 82 Z" c="red" />
      <g fill={PAL.black[0]}>
        <circle cx="46" cy="56" r="5.5" />
        <circle cx="66" cy="48" r="5" />
        <circle cx="76" cy="66" r="5.5" />
        <circle cx="56" cy="72" r="5" />
        <circle cx="38" cy="74" r="4" />
      </g>
      <circle cx="16" cy="66" r="3.4" fill="#fff" />
      <ellipse cx="15.5" cy="66.5" rx="1.6" ry="2" fill={INK} />
    </g>
  ),
  monkey: () => (
    <g>
      <Part d="M66 84 C84 86 92 72 88 58 C86 50 80 46 76 50 C73 53 76 57 79 57 C83 60 84 70 80 76 C76 80 70 80 64 78 Z" c="brown" />
      <Part d="M28 88 C24 70 32 58 50 58 C68 58 76 70 72 88 Q50 92 28 88 Z" c="brown" />
      <Oval cx={50} cy={78} rx={12} ry={10} c="tan" />
      <Part d="M31 64 C37 80 59 82 70 66 C70 64 68 63 66 64 C58 74 42 74 35 62 C34 60 31 61 31 64 Z" c="yellow" />
      <Box x={66} y={61} w={4} h={5} r={1.5} c="brown" />
      <Circle cx={36} cy={67} r={5} c="brown" />
      <Circle cx={64} cy={69} r={5} c="brown" />
      <Circle cx={25} cy={38} r={10} c="brown" />
      <Circle cx={75} cy={38} r={10} c="brown" />
      <circle cx="25" cy="38" r="5.5" fill={PAL.tan[0]} />
      <circle cx="75" cy="38" r="5.5" fill={PAL.tan[0]} />
      <Circle cx={50} cy={38} r={23} c="brown" />
      <Part d="M50 32 C44 24 32 26 32 38 C32 50 40 56 50 56 C60 56 68 50 68 38 C68 26 56 24 50 32 Z" c="tan" />
      <Eyes x={50} y={37} gap={12} s={0.75} />
      <g fill={PAL.brown[2]}>
        <ellipse cx="47.5" cy="46" rx="1.5" ry="1.2" />
        <ellipse cx="52.5" cy="46" rx="1.5" ry="1.2" />
      </g>
    </g>
  ),
  mouse: () => (
    <g>
      <path d="M62 82 C76 86 88 80 90 68 C92 56 84 48 76 50 C70 52 72 60 78 58" stroke={PAL.pink[2]} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <Part d="M36 88 C32 74 38 64 50 64 C62 64 68 74 64 88 Q50 91 36 88 Z" c="grey" />
      <Oval cx={43} cy={86} rx={5} ry={2.6} c="pink" />
      <Oval cx={57} cy={86} rx={5} ry={2.6} c="pink" />
      <Circle cx={33} cy={30} r={12} c="grey" />
      <Circle cx={67} cy={30} r={12} c="grey" />
      <Circle cx={33} cy={31} r={7.5} c="pink" />
      <Circle cx={67} cy={31} r={7.5} c="pink" />
      <Part d="M34 42 C34 32 42 28 50 28 C58 28 66 32 66 42 C66 50 56 56 50 64 C44 56 34 50 34 42 Z" c="grey" />
      <Eyes x={50} y={42} gap={12} s={0.65} />
      <Circle cx={50} cy={62} r={3} c="pink" />
      <g stroke={PAL.grey[2]} strokeWidth="1.6" strokeLinecap="round">
        <path d="M45 58 L34 55 M45 60 L35 62 M55 58 L66 55 M55 60 L65 62" />
      </g>
    </g>
  ),
  moon: () => (
    <g>
      <Part d="M58 8 C36 12 22 30 22 50 C22 72 40 88 62 88 C72 88 80 85 86 79 C60 80 42 64 42 44 C42 30 48 16 58 8 Z" c="yellow" />
      <Part d="M74 22 L76 28 L82 30 L76 32 L74 38 L72 32 L66 30 L72 28 Z" c="yellow" />
      <Part d="M80 48 L81 51 L84 52 L81 53 L80 56 L79 53 L76 52 L79 51 Z" c="yellow" />
    </g>
  ),
  magnet: () => (
    <g>
      <Part d="M16 22 L38 22 L38 50 C38 58 44 64 50 64 C56 64 62 58 62 50 L62 22 L84 22 L84 50 C84 72 68 86 50 86 C32 86 16 72 16 50 Z" c="red" />
      <Box x={16} y={10} w={22} h={14} r={3} c="grey" />
      <Box x={62} y={10} w={22} h={14} r={3} c="grey" />
      <Shine x={26} y={58} r={4} />
    </g>
  ),
};
