import type { FC } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../soft3d/kit";
import { SOFT3D } from "../soft3d";

/** Draw a picture from the Smooth 3D set. Its top-left is at (x, y). s is the size (1 = 100 x 100). */
const P = ({ id, x, y, s }: { id: string; x: number; y: number; s: number }) => {
  const D = SOFT3D[id];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <D />
    </g>
  );
};

/** Big chunky text, centred on (x, y). */
function T({ x, y, t, size, fill = "#fff" }: { x: number; y: number; t: string; size: number; fill?: string }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={800} fontFamily="inherit" fill={fill} textAnchor="middle" dominantBaseline="central">
      {t}
    </text>
  );
}

/** A soft tile with a white number on it. */
function Tile({ x, y, w, h, c, t, size, r = 7 }: { x: number; y: number; w: number; h: number; c: Tone; t: string; size: number; r?: number }) {
  return (
    <g>
      <Box x={x} y={y} w={w} h={h} r={r} c={c} />
      <T x={x + w / 2} y={y + h / 2 + 1} t={t} size={size} />
    </g>
  );
}

/** A green ball with a thick white tick. */
function Tick({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c="green" />
      <path
        d={`M${x - r * 0.45} ${y + r * 0.02} L${x - r * 0.1} ${y + r * 0.38} L${x + r * 0.48} ${y - r * 0.32}`}
        fill="none" stroke="#fff" strokeWidth={r * 0.34} strokeLinecap="round" strokeLinejoin="round"
      />
    </g>
  );
}

/** A thick soft arrow along a path. The head is drawn by `head`. */
function Arrow({ d, head, c = PAL.grey[2], w = 4.5 }: { d: string; head: string; c?: string; w?: number }) {
  return <path d={`${d} ${head}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
}

/** A pointing finger. The tip is at (x, y). It points up. */
function Finger({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Box x={x - 8} y={y + 13} w={23} h={21} r={9} c="skin" />
      <Box x={x - 5.5} y={y} w={11} h={26} r={5.5} c="skin" />
      <ellipse cx={x} cy={y + 4} rx={3} ry={2.4} fill={PAL.skin[1]} />
    </g>
  );
}

/** A shiny ball. */
function Ball({ x, y, r, c }: { x: number; y: number; r: number; c: Tone }) {
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c={c} />
      <Shine x={x - r * 0.35} y={y - r * 0.38} r={r * 0.35} />
    </g>
  );
}

/** A point on a circle. a is degrees from 12 o'clock. */
const pt = (cx: number, cy: number, r: number, a: number) => {
  const t = (a * Math.PI) / 180;
  return [cx + r * Math.sin(t), cy - r * Math.cos(t)] as const;
};

/** A clock face. h = hour (0..12), m = minutes. Red hour hand, blue minute hand. */
function Clock({ x, y, r, rim, h, m }: { x: number; y: number; r: number; rim: Tone; h: number; m: number }) {
  const [hx, hy] = pt(x, y, r * 0.42, (h % 12) * 30 + m * 0.5);
  const [mx, my] = pt(x, y, r * 0.64, m * 6);
  const w = Math.max(3.5, r * 0.13);
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c={rim} />
      <Circle cx={x} cy={y} r={r * 0.76} c="white" />
      {[0, 90, 180, 270].map((a) => {
        const [tx, ty] = pt(x, y, r * 0.6, a);
        return <circle key={a} cx={tx} cy={ty} r={r * 0.07} fill={INK} />;
      })}
      <path d={`M${x} ${y} L${mx} ${my}`} stroke={PAL.navy[0]} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${x} ${y} L${hx} ${hy}`} stroke={PAL.red[2]} strokeWidth={w * 1.2} strokeLinecap="round" />
      <circle cx={x} cy={y} r={w * 0.8} fill={INK} />
    </g>
  );
}

/** A small round friend with two eyes. */
function Buddy({ x, y, r, c }: { x: number; y: number; r: number; c: Tone }) {
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c={c} />
      <Eyes x={x} y={y - r * 0.1} gap={r * 0.75} s={r / 13} />
    </g>
  );
}

/** A small house with a number on it. If n is missing, the door waits empty. */
function House({ x, body, roof, n }: { x: number; body: Tone; roof: Tone; n?: string }) {
  return (
    <g>
      <Box x={x + 1} y={42} w={26} h={44} r={4} c={body} />
      <Part d={`M${x - 3} 46 Q${x - 3} 42 ${x} 39 L${x + 12} 24 Q${x + 14} 22 ${x + 16} 24 L${x + 28} 39 Q${x + 31} 42 ${x + 31} 46 Z`} c={roof} />
      {n ? (
        <T x={x + 14} y={64} t={n} size={24} />
      ) : (
        <rect x={x + 6} y={54} width={16} height={22} rx={4} fill="#fff" opacity={0.85} />
      )}
    </g>
  );
}

/** A tray to hold things. */
const Tray = ({ x, y, w, h, c = "glass" }: { x: number; y: number; w: number; h: number; c?: Tone }) => <Box x={x} y={y} w={w} h={h} r={9} c={c} />;

export const ICONS: Record<string, FC> = {
  // Count each kind: stars and fish mixed. Two stars are ticked.
  "count-each": () => (
    <g>
      <P id="star" x={4} y={6} s={0.42} />
      <P id="star" x={52} y={50} s={0.42} />
      <P id="star" x={6} y={52} s={0.42} />
      <P id="fish" x={50} y={10} s={0.42} />
      <P id="fish" x={30} y={34} s={0.36} />
      <Tick x={38} y={14} r={8} />
      <Tick x={40} y={60} r={8} />
    </g>
  ),

  // Hungry crocodile: its open mouth goes for the big 8. A small 3 waits on top.
  crocodile: () => (
    <g>
      <P id="crocodile" x={16} y={6} s={0.86} />
      <Circle cx={21} cy={53} r={15} c="yellow" />
      <T x={21} y={54} t="8" size={22} fill={INK} />
      <Tile x={6} y={72} w={20} h={20} r={6} c="grey" t="3" size={15} />
    </g>
  ),

  // Count and Tap: three apples on a tray, and the number 3 with a tick.
  "count-tap": () => (
    <g>
      <Tray x={6} y={14} w={60} h={72} c="glass" />
      <P id="apple" x={8} y={18} s={0.3} />
      <P id="apple" x={36} y={18} s={0.3} />
      <P id="apple" x={22} y={50} s={0.3} />
      <Tile x={66} y={44} w={28} h={34} c="yellow" t="3" size={28} />
      <Tick x={80} y={28} r={10} />
    </g>
  ),

  // Domino: 3 dots on one side, 2 dots and one empty spot to fill. Target 6 on top.
  "domino-dots": () => (
    <g>
      <Tile x={38} y={6} w={24} h={26} r={7} c="orange" t="6" size={20} />
      <Box x={6} y={38} w={88} h={50} r={12} c="white" />
      <rect x={48} y={44} width={4} height={38} rx={2} fill={PAL.grey[2]} />
      <g fill={INK}>
        {[[18, 50], [28, 63], [38, 76], [62, 50], [72, 63]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={5.5} />
        ))}
      </g>
      <circle cx={82} cy={76} r={5.5} fill={PAL.grey[0]} />
    </g>
  ),

  // Enough? Three rabbits on top, three carrots below. One carrot for each rabbit.
  enough: () => (
    <g>
      <Box x={6} y={6} w={88} h={42} r={12} c="lime" />
      <Box x={6} y={52} w={88} h={40} r={12} c="glass" />
      {[22, 50, 78].map((x) => (
        <g key={x}>
          <P id="rabbit" x={x - 17} y={8} s={0.36} />
          <P id="carrot" x={x - 18} y={53} s={0.36} />
        </g>
      ))}
    </g>
  ),

  // More or Less: 2 balls on one side, 4 on the other. Green arrow up on more, red down on less.
  "more-less": () => (
    <g>
      <Tray x={6} y={38} w={40} h={52} />
      <Tray x={54} y={38} w={40} h={52} />
      <Ball x={26} y={53} r={8} c="purple" />
      <Ball x={26} y={75} r={8} c="purple" />
      {[[65, 53], [83, 53], [65, 75], [83, 75]].map(([x, y], i) => (
        <Ball key={i} x={x} y={y} r={8} c="purple" />
      ))}
      <Part d="M74 6 L88 22 Q89 25 86 25 L80 25 L80 31 Q80 33 78 33 L70 33 Q68 33 68 31 L68 25 L62 25 Q59 25 60 22 Z" c="green" />
      <Part d="M26 33 L12 17 Q11 14 14 14 L20 14 L20 8 Q20 6 22 6 L30 6 Q32 6 32 8 L32 14 L38 14 Q41 14 40 17 Z" c="red" />
    </g>
  ),

  // Number neighbours: three houses 4, ?, 6. The middle door waits for a number.
  neighbours: () => (
    <g>
      <Box x={6} y={82} w={88} h={8} r={4} c="lime" />
      <House x={7} body="yellow" roof="red" n="4" />
      <House x={36} body="purple" roof="navy" />
      <House x={65} body="teal" roof="orange" n="6" />
    </g>
  ),

  // Missing numbers: 1 2 _ 4 on a track. The 3 tile drops into the gap.
  "missing-numbers": () => (
    <g>
      {["1", "2", "", "4"].map((t, i) => {
        const x = 7 + i * 22;
        return t ? (
          <Tile key={i} x={x} y={60} w={20} h={28} r={6} c="blue" t={t} size={20} />
        ) : (
          <rect key={i} x={x} y={60} width={20} height={28} rx={6} fill={PAL.grey[1]} />
        );
      })}
      <Tile x={39} y={8} w={26} h={32} r={7} c="yellow" t="3" size={26} />
      <Arrow d="M52 44 V52" head="M47 48 L52 54 L57 48" />
      <Finger x={76} y={20} />
    </g>
  ),

  // Number hunt: a magnifier finds a 7 among other numbers.
  "number-hunt": () => (
    <g>
      <T x={80} y={18} t="2" size={24} fill={PAL.grey[2]} />
      <T x={16} y={82} t="5" size={24} fill={PAL.grey[2]} />
      <T x={84} y={50} t="1" size={24} fill={PAL.grey[2]} />
      <T x={44} y={86} t="4" size={24} fill={PAL.grey[2]} />
      <Box x={58} y={52} w={14} h={40} r={7} c="brown" t="rotate(-45 65 72)" />
      <Circle cx={40} cy={40} r={30} c="orange" />
      <Circle cx={40} cy={40} r={23} c="glass" />
      <Shine x={30} y={28} r={6} />
      <T x={40} y={42} t="7" size={34} fill={PAL.navy[2]} />
    </g>
  ),

  // Number path: a dinosaur hops on stones 1, 2, 3 to get home.
  "number-path": () => (
    <g>
      <P id="house" x={60} y={2} s={0.38} />
      <Oval cx={60} cy={84} rx={12} ry={8} c="grey" />
      <Oval cx={74} cy={66} rx={12} ry={8} c="grey" />
      <Oval cx={84} cy={48} rx={11} ry={8} c="yellow" />
      <T x={60} y={85} t="1" size={14} fill={INK} />
      <T x={74} y={67} t="2" size={14} fill={INK} />
      <T x={84} y={49} t="3" size={14} fill={INK} />
      <P id="dinosaur" x={0} y={36} s={0.58} />
    </g>
  ),

  // Number cards: drag the 3 card to the mat with three dots.
  "number-cards": () => (
    <g>
      <Box x={6} y={58} w={40} h={32} r={9} c="green" />
      <Box x={54} y={58} w={40} h={32} r={9} c="pink" />
      <g fill="#fff">
        {[[16, 66], [26, 74], [36, 82], [66, 74], [82, 74]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={4.5} />
        ))}
      </g>
      <Tile x={36} y={6} w={28} h={36} r={7} c="blue" t="3" size={28} />
      <Arrow d="M34 28 Q22 32 24 48" head="M19 44 L24 51 L29 44" />
      <Finger x={60} y={28} />
    </g>
  ),

  // Number names: the number 6 joined to its name "six".
  "number-names": () => (
    <g>
      <Tile x={6} y={8} w={42} h={50} r={10} c="purple" t="6" size={40} />
      <Box x={40} y={60} w={54} h={30} r={9} c="yellow" />
      <T x={67} y={75} t="six" size={22} fill={INK} />
      <Arrow d="M54 24 Q76 22 74 48" head="M69 44 L74 51 L79 44" />
    </g>
  ),

  // Rocket countdown: a rocket and tiles 3, 2, 1.
  "rocket-countdown": () => (
    <g>
      <P id="rocket" x={-8} y={4} s={0.9} />
      {([["3", "yellow"], ["2", "orange"], ["1", "green"]] as const).map(([t, c], i) => (
        <Tile key={t} x={68} y={8 + i * 29} w={26} h={26} r={7} c={c} t={t} size={20} />
      ))}
    </g>
  ),

  // Trace a number: a big 2. The first part is traced in teal. A finger traces it.
  "trace-number": () => (
    <g>
      <path d="M28 34 C28 12 72 12 70 34 C68 52 44 64 28 82 L74 82" fill="none" stroke={PAL.grey[1]} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28 34 C28 12 72 12 70 34 C69 43 66 47 62 51" fill="none" stroke={PAL.teal[0]} strokeWidth={14} strokeLinecap="round" />
      <Circle cx={28} cy={34} r={8} c="green" />
      <Finger x={62} y={52} />
    </g>
  ),

  // Ten frames: a 2 x 5 frame with 7 dots, and the number 7.
  "ten-frames": () => (
    <g>
      <Box x={6} y={8} w={88} h={48} r={8} c="navy" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={10 + (i % 5) * 16.8} y={i < 5 ? 12 : 33} width={14} height={19} rx={3} fill="#fff" />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <Circle key={i} cx={17 + (i % 5) * 16.8} cy={i < 5 ? 21.5 : 42.5} r={6} c="red" />
      ))}
      <Tile x={35} y={62} w={30} h={30} r={8} c="yellow" t="7" size={24} />
    </g>
  ),

  // Add and take away: two balls and one more sliding in, with + and - tiles.
  "add-take": () => (
    <g>
      <Tray x={6} y={12} w={56} h={76} />
      <Ball x={22} y={34} r={11} c="red" />
      <Ball x={46} y={34} r={11} c="red" />
      <Ball x={44} y={66} r={11} c="red" />
      <path d="M13 60 h10 M10 67 h12 M14 74 h8" stroke={PAL.grey[0]} strokeWidth={3.5} strokeLinecap="round" />
      <Tile x={68} y={12} w={26} h={32} r={7} c="orange" t="+" size={30} />
      <Tile x={68} y={56} w={26} h={32} r={7} c="blue" t="−" size={30} />
    </g>
  ),

  // Clock match: two clocks show the same time, with a tick.
  "clock-match": () => (
    <g>
      <Clock x={28} y={38} r={23} rim="teal" h={3} m={0} />
      <Clock x={72} y={38} r={23} rim="purple" h={3} m={0} />
      <Tick x={50} y={78} r={14} />
    </g>
  ),

  // Days and months: a calendar. Days done in order are green. Tap the next one.
  "days-months": () => (
    <g>
      <Box x={8} y={14} w={84} h={76} r={10} c="white" />
      <Part d="M8 34 V24 Q8 14 18 14 H82 Q92 14 92 24 V34 Z" c="red" />
      <Box x={26} y={7} w={7} h={15} r={3.5} c="grey" />
      <Box x={67} y={7} w={7} h={15} r={3.5} c="grey" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 14 + (i % 3) * 25, y = 40 + Math.floor(i / 3) * 16;
        const c: Tone = i < 4 ? "green" : i === 4 ? "yellow" : "grey";
        return <Box key={i} x={x} y={y} w={22} h={12} r={4} c={c} />;
      })}
      <Finger x={50} y={54} />
    </g>
  ),

  // How long? A pencil above a ruler. Its ends line up with the marks. It is 6 long.
  "how-long": () => (
    <g>
      <Box x={6} y={60} w={88} h={26} r={5} c="yellow" />
      <g fill={PAL.yellow[2]}>
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={12 + i * 8} y={60} width={2.5} height={i % 2 ? 7 : 12} rx={1.2} />
        ))}
      </g>
      <rect x={11} y={50} width={4} height={10} rx={2} fill={PAL.grey[2]} />
      <rect x={59} y={50} width={4} height={10} rx={2} fill={PAL.grey[2]} />
      <Box x={9} y={36} w={10} h={14} r={4} c="pink" />
      <Box x={17} y={36} w={6} h={14} r={1} c="grey" />
      <Box x={22} y={36} w={30} h={14} r={1} c="orange" />
      <Part d="M51 36 L63 43 L51 50 Z" c="tan" />
      <path d="M59 41 L63 43 L59 45 Z" fill={INK} />
      <Tile x={66} y={6} w={28} h={28} r={7} c="green" t="6" size={22} />
    </g>
  ),

  // Heavy or light: a see-saw tips down under a big heavy box. A small ball goes up.
  "heavy-light": () => (
    <g>
      <Part d="M50 64 Q52 64 53 66 L66 86 Q67 89 64 89 L36 89 Q33 89 34 86 L47 66 Q48 64 50 64 Z" c="grey" />
      <g transform="rotate(-15 50 64)">
        <Box x={6} y={58} w={88} h={9} r={4.5} c="brown" />
        <Box x={12} y={22} w={36} h={36} r={7} c="navy" />
        <Eyes x={30} y={38} gap={14} s={1} />
        <Ball x={78} y={50} r={8} c="pink" />
      </g>
    </g>
  ),

  // Make 10: 7 and 3 join to make 10.
  "make-ten": () => (
    <g>
      <Tile x={6} y={8} w={32} h={36} r={8} c="green" t="7" size={28} />
      <T x={50} y={27} t="+" size={28} fill={INK} />
      <Tile x={62} y={8} w={32} h={36} r={8} c="pink" t="3" size={28} />
      <Arrow d="M24 48 L38 58" head="" />
      <Arrow d="M76 48 L62 58" head="" />
      <Circle cx={50} cy={72} r={20} c="yellow" />
      <T x={50} y={73} t="10" size={24} fill={INK} />
    </g>
  ),

  // Picture graph: bars made of boxes, one bar for each kind of thing.
  "picture-graph": () => (
    <g>
      <rect x={6} y={8} width={4} height={72} rx={2} fill={PAL.grey[2]} />
      <rect x={6} y={76} width={88} height={4} rx={2} fill={PAL.grey[2]} />
      {([
        { x: 15, n: 4, c: "red" },
        { x: 42, n: 2, c: "blue" },
        { x: 69, n: 3, c: "yellow" },
      ] as const).map(({ x, n, c }) =>
        Array.from({ length: n }, (_, i) => <Box key={`${x}-${i}`} x={x} y={60 - i * 16} w={22} h={14} r={4} c={c} />),
      )}
      <Circle cx={26} cy={88} r={5} c="red" />
      <Part d="M53 82 L59 93 L47 93 Z" c="blue" />
      <Box x={75} y={83} w={10} h={10} r={2} c="yellow" />
    </g>
  ),

  // Set the clock: a finger drags the minute hand round.
  "set-clock": () => (
    <g>
      <Clock x={44} y={54} r={36} rim="orange" h={9} m={10} />
      <Arrow d="M56 10 A44 44 0 0 1 86 30" head="M79 31 L87 32 L88 24" />
      <Finger x={67} y={44} />
    </g>
  ),

  // Small to big: three friends in a row, from small to big, with an arrow.
  "size-order": () => (
    <g>
      <Box x={6} y={84} w={88} h={6} r={3} c="grey" />
      <Buddy x={16} y={75} r={9} c="green" />
      <Buddy x={39} y={70} r={14} c="teal" />
      <Buddy x={72} y={62} r={22} c="blue" />
      <Arrow d="M12 52 Q28 24 54 20" head="M48 14 L55 20 L48 26" />
    </g>
  ),

  // Size words: a full glass and an empty glass. The full one gets a tick.
  "size-words": () => (
    <g>
      <Part d="M8 28 L50 28 L43 92 L15 92 Z" c="grey" />
      <Part d="M12 28 L46 28 L40 88 L18 88 Z" c="glass" />
      <Part d="M13.6 44 L44.4 44 L40 88 L18 88 Z" c="blue" />
      <Part d="M54 28 L96 28 L89 92 L61 92 Z" c="grey" />
      <Part d="M58 28 L92 28 L86 88 L64 88 Z" c="glass" />
      <Tick x={29} y={16} r={10} />
    </g>
  ),

  // Take away tap: tap balls to cross them out, then count what is left.
  "take-tap": () => (
    <g>
      {[[20, 26], [50, 26], [80, 26], [35, 58], [65, 58]].map(([x, y], i) => (
        <Ball key={i} x={x} y={y} r={13} c="purple" />
      ))}
      {[[20, 26], [50, 26]].map(([x, y], i) => (
        <path key={i} d={`M${x - 12} ${y - 12} L${x + 12} ${y + 12} M${x + 12} ${y - 12} L${x - 12} ${y + 12}`} stroke={PAL.red[2]} strokeWidth={6} strokeLinecap="round" />
      ))}
      <Finger x={80} y={40} />
    </g>
  ),
};
