import { useId } from "react";
import { Art, Butterfly, Cloud, GROUND, Heart, Land, Move, Place, Shadow, Sun } from "./kit";
import "./duck.css";

/**
 * Pictures for "The Ugly Duckling".
 * Every bird stands (or swims) on (0, 0) and faces right. Use <Place flip> to face left.
 */

// ---------------- Colours ----------------

const YEL = "#ffd84a";
const YEL_DARK = "#d9a400";
const YEL_WING = "#ffc52e";
const BEAK = "#ff9a2e";
const BEAK_LINE = "#d9711a";
const EYE = "#2f2a33";
const BLUSH = "#ff8fab";

const GREY = "#a7afb9";
const GREY_DARK = "#5f6873";
const GREY_WING = "#8d96a1";

const MUM = "#d6a066";
const MUM_LIGHT = "#f0d2a0";
const MUM_WING = "#b97f45";
const MUM_LINE = "#8a5a2c";

const SWAN = "#fdfeff";
const SWAN_WING = "#eaf1f8";
const SWAN_LINE = "#9fb3c8";

// ---------------- Small parts ----------------

/** An eye that blinks, with a white shine. */
function Eye({ x, y, r = 3 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <Move move="a-blink">
        <ellipse cx={x} cy={y} rx={r * 0.85} ry={r} fill={EYE} />
      </Move>
      <circle cx={x + r * 0.35} cy={y - r * 0.4} r={r * 0.35} fill="#fff" />
    </g>
  );
}

/** A water ring around a swimming bird. */
function WaterLine({ w }: { w: number }) {
  return (
    <g>
      <ellipse cx="0" cy="0" rx={w} ry={w * 0.14} fill="#3d8fc4" opacity="0.25" />
      <path d={`M${-w} 0 q${w * 0.25} -6 ${w * 0.5} 0 t${w * 0.5} 0 t${w * 0.5} 0 t${w * 0.5} 0`} stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

/** A ring that spreads out on the water. */
export function Ripple({ x, y, w = 60, delay = 0 }: { x: number; y: number; w?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="duck-ripple" delay={delay}>
        <ellipse cx="0" cy="0" rx={w} ry={w * 0.18} fill="none" stroke="#fff" strokeWidth="3" />
      </Move>
    </g>
  );
}

/** A little star that twinkles. */
export function Sparkle({ x, y, s = 1, delay = 0, color = "#fff6a8" }: { x: number; y: number; s?: number; delay?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="duck-twinkle" delay={delay}>
        <path d="M0 -16 Q3 -3 16 0 Q3 3 0 16 Q-3 3 -16 0 Q-3 -3 0 -16 Z" fill={color} stroke="#f2b705" strokeWidth="1.5" strokeLinejoin="round" />
      </Move>
    </g>
  );
}

// ---------------- The birds ----------------

/** A small yellow duckling. `mean` gives a cross face and an open beak. */
function Duckling({ swim, mean }: { swim?: boolean; mean?: boolean }) {
  return (
    <g>
      {!swim && (
        <g fill={BEAK} stroke={BEAK_LINE} strokeWidth="2">
          <ellipse cx="-8" cy="-2" rx="8" ry="3.5" />
          <ellipse cx="9" cy="-2" rx="8" ry="3.5" />
        </g>
      )}
      <path d="M-18 -24 q-12 -4 -12 -16 q8 4 16 8 z" fill={YEL} stroke={YEL_DARK} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="0" cy="-20" rx="22" ry="17" fill={YEL} stroke={YEL_DARK} strokeWidth="2.5" />
      <ellipse cx="-4" cy="-29" rx="9" ry="4" fill="#fff" opacity="0.5" />
      <path d="M-13 -22 q11 -9 21 -1 q-9 10 -21 1 z" fill={YEL_WING} stroke={YEL_DARK} strokeWidth="2" strokeLinejoin="round" />
      <Move move="a-nod">
        <circle cx="14" cy="-44" r="14" fill={YEL} stroke={YEL_DARK} strokeWidth="2.5" />
        <path d="M9 -57 q1 -8 8 -7 M14 -57 q4 -6 9 -3" stroke={YEL_DARK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {mean ? (
          <g fill={BEAK} stroke={BEAK_LINE} strokeWidth="2" strokeLinejoin="round">
            <path d="M25 -48 l14 -3 l-2 5 z" />
            <path d="M25 -43 l13 4 l-13 1 z" />
          </g>
        ) : (
          <path d="M25 -47 q11 -3 13 2 q-4 5 -13 2 z" fill={BEAK} stroke={BEAK_LINE} strokeWidth="2" strokeLinejoin="round" />
        )}
        <Eye x={18} y={-48} r={3} />
        {mean && <path d="M13 -55 l10 4" stroke={EYE} strokeWidth="2.5" strokeLinecap="round" />}
        <circle cx="12" cy="-40" r="3.5" fill={BLUSH} opacity="0.5" />
      </Move>
      {swim && <WaterLine w={30} />}
    </g>
  );
}

/** The big, fluffy grey duckling. `sad` gives sad brows. `tear` adds a dropping tear. */
function GreyDuckling({ swim, sad = true, tear }: { swim?: boolean; sad?: boolean; tear?: boolean }) {
  // Fluffy body: circles with a line, then the same circles again on top without a line.
  const puffs: [number, number, number][] = [
    [-26, -30, 17],
    [-10, -42, 19],
    [12, -40, 19],
    [26, -26, 16],
    [2, -20, 21],
    [-22, -16, 15],
  ];
  return (
    <g>
      {!swim && (
        <g fill="#d99a5a" stroke="#9c6430" strokeWidth="2">
          <ellipse cx="-12" cy="-3" rx="11" ry="4.5" />
          <ellipse cx="13" cy="-3" rx="11" ry="4.5" />
        </g>
      )}
      <path d="M-34 -34 q-16 -2 -18 -18 q6 2 8 -2 q6 8 16 10 z" fill={GREY} stroke={GREY_DARK} strokeWidth="2.5" strokeLinejoin="round" />
      {puffs.map(([x, y, r], i) => (
        <circle key={`o${i}`} cx={x} cy={y} r={r} fill={GREY} stroke={GREY_DARK} strokeWidth="2.5" />
      ))}
      {puffs.map(([x, y, r], i) => (
        <circle key={`i${i}`} cx={x} cy={y} r={r - 1.4} fill={GREY} />
      ))}
      <ellipse cx="-8" cy="-48" rx="12" ry="5" fill="#fff" opacity="0.35" />
      {/* A drooping wing */}
      <path d="M-20 -32 q16 -10 30 0 q-4 16 -26 16 q-10 -6 -4 -16 z" fill={GREY_WING} stroke={GREY_DARK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-12 -20 l-3 6 M-4 -19 l-2 6" stroke={GREY_DARK} strokeWidth="2" strokeLinecap="round" />
      {/* Head hangs low and forward when sad */}
      <g transform={sad ? "translate(32 -58) rotate(14)" : "translate(30 -66)"}>
        <Move move="a-nod">
          <circle cx="0" cy="0" r="20" fill={GREY} stroke={GREY_DARK} strokeWidth="2.5" />
          <path d="M-8 -18 l-2 -10 l6 6 l2 -10 l5 9 l5 -7 l0 10" fill={GREY} stroke={GREY_DARK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M17 -4 q14 0 17 6 q-8 6 -17 1 z" fill="#c98a4b" stroke="#8f5a28" strokeWidth="2" strokeLinejoin="round" />
          <Eye x={8} y={-5} r={4} />
          {sad ? (
            <path d="M1 -13 q6 -4 13 -2" stroke={GREY_DARK} strokeWidth="2.5" fill="none" strokeLinecap="round" transform="rotate(16 8 -13)" />
          ) : (
            <path d="M2 -14 q6 -5 12 0" stroke={GREY_DARK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          )}
          <circle cx="4" cy="6" r="4" fill={BLUSH} opacity="0.35" />
          {tear && (
            <Move move="a-drip">
              <path d="M10 2 q-4 7 0 10 q4 -3 0 -10 z" fill="#7cc8ff" />
            </Move>
          )}
        </Move>
      </g>
      {swim && <WaterLine w={44} />}
    </g>
  );
}

/** The mother duck, soft brown. */
function MotherDuck({ sit }: { sit?: boolean }) {
  return (
    <g>
      {!sit && (
        <g>
          <rect x="-15" y="-16" width="6" height="14" rx="3" fill={BEAK} />
          <rect x="10" y="-16" width="6" height="14" rx="3" fill={BEAK} />
          <g fill={BEAK} stroke={BEAK_LINE} strokeWidth="2">
            <ellipse cx="-12" cy="-3" rx="13" ry="5" />
            <ellipse cx="16" cy="-3" rx="13" ry="5" />
          </g>
        </g>
      )}
      <path d="M-44 -46 q-20 -8 -18 -28 q12 10 26 12 z" fill={MUM} stroke={MUM_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="30" cy="-62" rx="14" ry="22" fill={MUM} stroke={MUM_LINE} strokeWidth="2.5" />
      <ellipse cx="0" cy="-42" rx="50" ry="30" fill={MUM} stroke={MUM_LINE} strokeWidth="2.5" />
      <ellipse cx="24" cy="-38" rx="20" ry="18" fill={MUM_LIGHT} />
      <ellipse cx="-10" cy="-60" rx="18" ry="6" fill="#fff" opacity="0.35" />
      <path d="M-34 -48 q30 -20 52 0 q-24 20 -52 0 z" fill={MUM_WING} stroke={MUM_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-24 -46 q10 4 20 2 M-18 -40 q10 3 18 0" stroke={MUM_LINE} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Move move="a-nod">
        <circle cx="36" cy="-86" r="22" fill={MUM} stroke={MUM_LINE} strokeWidth="2.5" />
        <path d="M54 -91 q20 -3 24 4 q-4 8 -24 5 z" fill={BEAK} stroke={BEAK_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M56 -86 q10 1 20 0" stroke={BEAK_LINE} strokeWidth="1.5" fill="none" />
        <path d="M28 -94 q10 -6 22 -2" stroke={MUM_LINE} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
        <Eye x={42} y={-92} r={3.6} />
        <circle cx="38" cy="-80" r="5" fill={BLUSH} opacity="0.45" />
      </Move>
    </g>
  );
}

/** A white swan, swimming. `down` bends the head down to look into the water. */
export function Swan({ down, proud }: { down?: boolean; proud?: boolean }) {
  const neck = down ? "M40 -38 C70 -66 44 -104 66 -110" : "M40 -38 C62 -64 30 -94 46 -118";
  const head = down ? "translate(70 -108) rotate(32)" : "translate(50 -122)";
  return (
    <g>
      <path d="M-46 -30 Q-80 -50 -80 -72 Q-58 -52 -36 -48 z" fill={SWAN} stroke={SWAN_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d={neck} stroke={SWAN_LINE} strokeWidth="20" fill="none" strokeLinecap="round" />
      <path d={neck} stroke={SWAN} strokeWidth="15" fill="none" strokeLinecap="round" />
      <ellipse cx="0" cy="-22" rx="62" ry="26" fill={SWAN} stroke={SWAN_LINE} strokeWidth="2.5" />
      <path d="M-48 -26 Q-16 -76 38 -40 Q6 -16 -48 -26 Z" fill={SWAN_WING} stroke={SWAN_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-30 -32 q20 -10 40 -6 M-24 -40 q16 -8 30 -4" stroke={SWAN_LINE} strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="18" cy="-12" rx="22" ry="6" fill="#fff" opacity="0.8" />
      <g transform={head}>
        <Move move="a-nod">
          <ellipse cx="0" cy="0" rx="15" ry="12" fill={SWAN} stroke={SWAN_LINE} strokeWidth="2.5" />
          <path d="M9 -6 L34 2 L9 8 Z" fill="#ff8c3a" stroke="#c9601c" strokeWidth="2" strokeLinejoin="round" />
          <path d="M6 -8 q6 1 6 8 q-1 7 -6 8 q-4 -8 0 -16 z" fill="#2f2a33" />
          <Eye x={1} y={-3} r={2.8} />
          <circle cx="-3" cy="5" r="3.5" fill={BLUSH} opacity={proud ? 0.55 : 0.3} />
        </Move>
      </g>
      <WaterLine w={66} />
    </g>
  );
}

// ---------------- Nest and eggs ----------------

function Egg({ big, cracked }: { big?: boolean; cracked?: boolean }) {
  const rx = big ? 24 : 15;
  const ry = big ? 31 : 19;
  return (
    <g>
      <ellipse cx="0" cy={-ry} rx={rx} ry={ry} fill={big ? "#e4e9ef" : "#fff6df"} stroke={big ? "#9aa6b4" : "#d6c193"} strokeWidth="2.5" />
      <ellipse cx={-rx * 0.35} cy={-ry * 1.45} rx={rx * 0.28} ry={ry * 0.22} fill="#fff" opacity="0.8" />
      {big && (
        <g fill="#b6c0cc">
          <circle cx="8" cy="-40" r="3" />
          <circle cx="-10" cy="-24" r="2.5" />
          <circle cx="12" cy="-18" r="2" />
        </g>
      )}
      {cracked && <path d={`M${-rx + 3} ${-ry} l7 -6 l6 7 l7 -8 l6 7 l6 -6`} stroke="#5f6873" strokeWidth="2.5" fill="none" strokeLinejoin="round" strokeLinecap="round" />}
    </g>
  );
}

/** The bottom half of a broken egg shell. */
function Shell({ big }: { big?: boolean }) {
  const k = big ? 1.5 : 1;
  return (
    <g transform={`scale(${k})`}>
      <path d="M-15 -16 l5 -6 l5 6 l5 -7 l5 7 l5 -6 l5 6 q0 16 -15 16 q-15 0 -15 -16 z" fill={big ? "#e4e9ef" : "#fff6df"} stroke={big ? "#9aa6b4" : "#d6c193"} strokeWidth="2.2" strokeLinejoin="round" />
    </g>
  );
}

/** A round nest of twigs. Things inside go at y = -22. */
function Nest() {
  return (
    <g>
      <Shadow w={96} />
      <ellipse cx="0" cy="-22" rx="74" ry="13" fill="#6b4520" />
      <path d="M-92 -24 Q-90 4 0 4 Q90 4 92 -24 Q60 -12 0 -12 Q-60 -12 -92 -24 Z" fill="#b0793e" stroke="#7a4c22" strokeWidth="3" strokeLinejoin="round" />
      <g stroke="#7a4c22" strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d="M-80 -16 q30 10 60 6 M-10 -6 q40 4 80 -8 M-70 -4 q40 6 70 2 M10 0 q30 0 60 -10" />
        <path d="M-96 -26 l-10 -6 M92 -24 l12 -8 M-60 -2 l-8 8 M50 0 l8 8" />
      </g>
      <g stroke="#d9a466" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M-60 -10 q20 4 34 2 M20 -6 q22 0 40 -6" />
      </g>
    </g>
  );
}

// ---------------- Plants ----------------

/** A clump of reeds with brown tops. `winter` makes them dry with snow caps. */
export function Reeds({ x, y, s = 1, winter, delay = 0 }: { x: number; y: number; s?: number; winter?: boolean; delay?: number }) {
  const stem = winter ? "#b39a6a" : "#4f9d3a";
  const leaf = winter ? "#c9b07c" : "#6cc04f";
  const stalks: [number, number, number][] = [
    [-24, -96, -6],
    [-8, -126, -2],
    [8, -112, 4],
    [24, -86, 8],
  ];
  return (
    <Place x={x} y={y} s={s}>
      <Move move="a-sway-slow" delay={delay}>
        {stalks.map(([sx, h, lean], i) => (
          <g key={i}>
            <path d={`M${sx} 0 Q${sx + lean} ${h / 2} ${sx + lean * 2} ${h}`} stroke={stem} strokeWidth="4" fill="none" strokeLinecap="round" />
            <rect x={sx + lean * 2 - 6} y={h - 2} width="12" height="30" rx="6" fill="#8b5a2b" stroke="#5a3312" strokeWidth="2" />
            {winter && <ellipse cx={sx + lean * 2} cy={h - 1} rx="8" ry="5" fill="#fff" />}
          </g>
        ))}
        <path d="M-30 0 Q-44 -40 -52 -70 Q-30 -40 -18 0 Z" fill={leaf} />
        <path d="M30 0 Q46 -36 58 -60 Q34 -34 18 0 Z" fill={leaf} />
        <path d="M-6 0 Q-14 -50 -2 -84 Q4 -40 6 0 Z" fill={leaf} />
      </Move>
    </Place>
  );
}

export function LilyPad({ x, y, s = 1, flower }: { x: number; y: number; s?: number; flower?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 L29 -2.8 A30 11 0 1 0 29 2.8 Z" fill="#5cae45" stroke="#3f7f2e" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-18 -2 q10 -3 18 2" stroke="#86d066" strokeWidth="2" fill="none" />
      {flower && (
        <g transform="translate(-6 -6)">
          {[-40, -15, 15, 40].map((r) => (
            <ellipse key={r} cx="0" cy="-9" rx="5" ry="10" fill="#ffb3cf" stroke="#e0709a" strokeWidth="1.5" transform={`rotate(${r} 0 0)`} />
          ))}
          <circle cx="0" cy="-4" r="4" fill="#ffd23f" />
        </g>
      )}
    </g>
  );
}

function SmallTree({ x, y, s = 1, color = "#6cc04f", dots }: { x: number; y: number; s?: number; color?: string; dots?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-5" y="-30" width="10" height="30" rx="4" fill="#8b5a2b" />
      <circle cx="0" cy="-48" r="26" fill={color} />
      <circle cx="-16" cy="-36" r="16" fill={color} />
      <circle cx="16" cy="-36" r="16" fill={color} />
      {dots && [[-10, -54], [8, -60], [14, -40], [-16, -38], [2, -44]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r="4" fill={dots} />)}
    </g>
  );
}

// ---------------- Backdrops ----------------

/** A small pond on the farm grass, at the right. */
function FarmPond() {
  return (
    <g>
      <ellipse cx="690" cy="352" rx="140" ry="40" fill="#4fa3d9" stroke="#3a86b8" strokeWidth="3" />
      <ellipse cx="690" cy="346" rx="118" ry="28" fill="#7cc4ef" />
      <path d="M620 344 q14 -5 28 0 M700 356 q14 -5 28 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
      <LilyPad x={740} y={350} s={0.7} flower />
      <Reeds x={570} y={350} s={0.6} />
      <Reeds x={790} y={346} s={0.7} delay={-1.5} />
    </g>
  );
}

type Mood = "grey" | "spring" | "sunny";

/** A big pond that fills the picture. Water starts at about y = 235. */
function Pond({ mood }: { mood: Mood }) {
  const id = useId().replace(/:/g, "");
  const grey = mood === "grey";
  const sky = grey ? ["#9fb0c2", "#dbe3ec"] : ["#8fd3ff", "#e6f6ff"];
  const water = grey ? ["#7f9fb8", "#55788f"] : ["#7cc8f2", "#3d8fc4"];
  const hill = grey ? ["#9cb39a", "#86a284"] : ["#b8e39a", "#a3d982"];
  return (
    <g>
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="1" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id={`water${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={water[0]} />
          <stop offset="1" stopColor={water[1]} />
        </linearGradient>
      </defs>
      <rect width="800" height="400" fill={`url(#sky${id})`} />
      {!grey && <Sun x={690} y={78} />}
      {!grey && <Cloud x={300} y={70} s={0.9} />}
      {!grey && <Cloud x={520} y={46} s={0.6} delay={-5} />}
      <path d="M0 214 Q140 150 300 200 T560 190 T800 200 V260 H0 Z" fill={hill[0]} />
      <path d="M0 232 Q180 196 360 226 T800 222 V260 H0 Z" fill={hill[1]} />
      {mood === "spring" ? (
        <>
          <SmallTree x={70} y={232} s={0.9} color="#ffc2dc" dots="#ff8fb8" />
          <SmallTree x={150} y={226} s={0.7} color="#6cc04f" />
          <SmallTree x={600} y={222} s={0.8} color="#ffc2dc" dots="#ff8fb8" />
          <SmallTree x={680} y={228} s={0.65} color="#6cc04f" />
        </>
      ) : (
        <>
          <SmallTree x={90} y={232} s={0.8} color={grey ? "#6f8f6c" : "#6cc04f"} />
          <SmallTree x={640} y={226} s={0.7} color={grey ? "#7b9a78" : "#5cae45"} />
        </>
      )}
      {/* The water */}
      <path d="M0 240 Q200 226 400 234 T800 236 V400 H0 Z" fill={`url(#water${id})`} />
      <path d="M0 240 Q200 226 400 234 T800 236" stroke={grey ? "#c3d0dc" : "#d6f0ff"} strokeWidth="5" fill="none" />
      <g stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity={grey ? 0.45 : 0.7}>
        <Move move="duck-waves">
          <path d="M90 270 q15 -6 30 0 M300 258 q15 -6 30 0 M520 274 q15 -6 30 0 M700 262 q15 -6 30 0" />
        </Move>
        <Move move="duck-waves" delay={-2.5}>
          <path d="M180 352 q18 -7 36 0 M440 384 q18 -7 36 0 M620 340 q18 -7 36 0" />
        </Move>
      </g>
      <LilyPad x={110} y={372} s={1.1} flower={!grey} />
      <LilyPad x={640} y={384} s={0.9} />
      <LilyPad x={560} y={300} s={0.6} flower={mood === "spring"} />
      <Reeds x={40} y={320} s={0.95} />
      <Reeds x={772} y={314} s={1.05} delay={-2} />
    </g>
  );
}

/** A grey cloud with rain falling from it. */
function RainCloud({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g stroke="#6fa8d6" strokeWidth="4" strokeLinecap="round">
        {[-50, -25, 0, 25, 50].map((dx, i) => (
          <g key={dx} transform={`translate(${dx} 24)`}>
            <Move move="duck-rain" delay={i * 0.18}>
              <path d="M0 0 l-4 14" />
            </Move>
          </g>
        ))}
      </g>
      <g fill="#8e9aa8">
        <circle cx="-40" cy="6" r="22" />
        <circle cx="0" cy="-8" r="30" />
        <circle cx="40" cy="6" r="22" />
        <rect x="-62" y="6" width="124" height="22" rx="11" />
      </g>
      <circle cx="-8" cy="-18" r="10" fill="#fff" opacity="0.2" />
    </g>
  );
}

/** Snow falling over the whole picture. */
function Snowfall() {
  const flakes = Array.from({ length: 26 }, (_, i) => ({
    x: 20 + ((i * 131) % 780),
    y: -10 + ((i * 97) % 260),
    r: 3 + (i % 3) * 1.5,
    d: -((i * 0.83) % 4),
  }));
  return (
    <g fill="#fff">
      {flakes.map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y})`}>
          <Move move="duck-snow" delay={f.d}>
            <circle r={f.r} />
          </Move>
        </g>
      ))}
    </g>
  );
}

/** A bare winter tree with snow on its branches. */
function BareTree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g stroke="#7a5634" strokeLinecap="round" fill="none">
        <path d="M0 0 V-120" strokeWidth="14" />
        <path d="M0 -60 L-40 -100 M0 -84 L36 -124 M0 -110 L-22 -146 M-24 -84 L-50 -88 M20 -106 L46 -104" strokeWidth="7" />
      </g>
      <g fill="#fff">
        <ellipse cx="-40" cy="-102" rx="10" ry="4" />
        <ellipse cx="36" cy="-126" rx="10" ry="4" />
        <ellipse cx="-22" cy="-148" rx="8" ry="3.5" />
        <ellipse cx="0" cy="-122" rx="9" ry="4" />
      </g>
    </g>
  );
}

// ---------------- The scenes ----------------

/** 1. Mother duck by her nest. Yellow ducklings hatch. One big egg is still shut. */
function Hatch() {
  return (
    <Art label="A mother duck watches her yellow ducklings hatch, and one big egg wobbles">
      <Land sun />
      <FarmPond />
      <Place x={160} s={1.05}>
        <Shadow w={56} />
        <Move move="a-breathe">
          <MotherDuck />
        </Move>
      </Place>
      <Place x={370} y={352} s={1.1}>
        <Nest />
        <g transform="translate(-44 -22) scale(0.7)">
          <Move move="a-hop" delay={0.3}>
            <Duckling />
          </Move>
        </g>
        <g transform="translate(-46 -10)">
          <Shell />
        </g>
        <g transform="translate(46 -14)">
          <Shell />
        </g>
        <g transform="translate(2 -14)">
          <Move move="duck-crack">
            <Egg big cracked />
          </Move>
        </g>
      </Place>
      {/* "Crack!" lines around the big egg */}
      <Sparkle x={330} y={232} s={0.8} />
      <Sparkle x={420} y={226} s={0.7} delay={0.7} />
      <g transform="translate(375 196)">
        <Move move="a-cheer">
          <text x="0" y="0" textAnchor="middle" fontSize="30" fontWeight="900" fill="#f59e0b" stroke="#fff" strokeWidth="5" paintOrder="stroke">
            Crack!
          </text>
        </Move>
      </g>
      {[
        [500, 0],
        [552, 0.3],
      ].map(([x, d]) => (
        <Place key={x} x={x} y={372} s={0.95}>
          <Shadow w={24} />
          <Move move="a-hop" delay={d}>
            <Duckling />
          </Move>
        </Place>
      ))}
    </Art>
  );
}

/** 2. The big grey duckling is out. The yellow ducklings call him ugly and will not play. */
function Ugly() {
  return (
    <Art label="The big grey duckling stands alone and sad while the yellow ducklings point and shout">
      <Land />
      <FarmPond />
      <Place x={200} y={GROUND + 32} s={1.2}>
        <Shadow w={44} />
        <Move move="a-breathe">
          <GreyDuckling tear />
        </Move>
      </Place>
      <g transform={`translate(285 ${GROUND + 44})`}>
        <Shell big />
      </g>
      {[
        [450, 344, 0],
        [515, 362, 0.2],
        [575, 340, 0.4],
      ].map(([x, y, d]) => (
        <Place key={x} x={x} y={y} s={1.05} flip>
          <Shadow w={24} />
          <Move move="a-cheer" delay={d}>
            <Duckling mean />
          </Move>
        </Place>
      ))}
      {/* Shout marks from the ducklings */}
      {[
        [430, 262, 0],
        [500, 250, 0.6],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Move move="a-cheer" delay={d}>
            <text x="0" y="0" textAnchor="middle" fontSize="34" fontWeight="900" fill="#ef4444" stroke="#fff" strokeWidth="5" paintOrder="stroke">
              !
            </text>
          </Move>
        </g>
      ))}
      {/* A little grey cloud of sadness over the grey duckling */}
      <g transform="translate(200 200) scale(0.55)">
        <RainCloud x={0} y={0} />
      </g>
    </Art>
  );
}

/** 3. The grey duckling swims away, all alone. The duck family is far away. */
function Alone() {
  return (
    <Art label="The sad grey duckling swims all alone on a grey pond in the rain">
      <Pond mood="grey" />
      {/* The duck family, far away, swimming off */}
      <Place x={150} y={262} s={0.32} flip>
        <MotherDuck sit />
        <WaterLine w={56} />
      </Place>
      {[200, 228, 254].map((x, i) => (
        <Place key={x} x={x} y={266} s={0.32} flip>
          <Move move="duck-bob" delay={i * 0.4}>
            <Duckling swim />
          </Move>
        </Place>
      ))}
      <Ripple x={420} y={322} w={70} />
      <Ripple x={420} y={322} w={70} delay={1.5} />
      <Place x={420} y={322} s={1.3}>
        <Move move="duck-bob">
          <GreyDuckling swim tear />
        </Move>
      </Place>
      <RainCloud x={430} y={110} />
      <RainCloud x={660} y={90} />
      <Cloud x={200} y={70} s={0.8} />
    </Art>
  );
}

/** 4. Winter. Snow falls. The duckling hides in the reeds, cold and shaking. */
function Winter() {
  const id = useId().replace(/:/g, "");
  return (
    <Art label="Snow falls in winter and the grey duckling hides in the reeds by the icy pond">
      <defs>
        <linearGradient id={`wsky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9bdd4" />
          <stop offset="1" stopColor="#eef3f9" />
        </linearGradient>
      </defs>
      <rect width="800" height="400" fill={`url(#wsky${id})`} />
      <path d="M0 230 Q150 170 320 216 T620 200 T800 214 V400 H0 Z" fill="#e3ecf6" />
      <BareTree x={110} y={262} s={1.1} />
      <BareTree x={690} y={250} s={0.85} />
      <path d="M0 262 Q200 236 400 252 T800 256 V400 H0 Z" fill="#f7fbff" />
      {/* The icy pond */}
      <ellipse cx="420" cy="340" rx="300" ry="48" fill="#cfe6f5" stroke="#9cc3dd" strokeWidth="3" />
      <path d="M220 334 l40 6 l30 -8 M520 346 l36 -6 l26 8 M380 360 l20 -10" stroke="#a7cbe2" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M260 322 q60 -10 120 -4 M480 324 q50 -6 90 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Reeds behind, the duckling, reeds in front */}
      <Reeds x={318} y={330} s={1.05} winter />
      <Reeds x={500} y={326} s={1.1} winter delay={-1} />
      <Place x={405} y={336} s={1.25}>
        <Move move="duck-shiver">
          <GreyDuckling />
        </Move>
      </Place>
      {/* Shake lines: he is cold */}
      <g stroke="#6f8fb0" strokeWidth="3" strokeLinecap="round" fill="none">
        <Move move="a-blink">
          <path d="M350 262 q-6 8 0 16 M340 256 q-9 14 0 28" />
          <path d="M488 238 q6 8 0 16 M498 232 q9 14 0 28" />
        </Move>
      </g>
      <Reeds x={352} y={352} s={0.7} winter delay={-2} />
      <Reeds x={468} y={356} s={0.65} winter delay={-0.5} />
      <g fill="#fff">
        <ellipse cx="352" cy="352" rx="34" ry="8" />
        <ellipse cx="468" cy="356" rx="32" ry="8" />
        <ellipse cx="160" cy="372" rx="60" ry="12" />
        <ellipse cx="690" cy="378" rx="70" ry="12" />
      </g>
      <Snowfall />
    </Art>
  );
}

/** 5. Spring. White swans on the lake ask the duckling to swim with them. */
function Spring() {
  return (
    <Art label="In spring the grey duckling sees beautiful white swans who ask him to swim with them">
      <Pond mood="spring" />
      <Place x={190} y={320} s={1.2}>
        <Move move="duck-bob">
          <GreyDuckling swim sad={false} />
        </Move>
      </Place>
      {[
        [470, 312, 0.95, 0],
        [600, 286, 0.8, 0.6],
        [700, 336, 0.9, 1.2],
      ].map(([x, y, s, d]) => (
        <Place key={x} x={x} y={y} s={s} flip>
          <Move move="duck-bob" delay={d}>
            <Swan />
          </Move>
        </Place>
      ))}
      <Ripple x={470} y={312} w={70} />
      <Ripple x={190} y={320} w={56} delay={1.2} />
      <g transform="translate(320 220)">
        <Heart />
      </g>
      <g transform="translate(360 200)">
        <Heart delay={1.2} />
      </g>
      <g transform="translate(260 150)">
        <Butterfly color="#fb923c" />
      </g>
      <g transform="translate(520 130)">
        <Butterfly color="#c084fc" delay={-2} />
      </g>
    </Art>
  );
}

/** 6. He looks into the water and sees a white swan. He is a swan, happy at last. */
function Swan6() {
  return (
    <Art label="The duckling sees his reflection and finds he is a beautiful white swan, happy with his new friends">
      <Pond mood="sunny" />
      {/* His reflection in the water */}
      <g transform="translate(400 302) scale(1.25 -0.62)" opacity="0.35">
        <Swan down />
      </g>
      <Ripple x={400} y={300} w={90} />
      <Ripple x={400} y={300} w={90} delay={1.5} />
      <Place x={400} y={300} s={1.25}>
        <Move move="duck-bob">
          <Swan down proud />
        </Move>
      </Place>
      <Place x={160} y={286} s={0.8}>
        <Move move="duck-bob" delay={0.8}>
          <Swan />
        </Move>
      </Place>
      <Place x={650} y={290} s={0.85} flip>
        <Move move="duck-bob" delay={1.6}>
          <Swan />
        </Move>
      </Place>
      {[
        [330, 170, 0],
        [600, 150, 0.9],
        [250, 120, 1.8],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Heart delay={d} />
        </g>
      ))}
      <Sparkle x={300} y={210} delay={0} />
      <Sparkle x={520} y={200} s={0.8} delay={0.6} />
      <Sparkle x={420} y={110} s={0.9} delay={1.2} />
      <Sparkle x={200} y={150} s={0.6} delay={0.3} />
      <Sparkle x={600} y={230} s={0.6} delay={1.5} />
    </Art>
  );
}

export const DUCK_ART = {
  "duck-1": Hatch,
  "duck-2": Ugly,
  "duck-3": Alone,
  "duck-4": Winter,
  "duck-5": Spring,
  "duck-6": Swan6,
};
