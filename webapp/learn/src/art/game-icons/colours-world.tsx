import type { FC, ReactNode } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine } from "../soft3d/kit";
import type { Tone } from "../soft3d/kit";
import { SOFT3D } from "../soft3d";

/* ---------- small helpers for this file ---------- */

/** Draws a game picture. Its top-left goes at (x, y). s is the size (1 = 100 x 100). */
const P = ({ id, x, y, s }: { id: string; x: number; y: number; s: number }) => {
  const D = SOFT3D[id];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <D />
    </g>
  );
};

/** A chunky arrow. It starts at (x, y) and points at angle a (degrees, 0 = right, 90 = down). */
function Arrow({ x, y, len, a, c = "navy" }: { x: number; y: number; len: number; a: number; c?: Tone }) {
  const h = len - 11;
  return (
    <Part
      c={c}
      t={`translate(${x} ${y}) rotate(${a})`}
      d={`M0 -3.5 Q-3.5 -3.5 -3.5 0 Q-3.5 3.5 0 3.5 H${h} V9 Q${h} 11 ${h + 2} 10 L${len} 1.5 Q${len + 1.5} 0 ${len} -1.5 L${h + 2} -10 Q${h} -11 ${h} -9 V-3.5 Z`}
    />
  );
}

/** A green ball with a thick white tick. */
function Tick({ x, y, r = 10 }: { x: number; y: number; r?: number }) {
  const k = r / 10;
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c="green" />
      <path d={`M${x - 5 * k} ${y} L${x - 1.5 * k} ${y + 4 * k} L${x + 5.5 * k} ${y - 4 * k}`} fill="none" stroke="#fff" strokeWidth={3.6 * k} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** A magnifying glass. Children are drawn inside the lens. */
function Mag({ x, y, r, children }: { x: number; y: number; r: number; children?: ReactNode }) {
  const k = r * 0.7;
  return (
    <g>
      <Box x={x + k - 6} y={y + k - 4} w={12} h={26} r={6} c="brown" t={`rotate(-45 ${x + k} ${y + k})`} />
      <Circle cx={x} cy={y} r={r + 5} c="purple" />
      <Circle cx={x} cy={y} r={r} c="glass" />
      {children}
      <ellipse cx={x - r * 0.45} cy={y - r * 0.5} rx={r * 0.28} ry={r * 0.14} fill="#fff" opacity={0.7} transform={`rotate(-35 ${x - r * 0.45} ${y - r * 0.5})`} />
    </g>
  );
}

function starPath(x: number, y: number, r: number) {
  return (
    Array.from({ length: 10 }, (_, i) => {
      const a = ((-90 + i * 36) * Math.PI) / 180, rr = i % 2 ? r * 0.48 : r;
      return `${i ? "L" : "M"}${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`;
    }).join(" ") + " Z"
  );
}

/** A water drop shape, tip at the top. */
function dropPath(x: number, y: number, s = 1) {
  return `M${x} ${y - 14 * s} C${x + 12 * s} ${y} ${x + 12 * s} ${y + 11 * s} ${x} ${y + 11 * s} C${x - 12 * s} ${y + 11 * s} ${x - 12 * s} ${y} ${x} ${y - 14 * s} Z`;
}

/** A paint tin: grey body, a colour band, wet paint on top. */
function Pot({ x, y, c }: { x: number; y: number; c: Tone }) {
  return (
    <g>
      <Box x={x - 13} y={y} w={26} h={32} r={6} c="grey" />
      <Box x={x - 13} y={y + 11} w={26} h={12} r={2} c={c} />
      <Oval cx={x} cy={y + 1} rx={13} ry={5} c={c} />
    </g>
  );
}

/** A big chunky letter or number. */
function Big({ x, y, text, size, fill = "#fff" }: { x: number; y: number; text: string; size: number; fill?: string }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={800} fontFamily="inherit" fill={fill} textAnchor="middle" dominantBaseline="central">
      {text}
    </text>
  );
}

/** A round number chip. */
function Chip({ x, y, r, c, text, ink }: { x: number; y: number; r: number; c: Tone; text: string; ink?: boolean }) {
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c={c} />
      <Big x={x} y={y + 1} text={text} size={r * 1.4} fill={ink ? INK : "#fff"} />
    </g>
  );
}

/** A see-through jar. */
function Jar({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g>
      <Box x={x} y={y} w={w} h={h} r={8} c="glass" />
      {children}
      <Box x={x - 3} y={y - 7} w={w + 6} h={10} r={4} c="grey" />
      <rect x={x + 5} y={y + 7} width={4} height={h - 20} rx={2} fill="#fff" opacity={0.8} />
    </g>
  );
}

/** A simple bear. Used for the bear and for its dark shadow. */
function Bear({ x, y, c, face = true }: { x: number; y: number; c: Tone; face?: boolean }) {
  return (
    <g>
      <Circle cx={x - 14} cy={y - 14} r={8} c={c} />
      <Circle cx={x + 14} cy={y - 14} r={8} c={c} />
      <Circle cx={x} cy={y} r={19} c={c} />
      {face && (
        <g>
          <Oval cx={x} cy={y + 7} rx={8} ry={6} c="tan" />
          <Eyes x={x} y={y - 3} gap={13} s={0.7} />
          <ellipse cx={x} cy={y + 5} rx={2.6} ry={2} fill={INK} />
        </g>
      )}
    </g>
  );
}

/* ---------- the icons ---------- */

export const ICONS: Record<string, FC> = {
  // Colour Match: a red apple drops into the red paint pot.
  "colour-match": () => (
    <g>
      <P id="apple" x={33} y={4} s={0.34} />
      <Arrow x={50} y={38} len={14} a={90} c="red" />
      <Pot x={20} y={58} c="blue" />
      <Pot x={50} y={58} c="red" />
      <Pot x={80} y={58} c="yellow" />
    </g>
  ),

  // Colour by Number: two number chips and a fish. The "1" part is coloured in.
  "colour-by-number": () => (
    <g>
      <Chip x={20} y={19} r={11} c="orange" text="1" />
      <Chip x={45} y={19} r={11} c="grey" text="2" ink />
      <Part d="M64 62 C74 48 86 40 94 42 C91 54 91 70 94 82 C86 84 74 76 64 62 Z" c="grey" />
      <Big x={84} y={63} text="2" size={18} fill={INK} />
      <Part d="M6 62 C16 36 54 32 72 62 C54 92 16 88 6 62 Z" c="orange" />
      <ellipse cx={20} cy={57} rx={3.4} ry={4.4} fill={INK} />
      <Big x={44} y={63} text="1" size={30} />
    </g>
  ),

  // Colour Hunt: a blue colour card, and a magnifier finds a blue ball.
  "colour-hunt": () => (
    <g>
      <Box x={60} y={6} w={34} h={34} r={9} c="grey" />
      <Circle cx={77} cy={23} r={11} c="blue" />
      <path d={starPath(80, 64, 10)} fill={PAL.yellow[0]} />
      <Mag x={36} y={48} r={24}>
        <Circle cx={36} cy={48} r={14} c="blue" />
        <Shine x={31} y={42} r={4} />
      </Mag>
    </g>
  ),

  // How Many Sides?: a big triangle with dots on its corners, and a 3.
  "how-many-sides": () => (
    <g>
      <Part d="M44 16 Q50 6 56 16 L88 76 Q93 86 82 86 H18 Q7 86 12 76 Z" c="teal" />
      <Big x={50} y={62} text="3" size={34} />
      <Circle cx={50} cy={11} r={6} c="yellow" />
      <Circle cx={89} cy={84} r={6} c="yellow" />
      <Circle cx={11} cy={84} r={6} c="yellow" />
    </g>
  ),

  // Mix the Colours: a blue drop and a yellow drop fall into a bowl of green.
  "mix-colours": () => (
    <g>
      <Part d={dropPath(22, 24)} c="blue" />
      <Part d={dropPath(78, 24)} c="yellow" />
      <Big x={50} y={26} text="+" size={30} fill={INK} />
      <Part d="M10 56 H90 C90 76 72 90 50 90 C28 90 10 76 10 56 Z" c="pink" />
      <Oval cx={50} cy={57} rx={40} ry={8} c="green" />
      <Shine x={22} y={70} r={5} />
    </g>
  ),

  // Shape Builder: a house. The red roof flies onto the pale roof space.
  "shape-builder": () => (
    <g>
      <path d="M8 52 L32 26 L56 52 Z" fill={PAL.red[1]} opacity={0.45} />
      <Box x={12} y={50} w={40} h={40} r={5} c="blue" />
      <Box x={26} y={66} w={13} h={24} r={4} c="yellow" />
      <Box x={70} y={66} w={9} h={24} r={4} c="brown" />
      <Circle cx={74.5} cy={60} r={15} c="green" />
      <Part d="M70 6 Q73 3 76 6 L94 30 Q96 34 92 34 H54 Q50 34 52 30 Z" c="red" t="rotate(-10 73 22)" />
      <g stroke={PAL.red[2]} strokeWidth={3.5} strokeLinecap="round" opacity={0.6}>
        <path d="M44 22 H52 M46 31 H52" />
      </g>
    </g>
  ),

  // Shadow Match: a bear, and an arrow to its dark shadow.
  "shadow-match": () => (
    <g>
      <Bear x={30} y={34} c="brown" />
      <Bear x={70} y={70} c="black" face={false} />
      <Arrow x={56} y={26} len={22} a={60} c="orange" />
    </g>
  ),

  // Shape Match: a yellow star drops into the pale star space.
  "shape-match": () => (
    <g>
      <path d={starPath(32, 64, 26)} fill={PAL.grey[0]} opacity={0.6} />
      <circle cx={78} cy={78} r={13} fill={PAL.grey[0]} opacity={0.6} />
      <Part d={starPath(70, 28, 21)} c="yellow" />
      <Arrow x={52} y={36} len={16} a={140} c="orange" />
    </g>
  ),

  // Shape Hunt: a triangle card, and a magnifier finds a pizza slice.
  "shape-hunt": () => (
    <g>
      <Box x={6} y={6} w={34} h={34} r={9} c="grey" />
      <Part d="M21 15 Q23 12 25 15 L32 29 Q33 32 30 32 H16 Q13 32 14 29 Z" c="purple" />
      <Mag x={58} y={54} r={25}>
        <P id="pizza" x={38} y={34} s={0.4} />
      </Mag>
    </g>
  ),

  // Whose Coat?: a tiger goes to its striped coat.
  "whose-coat": () => (
    <g>
      <Box x={44} y={40} w={48} h={50} r={12} c="orange" />
      <g stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round">
        {[56, 68, 80].map((x) => (
          <path key={x} d={`M${x} 46 q5 10 0 20 q-5 10 0 18`} />
        ))}
      </g>
      <P id="tiger" x={0} y={2} s={0.54} />
      <Arrow x={22} y={58} len={18} a={45} c="navy" />
    </g>
  ),

  // Animal Homes: a puppy goes to its kennel.
  "animal-homes": () => (
    <g>
      <Box x={48} y={48} w={42} h={40} r={4} c="red" />
      <Part d="M42 50 L66 24 Q69 21 72 24 L96 50 Z" c="brown" />
      <path d="M60 88 V72 a9 9 0 0 1 18 0 V88Z" fill={INK} />
      <P id="dog" x={0} y={38} s={0.52} />
      <Arrow x={20} y={22} len={20} a={15} c="navy" />
    </g>
  ),

  // Body Parts: a child, and a label tag joined to the hand.
  "body-parts": () => (
    <g>
      <P id="boy" x={-10} y={8} s={0.9} />
      <Box x={64} y={10} w={30} h={22} r={6} c="yellow" />
      <rect x={70} y={17} width={18} height={3.5} rx={1.75} fill="#fff" />
      <rect x={70} y={23} width={12} height={3.5} rx={1.75} fill="#fff" />
      <path d="M79 34 Q80 56 66 68" fill="none" stroke={PAL.yellow[2]} strokeWidth={4.5} strokeLinecap="round" />
      <circle cx={64} cy={70} r={5} fill={PAL.yellow[2]} />
    </g>
  ),

  // Feelings: a big happy face and a small sad face.
  "feelings": () => (
    <g>
      <P id="happy" x={2} y={4} s={0.6} />
      <P id="sad" x={46} y={44} s={0.5} />
    </g>
  ),

  // Day or Night?: a circle split in two. Sun on the day side, moon and stars on the night side.
  "day-night": () => (
    <g>
      <Part d="M50 8 A42 42 0 0 0 50 92 Z" c="blue" />
      <Part d="M50 8 A42 42 0 0 1 50 92 Z" c="navy" />
      {Array.from({ length: 8 }, (_, i) => (
        <Box key={i} x={27} y={30} w={6} h={9} r={3} c="orange" t={`rotate(${i * 45} 30 50)`} />
      ))}
      <Circle cx={30} cy={50} r={10} c="yellow" />
      <Part d="M70 34 A16 16 0 1 0 82 62 A13 13 0 0 1 70 34 Z" c="yellow" />
      <path d={starPath(78, 26, 5)} fill={PAL.yellow[1]} />
      <path d={starPath(82, 74, 4.5)} fill={PAL.yellow[1]} />
    </g>
  ),

  // Five Senses: a bell rings, and its sound goes to the ear card, not the eye card.
  "five-senses": () => (
    <g>
      <P id="bell" x={30} y={2} s={0.38} />
      <g stroke={PAL.orange[2]} strokeWidth={3.5} fill="none" strokeLinecap="round">
        <path d="M74 14 q4 6 0 12 M81 10 q7 10 0 20" />
      </g>
      <Box x={8} y={52} w={38} h={38} r={9} c="blue" />
      <P id="eye" x={10} y={54} s={0.34} />
      <Box x={54} y={52} w={38} h={38} r={9} c="pink" />
      <P id="ear" x={56} y={54} s={0.34} />
      <Arrow x={66} y={32} len={16} a={80} c="navy" />
      <Tick x={88} y={86} r={8} />
    </g>
  ),

  // Four Seasons: four tiles. A flower, a sun, an autumn leaf, a snowflake.
  "four-seasons": () => (
    <g>
      <Box x={8} y={8} w={40} h={40} r={9} c="lime" />
      <Box x={52} y={8} w={40} h={40} r={9} c="blue" />
      <Box x={8} y={52} w={40} h={40} r={9} c="tan" />
      <Box x={52} y={52} w={40} h={40} r={9} c="glass" />
      <P id="flower" x={12} y={11} s={0.33} />
      <P id="sun" x={56} y={12} s={0.33} />
      <P id="maple-leaf" x={12} y={56} s={0.33} />
      <P id="snow" x={56} y={56} s={0.33} />
    </g>
  ),

  // Good Choice?: a big thumbs up in green, a small thumbs down in red.
  "good-choice": () => (
    <g>
      <Circle cx={38} cy={40} r={31} c="green" />
      <P id="thumb" x={10} y={12} s={0.56} />
      <Circle cx={77} cy={77} r={16} c="red" />
      <g transform="rotate(180 77 77)">
        <P id="thumb" x={63} y={63} s={0.28} />
      </g>
    </g>
  ),

  // First, Next, Last: three cards in order. Seed, sprout, flower. Numbered 1, 2, 3.
  "first-next-last": () => (
    <g>
      {[6, 36, 66].map((x, i) => (
        <g key={x}>
          <Box x={x} y={34} w={28} h={56} r={7} c="glass" />
          <Chip x={x + 14} y={18} r={11} c={(["orange", "purple", "teal"] as Tone[])[i]} text={String(i + 1)} />
        </g>
      ))}
      <P id="seed" x={6} y={52} s={0.28} />
      <P id="seedling" x={36} y={52} s={0.28} />
      <P id="flower" x={65} y={46} s={0.3} />
    </g>
  ),

  // Fruit or Veg?: a carrot drops into a basket of fruit.
  "fruit-veg": () => (
    <g>
      <P id="basket" x={0} y={16} s={0.8} />
      <g transform="rotate(25 74 26)">
        <P id="carrot" x={50} y={0} s={0.5} />
      </g>
    </g>
  ),

  // Land, Sea or Air: sky with a bird, sea with a boat, grass with a car.
  "land-sea-air": () => (
    <g>
      <Box x={6} y={6} w={88} h={88} r={12} c="glass" />
      <Part d="M6 40 H94 V66 H6 Z" c="blue" />
      <Part d="M6 66 H94 V82 Q94 94 82 94 H18 Q6 94 6 82 Z" c="lime" />
      <P id="bird" x={12} y={6} s={0.32} />
      <P id="boat" x={54} y={28} s={0.36} />
      <P id="car" x={10} y={60} s={0.36} />
    </g>
  ),

  // Who Does This Job?: a wooden spoon goes to the chef.
  "job-match": () => (
    <g>
      <P id="chef" x={-4} y={10} s={0.74} />
      <Box x={75} y={34} w={8} h={42} r={4} c="brown" />
      <Oval cx={79} cy={24} rx={10} ry={14} c="tan" />
      <Arrow x={70} y={84} len={16} a={190} c="navy" />
    </g>
  ),

  // Science Sort: two see-through jars. A plant in one. An ice cube drops in the other.
  "science-sort": () => (
    <g>
      <Jar x={8} y={48} w={38} h={42}>
        <P id="plant" x={9} y={50} s={0.36} />
      </Jar>
      <Jar x={54} y={48} w={38} h={42}>
        <Box x={56} y={72} w={34} h={16} r={6} c="blue" />
      </Jar>
      <Box x={61} y={8} w={24} h={24} r={6} c="glass" t="rotate(12 73 20)" />
      <rect x={66} y={13} width={8} height={3.5} rx={1.75} fill="#fff" transform="rotate(12 73 20)" />
      <Part d={dropPath(73, 40, 0.4)} c="blue" />
    </g>
  ),

  // Planet Line-up: the Sun on the left, then planets in a row, tapped 1, 2, 3.
  "planet-line": () => (
    <g>
      <Box x={6} y={10} w={88} h={80} r={12} c="navy" />
      <Part d="M6 24 A24 24 0 0 1 6 72 Z" c="yellow" />
      <Circle cx={36} cy={46} r={7} c="red" />
      <Circle cx={56} cy={46} r={10} c="blue" />
      <path d="M50 42 q5 -4 9 1 q-3 6 -9 2Z" fill={PAL.green[0]} />
      <ellipse cx={80} cy={46} rx={13} ry={4} fill="none" stroke={PAL.orange[0]} strokeWidth={3} />
      <Circle cx={80} cy={46} r={7.5} c="tan" />
      <Chip x={36} y={74} r={8} c="white" text="1" ink />
      <Chip x={56} y={74} r={8} c="white" text="2" ink />
      <Chip x={80} y={74} r={8} c="white" text="3" ink />
      <path d={starPath(50, 22, 4)} fill={PAL.yellow[1]} />
      <path d={starPath(80, 22, 4)} fill={PAL.yellow[1]} />
    </g>
  ),

  // Sink or Float: a tub of water. The duck floats on top. A stone sinks to the bottom.
  "sink-float": () => (
    <g>
      <Box x={8} y={36} w={84} h={56} r={12} c="glass" />
      <Part d="M8 54 q7 -5 14 0 t14 0 t14 0 t14 0 t14 0 t14 0 V80 Q92 92 80 92 H20 Q8 92 8 80 Z" c="blue" />
      <Oval cx={72} cy={82} rx={12} ry={7} c="grey" />
      <Arrow x={72} y={58} len={14} a={90} c="navy" />
      <P id="duck" x={8} y={6} s={0.5} />
    </g>
  ),

  // Weather Watch: a rain cloud, and the umbrella gets a tick.
  "weather-watch": () => (
    <g>
      <P id="rain" x={2} y={6} s={0.56} />
      <P id="umbrella" x={44} y={40} s={0.52} />
      <Tick x={84} y={84} r={10} />
    </g>
  ),

  // Tidy Up Time: an open toy box with a ball inside, and a block going in.
  "tidy-up": () => (
    <g>
      <Part d="M14 54 L20 38 Q21 36 24 36 H74 Q77 36 77 38 L78 54 Z" c="orange" />
      <Circle cx={34} cy={48} r={12} c="blue" />
      <Shine x={30} y={43} r={4} />
      <Box x={10} y={54} w={72} h={36} r={8} c="purple" />
      <path d={starPath(46, 72, 10)} fill={PAL.yellow[0]} />
      <Box x={64} y={6} w={24} h={24} r={5} c="green" t="rotate(15 76 18)" />
      <Big x={76} y={19} text="A" size={16} />
      <g stroke={PAL.grey[0]} strokeWidth={3.5} strokeLinecap="round">
        <path d="M50 12 H58 M48 22 H56" />
      </g>
    </g>
  ),
};
