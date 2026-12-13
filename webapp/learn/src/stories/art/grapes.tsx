import { useId } from "react";
import { Art, Butterfly, Cloud, GROUND, H, Heart, Move, Place, Shadow, Sun, Tree, W } from "./kit";
import "./grapes.css";

// ---------------- The meadow ----------------

/** Sky, hills and grass. `hot` makes a warm orange sky with heat lines. */
function Meadow({ hot = false }: { hot?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`gsky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hot ? "#ffc66e" : "#93d6ff"} />
          <stop offset="1" stopColor={hot ? "#fff1cf" : "#e9f7ff"} />
        </linearGradient>
        <linearGradient id={`ggrass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hot ? "#b5cf62" : "#8fd16a"} />
          <stop offset="1" stopColor={hot ? "#8fae45" : "#5fae45"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#gsky${id})`} />
      {hot && <circle cx="110" cy="80" r="74" fill="#fff6c2" opacity="0.6" />}
      {hot && <Sun x={110} y={80} />}
      <Cloud x={hot ? 600 : 360} y={hot ? 58 : 60} s={hot ? 0.6 : 0.85} delay={-3} />
      {!hot && <Cloud x={120} y={84} s={0.65} delay={-8} />}
      <path d="M0 248 Q130 186 280 232 T560 218 T800 230 V400 H0 Z" fill={hot ? "#d6d98a" : "#b8e39a"} />
      <path d="M0 270 Q160 222 330 262 T650 250 T800 262 V400 H0 Z" fill={hot ? "#c6cf72" : "#a3d982"} />
      <path d={`M0 ${GROUND - 14} Q200 ${GROUND - 30} 400 ${GROUND - 16} T800 ${GROUND - 18} V400 H0 Z`} fill={`url(#ggrass${id})`} />
      {/* A dirt path */}
      <path d={`M-20 ${GROUND + 24} Q220 ${GROUND + 2} 420 ${GROUND + 16} T820 ${GROUND + 6}`} stroke="#e9cf98" strokeWidth="30" fill="none" strokeLinecap="round" opacity="0.85" />
      {/* Grass tufts */}
      {[
        [70, 362],
        [250, 378],
        [520, 370],
        [700, 360],
      ].map(([x, y]) => (
        <path key={x} d={`M${x - 12} ${y} l4 -16 l4 14 l4 -20 l4 20 l4 -14 l4 16`} fill="none" stroke={hot ? "#7f9a35" : "#4f9d3a"} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      ))}
      {/* Little flowers */}
      {[
        [40, 345, "#ff7aa8"],
        [175, 372, "#ffd23f"],
        [610, 384, "#ffffff"],
        [760, 352, "#ff7aa8"],
      ].map(([x, y, c]) => (
        <g key={x as number} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx="0" cy="-6" r="5" fill={c as string} transform={`rotate(${r})`} />
          ))}
          <circle r="4" fill="#f59e0b" />
        </g>
      ))}
      {/* Heat lines */}
      {hot &&
        [
          [230, 286, 0],
          [560, 280, 0.8],
          [720, 296, 1.5],
        ].map(([x, y, d]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <Move move="grapes-shimmer" delay={d}>
              <path d="M0 0 q8 -8 0 -16 q-8 -8 0 -16 M18 4 q8 -8 0 -16 q-8 -8 0 -16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            </Move>
          </g>
        ))}
    </g>
  );
}

/** A round green bush standing on (0, 0). */
function Bush({ x, y = GROUND, s = 1 }: { x: number; y?: number; s?: number }) {
  return (
    <Place x={x} y={y} s={s}>
      <Shadow w={44} />
      <g stroke="#3f7f2c" strokeWidth="2.5">
        <circle cx="-24" cy="-18" r="22" fill="#5cae45" />
        <circle cx="22" cy="-18" r="22" fill="#5cae45" />
        <circle cx="0" cy="-34" r="26" fill="#6cc04f" />
      </g>
      <ellipse cx="-8" cy="-46" rx="10" ry="5" fill="#fff" opacity="0.3" />
    </Place>
  );
}

// ---------------- The grapes ----------------

const GRAPE = "#8b46b8";
const GRAPE_DARK = "#7036a0";
const GRAPE_LINE = "#4b1d6e";
const VINE = "#4f8f2f";
const LEAF = "#6cc04f";
const LEAF_LINE = "#3f7f2c";
const WOOD = "#b07a45";
const WOOD_LINE = "#6b3f1a";

/** A big bunch of grapes hanging from (0, 0). About 90 tall. */
export function Bunch({ sparkle = false, delay = 0 }: { sparkle?: boolean; delay?: number }) {
  const rows = [4, 3, 3, 2, 1];
  return (
    <g>
      <Move move="grapes-hang" delay={delay}>
        <g>
          <g>
            <path d="M0 0 V16" stroke={WOOD_LINE} strokeWidth="4" strokeLinecap="round" />
            <path d="M2 6 q18 -10 28 4 q-14 12 -28 -4 z" fill={LEAF} stroke={LEAF_LINE} strokeWidth="2.5" strokeLinejoin="round" />
            {rows.map((n, r) =>
              Array.from({ length: n }, (_, c) => {
                const cx = (c - (n - 1) / 2) * 18;
                const cy = 26 + r * 15;
                return (
                  <g key={`${r}-${c}`}>
                    <circle cx={cx} cy={cy} r="11" fill={(r + c) % 2 ? GRAPE : GRAPE_DARK} stroke={GRAPE_LINE} strokeWidth="2.5" />
                    <circle cx={cx - 3.5} cy={cy - 4} r="3" fill="#fff" opacity="0.65" />
                  </g>
                );
              }),
            )}
          </g>
        </g>
      </Move>
      {sparkle &&
        [
          [-34, 30, 0],
          [32, 52, 0.6],
          [-10, 84, 1.1],
        ].map(([x, y, d]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <Move move="grapes-twinkle" delay={d + delay}>
              <path d="M0 -10 Q2 -2 10 0 Q2 2 0 10 Q-2 2 -10 0 Q-2 -2 0 -10 Z" fill="#fff59d" stroke="#f6b733" strokeWidth="1.5" strokeLinejoin="round" />
            </Move>
          </g>
        ))}
    </g>
  );
}

/** A vine leaf. */
export function Leaf({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 C-16 -4 -22 -20 -12 -30 C-6 -24 -2 -30 0 -36 C2 -30 6 -24 12 -30 C22 -20 16 -4 0 0 Z" fill={LEAF} stroke={LEAF_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M0 -2 V-26" stroke={LEAF_LINE} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/** The top of the arbor, as y above the ground. */
const TOP = -282;
/** Where the bunches hang, as x from the middle of the arbor. */
const BUNCHES = [-78, 6, 86];

/**
 * A tall wooden arbor with a grape vine climbing up it.
 * Big purple bunches hang high from the top beam. Stands on (0, 0).
 */
function Arbor({ sparkle = false }: { sparkle?: boolean }) {
  return (
    <g>
      <Shadow w={170} />
      {/* Posts */}
      {[-128, 128].map((x) => (
        <g key={x}>
          <rect x={x - 11} y={TOP + 10} width="22" height={-TOP - 10} rx="4" fill={WOOD} stroke={WOOD_LINE} strokeWidth="3" />
          <path d={`M${x - 3} ${TOP + 30} V-10`} stroke="#d39a5f" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        </g>
      ))}
      {/* Rafter ends poking up over the beam */}
      {[-150, -90, -30, 30, 90, 150].map((x) => (
        <rect key={x} x={x - 7} y={TOP - 16} width="14" height="22" rx="3" fill="#9a6535" stroke={WOOD_LINE} strokeWidth="2.5" />
      ))}
      {/* Top beam */}
      <rect x="-176" y={TOP} width="352" height="22" rx="6" fill={WOOD} stroke={WOOD_LINE} strokeWidth="3" />
      <path d={`M-160 ${TOP + 7} H160`} stroke="#d39a5f" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      {/* The vine winds up both posts and along the beam */}
      <g stroke={VINE} strokeWidth="5" fill="none" strokeLinecap="round">
        <path d={`M-128 0 C-104 -40 -152 -80 -128 -120 C-104 -160 -152 -200 -128 -240 C-116 -260 -120 ${TOP + 4} -100 ${TOP + 6}`} />
        <path d={`M128 0 C152 -40 104 -80 128 -120 C152 -160 104 -200 128 -240 C140 -260 136 ${TOP + 4} 116 ${TOP + 6}`} />
        <path d={`M-168 ${TOP + 14} Q-120 ${TOP - 6} -70 ${TOP + 16} T30 ${TOP + 14} T168 ${TOP + 10}`} />
      </g>
      {/* Leaves */}
      {[
        [-120, -60, -40],
        [-136, -150, 30],
        [-118, -214, -30],
        [136, -90, 40],
        [118, -170, -30],
        [134, -236, 30],
      ].map(([x, y, r], i) => (
        <Leaf key={i} x={x} y={y} r={r} s={0.9} />
      ))}
      {[-170, -120, -40, 44, 120, 166].map((x, i) => (
        <Leaf key={x} x={x} y={TOP + 14} r={i % 2 ? 150 : 210} s={1.05} />
      ))}
      {[-150, -60, 40, 140].map((x, i) => (
        <Leaf key={x} x={x} y={TOP + 8} r={i % 2 ? -75 : 75} s={0.9} />
      ))}
      {/* Grapes, high up */}
      {BUNCHES.map((x, i) => (
        <g key={x} transform={`translate(${x} ${TOP + 18})`}>
          <Bunch sparkle={sparkle} delay={-i * 1.3} />
        </g>
      ))}
    </g>
  );
}

// ---------------- The fox ----------------

const FUR = "#f5892a";
const FUR_DARK = "#e0731b";
const FUR_LINE = "#a9520f";
const CREAM = "#fff4e2";
const SOCK = "#5a3420";
const EYE = "#2b1a12";

/** One leg, hanging down from the hip at (0, 0). */
function Leg({ far }: { far?: boolean }) {
  return (
    <g>
      <rect x="-7" y="-4" width="14" height="38" rx="7" fill={far ? FUR_DARK : FUR} stroke={FUR_LINE} strokeWidth="2.5" />
      <rect x="-7" y="18" width="14" height="16" rx="6" fill={SOCK} />
      <ellipse cx="3" cy="33" rx="9" ry="5" fill={SOCK} />
    </g>
  );
}

type Legs = "stand" | "walk" | "jump";

/** Puts a leg at the hip, turned by `rot` degrees, and swings it when walking. */
function LegAt({ x, legs, rot, delay, far }: { x: number; legs: Legs; rot: number; delay: number; far?: boolean }) {
  return (
    <g transform={`translate(${x} -36) rotate(${legs === "jump" ? rot : 0})`}>
      {legs === "walk" ? (
        <Move move="grapes-step" delay={delay}>
          <Leg far={far} />
        </Move>
      ) : (
        <Leg far={far} />
      )}
    </g>
  );
}

type FoxProps = {
  legs?: Legs;
  /** Turn the head up (degrees). */
  tilt?: number;
  /** Tip the whole body (degrees), around the middle. */
  lean?: number;
  eyes?: "open" | "shut" | "tired";
  mouth?: "smile" | "open" | "smug" | "pant";
  sweat?: boolean;
  drool?: boolean;
  /** Grumble lines by the tummy. */
  grumble?: boolean;
};

/** The fox, facing right. Feet at (0, 0). About 120 tall, 200 long with the tail. */
export function Fox({ legs = "stand", tilt = 0, lean = 0, eyes = "open", mouth = "smile", sweat, drool, grumble }: FoxProps) {
  const id = useId().replace(/:/g, "");
  const TAIL = "M-34 -60 Q-74 -60 -100 -92 Q-118 -118 -100 -134 Q-80 -144 -72 -116 Q-62 -88 -30 -44 Z";
  return (
    <g transform={lean ? `rotate(${lean} 0 -50)` : undefined}>
      <defs>
        <clipPath id={`tail${id}`}>
          <path d={TAIL} />
        </clipPath>
      </defs>
      {/* Far legs */}
      <LegAt x={-28} legs={legs} rot={70} delay={-0.35} far />
      <LegAt x={24} legs={legs} rot={-105} delay={0} far />
      {/* Bushy tail with a white tip */}
      <Move move="a-wag">
        <path d={TAIL} fill={FUR} />
        <g clipPath={`url(#tail${id})`}>
          <circle cx="-96" cy="-122" r="24" fill="#fff" />
          <path d="M-60 -70 Q-82 -84 -90 -100" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.35" />
        </g>
        <path d={TAIL} fill="none" stroke={FUR_LINE} strokeWidth="3" strokeLinejoin="round" />
      </Move>
      {/* Body */}
      <ellipse cx="-2" cy="-54" rx="48" ry="27" fill={FUR} stroke={FUR_LINE} strokeWidth="3" />
      <ellipse cx="16" cy="-42" rx="26" ry="13" fill={CREAM} />
      <ellipse cx="-14" cy="-70" rx="20" ry="6" fill="#fff" opacity="0.35" />
      {/* Near legs */}
      <LegAt x={-14} legs={legs} rot={55} delay={0} />
      <LegAt x={36} legs={legs} rot={-90} delay={-0.35} />
      {grumble && (
        <g transform="translate(8 -18)">
          <Move move="grapes-grumble">
            <path d="M-16 0 q4 -5 8 0 t8 0 t8 0 t8 0 M-12 10 q4 -5 8 0 t8 0 t8 0" stroke="#7a2a1a" strokeWidth="3" fill="none" strokeLinecap="round" />
          </Move>
        </g>
      )}
      {/* Head, around the neck */}
      <g transform={`translate(38 -70) rotate(${-tilt})`}>
        <Move move="a-nod">
          {/* Ears */}
          <path d="M-6 -38 L-12 -74 L18 -50 Z" fill={FUR_DARK} stroke={FUR_LINE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-5 -44 L-8 -64 L8 -50 Z" fill={SOCK} />
          <path d="M14 -46 L30 -80 L38 -42 Z" fill={FUR} stroke={FUR_LINE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M20 -48 L29 -68 L33 -46 Z" fill={SOCK} />
          {/* Head and cheek fluff */}
          <circle cx="12" cy="-22" r="26" fill={FUR} stroke={FUR_LINE} strokeWidth="3" />
          <path d="M-12 -14 Q-6 4 18 2 L10 -12 Z" fill={CREAM} />
          {/* Snout */}
          <path d="M28 -36 Q54 -28 68 -16 Q56 -2 26 -2 Z" fill={FUR} stroke={FUR_LINE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M26 -14 Q50 -14 66 -14 Q56 -2 26 -2 Z" fill={CREAM} />
          <circle cx="67" cy="-17" r="6" fill={EYE} />
          <circle cx="65" cy="-19" r="1.8" fill="#fff" />
          <ellipse cx="2" cy="-30" rx="9" ry="5" fill="#fff" opacity="0.35" />
          {/* Eye */}
          {eyes === "open" && (
            <g>
              <Move move="a-blink">
                <ellipse cx="24" cy="-30" rx="5" ry="6" fill={EYE} />
              </Move>
              <circle cx="25.5" cy="-32" r="1.8" fill="#fff" />
            </g>
          )}
          {eyes === "shut" && <path d="M17 -30 q7 5 14 0" stroke={EYE} strokeWidth="3" fill="none" strokeLinecap="round" />}
          {eyes === "tired" && (
            <g>
              <ellipse cx="24" cy="-28" rx="5" ry="4.5" fill={EYE} />
              <path d="M17 -32 H31" stroke={FUR_LINE} strokeWidth="3.5" strokeLinecap="round" />
            </g>
          )}
          <circle cx="12" cy="-12" r="5" fill="#ff8f7a" opacity="0.45" />
          {/* Mouth */}
          {mouth === "smile" && <path d="M42 -8 q8 5 16 -1" stroke={FUR_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
          {mouth === "smug" && <path d="M44 -6 q8 0 14 -5" stroke={FUR_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
          {(mouth === "open" || mouth === "pant") && (
            <g>
              <path d="M40 -8 Q50 8 60 -6 Z" fill="#7a2a1a" stroke={FUR_LINE} strokeWidth="2" strokeLinejoin="round" />
              {mouth === "pant" && <path d="M46 -2 q4 12 10 2" fill="#ff7a8a" stroke="#c4475a" strokeWidth="1.5" />}
            </g>
          )}
          {drool && (
            <g transform="translate(46 0)">
              <Move move="a-drip">
                <path d="M0 0 q-5 9 0 12 q5 -3 0 -12 z" fill="#9edcff" stroke="#5bb0e6" strokeWidth="1.2" />
              </Move>
            </g>
          )}
          {sweat && (
            <g fill="#7cc8ff">
              <Move move="a-drip">
                <path d="M-14 -40 q-6 10 0 14 q6 -4 0 -14 z" />
              </Move>
              <Move move="a-drip" delay={0.6}>
                <path d="M-20 -18 q-5 9 0 12 q5 -3 0 -12 z" />
              </Move>
            </g>
          )}
        </Move>
      </g>
    </g>
  );
}

/** A word in big comic letters. */
function Word({ x, y, text, color, size = 30, move = "a-nod", delay = 0 }: { x: number; y: number; text: string; color: string; size?: number; move?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move={move} delay={delay}>
        <text x="0" y="0" textAnchor="middle" fontSize={size} fontWeight="800" fill={color} stroke="#fff" strokeWidth="5" paintOrder="stroke">
          {text}
        </text>
      </Move>
    </g>
  );
}

// ---------------- The scenes ----------------

/** 1. A hot day. The hungry fox walks and walks. His tummy goes grumble. */
function Hungry() {
  return (
    <Art label="On a hot day a hungry fox walks along a path and his tummy grumbles">
      <Meadow hot />
      <Tree x={700} y={286} s={1.05} delay={-1} />
      <Tree x={770} y={298} s={0.8} delay={-2} />
      <Tree x={250} y={282} s={0.7} delay={-0.5} />
      <Bush x={620} y={GROUND + 6} s={0.9} />
      <Bush x={70} y={GROUND + 4} s={0.8} />
      {/* Little dust puffs behind his feet */}
      <g fill="#f3e2b8" opacity="0.9">
        {[0, 0.5, 1].map((d) => (
          <g key={d} transform={`translate(${300 - d * 30} ${GROUND + 2})`}>
            <Move move="a-smoke" delay={d}>
              <circle r="9" />
            </Move>
          </g>
        ))}
      </g>
      <Place x={440} y={GROUND + 10} s={1.25}>
        <Shadow w={70} />
        <Move move="grapes-trot">
          <Fox legs="walk" mouth="pant" sweat grumble />
        </Move>
      </Place>
      <Word x={200} y={236} text="grumble," color="#c2410c" size={28} move="grapes-grumble" />
      <Word x={250} y={196} text="grumble!" color="#c2410c" size={28} move="grapes-grumble" delay={0.45} />
    </Art>
  );
}

/** 2. He sees big purple grapes, high up on the vine. Yum! */
function SeesGrapes() {
  return (
    <Art label="The fox looks up at big purple grapes hanging high on a vine">
      <Meadow />
      <Tree x={60} y={284} s={0.9} delay={-0.4} />
      <Tree x={770} y={292} s={0.8} delay={-1.6} />
      <Place x={520}>
        <Arbor sparkle />
      </Place>
      <Bush x={720} y={GROUND + 8} s={0.8} />
      <Place x={250} y={GROUND + 10} s={1.2}>
        <Shadow w={70} />
        <Fox tilt={40} mouth="open" drool />
      </Place>
      {[
        [330, 150, 0],
        [290, 110, 0.9],
        [360, 96, 1.7],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Heart delay={d} />
        </g>
      ))}
      <Word x={170} y={130} text="Yum!" color="#7036a0" size={36} />
      <g transform="translate(630 220)">
        <Butterfly color="#c084fc" delay={-2} />
      </g>
    </Art>
  );
}

const JX = 380;
const JGROUND = 362;
/** How high he jumps, in scene units. grapes.css moves him 61px inside the 0.85 size, which is the same. */
const JUMP = 52;

/** 3. He jumps and jumps. The grapes stay out of reach. He gets very tired. */
function Jumps() {
  return (
    <Art label="The fox jumps up again and again but the grapes stay too high">
      <Meadow />
      <Tree x={60} y={284} s={0.9} delay={-0.4} />
      <Tree x={770} y={292} s={0.8} delay={-1.6} />
      <Place x={520}>
        <Arbor />
      </Place>
      {/* The gap between his nose and the grapes */}
      <g stroke="#e0483e" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M442 158 V184" strokeDasharray="7 8" />
        <path d="M434 166 L442 156 L450 166 M434 178 L442 188 L450 178" strokeLinejoin="round" />
      </g>
      <Place x={JX} y={JGROUND} s={0.85}>
        <Move move="grapes-shadow">
          <Shadow w={70} />
        </Move>
      </Place>
      {/* Drawn at the top of the jump. The move drops him to the ground and back up. */}
      <Place x={JX} y={JGROUND - JUMP} s={0.85}>
        <Move move="grapes-jump">
          <Fox legs="jump" lean={-20} tilt={30} mouth="open" eyes="open" sweat />
        </Move>
      </Place>
      <Word x={220} y={190} text="Jump!" color="#e0731b" size={30} move="a-rise" />
      <Word x={250} y={140} text="Jump!" color="#e0731b" size={30} move="a-rise" delay={1.3} />
      <g transform="translate(600 210)">
        <text x="0" y="0" textAnchor="middle" fontSize="40" fontWeight="800" fill="#e0483e" stroke="#fff" strokeWidth="5" paintOrder="stroke">
          ?!
        </text>
      </g>
    </Art>
  );
}

/** 4. He gives up and walks away, nose up high. "Hmph! Those grapes are sour." */
function WalksAway() {
  return (
    <Art label="The fox walks away from the grapes with his nose up high and says hmph">
      <Meadow />
      <Tree x={770} y={292} s={0.8} delay={-1.6} />
      <Place x={590}>
        <Arbor />
      </Place>
      <Bush x={90} y={GROUND + 6} s={0.85} />
      <Place x={290} y={GROUND + 10} s={1.2} flip>
        <Shadow w={70} />
        <Move move="grapes-trot">
          <Fox legs="walk" tilt={28} eyes="shut" mouth="smug" />
        </Move>
      </Place>
      {/* Speech bubble */}
      <g transform="translate(150 110)">
        <Move move="a-nod">
          <path d="M40 34 L66 70 L14 40 Z" fill="#fff" stroke="#c9a46a" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="0" cy="0" rx="78" ry="42" fill="#fff" stroke="#c9a46a" strokeWidth="3" />
          <path d="M40 30 L62 64" stroke="#fff" strokeWidth="6" />
          <text x="0" y="12" textAnchor="middle" fontSize="34" fontWeight="800" fill="#c2410c">
            Hmph!
          </text>
        </Move>
      </g>
    </Art>
  );
}

export const GRAPES_ART = {
  "grapes-1": Hungry,
  "grapes-2": SeesGrapes,
  "grapes-3": Jumps,
  "grapes-4": WalksAway,
};
