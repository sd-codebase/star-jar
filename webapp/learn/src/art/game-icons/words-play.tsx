import type { FC } from "react";
import { Box, Circle, INK, PAL, Part, Shine, type Tone } from "../soft3d/kit";
import { SOFT3D } from "../soft3d";

/** Draw a Smooth 3D picture from the app at scale s, its top-left at (x, y). */
const P = ({ id, x, y, s }: { id: string; x: number; y: number; s: number }) => {
  const D = SOFT3D[id];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <D />
    </g>
  );
};

/** Big chunky letters, centred on (x, y). */
function T({ x, y, text, size, fill = "#fff" }: { x: number; y: number; text: string; size: number; fill?: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={800} fontFamily="inherit" fill={fill}>
      {text}
    </text>
  );
}

/** A soft tile with a letter or word on it. */
function Tile({ x, y, w, h, c, text, size, ink, r = 6, t }: { x: number; y: number; w: number; h: number; c: Tone; text?: string; size?: number; ink?: boolean; r?: number; t?: string }) {
  return (
    <g transform={t}>
      <Box x={x} y={y} w={w} h={h} r={r} c={c} />
      {text && <T x={x + w / 2} y={y + h / 2 + 1} text={text} size={size ?? h * 0.7} fill={ink ? INK : "#fff"} />}
    </g>
  );
}

/** A green ball with a thick white tick. */
function Tick({ x, y, r = 10 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c="green" />
      <path d={`M${x - r * 0.45} ${y + r * 0.02} L${x - r * 0.1} ${y + r * 0.38} L${x + r * 0.48} ${y - r * 0.34}`} fill="none" stroke="#fff" strokeWidth={r * 0.36} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** A chunky arrow. It points right from (x, y) before turning by `a` degrees. */
function Arrow({ x, y, a = 0, s = 1, c = "purple" }: { x: number; y: number; a?: number; s?: number; c?: Tone }) {
  return <Part d="M0 -4.5 Q-2 -4.5 -2 0 Q-2 4.5 0 4.5 H12 V10 Q12 12 14 11 L25 1.5 Q26.5 0 25 -1.5 L14 -11 Q12 -12 12 -10 V-4.5 Z" c={c} t={`translate(${x} ${y}) rotate(${a}) scale(${s})`} />;
}

export const ICONS: Record<string, FC> = {
  // Mixed-up Words: jumbled letter tiles at the top. One goes into the first slot below.
  "mixed-up-words": () => (
    <g>
      <Tile x={10} y={8} w={30} h={30} c="orange" text="t" size={24} t="rotate(-14 25 23)" />
      <Tile x={60} y={10} w={30} h={30} c="pink" text="a" size={24} t="rotate(12 75 25)" />
      <Arrow x={46} y={38} a={125} s={0.7} c="purple" />
      <Tile x={7} y={58} w={26} h={32} c="yellow" text="c" size={24} ink />
      <Box x={37} y={58} w={26} h={32} c="grey" />
      <Box x={67} y={58} w={26} h={32} c="grey" />
    </g>
  ),

  // My Family: mum, baby and dad standing together, with a heart.
  "my-family": () => (
    <g>
      <P id="mum" x={-4} y={16} s={0.6} />
      <P id="dad" x={42} y={12} s={0.64} />
      <P id="baby" x={30} y={52} s={0.4} />
      <P id="heart" x={38} y={4} s={0.24} />
    </g>
  ),

  // Opposites: a hot sun card and a cold snow card, with a two-way arrow.
  "opposites": () => (
    <g>
      <Box x={7} y={8} w={41} h={58} r={8} c="orange" />
      <P id="sun" x={8} y={17} s={0.4} />
      <Box x={52} y={8} w={41} h={58} r={8} c="blue" />
      <P id="snow" x={53} y={17} s={0.4} />
      <Part d="M14 82 L28 71 Q30 70 30 72 V77 H70 V72 Q70 70 72 71 L86 82 L72 93 Q70 94 70 92 V87 H30 V92 Q30 94 28 93 Z" c="purple" />
    </g>
  ),

  // Picture Crossword: a cat clue card and crossing boxes. "c a _" is being filled.
  "picture-crossword": () => (
    <g>
      <Box x={6} y={8} w={38} h={38} r={8} c="teal" />
      <P id="cat" x={7} y={8} s={0.37} />
      {[12, 32, 72].map((y) => (
        <Box key={y} x={52} y={y} w={18} h={18} r={4} c="blue" />
      ))}
      <Tile x={32} y={52} w={18} h={18} r={4} c="blue" text="c" size={15} />
      <Tile x={52} y={52} w={18} h={18} r={4} c="blue" text="a" size={15} />
      <Box x={72} y={52} w={18} h={18} r={4} c="yellow" />
      <P id="star" x={72} y={8} s={0.24} />
    </g>
  ),

  // Rhyme Time: a cat wearing a hat. Cat and hat both end in "at".
  "rhyme-time": () => (
    <g>
      <P id="cat" x={0} y={28} s={0.66} />
      <P id="hat" x={14} y={4} s={0.42} />
      <Tile x={64} y={62} w={30} h={28} c="purple" text="at" size={19} />
    </g>
  ),

  // Sight Words: a sun picture, and the right word tile under it gets a tick.
  "sight-words": () => (
    <g>
      <Box x={24} y={6} w={52} h={44} r={8} c="blue" />
      <P id="sun" x={31} y={9} s={0.38} />
      <Tile x={6} y={60} w={41} h={28} c="purple" text="cat" size={17} />
      <Tile x={53} y={60} w={41} h={28} c="green" text="sun" size={17} />
      <Tick x={87} y={58} r={9} />
    </g>
  ),

  // Story Order: three story boxes in order 1, 2, 3: an egg, a cracked egg, a chick.
  "story-order": () => (
    <g>
      {[7, 37, 67].map((x) => (
        <Box key={x} x={x} y={8} w={26} h={52} r={6} c="teal" />
      ))}
      <P id="egg" x={4} y={18} s={0.32} />
      <P id="hatching-chick" x={34} y={18} s={0.32} />
      <P id="chick" x={64} y={18} s={0.32} />
      {(
        [
          [20, "red", "1"],
          [50, "blue", "2"],
          [80, "green", "3"],
        ] as const
      ).map(([x, c, t]) => (
        <g key={t}>
          <Circle cx={x} cy={78} r={11} c={c} />
          <T x={x} y={79} text={t} size={15} />
        </g>
      ))}
    </g>
  ),

  // Theme Word Search: a letter grid about fruit. The word "fig" is found. A fruit badge shows the theme.
  "theme-search": () => (
    <g>
      <Box x={7} y={28} w={68} h={64} r={8} c="navy" />
      <Box x={12} y={50} w={58} h={20} r={10} c="yellow" />
      <g fill="#fff" opacity={0.75}>
        {[23, 41, 59].map((x) => [39, 81].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={3} />))}
      </g>
      <T x={23} y={60} text="f" size={17} fill={INK} />
      <T x={41} y={60} text="i" size={17} fill={INK} />
      <T x={59} y={60} text="g" size={17} fill={INK} />
      <Circle cx={78} cy={22} r={16} c="lime" />
      <P id="strawberry" x={65} y={9} s={0.26} />
    </g>
  ),

  // Who Says That?: a cow, and a sound bubble. Tap who makes the sound.
  "who-says": () => (
    <g>
      <P id="cow" x={-2} y={24} s={0.72} />
      <Part d="M62 6 H88 Q94 6 94 12 V34 Q94 40 88 40 H76 L64 49 L66 40 H62 Q56 40 56 34 V12 Q56 6 62 6 Z" c="orange" />
      <path d="M66 17 Q70 23 66 29 M73 13 Q79 23 73 33 M80 10 Q88 23 80 36" fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" />
    </g>
  ),

  // Word Bingo: a bingo card of words. Three in a row are covered with counters.
  "word-bingo": () => (
    <g>
      <Box x={7} y={12} w={84} h={80} r={10} c="purple" />
      {[0, 1, 2].map((i) =>
        [0, 1, 2].map((j) => (
          <g key={`${i}${j}`}>
            <Box x={13 + 25.5 * i} y={18 + 24.5 * j} w={21} h={20} r={4} c="white" />
            <rect x={17 + 25.5 * i} y={26 + 24.5 * j} width={13} height={4} rx={2} fill={PAL.grey[2]} />
          </g>
        )),
      )}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Circle cx={23.5 + 25.5 * i} cy={28 + 24.5 * i} r={9} c="red" />
          <Shine x={20.5 + 25.5 * i} y={24.5 + 24.5 * i} r={3.5} />
        </g>
      ))}
      <P id="star" x={72} y={0} s={0.24} />
    </g>
  ),

  // Who Said It?: a speech bubble, and three story friends (a pig, a wolf, a hen). Which one said it?
  "who-said": () => (
    <g>
      <Part d="M18 6 H82 Q88 6 88 12 V32 Q88 38 82 38 H58 L48 47 L49 38 H18 Q12 38 12 32 V12 Q12 6 18 6 Z" c="blue" />
      <g fill="#fff">
        <rect x={20} y={13} width={34} height={6} rx={3} />
        <rect x={59} y={13} width={21} height={6} rx={3} />
        <rect x={20} y={25} width={22} height={6} rx={3} />
        <rect x={47} y={25} width={27} height={6} rx={3} />
      </g>
      <P id="pig" x={-3} y={47} s={0.42} />
      <P id="wolf" x={29} y={47} s={0.42} />
      <P id="hen" x={61} y={47} s={0.42} />
    </g>
  ),

  // Word Pairs: memory cards. A pig picture and the word "pig" are a match.
  "word-pairs": () => (
    <g>
      <g transform="rotate(-14 21 28)">
        <Box x={8} y={10} w={26} h={36} r={6} c="navy" />
        <P id="star" x={11} y={18} s={0.2} />
      </g>
      <g transform="rotate(-6 35 61)">
        <Box x={18} y={36} w={34} h={50} r={7} c="yellow" />
        <P id="pig" x={19} y={45} s={0.32} />
      </g>
      <Tile x={55} y={36} w={34} h={50} r={7} c="teal" text="pig" size={16} t="rotate(7 72 61)" />
      <Tick x={76} y={20} r={11} />
    </g>
  ),

  // Word Families: the "at" house. A hat picture goes into its family house.
  "word-families": () => (
    <g>
      <Box x={15} y={46} w={48} h={44} r={4} c="tan" />
      <Part d="M11 52 Q4 52 9 46 L34 17 Q39 12 44 17 L69 46 Q74 52 67 52 Z" c="red" />
      <T x={39} y={38} text="at" size={17} />
      <Box x={30} y={64} w={18} h={26} r={4} c="blue" />
      <circle cx={44} cy={78} r={1.8} fill={INK} />
      <P id="hat" x={62} y={18} s={0.34} />
      <Arrow x={80} y={58} a={145} s={0.6} c="purple" />
      <P id="star" x={72} y={68} s={0.22} />
    </g>
  ),

  // Word Search: a letter grid. The word "sun" is found across the slope. A magnifier looks for more.
  "word-search": () => (
    <g>
      <Box x={6} y={6} w={70} h={70} r={10} c="tan" />
      <Box x={4} y={26} w={60} h={16} r={8} c="pink" t="rotate(45 34 34)" />
      <g fill={PAL.tan[2]}>
        {[0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => (i === j && i < 3 ? null : <circle key={`${i}${j}`} cx={18 + 16 * i} cy={18 + 16 * j} r={3} />)))}
      </g>
      <T x={18} y={18} text="s" size={15} />
      <T x={34} y={34} text="u" size={15} />
      <T x={50} y={50} text="n" size={15} />
      <Box x={74} y={81} w={22} h={8} r={4} c="brown" t="rotate(45 85 85)" />
      <Circle cx={68} cy={68} r={16} c="grey" />
      <Circle cx={68} cy={68} r={11.5} c="glass" />
      <Shine x={64} y={63} r={4} />
    </g>
  ),

  // Board Race: a winding path of spots to a flag, a ladybird counter and a die.
  "board-race": () => (
    <g>
      <Box x={6} y={6} w={88} h={88} r={12} c="lime" />
      <path d="M14 84 H70 Q82 84 82 72 Q82 58 68 58 H32 Q20 58 20 46 Q20 30 42 30" fill="none" stroke={PAL.tan[1]} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
      {(
        [
          [14, 84, "red"], [30, 84, "yellow"], [46, 84, "blue"], [62, 84, "green"], [79, 78, "pink"],
          [79, 63, "orange"], [64, 58, "yellow"], [48, 58, "red"], [32, 58, "blue"], [20, 46, "green"], [27, 32, "pink"], [42, 30, "orange"],
        ] as const
      ).map(([x, y, c], i) => (
        <Circle key={i} cx={x} cy={y} r={6.5} c={c} />
      ))}
      <Box x={48} y={8} w={4} h={26} r={2} c="grey" />
      <Part d="M51 9 L68 15 Q70 16 68 17 L51 23 Z" c="red" />
      <P id="ladybug" x={27} y={58} s={0.36} />
      <P id="dice" x={62} y={10} s={0.32} />
    </g>
  ),

  // Dress Up: a child, and a T-shirt being dragged onto them.
  "dress-up": () => (
    <g>
      <P id="girl" x={-10} y={6} s={0.86} />
      <P id="shirt" x={50} y={2} s={0.5} />
      <Arrow x={90} y={70} a={180} s={0.8} c="purple" />
    </g>
  ),

  // Full House: a number ticket with one number marked, and a called ball.
  "full-house": () => (
    <g>
      <Box x={6} y={36} w={74} h={54} r={8} c="orange" />
      {(
        [
          [11, 42, "3"], [34, 42, "15"], [57, 42, "27"],
          [11, 65, "9"], [34, 65, "40"], [57, 65, "61"],
        ] as const
      ).map(([x, y, t]) => (
        <Tile key={t} x={x} y={y} w={19} h={19} r={4} c={t === "9" ? "green" : "white"} text={t} size={t.length > 1 ? 11 : 14} ink={t !== "9"} />
      ))}
      <Circle cx={76} cy={24} r={17} c="red" />
      <circle cx={76} cy={24} r={10} fill="#fff" />
      <T x={76} y={25} text="9" size={15} fill={INK} />
      <Shine x={68} y={14} r={4} />
    </g>
  ),

  // Snakes and Ladders: a board with a ladder going up, a smiling snake and a die.
  "snakes-ladders": () => (
    <g>
      <Box x={6} y={6} w={78} h={78} r={8} c="tan" />
      {[0, 1, 2, 3].map((i) =>
        [0, 1, 2, 3].map((j) => ((i + j) % 2 ? <rect key={`${i}${j}`} x={8 + 18.5 * i} y={8 + 18.5 * j} width={18.5} height={18.5} rx={3} fill={PAL.lime[0]} opacity={0.75} /> : null)),
      )}
      <g transform="rotate(32 34 48)">
        <Box x={24} y={16} w={5} h={64} r={2.5} c="brown" />
        <Box x={39} y={16} w={5} h={64} r={2.5} c="brown" />
        <g fill={PAL.brown[1]}>
          {[24, 37, 50, 63].map((y) => (
            <rect key={y} x={29} y={y} width={10} height={4} rx={2} />
          ))}
        </g>
      </g>
      <P id="snake" x={36} y={4} s={0.54} />
      <P id="dice" x={62} y={62} s={0.34} />
    </g>
  ),
};
