import type { FC } from "react";
import { Box, Circle, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** A rounded 5-point star. */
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
/** Small 4-point sparkle. */
function sparkle(x: number, y: number, s: number) {
  return `M${x} ${y - s} Q${x + s * 0.2} ${y - s * 0.2} ${x + s} ${y} Q${x + s * 0.2} ${y + s * 0.2} ${x} ${y + s} Q${x - s * 0.2} ${y + s * 0.2} ${x - s} ${y} Q${x - s * 0.2} ${y - s * 0.2} ${x} ${y - s} Z`;
}
/** Same leaf as the apple leaf, with its stem end at 0,0. */
const LEAF = "M0 0 C6 -12 22 -13 26 -9 C20 2 8 5 0 0 Z";
const APPLE = "M50 28 C34 16 12 28 16 54 C20 80 40 90 50 82 C60 90 80 80 84 54 C88 28 66 16 50 28 Z";
/** Same cloud as the cloud picture. */
const CLOUD =
  "M22 72 C10 72 6 58 16 51 C14 38 28 30 40 36 C44 22 66 18 74 33 C88 32 96 46 88 56 C94 64 88 74 78 72 Z";
/** Same rain drop as the rain picture. */
function dropD(x: number, y: number) {
  return `M${x} ${y} C${x + 2} ${y + 4} ${x + 6} ${y + 8} ${x + 6} ${y + 12} C${x + 6} ${y + 16} ${x + 3} ${y + 18} ${x} ${y + 18} C${x - 3} ${y + 18} ${x - 6} ${y + 16} ${x - 6} ${y + 12} C${x - 6} ${y + 8} ${x - 2} ${y + 4} ${x} ${y} Z`;
}
const BOLT = "M60 6 L24 52 L46 52 L36 88 L78 38 L56 38 L68 6 Z";
/** One sun ray, pointing up, for a sun centred at 50,48 (same as the sun picture). */
const RAY = "M50 4 C55 4 57 8 56 12 L54 20 Q50 23 46 20 L44 12 C43 8 45 4 50 4 Z";
/** A tree tier: a soft triangle. */
function tier(cx: number, top: number, bot: number, hw: number) {
  return `M${cx} ${top} C${cx + 3} ${top} ${cx + hw - 6} ${bot - 6} ${cx + hw} ${bot - 2} Q${cx + hw + 2} ${bot + 2} ${cx + hw - 4} ${bot + 2} L${cx - hw + 4} ${bot + 2} Q${cx - hw - 2} ${bot + 2} ${cx - hw} ${bot - 2} C${cx - hw + 6} ${bot - 6} ${cx - 3} ${top} ${cx} ${top} Z`;
}
/** A firework burst: rays and dots in a ring. */
function Burst({ cx, cy, r, c, n = 10 }: { cx: number; cy: number; r: number; c: Tone; n?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <Box key={i} x={cx - 2} y={cy - r * 0.78} w={4} h={r * 0.45} r={2} c={c} t={`rotate(${(i * 360) / n} ${cx} ${cy})`} />
      ))}
      <g fill={PAL[c][1]}>
        {Array.from({ length: n }, (_, i) => {
          const a = ((i * 360) / n - 90) * (Math.PI / 180);
          return <circle key={i} cx={cx + r * Math.cos(a)} cy={cy + r * Math.sin(a)} r={2.6} />;
        })}
      </g>
      <circle cx={cx} cy={cy} r={2.5} fill={PAL[c][1]} />
    </g>
  );
}
/** A small round flower for the bouquet. */
function Bloom({ x, y, c, mid = "yellow" }: { x: number; y: number; c: Tone; mid?: Tone }) {
  return (
    <g>
      {Array.from({ length: 5 }, (_, i) => {
        const a = (i * 72 - 90) * (Math.PI / 180);
        return <Circle key={i} cx={x + 7.5 * Math.cos(a)} cy={y + 7.5 * Math.sin(a)} r={6.5} c={c} />;
      })}
      <Circle cx={x} cy={y} r={5} c={mid} />
    </g>
  );
}

export const DRAWINGS: Record<string, FC> = {
  "cable-car": () => (
    <g>
      <Part d="M6 22 L90 8 L90 12 L6 26 Z" c="black" />
      <Box x={47} y={14} w={6} h={22} r={3} c="grey" />
      <Oval cx={50} cy={15} rx={9} ry={6} c="grey" />
      <Box x={18} y={34} w={64} h={52} r={12} c="red" />
      <Box x={14} y={32} w={72} h={9} r={4.5} c="red" />
      <g fill="#e6f3ff">
        <rect x="24" y="46" width="15" height="18" rx="3" />
        <rect x="43" y="46" width="15" height="18" rx="3" />
        <rect x="62" y="46" width="14" height="18" rx="3" />
      </g>
      <rect x="18" y="70" width="64" height="5" fill={PAL.red[2]} />
    </g>
  ),
  seedling: () => (
    <g>
      <Box x={47} y={44} w={6} h={36} r={3} c="green" />
      <Part d="M50 48 C46 30 26 22 10 28 C14 46 34 54 50 48 Z" c="lime" />
      <Part d="M50 42 C54 22 74 12 90 18 C86 38 66 46 50 42 Z" c="green" />
      <path d="M48 46 C38 40 28 36 18 32 M52 40 C62 32 72 26 82 22" fill="none" stroke={PAL.green[2]} strokeWidth="2.5" strokeLinecap="round" opacity=".6" />
      <Part d="M10 88 C14 72 32 68 50 68 C68 68 86 72 90 88 Z" c="brown" />
      <g fill={PAL.brown[2]}>
        <circle cx="30" cy="80" r="2" />
        <circle cx="64" cy="78" r="2" />
        <circle cx="74" cy="84" r="1.8" />
      </g>
    </g>
  ),
  "fallen-leaf": () => (
    <g>
      <Part d="M44 80 C30 60 40 32 70 24 C82 40 78 70 44 80 Z" c="brown" t="rotate(24 60 52)" />
      <path d="M8 78 L16 74" stroke={PAL.brown[2]} strokeWidth="3.5" strokeLinecap="round" />
      <Part d="M14 74 C14 50 36 30 86 34 C84 62 58 84 14 74 Z" c="orange" />
      <g stroke={PAL.orange[2]} strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M18 72 C40 62 60 50 80 38" />
        <path d="M38 62 L34 48 M54 53 L52 40 M38 62 L54 68 M54 53 L70 58" />
      </g>
    </g>
  ),
  "maple-leaf": () => (
    <g>
      <Box x={48} y={64} w={4} h={24} r={2} c="brown" />
      <Part d="M50 6 L58 22 L67 17 L65 36 L80 26 L78 38 L91 42 L77 54 L81 63 L60 60 L53 72 L47 72 L40 60 L19 63 L23 54 L9 42 L22 38 L20 26 L35 36 L33 17 L42 22 Z" c="red" />
      <g stroke={PAL.red[2]} strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M50 68 L50 16 M50 58 L76 36 M50 58 L24 36 M50 64 L70 58 M50 64 L30 58" />
      </g>
    </g>
  ),
  scarf: () => (
    <g>
      <Part d="M16 14 C16 52 84 52 84 14 L70 14 C70 36 30 36 30 14 Z" c="red" />
      <Part d="M54 40 L70 36 L74 78 L58 82 Z" c="red" />
      <Part d="M64 38 L80 32 L90 70 L76 76 Z" c="red" />
      <g fill="#fff">
        <path d="M55.5 52 L71 48 L71.8 54 L56.2 58 Z" />
        <path d="M57 66 L72.6 62 L73.2 68 L57.6 72 Z" />
        <path d="M68 49 L83.4 43.5 L84.8 49 L69.5 54.5 Z" />
        <path d="M71.6 61 L86.6 55.5 L88 61 L73 66.5 Z" />
        <path d="M22 26 C24 32 28 36 33 38 L30 42 C24 39 20 34 18 28 Z" />
        <path d="M78 26 C76 32 72 36 67 38 L70 42 C76 39 80 34 82 28 Z" />
      </g>
      <g stroke={PAL.red[2]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M60 82 L60 88 M65 81 L65 87 M70 80 L70 86" />
        <path d="M79 76 L80 82 M84 74 L85 80 M89 72 L90 78" />
      </g>
    </g>
  ),
  "beach-umbrella": () => (
    <g>
      <Part d="M8 88 C22 74 78 74 92 88 Z" c="tan" />
      <g transform="rotate(-16 50 84)">
        <Box x={48} y={30} w={4} h={56} r={2} c="white" />
        <Part d="M10 40 C10 20 28 8 50 8 C72 8 90 20 90 40 C84 36 77 36 70 40 C63 36 57 36 50 40 C43 36 37 36 30 40 C23 36 16 36 10 40 Z" c="orange" />
        <Part d="M50 8 C43 13 35 24 30 40 C37 36 43 36 50 40 Z M50 8 C57 13 65 24 70 40 C63 36 57 36 50 40 Z" c="yellow" />
        <Circle cx={50} cy={8} r={3.5} c="orange" />
      </g>
      <g fill={PAL.tan[2]}>
        <circle cx="26" cy="84" r="1.6" />
        <circle cx="70" cy="83" r="1.6" />
        <circle cx="80" cy="86" r="1.4" />
      </g>
    </g>
  ),
  swimsuit: () => (
    <g>
      <Part d="M30 8 L38 8 C40 18 43 26 50 26 C57 26 60 18 62 8 L70 8 C73 22 72 34 68 46 C66 54 68 60 74 68 L80 78 C70 80 61 83 55 88 L45 88 C39 83 30 80 20 78 L26 68 C32 60 34 54 32 46 C28 34 27 22 30 8 Z" c="teal" />
      <g fill="#fff" opacity=".9">
        <circle cx="42" cy="40" r="3.2" />
        <circle cx="58" cy="42" r="3.2" />
        <circle cx="50" cy="54" r="3.2" />
        <circle cx="40" cy="64" r="3.2" />
        <circle cx="60" cy="66" r="3.2" />
        <circle cx="50" cy="78" r="3" />
      </g>
    </g>
  ),
  "flip-flops": () => (
    <g>
      {[
        { x: 30, rot: -8 },
        { x: 70, rot: 8 },
      ].map(({ x, rot }) => (
        <g key={x} transform={`rotate(${rot} ${x} 50)`}>
          <Part d={`M${x} 10 C${x + 14} 10 ${x + 17} 26 ${x + 15} 42 C${x + 13} 56 ${x + 13} 72 ${x + 11} 82 C${x + 9} 89 ${x - 9} 89 ${x - 11} 82 C${x - 13} 72 ${x - 13} 56 ${x - 15} 42 C${x - 17} 26 ${x - 14} 10 ${x} 10 Z`} c="blue" />
          <Part d={`M${x - 14} 46 L${x - 1.5} 22 L${x + 1.5} 22 L${x + 14} 46 L${x + 9} 48 L${x} 30 L${x - 9} 48 Z`} c="yellow" />
          <Circle cx={x} cy={23} r={3.5} c="yellow" />
        </g>
      ))}
    </g>
  ),
  sunrise: () => (
    <g>
      {[-60, -30, 0, 30, 60].map((a) => (
        <Part key={a} d="M50 10 C55 10 57 14 56 18 L54 26 Q50 29 46 26 L44 18 C43 14 45 10 50 10 Z" c="orange" t={`rotate(${a} 50 62)`} />
      ))}
      <Circle cx={50} cy={62} r={26} c="yellow" />
      <Box x={6} y={60} w={88} h={28} r={8} c="blue" />
      <g stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".8">
        <path d="M30 70 L50 70 M62 70 L72 70" />
        <path d="M18 79 L32 79 M44 79 L64 79 M74 79 L82 79" />
      </g>
    </g>
  ),
  storm: () => (
    <g>
      <g transform="translate(0 -12)">
        <Part d={CLOUD} c="black" />
      </g>
      <Part d={dropD(22, 64)} c="blue" />
      <Part d={dropD(80, 62)} c="blue" />
      <Part d="M56 48 L38 70 L49 70 L42 88 L66 62 L54 62 L62 48 Z" c="yellow" />
    </g>
  ),
  "partly-cloudy": () => (
    <g>
      <g transform="translate(60 36) scale(.7) translate(-50 -48)">
        {Array.from({ length: 8 }, (_, i) => (
          <Part key={i} d={RAY} c="orange" t={`rotate(${i * 45} 50 48)`} />
        ))}
        <Circle cx={50} cy={48} r={27} c="yellow" />
      </g>
      <g transform="translate(-2 24) scale(.86)">
        <Part d={CLOUD} c="white" />
      </g>
    </g>
  ),
  fog: () => (
    <g>
      <g transform="translate(14 -8) scale(.78)">
        <Part d={CLOUD} c="grey" />
      </g>
      <Box x={8} y={52} w={66} h={10} r={5} c="grey" />
      <Box x={26} y={66} w={66} h={10} r={5} c="grey" />
      <Box x={12} y={79} w={58} h={9} r={4.5} c="grey" />
    </g>
  ),
  tornado: () => (
    <g>
      {[
        [50, 15, 40],
        [53, 27, 34],
        [50, 39, 27],
        [46, 50, 21],
        [46, 61, 15],
        [50, 71, 10],
        [55, 80, 6],
      ].map(([x, y, rx]) => (
        <Oval key={y} cx={x} cy={y} rx={rx} ry={7.5} c="grey" />
      ))}
      <g stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".75">
        <path d="M30 17 C42 21 60 21 74 16" />
        <path d="M38 41 C46 44 56 44 64 40" />
        <path d="M40 63 C44 65 50 65 54 62" />
      </g>
      <Circle cx={74} cy={82} r={3} c="brown" />
      <Circle cx={30} cy={76} r={2.5} c="green" />
    </g>
  ),
  lightning: () => (
    <g>
      <Part d={BOLT} c="yellow" />
    </g>
  ),
  "rain-umbrella": () => (
    <g>
      <g transform="translate(10 20) scale(.8)">
        <Box x={47} y={44} w={6} h={36} r={3} c="brown" />
        <Part d="M47 76 L53 76 L53 80 C53 92 34 92 34 80 L34 77 L40 77 L40 80 C40 85 47 85 47 80 Z" c="brown" />
        <Part d="M10 50 C10 26 30 12 50 12 C70 12 90 26 90 50 C84 44 76 44 70 50 C64 44 56 44 50 50 C44 44 36 44 30 50 C24 44 16 44 10 50 Z" c="red" />
        <path d="M50 12 C42 22 34 34 30 50 M50 12 C58 22 66 34 70 50 M50 12 L50 50" stroke={PAL.red[2]} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <Circle cx={50} cy={10} r={3.5} c="red" />
      </g>
      <Part d={dropD(20, 10)} c="blue" />
      <Part d={dropD(36, 6)} c="blue" />
      <Part d={dropD(66, 6)} c="blue" />
      <Part d={dropD(82, 12)} c="blue" />
    </g>
  ),
  thermometer: () => (
    <g>
      <Box x={36} y={6} w={28} h={70} r={14} c="grey" />
      <Box x={45} y={30} w={10} h={46} r={5} c="red" />
      <Circle cx={50} cy={73} r={15} c="red" />
      <Shine x={44} y={68} r={4} />
      <g stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
        <path d="M57 16 L60 16 M57 24 L60 24 M57 32 L60 32 M57 40 L60 40 M57 48 L60 48" />
      </g>
    </g>
  ),
  school: () => (
    <g>
      <Box x={8} y={46} w={84} h={42} r={4} c="red" />
      <Box x={6} y={42} w={88} h={8} r={4} c="navy" />
      <Box x={34} y={30} w={32} h={58} r={3} c="red" />
      <Part d="M28 30 C28 28 29 27 30 26 L47 9 C48.5 7.5 51.5 7.5 53 9 L70 26 C71 27 72 28 72 30 C72 32 70 33 68 33 L32 33 C30 33 28 32 28 30 Z" c="navy" />
      <circle cx="50" cy="45" r="7.5" fill="#fff" />
      <path d="M50 45 L50 40 M50 45 L54 47" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <g fill="#e6f3ff">
        <rect x="13" y="56" width="8" height="10" rx="2" />
        <rect x="24" y="56" width="8" height="10" rx="2" />
        <rect x="13" y="71" width="8" height="10" rx="2" />
        <rect x="24" y="71" width="8" height="10" rx="2" />
        <rect x="68" y="56" width="8" height="10" rx="2" />
        <rect x="79" y="56" width="8" height="10" rx="2" />
        <rect x="68" y="71" width="8" height="10" rx="2" />
        <rect x="79" y="71" width="8" height="10" rx="2" />
      </g>
      <Box x={41} y={62} w={18} h={26} r={4} c="brown" />
      <path d="M50 63 L50 88" stroke={PAL.brown[2]} strokeWidth="2" />
    </g>
  ),
  breakfast: () => (
    <g>
      <Box x={70} y={10} w={7} h={40} r={3.5} c="grey" t="rotate(28 73 40)" />
      <Part d="M8 50 L92 50 C92 72 74 88 50 88 C26 88 8 72 8 50 Z" c="blue" />
      <Oval cx={50} cy={50} rx={42} ry={10} c="white" />
      {[
        [28, 49, "orange"],
        [42, 53, "yellow"],
        [56, 47, "orange"],
        [70, 51, "yellow"],
        [44, 45, "orange"],
      ].map(([x, y, c]) => (
        <g key={`${x}`}>
          <Circle cx={x as number} cy={y as number} r={5.5} c={c as Tone} />
          <circle cx={x as number} cy={y as number} r={1.8} fill="#fff" />
        </g>
      ))}
      <path d="M18 66 C30 74 70 74 82 66" stroke={PAL.blue[1]} strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
  ),
  "glowing-star": () => (
    <g>
      <Part d="M8 50 A42 42 0 1 0 92 50 A42 42 0 1 0 8 50 Z" c="yellow" o={0.3} />
      <Part d={starPath(50, 52, 34, 16)} c="yellow" />
      <Shine x={40} y={44} r={5} />
      <g fill={PAL.orange[0]}>
        <path d={sparkle(16, 16, 7)} />
        <path d={sparkle(86, 22, 6)} />
        <path d={sparkle(84, 82, 5)} />
        <path d={sparkle(14, 80, 6)} />
      </g>
    </g>
  ),
  fireworks: () => (
    <g>
      <Box x={8} y={8} w={84} h={80} r={14} c="navy" />
      <Burst cx={40} cy={38} r={24} c="red" n={12} />
      <Burst cx={70} cy={62} r={16} c="yellow" n={10} />
      <Burst cx={26} cy={72} r={10} c="lime" n={8} />
      <g fill={PAL.pink[1]}>
        <circle cx="76" cy="20" r="2" />
        <circle cx="82" cy="34" r="1.6" />
        <circle cx="50" cy="80" r="1.6" />
      </g>
    </g>
  ),
  "shooting-star": () => (
    <g>
      {[
        [-8, 50, "orange"],
        [0, 62, "yellow"],
        [8, 48, "pink"],
      ].map(([o, L, c]) => (
        <Part
          key={o as number}
          d={`M0 ${(o as number) - 4} L${-(L as number)} ${(o as number) - 1} Q${-(L as number) - 3} ${o} ${-(L as number)} ${(o as number) + 1} L0 ${(o as number) + 4} Z`}
          c={c as Tone}
          t="translate(64 34) rotate(-40)"
        />
      ))}
      <Part d={starPath(66, 32, 24, 11)} c="yellow" />
      <Shine x={60} y={28} r={4} />
    </g>
  ),
  bath: () => (
    <g>
      <Box x={78} y={14} w={7} h={34} r={3.5} c="grey" />
      <Box x={64} y={14} w={21} h={7} r={3.5} c="grey" />
      <Box x={64} y={14} w={7} h={14} r={3.5} c="grey" />
      <Circle cx={26} cy={83} r={5} c="yellow" />
      <Circle cx={74} cy={83} r={5} c="yellow" />
      <Part d="M10 48 L90 48 L86 68 C84 76 78 80 70 80 L30 80 C22 80 16 76 14 68 Z" c="teal" />
      <Box x={6} y={42} w={88} h={9} r={4.5} c="teal" />
      <Part d="M14 38 A8 8 0 1 0 30 38 A8 8 0 1 0 14 38 Z" c="blue" o={0.55} />
      <Part d="M25 32 A10 10 0 1 0 45 32 A10 10 0 1 0 25 32 Z" c="blue" o={0.55} />
      <Part d="M42 37 A7 7 0 1 0 56 37 A7 7 0 1 0 42 37 Z" c="blue" o={0.55} />
      <Part d="M52 20 A5 5 0 1 0 62 20 A5 5 0 1 0 52 20 Z" c="blue" o={0.55} />
      <Shine x={31} y={28} r={3.5} />
      <Shine x={19} y={35} r={2.5} />
      <rect x="14" y="58" width="72" height="5" rx="2.5" fill={PAL.teal[1]} />
    </g>
  ),
  "palm-tree": () => (
    <g>
      <Part d="M34 88 C38 66 44 46 54 28 L62 30 C54 48 48 68 50 88 Q42 90 34 88 Z" c="brown" />
      <g stroke={PAL.brown[1]} strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M37 78 L49 78 M40 66 L51 67 M43 54 L54 56 M48 43 L57 45" />
      </g>
      <Part d="M58 26 C44 8 20 10 8 30 C28 20 44 22 58 26 Z" c="green" />
      <Part d="M58 26 C42 22 22 32 18 56 C32 38 46 30 58 26 Z" c="green" />
      <Part d="M58 26 C66 8 82 6 90 18 C78 16 68 20 58 26 Z" c="green" />
      <Part d="M58 26 C76 22 90 34 88 56 C80 40 70 30 58 26 Z" c="green" />
      <Part d="M58 26 C54 14 58 6 68 6 C64 12 62 18 58 26 Z" c="green" />
      <Circle cx={53} cy={31} r={4.5} c="brown" />
      <Circle cx={62} cy={32} r={4.5} c="brown" />
      <Circle cx={57} cy={37} r={4.5} c="brown" />
    </g>
  ),
  "pine-tree": () => (
    <g>
      <Box x={44} y={72} w={12} h={16} r={3} c="brown" />
      <Part d={tier(50, 46, 74, 30)} c="teal" />
      <Part d={tier(50, 26, 54, 23)} c="teal" />
      <Part d={tier(50, 6, 34, 16)} c="teal" />
    </g>
  ),
  "christmas-tree": () => (
    <g>
      <Box x={43} y={76} w={14} h={12} r={3} c="brown" />
      <Part d={tier(50, 48, 76, 40)} c="green" />
      <Part d={tier(50, 32, 60, 31)} c="green" />
      <Part d={tier(50, 18, 42, 21)} c="green" />
      {[
        [38, 38, "red"],
        [60, 52, "yellow"],
        [36, 66, "blue"],
        [64, 72, "red"],
        [50, 62, "purple"],
        [26, 74, "yellow"],
        [76, 64, "blue"],
      ].map(([x, y, c]) => (
        <g key={`${x}-${y}`}>
          <Circle cx={x as number} cy={y as number} r={4} c={c as Tone} />
        </g>
      ))}
      <Part d={starPath(50, 16, 10, 4.5)} c="yellow" />
    </g>
  ),
  bouquet: () => (
    <g>
      <Part d="M50 52 C40 46 26 46 16 54 C26 60 40 58 50 52 Z" c="green" />
      <Part d="M50 52 C60 46 74 46 84 54 C74 60 60 58 50 52 Z" c="green" />
      <Bloom x={30} y={36} c="red" />
      <Bloom x={70} y={36} c="purple" />
      <Bloom x={50} y={22} c="pink" />
      <Bloom x={50} y={44} c="yellow" mid="orange" />
      <Part d="M28 52 L72 52 L55 88 L45 88 Z" c="blue" />
      <Part d="M50 62 C42 54 34 58 38 66 Z M50 62 C58 54 66 58 62 66 Z" c="red" />
      <Circle cx={50} cy={62} r={4} c="red" />
    </g>
  ),
  olive: () => (
    <g>
      <Part d="M10 20 C34 26 60 40 88 66 L85 70 C58 46 34 32 9 25 Z" c="brown" />
      <Oval cx={30} cy={16} rx={13} ry={5} c="green" t="rotate(-20 30 16)" />
      <Oval cx={56} cy={28} rx={14} ry={5} c="green" t="rotate(-30 56 28)" />
      <Oval cx={76} cy={46} rx={13} ry={5} c="green" t="rotate(-50 76 46)" />
      <Oval cx={22} cy={36} rx={12} ry={4.5} c="green" t="rotate(30 22 36)" />
      <Box x={33} y={28} w={3} h={10} r={1.5} c="brown" />
      <Box x={63} y={52} w={3} h={10} r={1.5} c="brown" />
      <Oval cx={34} cy={52} rx={13} ry={17} c="lime" t="rotate(-10 34 52)" />
      <Oval cx={66} cy={72} rx={12} ry={15} c="black" t="rotate(-10 66 72)" />
      <Shine x={29} y={45} r={4} />
      <Shine x={61} y={66} r={3.5} />
    </g>
  ),
  melon: () => (
    <g>
      <Box x={38} y={18} w={5} h={10} r={2.5} c="brown" />
      <Circle cx={40} cy={56} r={31} c="lime" />
      <g stroke={PAL.lime[1]} strokeWidth="2" strokeLinecap="round" fill="none" opacity=".9">
        <path d="M40 26 C26 40 26 72 40 86 M40 26 C54 40 54 72 40 86 M40 26 C16 40 16 72 40 86 M40 26 C64 40 64 72 40 86" />
        <path d="M12 46 C28 52 52 52 68 46 M10 62 C28 68 52 68 70 62" />
      </g>
      <Part d="M48 60 A22 22 0 0 0 92 60 Z" c="green" />
      <Part d="M52 60 A18 18 0 0 0 88 60 Z" c="orange" />
      <g fill={PAL.tan[1]}>
        <ellipse cx="62" cy="65" rx="1.8" ry="2.6" />
        <ellipse cx="70" cy="67" rx="1.8" ry="2.6" />
        <ellipse cx="78" cy="65" rx="1.8" ry="2.6" />
      </g>
    </g>
  ),
  "green-apple": () => (
    <g>
      <Box x={47} y={10} w={6} h={20} r={3} c="brown" />
      <Part d={APPLE} c="lime" />
      <Part d={LEAF} c="green" t="translate(54 18)" />
      <Shine x={30} y={42} />
    </g>
  ),
  "sweet-potato": () => (
    <g>
      <g transform="translate(0 8) rotate(-8 50 56)">
        <path d="M10 58 L4 60" stroke={PAL.purple[2]} strokeWidth="2.5" strokeLinecap="round" />
        <Part d="M8 58 C20 42 42 38 62 40 L76 42 L76 72 L62 74 C42 76 20 72 8 58 Z" c="purple" />
        <g stroke={PAL.purple[2]} strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M30 48 C32 54 32 62 30 68 M50 44 C52 52 52 64 50 72" />
        </g>
        <Oval cx={76} cy={57} rx={12} ry={15.5} c="orange" />
        <ellipse cx="76" cy="55" rx="7.5" ry="10.5" fill={PAL.orange[1]} />
      </g>
      <Oval cx={30} cy={84} rx={14} ry={5.5} c="orange" />
      <ellipse cx="30" cy="83" rx="9" ry="3" fill={PAL.orange[1]} />
    </g>
  ),
  chestnut: () => (
    <g>
      <Part d="M10 66 C10 46 24 36 40 38 L44 86 Q24 88 10 66 Z" c="green" />
      <g fill={PAL.green[2]}>
        {[
          [14, 52],
          [12, 64],
          [20, 44],
          [28, 39],
          [18, 76],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x - 2} ${y} L${x - 8} ${y - 3} L${x - 1} ${y - 3} Z`} />
        ))}
      </g>
      <Part d="M56 14 C60 22 76 30 82 46 C88 62 82 80 66 86 L40 86 C28 80 22 64 28 48 C34 32 50 24 56 14 Z" c="brown" />
      <Part d="M30 74 C34 82 40 86 40 86 L66 86 C76 82 82 76 84 70 C68 76 46 78 30 74 Z" c="tan" />
      <Shine x={44} y={44} r={6} />
    </g>
  ),
  sandwich: () => (
    <g>
      <Box x={10} y={70} w={80} h={16} r={6} c="tan" />
      <Part d="M8 60 Q14 70 20 62 Q26 70 32 62 Q38 70 44 62 Q50 70 56 62 Q62 70 68 62 Q74 70 80 62 Q86 70 92 60 L92 56 L8 56 Z" c="green" />
      <Box x={14} y={63} w={72} h={8} r={4} c="red" />
      <Part d="M12 52 L88 52 L88 60 L80 60 L74 68 L68 60 L32 60 L26 66 L20 60 L12 60 Z" c="yellow" />
      <Part d="M10 50 C10 46 12 44 14 42 L46 12 C48 10 52 10 54 12 L86 42 C88 44 90 46 90 50 C90 53 88 55 85 55 L15 55 C12 55 10 53 10 50 Z" c="orange" />
      <Part d="M20 48 L48 20 C49 19 51 19 52 20 L80 48 Z" c="tan" />
    </g>
  ),
  couch: () => (
    <g>
      <Box x={20} y={80} w={6} h={8} r={2} c="brown" />
      <Box x={74} y={80} w={6} h={8} r={2} c="brown" />
      <Box x={14} y={26} w={72} h={40} r={12} c="teal" />
      <Box x={20} y={58} w={60} h={22} r={7} c="teal" />
      <path d="M50 60 L50 78" stroke={PAL.teal[2]} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M50 32 L50 56" stroke={PAL.teal[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Box x={6} y={44} w={20} h={40} r={10} c="teal" />
      <Box x={74} y={44} w={20} h={40} r={10} c="teal" />
    </g>
  ),
  door: () => (
    <g>
      <Box x={20} y={6} w={60} h={82} r={6} c="grey" />
      <Box x={26} y={12} w={48} h={76} r={4} c="brown" />
      <g fill={PAL.brown[2]} opacity=".7">
        <rect x="32" y="18" width="36" height="24" rx="3" />
        <rect x="32" y="50" width="36" height="32" rx="3" />
      </g>
      <Circle cx={66} cy={48} r={4.5} c="yellow" />
    </g>
  ),
  toilet: () => (
    <g>
      <Box x={26} y={8} w={48} h={30} r={6} c="white" />
      <Box x={22} y={6} w={56} h={8} r={4} c="grey" />
      <Oval cx={62} cy={22} rx={5} ry={3} c="grey" />
      <Part d="M18 46 C18 64 32 72 38 74 L36 88 L64 88 L62 74 C68 72 82 64 82 46 Z" c="white" />
      <Oval cx={50} cy={46} rx={34} ry={10} c="blue" />
      <ellipse cx="50" cy="46" rx="25" ry="6" fill="#e6f3ff" />
    </g>
  ),
  broom: () => (
    <g>
      <Box x={47} y={6} w={7} h={56} r={3.5} c="brown" t="rotate(18 50 60)" />
      <g transform="rotate(18 50 60)">
        <Part d="M38 58 L62 58 L80 86 Q50 92 20 86 Z" c="yellow" />
        <Box x={36} y={54} w={28} h={9} r={4} c="red" />
        <g stroke={PAL.yellow[2]} strokeWidth="2" strokeLinecap="round">
          <path d="M42 66 L34 84 M50 66 L50 86 M58 66 L66 84" />
        </g>
      </g>
    </g>
  ),
  mirror: () => (
    <g>
      <Box x={44} y={62} w={12} h={26} r={6} c="purple" />
      <Oval cx={50} cy={38} rx={30} ry={32} c="purple" />
      <Oval cx={50} cy={38} rx={23} ry={25} c="glass" />
      <g stroke="#fff" strokeWidth="4" strokeLinecap="round">
        <path d="M36 34 L48 20 M40 46 L58 26" />
      </g>
    </g>
  ),
  window: () => (
    <g>
      <Box x={16} y={8} w={68} h={72} r={6} c="white" />
      <Box x={22} y={14} w={26} h={29} r={3} c="blue" />
      <Box x={52} y={14} w={26} h={29} r={3} c="blue" />
      <Box x={22} y={47} w={26} h={29} r={3} c="blue" />
      <Box x={52} y={47} w={26} h={29} r={3} c="blue" />
      <g stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7">
        <path d="M27 30 L36 20 M57 30 L66 20 M27 63 L36 53 M57 63 L66 53" />
      </g>
      <Part d="M10 8 L30 8 C26 30 26 48 32 70 L10 74 Z" c="pink" />
      <Part d="M90 8 L70 8 C74 30 74 48 68 70 L90 74 Z" c="pink" />
      <Box x={8} y={78} w={84} h={10} r={4} c="brown" />
    </g>
  ),
  bucket: () => (
    <g>
      <Part d="M16 38 C16 2 84 2 84 38 L79 38 C79 9 21 9 21 38 Z" c="grey" />
      <Part d="M16 38 L84 38 L76 82 Q50 92 24 82 Z" c="blue" />
      <Oval cx={50} cy={38} rx={34} ry={8} c="blue" />
      <ellipse cx="50" cy="38" rx="28" ry="5" fill={PAL.blue[2]} />
      <rect x="20" y="54" width="60" height="5" fill={PAL.blue[1]} opacity=".8" />
    </g>
  ),
  soap: () => (
    <g>
      <Box x={10} y={50} w={80} h={36} r={14} c="pink" />
      <Oval cx={50} cy={56} rx={34} ry={8} c="pink" />
      <Part d="M12 38 A14 14 0 1 0 40 38 A14 14 0 1 0 12 38 Z" c="blue" o={0.55} />
      <Part d="M42 22 A10 10 0 1 0 62 22 A10 10 0 1 0 42 22 Z" c="blue" o={0.55} />
      <Part d="M64 36 A8 8 0 1 0 80 36 A8 8 0 1 0 64 36 Z" c="blue" o={0.55} />
      <Shine x={21} y={32} r={4} />
      <Shine x={48} y={18} r={3} />
      <Shine x={69} y={32} r={2.5} />
    </g>
  ),
};
