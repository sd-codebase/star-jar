import { useId } from "react";
import { Art, Cloud, GROUND, H, Heart, Move, Place, Shadow, Sun, W } from "./kit";
import "./crow.css";

// ---------------- The hot, dry land ----------------

/** A hot day: warm sky, big sun, dry yellow fields and heat lines. */
function HotLand({ shimmer = true }: { shimmer?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`hsky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc979" />
          <stop offset="1" stopColor="#fff2cf" />
        </linearGradient>
        <linearGradient id={`hground${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8b45c" />
          <stop offset="1" stopColor="#c39643" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#hsky${id})`} />
      <circle cx="110" cy="80" r="70" fill="#fff6c2" opacity="0.6" />
      <Sun x={110} y={80} />
      <Cloud x={600} y={56} s={0.6} delay={-4} />
      {/* Far fields with rows of dry crops */}
      <path d="M0 250 Q140 196 300 236 T560 222 T800 232 V400 H0 Z" fill="#ead08e" />
      <path d="M0 272 Q170 230 340 264 T660 252 T800 262 V400 H0 Z" fill="#e2c271" />
      <g stroke="#cfa94f" strokeWidth="3" strokeLinecap="round" opacity="0.8">
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${40 + i * 70} 272 q10 -14 22 -22`} />
        ))}
      </g>
      {/* Near dry ground */}
      <path d={`M0 ${GROUND - 14} Q200 ${GROUND - 28} 400 ${GROUND - 16} T800 ${GROUND - 18} V400 H0 Z`} fill={`url(#hground${id})`} />
      {/* Dry grass tufts */}
      {[
        [60, 350],
        [210, 372],
        [600, 360],
        [735, 340],
      ].map(([x, y]) => (
        <path key={x} d={`M${x - 12} ${y} l4 -18 l4 16 l4 -22 l4 22 l4 -16 l4 18`} fill="none" stroke="#a7822f" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      ))}
      {/* Heat lines over the ground */}
      {shimmer &&
        [
          [180, 290, 0],
          [520, 284, 0.7],
          [700, 300, 1.4],
        ].map(([x, y, d]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <Move move="crow-shimmer" delay={d}>
              <path d="M0 0 q8 -8 0 -16 q-8 -8 0 -16 M18 4 q8 -8 0 -16 q-8 -8 0 -16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            </Move>
          </g>
        ))}
    </g>
  );
}

/** A dry tree with bare branches and a few last leaves. */
function DryTree({ x, y = GROUND, s = 1 }: { x: number; y?: number; s?: number }) {
  return (
    <Place x={x} y={y} s={s}>
      <Shadow w={50} />
      <g stroke="#7a4a22" strokeLinecap="round" fill="none">
        <path d="M0 0 V-90" strokeWidth="16" />
        <path d="M0 -60 L-38 -110 M-24 -90 L-44 -96 M0 -84 L34 -130 M20 -106 L44 -110 M0 -90 L-6 -146" strokeWidth="8" />
      </g>
      <g fill="#b9a14a" stroke="#8a7330" strokeWidth="2">
        <ellipse cx="-44" cy="-114" rx="9" ry="6" />
        <ellipse cx="38" cy="-136" rx="9" ry="6" />
        <ellipse cx="-6" cy="-152" rx="8" ry="6" />
      </g>
    </Place>
  );
}

/** A dry, cracked mud patch where a pond used to be. */
function DryPond({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx="90" ry="20" fill="#b98a45" stroke="#94682c" strokeWidth="3" />
      <path d="M-60 -4 l20 6 l14 -8 l22 10 l18 -6 M-20 -14 l6 10 M30 -12 l-6 10 M50 4 l14 6" fill="none" stroke="#7d5622" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

// ---------------- The crow ----------------

const INK = "#3d4360";
const INK_DARK = "#2b3048";
const LINE = "#1a1e30";
const BELLY = "#5b6590";
const BEAK = "#f2b03d";
const BEAK_LINE = "#b9771a";

type CrowProps = {
  /** stand: on its feet. fly: wings out, feet tucked. */
  pose?: "stand" | "fly";
  /** Turn the head down (degrees), to look into the pot. */
  tilt?: number;
  /** Tip the whole body forward (degrees), around the feet. */
  lean?: number;
  /** Hold a stone in the beak. */
  stone?: boolean;
  happy?: boolean;
  /** Sweat drops: hot and thirsty. */
  hot?: boolean;
  /** Moves the head (for sipping). */
  headMove?: string;
};

/** The crow, facing right. Feet at (0, 0). About 110 tall. */
export function Crow({ pose = "stand", tilt = 0, lean = 0, stone, happy, hot, headMove }: CrowProps) {
  const fly = pose === "fly";
  const head = (
    <g>
      <circle cx="34" cy="-86" r="24" fill={INK} stroke={LINE} strokeWidth="3" />
      <ellipse cx="26" cy="-100" rx="9" ry="5" fill="#fff" opacity="0.3" />
      {/* Beak */}
      <path d="M52 -97 Q72 -95 88 -85 Q72 -75 52 -75 Z" fill={BEAK} stroke={BEAK_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M54 -86 L84 -85" stroke={BEAK_LINE} strokeWidth="2" strokeLinecap="round" />
      {stone && <ellipse cx="88" cy="-84" rx="10" ry="8.5" fill="#9aa1ad" stroke="#5f6673" strokeWidth="2.5" />}
      {/* Eye */}
      {happy ? (
        <path d="M34 -92 q7 -9 14 0" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      ) : (
        <g>
          <circle cx="42" cy="-93" r="9" fill="#fff" stroke={LINE} strokeWidth="2" />
          <Move move="a-blink">
            <circle cx="45" cy="-93" r="5" fill={LINE} />
          </Move>
          <circle cx="46.5" cy="-95" r="1.6" fill="#fff" />
        </g>
      )}
      {happy && <circle cx="40" cy="-78" r="5" fill="#ff8fb1" opacity="0.6" />}
      {hot && (
        <g fill="#7cc8ff">
          <Move move="a-drip">
            <path d="M14 -104 q-6 10 0 14 q6 -4 0 -14 z" />
          </Move>
          <Move move="a-drip" delay={0.6}>
            <path d="M8 -84 q-5 9 0 12 q5 -3 0 -12 z" />
          </Move>
        </g>
      )}
    </g>
  );
  return (
    <g>
      {/* Legs */}
      {fly ? (
        <path d="M-10 -26 l-20 8 M2 -24 l-18 10" stroke="#5b5f70" strokeWidth="4" strokeLinecap="round" />
      ) : (
        <g stroke="#5b5f70" strokeWidth="4.5" strokeLinecap="round" fill="none">
          <path d="M-8 -26 V0 M-16 0 H0 M-8 0 l6 -4" />
          <path d="M10 -26 V0 M2 0 H18 M10 0 l6 -4" />
        </g>
      )}
      <g transform={lean ? `rotate(${lean} 0 -26)` : undefined}>
      {/* Tail */}
      <path d="M-30 -56 L-84 -70 Q-90 -56 -82 -50 Q-92 -42 -84 -32 L-30 -38 Z" fill={INK_DARK} stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
      {/* Body */}
      <ellipse cx="0" cy="-50" rx="42" ry="30" transform="rotate(-12 0 -50)" fill={INK} stroke={LINE} strokeWidth="3" />
      <ellipse cx="14" cy="-40" rx="22" ry="15" fill={BELLY} />
      <ellipse cx="-8" cy="-68" rx="16" ry="6" fill="#fff" opacity="0.25" transform="rotate(-12 -8 -68)" />
      {/* Wing */}
      {fly ? (
        <g transform="translate(-6 -62)">
          <Move move="crow-flap">
            <path d="M-22 0 Q-40 -64 6 -78 Q4 -60 14 -56 Q10 -40 18 -34 Q14 -16 20 0 Z" fill={INK_DARK} stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
          </Move>
        </g>
      ) : (
        <path d="M-34 -62 Q0 -80 26 -58 Q14 -40 -8 -36 L-20 -42 L-30 -38 Z" fill={INK_DARK} stroke={LINE} strokeWidth="3" strokeLinejoin="round" />
      )}
      {/* Head */}
      <g transform={tilt ? `rotate(${tilt} 26 -72)` : undefined}>
        {headMove ? <Move move={headMove}>{head}</Move> : head}
      </g>
      </g>
    </g>
  );
}

// ---------------- The pot ----------------

const CLAY = "#d9824a";
const CLAY_DARK = "#b9622f";
const CLAY_LINE = "#8f4219";

const POT = "M-30 0 C-62 -4 -84 -60 -78 -100 C-72 -136 -48 -146 -38 -156 C-32 -164 -32 -172 -36 -180 L-44 -190 L44 -190 L36 -180 C32 -172 32 -164 38 -156 C48 -146 72 -136 78 -100 C84 -60 62 -4 30 0 Z";
/** The inside of the pot: the same shape, a bit smaller. */
const INSIDE = "translate(0 -12) scale(0.78 0.86)";
const RIM_Y = -190;

/**
 * A tall clay pot with a window cut in its side, so you can see the water.
 * `level` is how full it is, from 0 to 1. `rows` is how many rows of stones sit inside.
 * `sinking` shows a stone falling down through the water.
 */
export function Pot({ level, rows = 0, ripple, sinking }: { level: number; rows?: number; ripple?: boolean; sinking?: boolean }) {
  const id = useId().replace(/:/g, "");
  const top = -18 - level * 150;
  const full = level > 0.9;
  return (
    <g>
      <defs>
        <clipPath id={`in${id}`}>
          <path d={POT} transform={INSIDE} />
        </clipPath>
        <linearGradient id={`water${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fd3ff" />
          <stop offset="1" stopColor="#2f8bd6" />
        </linearGradient>
      </defs>
      <Shadow w={80} />
      {/* Clay body */}
      <path d={POT} fill={CLAY} stroke={CLAY_LINE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-72 -118 Q0 -104 72 -118" fill="none" stroke={CLAY_DARK} strokeWidth="5" strokeLinecap="round" />
      <path d="M-74 -46 Q0 -32 74 -46" fill="none" stroke={CLAY_DARK} strokeWidth="5" strokeLinecap="round" />
      {/* The window: dark inside, stones, water */}
      <g clipPath={`url(#in${id})`}>
        <rect x="-90" y="-200" width="180" height="200" fill="#6b3518" />
        <rect x="-90" y={top} width="180" height={-top} fill={`url(#water${id})`} />
        {Array.from({ length: rows }, (_, r) =>
          Array.from({ length: 5 }, (_, c) => {
            const cx = -58 + c * 30 + (r % 2 ? 15 : 0) + ((r * 7 + c * 5) % 6);
            const cy = -26 - r * 21;
            return <ellipse key={`${r}-${c}`} cx={cx} cy={cy} rx="15" ry="11" fill={(r + c) % 2 ? "#a3aab6" : "#8a919e"} stroke="#5f6673" strokeWidth="2" />;
          }),
        )}
        {sinking && (
          <g transform={`translate(4 ${-26 - rows * 21})`}>
            <Move move="a-drop">
              <Stone x={0} y={0} r={15} />
            </Move>
          </g>
        )}
        <rect x="-90" y={top} width="180" height={-top} fill="#5bbcff" opacity="0.35" />
        <path d={`M-90 ${top} q15 -6 30 0 t30 0 t30 0 t30 0 t30 0 t30 0`} fill="none" stroke="#d8f2ff" strokeWidth="4" />
        <circle cx="-14" cy={top + 16} r="3.5" fill="#fff" opacity="0.7" />
        <circle cx="8" cy={top + 30} r="2.5" fill="#fff" opacity="0.7" />
        {ripple && (
          <g transform={`translate(0 ${top})`}>
            <Move move="crow-ripple">
              <ellipse rx="26" ry="5" fill="none" stroke="#fff" strokeWidth="3" />
            </Move>
          </g>
        )}
      </g>
      <path d={POT} transform={INSIDE} fill="none" stroke={CLAY_LINE} strokeWidth="3.5" />
      {/* Shine */}
      <path d="M-66 -92 Q-66 -60 -52 -30" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
      {/* Rim: the back, the hole, the thing dropping in, then the front lip */}
      <ellipse cx="0" cy={RIM_Y} rx="50" ry="11" fill={CLAY} stroke={CLAY_LINE} strokeWidth="3" />
      <ellipse cx="0" cy={RIM_Y} rx="36" ry="7" fill={full ? "#4fb0f0" : "#4a230e"} />
      {full && <ellipse cx="-8" cy={RIM_Y + 1} rx="16" ry="2.5" fill="#d8f2ff" />}
      <path d={`M-36 ${RIM_Y} A36 7 0 0 0 36 ${RIM_Y} L50 ${RIM_Y} A50 11 0 0 1 -50 ${RIM_Y} Z`} fill={CLAY} stroke={CLAY_LINE} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

/** A small grey stone sitting on the ground. */
export function Stone({ x, y, r = 12, c = "#9aa1ad" }: { x: number; y: number; r?: number; c?: string }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.78} fill={c} stroke="#5f6673" strokeWidth="2.5" />
      <ellipse cx={x - r * 0.35} cy={y - r * 0.3} rx={r * 0.3} ry={r * 0.18} fill="#fff" opacity="0.5" />
    </g>
  );
}

/** A heap of stones, standing on (0, 0). */
function StonePile() {
  return (
    <g>
      <Shadow w={60} />
      <Stone x={-36} y={-8} r={14} />
      <Stone x={-8} y={-9} r={15} c="#8a919e" />
      <Stone x={22} y={-8} r={14} />
      <Stone x={46} y={-6} r={10} c="#8a919e" />
      <Stone x={-22} y={-28} r={13} c="#a3aab6" />
      <Stone x={8} y={-30} r={14} />
      <Stone x={-6} y={-48} r={12} c="#8a919e" />
    </g>
  );
}

/** A thought bubble with a water drop in it. */
function WaterWish() {
  return (
    <g>
      <circle cx="-34" cy="34" r="6" fill="#fff" stroke="#d6a65a" strokeWidth="2" />
      <circle cx="-18" cy="18" r="9" fill="#fff" stroke="#d6a65a" strokeWidth="2" />
      <ellipse cx="22" cy="-16" rx="40" ry="34" fill="#fff" stroke="#d6a65a" strokeWidth="3" />
      <Move move="a-breathe">
        <path d="M22 -42 Q2 -14 6 -6 A16 16 0 0 0 38 -6 Q42 -14 22 -42 Z" fill="#5bbcff" stroke="#2f8bd6" strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="15" cy="-10" rx="4" ry="6" fill="#fff" opacity="0.7" />
      </Move>
    </g>
  );
}

// ---------------- The scenes ----------------

/** 1. A hot day. The thirsty crow flies over the dry fields, looking for water. */
function Looking() {
  return (
    <Art label="On a hot day a thirsty crow flies over dry fields looking for water">
      <HotLand />
      <DryTree x={660} s={1.05} />
      <DryPond x={430} y={350} />
      <DryTree x={90} y={300} s={0.6} />
      <g transform="translate(320 222) scale(1.15)">
        <Move move="a-drift">
          <Move move="crow-glide">
            <Crow pose="fly" tilt={14} hot />
          </Move>
        </Move>
      </g>
      <g transform="translate(470 130)">
        <WaterWish />
      </g>
    </Art>
  );
}

/** 2. A pot with a little water at the bottom. The crow's beak cannot reach it. */
function TooLow() {
  return (
    <Art label="The crow finds a tall pot but the water is too low for his beak">
      <HotLand />
      <DryTree x={130} s={0.95} />
      <Place x={460} y={344} s={1.05}>
        <Pot level={0.12} />
        {/* The gap between the beak and the water */}
        <g stroke="#e0483e" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M0 -172 V-50" strokeDasharray="8 9" />
          <path d="M-9 -162 L0 -174 L9 -162 M-9 -60 L0 -48 L9 -60" strokeLinejoin="round" />
        </g>
        <Place x={-44} y={RIM_Y - 4} s={0.8}>
          <Crow lean={32} tilt={48} hot />
        </Place>
      </Place>
      <g transform="translate(560 82)">
        <Move move="a-nod">
          <circle r="26" fill="#fff" stroke="#d6a65a" strokeWidth="3" />
          <text x="0" y="12" textAnchor="middle" fontSize="36" fontWeight="800" fill="#e0483e">
            ?
          </text>
        </Move>
      </g>
      <Stone x={640} y={352} r={10} />
      <Stone x={665} y={356} r={8} c="#8a919e" />
    </Art>
  );
}

/** 3. The crow has an idea. He drops stones into the pot, one by one. Plop! */
function Stones() {
  return (
    <Art label="The crow drops small stones into the pot, one by one">
      <HotLand />
      <DryTree x={720} s={0.9} />
      <Place x={250}>
        <StonePile />
      </Place>
      <Place x={480} y={344} s={1.05}>
        <Pot
          level={0.38}
          rows={2}
          ripple
          sinking
        />
        <Place x={-44} y={RIM_Y - 4} s={0.8}>
          <Crow lean={32} tilt={48} stone />
        </Place>
      </Place>
      {/* A bright idea */}
      <g transform="translate(335 74) scale(0.8)">
        <Move move="a-breathe">
          <g stroke="#f6b733" strokeWidth="4" strokeLinecap="round">
            <path d="M0 -40 V-50 M-30 -28 l-8 -6 M30 -28 l8 -6 M-36 2 h-10 M36 2 h10" />
          </g>
          <circle cx="0" cy="0" r="22" fill="#ffe066" stroke="#e0a21b" strokeWidth="3" />
          <rect x="-10" y="20" width="20" height="12" rx="3" fill="#9aa1ad" stroke="#5f6673" strokeWidth="2" />
          <ellipse cx="-7" cy="-8" rx="6" ry="4" fill="#fff" opacity="0.7" />
        </Move>
      </g>
      <g transform="translate(590 240)">
        <Move move="a-rise">
          <text x="0" y="0" fontSize="34" fontWeight="800" fill="#2f8bd6" stroke="#fff" strokeWidth="5" paintOrder="stroke">
            Plop!
          </text>
        </Move>
      </g>
    </Art>
  );
}

/** 4. The water comes up. The crow drinks and drinks, happy. */
function Drink() {
  return (
    <Art label="The water is high now and the happy crow drinks from the pot">
      <HotLand shimmer={false} />
      <DryTree x={130} s={0.95} />
      <Place x={460} y={344} s={1.05}>
        <Pot level={0.96} rows={6} />
        <Place x={-44} y={RIM_Y - 4} s={0.8}>
          <Crow lean={32} tilt={48} happy headMove="crow-sip" />
        </Place>
      </Place>
      {/* Splash drops */}
      {[
        [528, 146, 0],
        [552, 134, 0.5],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Move move="a-rise" delay={d}>
            <path d="M0 -10 Q-7 0 -5 4 A6 6 0 0 0 5 4 Q7 0 0 -10 Z" fill="#5bbcff" />
          </Move>
        </g>
      ))}
      {[
        [590, 170, 0],
        [650, 140, 0.8],
        [620, 210, 1.6],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Heart delay={d} />
        </g>
      ))}
      <Place x={300}>
        <Shadow w={40} />
        <Stone x={-10} y={-8} r={10} />
      </Place>
    </Art>
  );
}

export const CROW_ART = {
  "crow-1": Looking,
  "crow-2": TooLow,
  "crow-3": Stones,
  "crow-4": Drink,
};
