import { useId, type ReactNode } from "react";

/**
 * Shared drawing parts for the story pictures.
 * Every scene is one SVG, 800 wide and 400 tall (the 16:8 scene box).
 *
 * How the moves work:
 * - Put the place in an outer <g transform="...">.
 * - Put the move on an inner <g className="anim a-...">.
 *   A CSS move would wipe out a transform on the same <g>, so they stay apart.
 * - Moves run only while the scene is on screen (see .st-scene.live in stories.css).
 *
 * Each drawn thing stands on (0, 0): x is its middle, y = 0 is where its feet touch the ground.
 */

export const W = 800;
export const H = 400;
export const GROUND = 318;

type At = { x: number; y?: number; s?: number; flip?: boolean };

/** Moves a part to (x, y), sizes it, and can turn it to face left. */
export function Place({ x, y = GROUND, s = 1, flip, children }: At & { children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>{children}</g>;
}

/** A moving group. `move` is a class from stories.css, like "a-bob". `delay` is in seconds. */
export function Move({ move, delay = 0, children }: { move: string; delay?: number; children: ReactNode }) {
  return (
    <g className={`anim ${move}`} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </g>
  );
}

/** The whole picture. */
export function Art({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="st-art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

// ---------------- Land and sky ----------------

/** Sky, sun, clouds, hills and grass. "woods" adds trees at the back. */
export function Land({ kind = "farm", sun = true }: { kind?: "farm" | "woods"; sun?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#e6f6ff" />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd16a" />
          <stop offset="1" stopColor="#5fae45" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#sky${id})`} />
      {sun && <Sun x={110} y={78} />}
      <Cloud x={330} y={70} s={1} delay={0} />
      <Cloud x={620} y={50} s={0.75} delay={-6} />
      {/* Far hills */}
      <path d="M0 250 Q120 170 260 230 T520 215 T800 225 V400 H0 Z" fill="#b8e39a" />
      <path d="M0 270 Q160 215 330 262 T640 250 T800 262 V400 H0 Z" fill="#a3d982" />
      {kind === "woods" && (
        <>
          <Tree x={40} y={278} s={0.9} delay={0} />
          <Tree x={700} y={270} s={1.05} delay={-1.2} />
          <Tree x={775} y={285} s={0.8} delay={-2} />
          <Tree x={115} y={292} s={0.7} delay={-0.6} />
        </>
      )}
      {/* Near grass */}
      <path d={`M0 ${GROUND - 14} Q200 ${GROUND - 30} 400 ${GROUND - 16} T800 ${GROUND - 18} V400 H0 Z`} fill={`url(#grass${id})`} />
      {/* A path */}
      <path d={`M300 400 Q360 ${GROUND + 30} 470 ${GROUND + 8} T640 ${GROUND - 6}`} stroke="#e9cf98" strokeWidth="34" fill="none" strokeLinecap="round" opacity="0.8" />
      <Flowers />
    </g>
  );
}

export function Sun({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="a-spin">
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x="-5" y="-62" width="10" height="20" rx="5" fill="#ffc94a" transform={`rotate(${i * 36})`} />
        ))}
      </Move>
      <circle r="36" fill="#ffd95e" stroke="#f6b733" strokeWidth="4" />
      <circle cx="-12" cy="-12" r="10" fill="#fff" opacity="0.45" />
    </g>
  );
}

export function Cloud({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="a-drift" delay={delay}>
        <g fill="#fff">
          <circle cx="-40" cy="8" r="24" />
          <circle cx="0" cy="-6" r="32" />
          <circle cx="40" cy="8" r="24" />
          <rect x="-64" y="8" width="128" height="24" rx="12" />
        </g>
      </Move>
    </g>
  );
}

export function Tree({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <Place x={x} y={y} s={s}>
      <rect x="-9" y="-70" width="18" height="70" rx="6" fill="#8b5a2b" />
      <Move move="a-sway-slow" delay={delay}>
        <g transform="translate(0 -70)">
          <circle cx="-28" cy="-14" r="34" fill="#4f9d3a" />
          <circle cx="26" cy="-18" r="36" fill="#5cae45" />
          <circle cx="0" cy="-52" r="40" fill="#6cc04f" />
          <circle cx="-10" cy="-62" r="12" fill="#fff" opacity="0.18" />
        </g>
      </Move>
    </Place>
  );
}

function Flowers() {
  const spots: [number, number, string][] = [
    [60, 340, "#ff7aa8"],
    [150, 365, "#ffd23f"],
    [250, 345, "#ffffff"],
    [560, 372, "#ff7aa8"],
    [690, 345, "#ffd23f"],
    [760, 378, "#ffffff"],
  ];
  return (
    <g>
      {spots.map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx="0" cy="-6" r="5" fill={c} transform={`rotate(${r})`} />
          ))}
          <circle r="4" fill="#f59e0b" />
        </g>
      ))}
    </g>
  );
}

// ---------------- People of the story ----------------

const PINK = "#ffb8cf";
const PINK_DARK = "#f48fb1";
const SNOUT = "#ff9dbd";
const PIG_LINE = "#c2557e";

/** A little pig, facing right. `scarf` tells the three pigs apart. */
export function Pig({ scarf, glasses, happy = true }: { scarf: string; glasses?: boolean; happy?: boolean }) {
  return (
    <g>
      <path d="M-46 -54 q-16 -4 -12 -16 q5 -9 11 -2 q4 7 -7 9" fill="none" stroke={PIG_LINE} strokeWidth="3.5" strokeLinecap="round" />
      <rect x="-34" y="-24" width="14" height="24" rx="6" fill={PINK_DARK} />
      <rect x="12" y="-24" width="14" height="24" rx="6" fill={PINK_DARK} />
      <ellipse cx="0" cy="-48" rx="48" ry="34" fill={PINK} stroke={PIG_LINE} strokeWidth="3" />
      <ellipse cx="-8" cy="-60" rx="24" ry="10" fill="#fff" opacity="0.4" />
      <rect x="-20" y="-22" width="14" height="22" rx="6" fill={PINK} stroke={PIG_LINE} strokeWidth="2.5" />
      <rect x="24" y="-22" width="14" height="22" rx="6" fill={PINK} stroke={PIG_LINE} strokeWidth="2.5" />
      <path d="M18 -66 q16 16 34 2" stroke={scarf} strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M26 -58 l-6 18 l12 -4 z" fill={scarf} />
      <Move move="a-nod">
        <path d="M24 -98 l-6 -22 l20 12 z" fill={PINK_DARK} stroke={PIG_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M50 -100 l8 -20 l10 18 z" fill={PINK_DARK} stroke={PIG_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="42" cy="-78" r="27" fill={PINK} stroke={PIG_LINE} strokeWidth="3" />
        <ellipse cx="65" cy="-72" rx="12" ry="10" fill={SNOUT} stroke={PIG_LINE} strokeWidth="2.5" />
        <ellipse cx="61" cy="-72" rx="2.2" ry="3.4" fill={PIG_LINE} />
        <ellipse cx="69" cy="-72" rx="2.2" ry="3.4" fill={PIG_LINE} />
        {glasses ? (
          <g>
            <rect x="32" y="-94" width="22" height="13" rx="5" fill="#2b2b3a" />
            <path d="M54 -88 h6" stroke="#2b2b3a" strokeWidth="3" />
            <rect x="35" y="-92" width="7" height="3" rx="1.5" fill="#fff" opacity="0.6" />
          </g>
        ) : (
          <g>
            <Move move="a-blink">
              <ellipse cx="47" cy="-87" rx="4.2" ry="5" fill="#3a2e39" />
            </Move>
            <circle cx="48.5" cy="-89" r="1.5" fill="#fff" />
          </g>
        )}
        <circle cx="38" cy="-70" r="6" fill="#ff6f9f" opacity="0.45" />
        {happy ? (
          <path d="M48 -60 q7 7 15 0" stroke={PIG_LINE} strokeWidth="2.8" fill="#fff" strokeLinecap="round" />
        ) : (
          <ellipse cx="54" cy="-58" rx="5" ry="6" fill={PIG_LINE} />
        )}
      </Move>
    </g>
  );
}

const WOLF = "#8d97ab";
const WOLF_LIGHT = "#d3d9e4";
const WOLF_LINE = "#4b5363";

/** The big bad wolf, facing right. `blowing` puffs his cheeks. `tired` gives sweat drops. */
export function Wolf({ blowing, tired }: { blowing?: boolean; tired?: boolean }) {
  return (
    <g>
      <Move move="a-wag">
        <path d="M-56 -78 q-46 -8 -54 -46 q24 12 52 18 z" fill={WOLF} stroke={WOLF_LINE} strokeWidth="3" strokeLinejoin="round" />
        <path d="M-102 -118 q6 8 14 10" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
      </Move>
      <rect x="-42" y="-34" width="18" height="34" rx="8" fill="#6f7a8f" />
      <rect x="14" y="-34" width="18" height="34" rx="8" fill="#6f7a8f" />
      <ellipse cx="-6" cy="-74" rx="60" ry="44" fill={WOLF} stroke={WOLF_LINE} strokeWidth="3" />
      <ellipse cx="14" cy="-62" rx="30" ry="24" fill={WOLF_LIGHT} />
      <rect x="-26" y="-32" width="18" height="32" rx="8" fill={WOLF} stroke={WOLF_LINE} strokeWidth="2.5" />
      <rect x="30" y="-32" width="18" height="32" rx="8" fill={WOLF} stroke={WOLF_LINE} strokeWidth="2.5" />
      <g transform="translate(46 -122)">
        <path d="M-26 -18 l-6 -38 l26 22 z" fill={WOLF} stroke={WOLF_LINE} strokeWidth="3" strokeLinejoin="round" />
        <path d="M-22 -24 l-3 -22 l14 12 z" fill="#f4a3b8" />
        <path d="M6 -24 l10 -36 l16 30 z" fill={WOLF} stroke={WOLF_LINE} strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="0" cy="0" rx="36" ry="32" fill={WOLF} stroke={WOLF_LINE} strokeWidth="3" />
        <path d="M16 -8 Q58 -10 72 6 Q62 24 16 22 Z" fill={WOLF_LIGHT} stroke={WOLF_LINE} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="70" cy="5" r="8" fill="#222" />
        <ellipse cx="6" cy="-12" rx="9" ry="10" fill="#fff" />
        <circle cx="9" cy="-11" r="5" fill="#222" />
        <path d="M-6 -28 L20 -20" stroke={WOLF_LINE} strokeWidth="5" strokeLinecap="round" />
        {blowing ? (
          <>
            <circle cx="22" cy="16" r="17" fill="#a3adc0" stroke={WOLF_LINE} strokeWidth="2.5" />
            <ellipse cx="62" cy="20" rx="7" ry="6" fill="#4a1f2a" />
          </>
        ) : (
          <>
            <path d="M24 16 Q48 24 66 16" stroke={WOLF_LINE} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M36 18 l4 8 l4 -7 M50 19 l4 8 l4 -8" fill="#fff" stroke={WOLF_LINE} strokeWidth="1.5" strokeLinejoin="round" />
          </>
        )}
        {tired && (
          <g fill="#7cc8ff">
            <Move move="a-drip">
              <path d="M-30 -16 q-6 10 0 14 q6 -4 0 -14 z" />
            </Move>
            <Move move="a-drip" delay={0.6}>
              <path d="M-40 4 q-5 9 0 12 q5 -3 0 -12 z" />
            </Move>
          </g>
        )}
      </g>
    </g>
  );
}

// ---------------- Houses ----------------

/** A house of straw. */
export function StrawHouse() {
  const strands = Array.from({ length: 13 }, (_, i) => -72 + i * 12);
  return (
    <g>
      <rect x="-82" y="-122" width="164" height="122" rx="8" fill="#f7d774" stroke="#b8860b" strokeWidth="3" />
      {strands.map((x) => (
        <path key={x} d={`M${x} -116 q3 56 -1 110`} stroke="#d9a532" strokeWidth="2.5" fill="none" />
      ))}
      <path d="M-108 -112 L0 -204 L108 -112 Z" fill="#f2c14e" stroke="#b8860b" strokeWidth="3" strokeLinejoin="round" />
      {[-80, -50, -20, 10, 40, 70].map((x) => (
        <path key={x} d={`M0 -196 L${x} -116`} stroke="#d9a532" strokeWidth="2.5" />
      ))}
      <path d="M-108 -112 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14" fill="#f2c14e" stroke="#b8860b" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-20 0 V-52 a20 20 0 0 1 40 0 V0 Z" fill="#a8672f" stroke="#7a4517" strokeWidth="3" />
      <circle cx="12" cy="-26" r="3" fill="#f7d774" />
      <circle cx="50" cy="-78" r="15" fill="#bfe6ff" stroke="#b8860b" strokeWidth="3" />
    </g>
  );
}

/** A house of sticks. */
export function StickHouse() {
  const sticks = Array.from({ length: 12 }, (_, i) => -78 + i * 14);
  return (
    <g>
      {sticks.map((x, i) => (
        <g key={x}>
          <rect x={x} y={-124 + (i % 3) * 3} width="13" height={124 - (i % 3) * 3} rx="5" fill={i % 2 ? "#a16a37" : "#bb8048"} stroke="#6b3f1a" strokeWidth="2" />
          <circle cx={x + 6} cy={-40 - (i % 4) * 18} r="2.5" fill="#6b3f1a" />
        </g>
      ))}
      <path d="M-104 -114 L0 -200 L104 -114 Z" fill="#8a5428" stroke="#5a3312" strokeWidth="3" strokeLinejoin="round" />
      {[-130, -152, -174].map((y) => {
        // Half the roof width at this height, so each stick stays on the roof.
        const half = (104 * (y + 200)) / 86 - 12;
        return <path key={y} d={`M${-half} ${y} L${half} ${y}`} stroke="#b07a45" strokeWidth="6" strokeLinecap="round" />;
      })}
      <path d="M-24 -190 L30 -226 M24 -190 L-30 -226" stroke="#6b3f1a" strokeWidth="7" strokeLinecap="round" />
      <path d="M-20 0 V-56 H20 V0 Z" fill="#5a3312" />
      <rect x="34" y="-92" width="34" height="30" fill="#bfe6ff" stroke="#5a3312" strokeWidth="4" />
      <path d="M51 -92 V-62 M34 -77 H68" stroke="#5a3312" strokeWidth="3" />
    </g>
  );
}

/** A strong house of bricks, with smoke from the chimney. */
export function BrickHouse({ lit = true }: { lit?: boolean }) {
  const rows = Array.from({ length: 8 }, (_, r) => r);
  return (
    <g>
      <rect x="54" y="-214" width="30" height="62" fill="#b44b30" stroke="#7d2e1c" strokeWidth="3" />
      <g fill="#e9eef5" opacity="0.9">
        {[0, 0.9, 1.8].map((d) => (
          <Move key={d} move="a-smoke" delay={d}>
            <circle cx="69" cy="-226" r="12" />
          </Move>
        ))}
      </g>
      <rect x="-92" y="-136" width="184" height="136" rx="4" fill="#d06446" stroke="#7d2e1c" strokeWidth="3" />
      {rows.map((r) =>
        Array.from({ length: 7 }, (_, c) => {
          const x = -90 + c * 28 - (r % 2 ? 14 : 0);
          const y = -134 + r * 16.5;
          const left = Math.max(x, -90);
          const right = Math.min(x + 26, 90);
          return right > left ? <rect key={`${r}-${c}`} x={left} y={y} width={right - left} height="13" rx="2" fill={(r + c) % 3 ? "#e0775a" : "#c85a3c"} /> : null;
        }),
      )}
      <path d="M-114 -132 L0 -218 L114 -132 Z" fill="#5d6680" stroke="#394057" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-80 -150 H80 M-50 -174 H50 M-24 -196 H24" stroke="#7a84a0" strokeWidth="3" />
      <path d="M-22 0 V-60 a22 22 0 0 1 44 0 V0 Z" fill="#6b3f1a" stroke="#4a2a10" strokeWidth="3" />
      <circle cx="13" cy="-30" r="3.5" fill="#ffd95e" />
      {[-62, 62].map((x) => (
        <g key={x}>
          <rect x={x - 20} y="-104" width="40" height="36" rx="4" fill={lit ? "#ffe28a" : "#bfe6ff"} stroke="#4a2a10" strokeWidth="4" />
          <path d={`M${x} -104 V-68 M${x - 20} -86 H${x + 20}`} stroke="#4a2a10" strokeWidth="3" />
        </g>
      ))}
    </g>
  );
}

// ---------------- Small things ----------------

/** A shadow under something standing on the ground. */
export const Shadow = ({ w = 60 }: { w?: number }) => <ellipse cx="0" cy="2" rx={w} ry={w * 0.16} fill="#2f5a1f" opacity="0.22" />;

/** Puffs of wind that blow to the right. */
export function Wind() {
  return (
    <g stroke="#ffffff" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.95">
      {[
        [-20, 0],
        [-40, 0.35],
        [-4, 0.7],
      ].map(([y, d], i) => (
        <Move key={i} move="a-blow" delay={d}>
          <path d={`M0 ${y} q40 -14 80 0 q30 10 52 -6`} />
        </Move>
      ))}
    </g>
  );
}

/** Bits of straw (or sticks) flying off in the wind. */
export function FlyingBits({ color }: { color: string }) {
  return (
    <g stroke={color} strokeWidth="5" strokeLinecap="round">
      {[0, 0.4, 0.8, 1.2, 1.6, 2].map((d, i) => (
        <Move key={i} move="a-fly-off" delay={d}>
          <path d={`M0 ${i * 14 - 40} l18 -6`} />
        </Move>
      ))}
    </g>
  );
}

export function Heart({ delay = 0 }: { delay?: number }) {
  return (
    <Move move="a-rise" delay={delay}>
      <path d="M0 8 C-20 -6 -12 -22 0 -12 C12 -22 20 -6 0 8 Z" fill="#ff5d8f" />
    </Move>
  );
}

export function Butterfly({ color = "#a78bfa", delay = 0 }: { color?: string; delay?: number }) {
  return (
    <Move move="a-flutter" delay={delay}>
      <ellipse cx="-8" cy="-4" rx="9" ry="12" fill={color} />
      <ellipse cx="8" cy="-4" rx="9" ry="12" fill={color} />
      <ellipse cx="-6" cy="8" rx="6" ry="7" fill={color} opacity="0.8" />
      <ellipse cx="6" cy="8" rx="6" ry="7" fill={color} opacity="0.8" />
      <rect x="-1.5" y="-12" width="3" height="24" rx="1.5" fill="#3a2e39" />
    </Move>
  );
}

/** A loose brick. */
export const Brick = () => <rect x="-16" y="-12" width="32" height="12" rx="2" fill="#d06446" stroke="#7d2e1c" strokeWidth="2" />;
