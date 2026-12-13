import type { FC } from "react";
import { Box, Circle, INK, PAL, Part, Shine, type Tone } from "../soft3d/kit";
import { SOFT3D } from "../soft3d";

/** Icons for the ABC (letters) group. Smooth 3D style: soft fades, no outlines. */

/** Draws a game picture centred at (cx, cy). `size` is about how wide it is. */
function Pic({ id, cx, cy, size, t }: { id: string; cx: number; cy: number; size: number; t?: string }) {
  const D = SOFT3D[id];
  const s = size / 84;
  return (
    <g transform={t}>
      <g transform={`translate(${cx - 48 * s} ${cy - 47 * s}) scale(${s})`}>
        <D />
      </g>
    </g>
  );
}

/** Big chunky text, centred at (x, y). */
function Txt({ x, y, text, size, fill = "#fff", font = "inherit", italic }: { x: number; y: number; text: string; size: number; fill?: string; font?: string; italic?: boolean }) {
  return (
    <text x={x} y={y + size * 0.04} fontSize={size} fontWeight={800} fontFamily={font} fontStyle={italic ? "italic" : "normal"} textAnchor="middle" dominantBaseline="central" fill={fill}>
      {text}
    </text>
  );
}

/** A soft tile with a letter on it. */
function Tile({ x, y, w, h, text, c, size, fill = "#fff", t }: { x: number; y: number; w: number; h: number; text: string; c: Tone; size?: number; fill?: string; t?: string }) {
  return (
    <g transform={t}>
      <Box x={x} y={y} w={w} h={h} r={7} c={c} />
      <Txt x={x + w / 2} y={y + h / 2} text={text} size={size ?? Math.min(w, h) * 0.72} fill={fill} />
    </g>
  );
}

/** A soft round ball with a letter on it. */
function Bubble({ x, y, r, text, c, size, fill = "#fff" }: { x: number; y: number; r: number; text: string; c: Tone; size?: number; fill?: string }) {
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c={c} />
      <Txt x={x} y={y} text={text} size={size ?? r * 1.35} fill={fill} />
    </g>
  );
}

/** A green ball with a thick white tick. */
function Tick({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c="green" />
      <path d={`M${x - r * 0.45} ${y + r * 0.02} L${x - r * 0.1} ${y + r * 0.38} L${x + r * 0.48} ${y - r * 0.32}`} stroke="#fff" strokeWidth={r * 0.36} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** A red ball with a thick white cross. */
function Cross({ x, y, r }: { x: number; y: number; r: number }) {
  const k = r * 0.36;
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c="red" />
      <path d={`M${x - k} ${y - k} L${x + k} ${y + k} M${x + k} ${y - k} L${x - k} ${y + k}`} stroke="#fff" strokeWidth={r * 0.34} strokeLinecap="round" />
    </g>
  );
}

/** A thick arrow along a path, with a soft head at (hx, hy) pointing at angle a (degrees). */
function Arrow({ d, hx, hy, a, c }: { d: string; hx: number; hy: number; a: number; c: Tone }) {
  return (
    <g>
      <path d={d} stroke={PAL[c][2]} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Part d="M4 0 L-9 -9 Q-11 0 -9 9 Z" c={c} t={`translate(${hx} ${hy}) rotate(${a})`} />
    </g>
  );
}

/** An empty slot where a letter should go. */
function Slot({ x, y, w, h, text = "?" }: { x: number; y: number; w: number; h: number; text?: string }) {
  return (
    <g>
      <Box x={x} y={y} w={w} h={h} r={7} c="grey" />
      <Box x={x + 4} y={y + 4} w={w - 8} h={h - 8} r={5} c="white" />
      {text && <Txt x={x + w / 2} y={y + h / 2} text={text} size={Math.min(w, h) * 0.6} fill={PAL.grey[2]} />}
    </g>
  );
}

export const ICONS: Record<string, FC> = {
  // ABC Cards: a stack of letter cards. The front card shows A and an apple. A "next" arrow button.
  "abc-cards": () => (
    <g>
      <Box x={24} y={12} w={48} h={72} r={9} c="blue" t="rotate(10 48 48)" />
      <Box x={12} y={10} w={54} h={80} r={10} c="purple" />
      <Txt x={39} y={31} text="A" size={34} />
      <Box x={20} y={50} w={38} h={34} r={8} c="white" />
      <Pic id="apple" cx={39} cy={67} size={30} />
      <Circle cx={80} cy={64} r={14} c="yellow" />
      <path d="M73 64 H86 M80 57 L87 64 L80 71" stroke="#fff" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),

  // ABC Gaps: A, gap, C in a row. The B tile is dragged up into the gap.
  "abc-gaps": () => (
    <g>
      <Tile x={7} y={10} w={27} h={32} text="A" c="teal" />
      <Slot x={36.5} y={10} w={27} h={32} text="" />
      <Tile x={66} y={10} w={27} h={32} text="C" c="teal" />
      <Tile x={38} y={56} w={32} h={34} text="B" c="orange" t="rotate(-8 54 73)" />
      <Arrow d="M28 82 Q14 64 34 52" hx={36} hy={50} a={-40} c="orange" />
    </g>
  ),

  // ABC Word Order: apple, ball, cat on steps that go up, with 1, 2, 3 badges.
  "abc-order": () => (
    <g>
      <Box x={6} y={72} w={29} h={20} r={5} c="tan" />
      <Box x={35.5} y={60} w={29} h={32} r={5} c="tan" />
      <Box x={65} y={48} w={29} h={44} r={5} c="tan" />
      <Pic id="apple" cx={20.5} cy={57} size={29} />
      <Pic id="ball" cx={50} cy={45} size={29} />
      <Pic id="cat" cx={79.5} cy={31} size={31} />
      <Bubble x={20.5} y={83} r={7} text="1" c="orange" size={11} />
      <Bubble x={50} y={77} r={7} text="2" c="orange" size={11} />
      <Bubble x={79.5} y={71} r={7} text="3" c="orange" size={11} />
    </g>
  ),

  // ABC Dots: dot-to-dot. A, B, C joined by lines make a roof shape. D is next.
  "abc-dots": () => (
    <g>
      <Box x={6} y={6} w={88} h={88} r={12} c="glass" />
      <path d="M24 74 L50 22 L76 74" stroke={PAL.navy[0]} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Bubble x={24} y={74} r={12} text="A" c="pink" size={15} />
      <Bubble x={50} y={22} r={12} text="B" c="pink" size={15} />
      <Bubble x={76} y={74} r={12} text="C" c="yellow" size={15} />
      <Pic id="star" cx={50} cy={55} size={20} />
    </g>
  ),

  // ABC Path: a bee hops on letter stones A, B, C to reach a flower.
  "abc-path": () => (
    <g>
      <Box x={6} y={6} w={88} h={88} r={12} c="lime" />
      <path d="M20 82 Q40 72 44 60 T72 30" stroke={PAL.tan[1]} strokeWidth={11} fill="none" strokeLinecap="round" />
      <Bubble x={42} y={63} r={9.5} text="A" c="grey" size={13} fill={INK} />
      <Bubble x={53} y={44} r={9.5} text="B" c="grey" size={13} fill={INK} />
      <Bubble x={67} y={30} r={9.5} text="C" c="yellow" size={13} />
      <Pic id="flower" cx={80} cy={20} size={22} />
      <Pic id="bee" cx={22} cy={74} size={26} />
    </g>
  ),

  // Big and Small: a big A tile, a curved arrow, and its small a.
  "big-small": () => (
    <g>
      <Tile x={6} y={8} w={52} h={60} text="A" c="blue" size={52} />
      <Tile x={64} y={62} w={28} h={30} text="a" c="orange" size={26} />
      <Arrow d="M62 22 Q86 22 82 46" hx={80} hy={52} a={100} c="purple" />
      <Pic id="star" cx={24} cy={82} size={18} />
    </g>
  ),

  // Blend Start: a star picture, and the two letters s and t that start it.
  "blend-start": () => (
    <g>
      <Pic id="star" cx={50} cy={32} size={52} />
      <Tile x={16} y={64} w={32} h={28} text="s" c="green" size={28} />
      <Tile x={52} y={64} w={32} h={28} text="t" c="green" size={28} />
    </g>
  ),

  // Colour by Letter: four parts with letters. The "a" parts are painted pink. Paint dots on the side.
  "colour-by-letter": () => (
    <g>
      <Box x={6} y={10} w={31} h={39} r={7} c="pink" />
      <Box x={39} y={10} w={31} h={39} r={7} c="grey" />
      <Box x={6} y={51} w={31} h={39} r={7} c="grey" />
      <Box x={39} y={51} w={31} h={39} r={7} c="pink" />
      <Txt x={21.5} y={29.5} text="a" size={26} />
      <Txt x={54.5} y={29.5} text="b" size={26} fill={INK} />
      <Txt x={21.5} y={70.5} text="b" size={26} fill={INK} />
      <Txt x={54.5} y={70.5} text="a" size={26} />
      <Circle cx={83} cy={24} r={11} c="pink" />
      <Shine x={80} y={20} r={4} />
      <Circle cx={83} cy={50} r={8} c="blue" />
      <Circle cx={83} cy={72} r={8} c="yellow" />
    </g>
  ),

  // Colour the Letter: a big letter A in parts. One leg is painted red. A paint brush paints it.
  "colour-letter": () => (
    <g>
      <Part d="M46 12 L58 12 Q61 12 62 15 L82 84 Q83 88 79 88 L70 88 Q67 88 66 85 Z" c="grey" />
      <Part d="M40 12 L52 12 L36 85 Q35 88 32 88 L22 88 Q18 88 19 84 L36 15 Q37 12 40 12 Z" c="red" />
      <Part d="M36 58 L64 58 L67 71 L33 71 Z" c="grey" />
      <Pic id="paintbrush" cx={76} cy={30} size={36} />
    </g>
  ),

  // First Sound: a fish picture. Three letter choices. The f is right.
  "first-sound": () => (
    <g>
      <Box x={10} y={6} w={80} h={52} r={12} c="blue" />
      <Pic id="fish" cx={50} cy={32} size={50} />
      <Bubble x={22} y={78} r={13} text="f" c="green" size={22} />
      <Bubble x={50} y={78} r={13} text="m" c="grey" size={19} fill={INK} />
      <Bubble x={78} y={78} r={13} text="s" c="grey" size={22} fill={INK} />
    </g>
  ),

  // Letter Hunt: letters scattered about. A magnifier finds a b.
  "letter-hunt": () => (
    <g>
      <Box x={6} y={6} w={88} h={88} r={12} c="tan" />
      <Txt x={78} y={22} text="d" size={22} fill={PAL.navy[0]} />
      <Txt x={20} y={80} text="p" size={22} fill={PAL.red[0]} />
      <Txt x={82} y={50} text="q" size={22} fill={PAL.green[2]} />
      <Box x={60} y={52} w={12} h={38} r={6} c="brown" t="rotate(-45 66 66)" />
      <Circle cx={42} cy={40} r={27} c="purple" />
      <Circle cx={42} cy={40} r={20} c="glass" />
      <Txt x={42} y={40} text="b" size={32} fill={INK} />
      <Shine x={32} y={29} r={5} />
    </g>
  ),

  // Letter or Number: a letter tile drops into the ABC tub. A number tile drops into the 123 tub.
  "letter-number": () => (
    <g>
      <Tile x={13} y={6} w={26} h={28} text="B" c="yellow" size={22} />
      <Tile x={61} y={6} w={26} h={28} text="7" c="pink" size={22} />
      <Part d="M24 37 L28 37 L28 42 L32 42 L26 48 L20 42 L24 42 Z" c="yellow" />
      <Part d="M72 37 L76 37 L76 42 L80 42 L74 48 L68 42 L72 42 Z" c="pink" />
      <Part d="M8 52 Q8 50 10 50 H44 Q46 50 46 52 L42 88 Q42 92 38 92 H16 Q12 92 12 88 Z" c="green" />
      <Part d="M54 52 Q54 50 56 50 H90 Q92 50 92 52 L88 88 Q88 92 84 92 H62 Q58 92 58 88 Z" c="blue" />
      <Txt x={27} y={70} text="abc" size={14} />
      <Txt x={73} y={70} text="123" size={14} />
    </g>
  ),

  // Letter Puzzle: two jigsaw pieces. Big A and small a click together.
  "letter-puzzle": () => (
    <g>
      <Part d="M14 16 H46 Q50 16 50 20 V38 C58 34 64 42 64 50 C64 58 58 66 50 62 V80 Q50 84 46 84 H14 Q10 84 10 80 V20 Q10 16 14 16 Z" c="orange" />
      <Part d="M50 16 H86 Q90 16 90 20 V80 Q90 84 86 84 H50 V62 C58 66 64 58 64 50 C64 42 58 34 50 38 Z" c="teal" />
      <Txt x={77} y={49} text="a" size={30} />
      <Txt x={28} y={50} text="A" size={34} />
    </g>
  ),

  // Same Letter, New Look: the letter a in three looks, each on its own tile. Two are found.
  "letter-styles": () => (
    <g>
      {(
        [
          { x: 7, font: "inherit", c: "blue", italic: false },
          { x: 37, font: "Georgia, 'Times New Roman', serif", c: "purple", italic: false },
          { x: 67, font: "'Comic Sans MS', 'Chalkboard SE', cursive", c: "green", italic: true },
        ] as const
      ).map((t, i) => (
        <g key={i} transform={`rotate(${[-6, 0, 6][i]} ${t.x + 13} 62)`}>
          <Box x={t.x} y={36} w={26} h={54} r={7} c={t.c} />
          <Txt x={t.x + 13} y={62} text="a" size={32} font={t.font} italic={t.italic} />
        </g>
      ))}
      <Tick x={20} y={20} r={11} />
      <Tick x={50} y={18} r={11} />
      <Circle cx={80} cy={20} r={11} c="grey" />
      <Circle cx={80} cy={20} r={6.5} c="white" />
    </g>
  ),

  // Missing Letter: a dog, and its word d ? g with a gap.
  "missing-letter": () => (
    <g>
      <Pic id="dog" cx={50} cy={29} size={48} />
      <Tile x={7} y={60} w={27} h={32} text="d" c="navy" size={26} />
      <Tile x={36.5} y={60} w={27} h={32} text="?" c="yellow" size={26} />
      <Tile x={66} y={60} w={27} h={32} text="g" c="navy" size={26} />
    </g>
  ),

  // Pick the Small Letter: a big G at the top. Below, g and q. The g is picked.
  "pick-small": () => (
    <g>
      <Tile x={27} y={6} w={46} h={46} text="G" c="orange" size={38} />
      <Bubble x={27} y={75} r={16} text="g" c="green" size={28} />
      <Bubble x={73} y={75} r={16} text="q" c="grey" size={28} fill={INK} />
      <Tick x={43} y={86} r={8} />
    </g>
  ),

  // Starts With: the letter b. A ball starts with b (tick). A sun does not (cross).
  "starts-with": () => (
    <g>
      <Bubble x={25} y={50} r={20} text="b" c="purple" size={34} />
      <Pic id="ball" cx={68} cy={27} size={38} />
      <Tick x={87} y={40} r={8} />
      <Pic id="sun" cx={68} cy={72} size={36} />
      <Cross x={87} y={85} r={8} />
    </g>
  ),

  // Trace a Letter: a big S path with a green start dot. A pencil traces along it.
  "trace-letter": () => (
    <g>
      <Box x={6} y={6} w={88} h={88} r={12} c="glass" />
      <path d="M64 24 C56 10 28 12 30 30 C32 46 64 42 64 62 C64 82 34 84 28 72" stroke={PAL.grey[0]} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M64 24 C56 10 28 12 30 30 C31 38 40 42 48 44" stroke={PAL.orange[0]} strokeWidth={8} fill="none" strokeLinecap="round" />
      <Circle cx={64} cy={24} r={7} c="green" />
      <Pic id="pencil" cx={66} cy={56} size={40} />
    </g>
  ),

  // Vowel Hunt: six letter bubbles. The vowels a, e, o are found and lit up red.
  "vowel-hunt": () => (
    <g>
      <Bubble x={21} y={30} r={15} text="a" c="red" size={26} />
      <Bubble x={50} y={30} r={15} text="t" c="grey" size={26} fill={INK} />
      <Bubble x={79} y={30} r={15} text="e" c="red" size={26} />
      <Bubble x={21} y={70} r={15} text="m" c="grey" size={22} fill={INK} />
      <Bubble x={50} y={70} r={15} text="o" c="red" size={26} />
      <Bubble x={79} y={70} r={15} text="s" c="grey" size={26} fill={INK} />
    </g>
  ),

  // Vowel Gap: a pig, its word p _ g, and the five vowels. The i goes up into the gap.
  "vowel-gap": () => (
    <g>
      <Pic id="pig" cx={50} cy={19} size={36} />
      <Tile x={14} y={38} w={22} h={26} text="p" c="pink" size={22} />
      <Slot x={39} y={38} w={22} h={26} text="" />
      <Tile x={64} y={38} w={22} h={26} text="g" c="pink" size={22} />
      {["a", "e", "i", "o", "u"].map((v, i) => (
        <Bubble key={v} x={14 + i * 18} y={v === "i" ? 76 : 84} r={8.5} text={v} c={v === "i" ? "yellow" : "teal"} size={14} />
      ))}
    </g>
  ),
};
