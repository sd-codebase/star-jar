import type { FC } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine } from "../soft3d/kit";
import { SOFT3D } from "../soft3d";

/** Draws a picture from the Smooth 3D set. Its top-left is (x, y). s is the size (1 = 100). */
const P = ({ id, x, y, s, t }: { id: string; x: number; y: number; s: number; t?: string }) => {
  const D = SOFT3D[id];
  return (
    <g transform={t}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <D />
      </g>
    </g>
  );
};

/** A big chunky letter or number. */
const T = ({ x, y, text, size, fill = "#fff" }: { x: number; y: number; text: string; size: number; fill?: string }) => (
  <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={800} fontFamily="inherit" fill={fill}>
    {text}
  </text>
);

/** A green ball with a thick white tick on it. */
const Tick = ({ x, y, r = 10 }: { x: number; y: number; r?: number }) => (
  <g>
    <Circle cx={x} cy={y} r={r} c="green" />
    <path
      d={`M${x - r * 0.45} ${y + r * 0.02} L${x - r * 0.12} ${y + r * 0.36} L${x + r * 0.46} ${y - r * 0.3}`}
      fill="none"
      stroke="#fff"
      strokeWidth={r * 0.34}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

/** A soft star shape around (x, y). */
const starPath = (x: number, y: number, r: number) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.48 : r;
    return `${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pts.join(" L")} Z`;
};

/** A simple shape for the sudoku grid. */
function Shape({ k, x, y }: { k: number; x: number; y: number }) {
  if (k === 0) return <Circle cx={x} cy={y} r={6.5} c="red" />;
  if (k === 1) return <Box x={x - 6} y={y - 6} w={12} h={12} r={3} c="blue" />;
  if (k === 2) return <Part d={`M${x} ${y - 7} Q${x + 1} ${y - 7} ${x + 7.5} ${y + 5} Q${x + 8} ${y + 6.5} ${x + 6} ${y + 6.5} H${x - 6} Q${x - 8} ${y + 6.5} ${x - 7.5} ${y + 5} Q${x - 1} ${y - 7} ${x} ${y - 7} Z`} c="green" />;
  return <Part d={`M${x} ${y - 8} L${x + 7.5} ${y} L${x} ${y + 8} L${x - 7.5} ${y} Z`} c="orange" />;
}

/** One jigsaw piece, 36 wide, knobs on the top and the left. */
const PIECE = "M0 0 H11 C9 -10 25 -10 23 0 H36 V36 H0 V25 C-10 27 -10 11 0 13 Z";

/** Half a heart. */
const HALF_L = "M50 28 C44 14 32 10 24 12 C12 15 8 26 9 38 C11 58 34 72 50 88 Z";
const HALF_R = "M50 28 C56 14 68 10 76 12 C88 15 92 26 91 38 C89 58 66 72 50 88 Z";

export const ICONS: Record<string, FC> = {
  // Find the Twins: two cards with the same fish, ticked. A third card behind, turned over.
  "find-twins": () => (
    <g>
      <Box x={34} y={6} w={32} h={40} r={8} c="purple" t="rotate(-6 50 26)" />
      <T x={50} y={24} text="?" size={22} />
      <Box x={8} y={34} w={40} h={50} r={9} c="yellow" t="rotate(-7 28 59)" />
      <Box x={52} y={34} w={40} h={50} r={9} c="yellow" t="rotate(7 72 59)" />
      <P id="fish" x={10} y={42} s={0.38} t="rotate(-7 28 59)" />
      <P id="fish" x={53} y={42} s={0.38} t="rotate(7 72 59)" />
      <Tick x={50} y={84} r={10} />
    </g>
  ),

  // Find the Way: a maze. A dotted path goes from a yellow ball to a star.
  "find-the-way": () => (
    <g>
      <Box x={6} y={6} w={88} h={88} r={14} c="lime" />
      <Box x={6} y={30} w={60} h={9} r={4.5} c="green" />
      <Box x={36} y={58} w={58} h={9} r={4.5} c="green" />
      <path d="M28 19 H72 Q80 19 80 27 V40 Q80 48 72 48 H30 Q22 48 22 56 V72 Q22 80 30 80 H56" stroke="#fff" strokeWidth={6} opacity={0.85} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={19} cy={19} r={9} c="yellow" />
      <Eyes x={19} y={18} gap={7} s={0.5} />
      <Part d={starPath(73, 79, 13)} c="pink" />
    </g>
  ),

  // Go Together: a sock and a shoe side by side, with a tick.
  "go-together": () => (
    <g>
      <P id="sock" x={0} y={4} s={0.56} />
      <P id="shoe" x={40} y={38} s={0.58} />
      <Tick x={78} y={22} r={12} />
    </g>
  ),

  // I Spy: a picture of a hill, and a big magnifier over a small red ball.
  "i-spy": () => (
    <g>
      <Box x={6} y={8} w={74} h={64} r={12} c="blue" />
      <Part d="M6 56 C24 44 44 46 80 52 V60 C80 66 76 72 68 72 H18 C10 72 6 66 6 60 Z" c="green" />
      <Circle cx={22} cy={24} r={7} c="yellow" />
      <Part d="M64 60 L72 54 L94 82 C96 86 90 92 86 89 Z" c="brown" />
      <Circle cx={52} cy={42} r={23} c="navy" />
      <Circle cx={52} cy={42} r={17} c="glass" />
      <Circle cx={52} cy={44} r={8} c="red" />
      <Shine x={49} y={41} r={3} />
      <Shine x={44} y={31} r={5} />
    </g>
  ),

  // Left or Right: a blue left arrow and an orange right arrow. The right one has a tick.
  "left-right": () => (
    <g>
      <Part d="M6 58 L28 34 C31 31 35 33 35 37 V46 H45 C47 46 48 47 48 49 V67 C48 69 47 70 45 70 H35 V79 C35 83 31 85 28 82 Z" c="blue" />
      <Part d="M94 58 L72 34 C69 31 65 33 65 37 V46 H55 C53 46 52 47 52 49 V67 C52 69 53 70 55 70 H65 V79 C65 83 69 85 72 82 Z" c="orange" />
      <T x={37} y={59} text="L" size={20} />
      <T x={63} y={59} text="R" size={20} />
      <Tick x={78} y={18} r={11} />
    </g>
  ),

  // Join the Dots: five numbered dots. A purple line joins the first ones into half a star.
  "join-dots": () => {
    const S = [[50, 9], [61, 36], [91, 38], [67, 57], [76, 87], [50, 70], [24, 87], [33, 57], [9, 38], [39, 36]];
    const all = `M${S.map(([x, y]) => `${x} ${y}`).join(" L")} Z`;
    return (
      <g transform="translate(6 5) scale(0.88)">
        <path d={all} stroke={PAL.grey[1]} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M50 9 L61 36 L91 38 L67 57 L76 87" stroke={PAL.purple[0]} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[0, 2, 4, 6, 8].map((k, i) => (
          <g key={k}>
            <Circle cx={S[k][0]} cy={S[k][1]} r={9.5} c="yellow" />
            <T x={S[k][0]} y={S[k][1] + 0.5} text={String(i + 1)} size={13} fill={INK} />
          </g>
        ))}
      </g>
    );
  },

  // Odd One Out: four tiles. Three blue squares and one orange triangle, with a tick.
  "odd-one": () => (
    <g>
      {[[8, 8], [52, 8], [8, 52]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <Box x={x} y={y} w={40} h={40} r={10} c="glass" />
          <Box x={x + 9} y={y + 9} w={22} h={22} r={5} c="blue" />
        </g>
      ))}
      <Box x={52} y={52} w={40} h={40} r={10} c="yellow" />
      <Part d="M72 59 C73 59 74 60 75 61 L85 80 C86 82 85 84 83 84 H61 C59 84 58 82 59 80 L69 61 C70 60 71 59 72 59 Z" c="orange" />
      <Tick x={88} y={56} r={9} />
    </g>
  ),

  // Pack the Bag: a purple suitcase, and a hat going in.
  "pack-bag": () => (
    <g>
      <Box x={30} y={42} w={6} h={14} r={3} c="black" />
      <Box x={50} y={42} w={6} h={14} r={3} c="black" />
      <Box x={30} y={40} w={26} h={7} r={3.5} c="black" />
      <Box x={6} y={50} w={74} h={42} r={11} c="purple" />
      <rect x={20} y={50} width={7} height={42} fill={PAL.purple[2]} />
      <rect x={59} y={50} width={7} height={42} fill={PAL.purple[2]} />
      <Box x={37} y={56} w={12} h={9} r={3} c="yellow" />
      <P id="hat" x={52} y={0} s={0.48} t="rotate(14 77 22)" />
      <g fill={PAL.grey[2]}>
        <circle cx={86} cy={50} r={3} />
        <circle cx={90} cy={40} r={2.5} />
      </g>
    </g>
  ),

  // Other Half: a heart cut in two. The right half slides in to finish it.
  "other-half": () => (
    <g transform="translate(5 5) scale(0.9)">
      <Part d={HALF_R} c="pink" o={0.3} t="translate(-4 -4)" />
      <Part d={HALF_L} c="red" t="translate(-4 -4)" />
      <Shine x={22} y={28} r={6} />
      <Part d={HALF_R} c="red" t="translate(-2 6) rotate(6 50 88)" />
    </g>
  ),

  // Pattern Train: an engine, then cars red, blue, red, and an empty car with a "?".
  "pattern-train": () => (
    <g>
      <Box x={9} y={22} w={10} h={18} r={3} c="black" />
      <Box x={6} y={36} w={24} h={38} r={6} c="green" />
      <Box x={11} y={42} w={13} h={11} r={3} c="glass" />
      <Box x={32} y={44} w={18} h={30} r={5} c="red" />
      <Box x={52} y={44} w={18} h={30} r={5} c="blue" />
      <Part d="M77 44 H89 C92 44 94 46 94 49 V69 C94 72 92 74 89 74 H77 C74 74 72 72 72 69 V49 C72 46 74 44 77 44 Z" c="grey" o={0.6} />
      <T x={83} y={59} text="?" size={20} fill={INK} />
      {[13, 24, 37, 45, 57, 65, 77, 89].map((x) => (
        <Circle key={x} cx={x} cy={78} r={5} c="black" />
      ))}
      <Box x={66} y={10} w={20} h={20} r={5} c="red" />
      <path d="M76 32 V38" stroke={PAL.grey[2]} strokeWidth={3} strokeLinecap="round" />
    </g>
  ),

  // Picture Sudoku: a 4 by 4 grid of shapes with one empty yellow cell.
  "picture-sudoku": () => {
    const rows = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, -1], [3, 2, 1, 0]];
    return (
      <g>
        <Box x={6} y={6} w={88} h={88} r={12} c="navy" />
        {rows.map((r, ri) =>
          r.map((k, ci) => {
            const x = 9 + ci * 21;
            const y = 9 + ri * 21;
            return (
              <g key={`${ri}-${ci}`}>
                <Box x={x} y={y} w={19.5} h={19.5} r={4} c={k < 0 ? "yellow" : "white"} />
                {k < 0 ? <T x={x + 9.75} y={y + 10.5} text="?" size={15} fill={INK} /> : <Shape k={k} x={x + 9.75} y={y + 9.75} />}
              </g>
            );
          }),
        )}
      </g>
    );
  },

  // Picture Puzzle: a picture with one jigsaw piece lifted out.
  "picture-puzzle": () => (
    <g>
      <Box x={6} y={6} w={68} h={68} r={10} c="blue" />
      <Circle cx={24} cy={24} r={9} c="yellow" />
      <Part d="M6 54 C22 40 44 42 74 50 V64 C74 70 70 74 64 74 H16 C10 74 6 70 6 64 Z" c="green" />
      <Part d={PIECE} c="grey" t="translate(38 38)" />
      <Part d={PIECE} c="green" t="translate(56 54) rotate(12 18 18)" />
    </g>
  ),

  // Spot the Changes: two little pictures. The sun is a different colour, and it has a tick.
  "spot-changes": () => (
    <g>
      {[6, 52].map((x, i) => (
        <g key={x}>
          <Box x={x} y={16} w={42} h={64} r={9} c="blue" />
          <Part d={`M${x} 66 C${x + 12} 58 ${x + 28} 58 ${x + 42} 64 V71 C${x + 42} 76 ${x + 38} 80 ${x + 33} 80 H${x + 9} C${x + 4} 80 ${x} 76 ${x} 71 Z`} c="green" />
          <Box x={x + 24} y={44} w={7} h={18} r={3} c="brown" />
          <Circle cx={x + 27.5} cy={42} r={10} c="lime" />
          <Circle cx={x + 12} cy={29} r={7} c={i === 0 ? "yellow" : "red"} />
        </g>
      ))}
      <Tick x={74} y={16} r={10} />
    </g>
  ),

  // Tangled Lines: three lines cross. Follow the thick orange one to the star.
  "tangled-lines": () => (
    <g>
      <path d="M22 18 C22 50 78 40 78 80" stroke={PAL.blue[0]} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M78 18 C78 54 50 40 50 80" stroke={PAL.green[0]} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M50 18 C50 40 90 44 50 56 C20 64 22 70 22 80" stroke={PAL.orange[2]} strokeWidth={9} fill="none" strokeLinecap="round" />
      <Circle cx={22} cy={15} r={8} c="blue" />
      <Circle cx={50} cy={15} r={9} c="orange" />
      <Circle cx={78} cy={15} r={8} c="green" />
      <Box x={66} y={78} w={24} h={14} r={5} c="grey" />
      <Box x={38} y={78} w={24} h={14} r={5} c="grey" />
      <Part d={starPath(22, 82, 13)} c="yellow" />
    </g>
  ),

  // Sort It Out: an apple drops into the orange box. A ball sits in the teal box.
  "sort-it": () => (
    <g>
      <P id="apple" x={12} y={4} s={0.36} />
      <P id="ball" x={52} y={24} s={0.38} />
      <Part d="M6 56 H48 C50 56 51 58 51 60 L47 88 C47 90 45 92 43 92 H11 C9 92 7 90 7 88 L3 60 C3 58 4 56 6 56 Z" c="orange" t="translate(2 0)" />
      <Part d="M52 56 H94 C96 56 97 58 97 60 L93 88 C93 90 91 92 89 92 H57 C55 92 53 90 53 88 L49 60 C49 58 50 56 52 56 Z" c="teal" t="translate(-2 0)" />
      <rect x={10} y={62} width={38} height={4} rx={2} fill={PAL.orange[2]} />
      <rect x={52} y={62} width={38} height={4} rx={2} fill={PAL.teal[2]} />
    </g>
  ),

  // Trace the Path: a fat pink path from a green dot to a red dot, with a finger on it.
  "trace-path": () => (
    <g>
      <Box x={6} y={8} w={88} h={84} r={14} c="tan" />
      <path d="M20 74 C20 40 50 70 50 44 C50 22 78 40 78 22" stroke={PAL.pink[0]} strokeWidth={13} fill="none" strokeLinecap="round" />
      <Circle cx={20} cy={74} r={9} c="green" />
      <Part d={starPath(78, 22, 11)} c="red" />
      <P id="finger" x={27} y={38} s={0.58} />
    </g>
  ),

  // Where Is It: a cat sitting on top of a box, with an arrow pointing at it.
  "where-is": () => (
    <g>
      <Box x={10} y={58} w={64} h={34} r={7} c="brown" />
      <rect x={10} y={66} width={64} height={4} fill={PAL.brown[2]} />
      <P id="cat" x={16} y={6} s={0.54} />
      <Part d="M94 14 L80 34 L86 37 L70 46 L71 28 L76 31 L88 10 C90 8 95 10 94 14 Z" c="red" />
    </g>
  ),

  // What Did You See: a big eye, and three cards. One shows a star, two are turned over.
  "what-did-you-see": () => (
    <g>
      <Part d="M10 30 C30 2 70 2 90 30 C70 58 30 58 10 30 Z" c="pink" />
      <Oval cx={50} cy={30} rx={30} ry={16} c="white" />
      <Circle cx={50} cy={30} r={13} c="blue" />
      <circle cx={50} cy={30} r={6} fill={INK} />
      <circle cx={45} cy={25} r={3} fill="#fff" />
      {[8, 38, 68].map((x, i) => (
        <g key={x}>
          <Box x={x} y={58} w={26} h={34} r={7} c={i === 1 ? "yellow" : "purple"} />
          {i === 1 ? (
            <g>
              <Part d={starPath(x + 13, 75, 10)} c="red" />
            </g>
          ) : (
            <T x={x + 13} y={75} text="?" size={18} />
          )}
        </g>
      ))}
    </g>
  ),
};
