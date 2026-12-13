import { useId } from "react";
import { Art, Butterfly, GROUND, Heart, Land, Move, Place, Shadow } from "./kit";
import "./goldi.css";

/**
 * Goldilocks and the Three Bears.
 * No human faces: Goldilocks is always seen from behind (golden curls, red bow, blue dress, red shoes).
 */

// ---------------- Colours ----------------

const SKIN = "#f6c9a4";
const SKIN_LINE = "#d99a72";
const HAIR = "#fcd34d";
const HAIR_LINE = "#d4a017";
const DRESS = "#5b9cf0";
const DRESS_LINE = "#2f6bc4";
const SHOE = "#ef4444";
const SHOE_LINE = "#b91c1c";

/** Each bear has a colour. Their bowls, chairs and beds use the same colour. */
const PAPA = { fur: "#8a5a32", line: "#5a3519", belly: "#d9b08a", scarf: "#3b82f6" };
const MAMA = { fur: "#b07a45", line: "#7a4a22", belly: "#ecc9a0", scarf: "#a855f7" };
const BABY = { fur: "#d39a5e", line: "#9a6535", belly: "#f6dcb8", scarf: "#facc15" };

const WOOD = "#b77a43";
const WOOD_LINE = "#7a4a22";

// ---------------- Goldilocks (seen from behind) ----------------

/** Goldilocks from behind. Back of the head only, so no face. `pose` sets the arms and legs. */
export function Goldi({ pose = "walk", spoon }: { pose?: "walk" | "up" | "run"; spoon?: boolean }) {
  const arm = { stroke: SKIN, strokeWidth: 7, strokeLinecap: "round" as const, fill: "none" };
  return (
    <g>
      {/* Legs and shoes */}
      {pose === "run" ? (
        <g>
          <rect x="-12" y="-32" width="7" height="28" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          <ellipse cx="-9" cy="-4" rx="9" ry="5" fill={SHOE} stroke={SHOE_LINE} strokeWidth="2" />
          <rect x="5" y="-32" width="7" height="18" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          <ellipse cx="9" cy="-14" rx="8" ry="6" fill={SHOE} stroke={SHOE_LINE} strokeWidth="2" />
          <ellipse cx="9" cy="-14" rx="4" ry="3" fill="#7f1d1d" opacity="0.5" />
        </g>
      ) : (
        <g>
          <rect x="-12" y="-32" width="7" height="28" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          <rect x="5" y="-32" width="7" height="28" rx="3" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          <ellipse cx="-9" cy="-4" rx="9" ry="5" fill={SHOE} stroke={SHOE_LINE} strokeWidth="2" />
          <ellipse cx="9" cy="-4" rx="9" ry="5" fill={SHOE} stroke={SHOE_LINE} strokeWidth="2" />
        </g>
      )}
      {/* Arms */}
      {pose === "walk" && (
        <g>
          <path d="M-12 -72 L-24 -46" {...arm} />
          <path d="M12 -72 L24 -46" {...arm} />
        </g>
      )}
      {pose === "up" && (
        <g>
          <path d="M-12 -72 L-36 -100" {...arm} />
          <path d="M12 -72 L36 -100" {...arm} />
          <circle cx="-36" cy="-100" r="5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
          <circle cx="36" cy="-100" r="5" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
        </g>
      )}
      {pose === "run" && (
        <g>
          <path d="M-12 -72 L-32 -84" {...arm} />
          <path d="M12 -72 L32 -56" {...arm} />
        </g>
      )}
      {spoon && (
        <g transform="translate(36 -100) rotate(20)">
          <rect x="-2" y="-30" width="4" height="30" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
          <ellipse cx="0" cy="-34" rx="7" ry="9" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
        </g>
      )}
      {/* Dress, with a white sash bow at the back */}
      <path d="M-13 -78 Q0 -82 13 -78 L30 -30 Q0 -22 -30 -30 Z" fill={DRESS} stroke={DRESS_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-20 -56 Q0 -52 20 -56" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M0 -55 l-9 -6 v12 z M0 -55 l9 -6 v12 z" fill="#fff" stroke="#cbd5e1" strokeWidth="1" />
      <path d="M-16 -34 Q0 -28 16 -34" stroke="#fff" strokeWidth="2" fill="none" opacity="0.5" />
      {/* Golden curls: the back of her head */}
      <g fill={HAIR} stroke={HAIR_LINE} strokeWidth="2.5">
        {[
          [-20, -84, 9],
          [-21, -73, 8],
          [-12, -66, 8],
          [0, -64, 8],
          [12, -66, 8],
          [21, -73, 8],
          [20, -84, 9],
        ].map(([x, y, r]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r={r} />
        ))}
        <circle cx="0" cy="-94" r="21" />
      </g>
      {/* Hair strands falling down the back */}
      <path d="M-10 -108 q-6 16 -2 34 M0 -112 q-3 18 0 40 M10 -108 q6 16 2 34" stroke={HAIR_LINE} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
      <ellipse cx="-8" cy="-104" rx="8" ry="4" fill="#fff" opacity="0.45" />
      <RedBow x={0} y={-114} />
    </g>
  );
}

function RedBow({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 l-14 -8 v16 z M0 0 l14 -8 v16 z" fill={SHOE} stroke={SHOE_LINE} strokeWidth="2" strokeLinejoin="round" />
      <circle r="4" fill={SHOE} stroke={SHOE_LINE} strokeWidth="2" />
    </g>
  );
}

/** A dotted trail of little footprints from x1 to x2. */
function Steps({ x1, x2, y, n = 6 }: { x1: number; x2: number; y: number; n?: number }) {
  return (
    <g fill="#8a6a3a" opacity="0.35">
      {Array.from({ length: n }, (_, i) => {
        const x = x1 + ((x2 - x1) * i) / (n - 1);
        return <ellipse key={i} cx={x} cy={y + (i % 2 ? 6 : -4)} rx="6" ry="3.5" />;
      })}
    </g>
  );
}

// ---------------- The bears ----------------

type BearLook = { fur: string; line: string; belly: string; scarf: string };

/** A friendly bear, facing right. Mama wears a flower bow. */
export function Bear({ look, bow, face = "happy" }: { look: BearLook; bow?: boolean; face?: "happy" | "surprised" }) {
  const { fur, line, belly, scarf } = look;
  return (
    <g>
      <rect x="-32" y="-38" width="24" height="38" rx="11" fill={fur} stroke={line} strokeWidth="2.5" />
      <rect x="8" y="-38" width="24" height="38" rx="11" fill={fur} stroke={line} strokeWidth="2.5" />
      <ellipse cx="-36" cy="-80" rx="11" ry="26" fill={fur} stroke={line} strokeWidth="2.5" transform="rotate(16 -36 -80)" />
      <ellipse cx="0" cy="-78" rx="46" ry="50" fill={fur} stroke={line} strokeWidth="3" />
      <ellipse cx="8" cy="-70" rx="28" ry="34" fill={belly} />
      <ellipse cx="-16" cy="-104" rx="14" ry="7" fill="#fff" opacity="0.3" />
      <ellipse cx="36" cy="-82" rx="11" ry="27" fill={fur} stroke={line} strokeWidth="2.5" transform="rotate(-18 36 -82)" />
      <path d="M-28 -122 Q4 -108 36 -124" stroke={scarf} strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M-18 -118 l-10 28 l15 -5 z" fill={scarf} stroke={line} strokeWidth="1.5" strokeLinejoin="round" />
      <g transform="translate(10 -152)">
        <Move move="a-nod">
          <circle cx="-24" cy="-26" r="14" fill={fur} stroke={line} strokeWidth="2.5" />
          <circle cx="-24" cy="-26" r="7" fill={belly} />
          <circle cx="22" cy="-30" r="14" fill={fur} stroke={line} strokeWidth="2.5" />
          <circle cx="22" cy="-30" r="7" fill={belly} />
          <circle r="38" fill={fur} stroke={line} strokeWidth="3" />
          <ellipse cx="-12" cy="-20" rx="10" ry="6" fill="#fff" opacity="0.3" />
          <ellipse cx="24" cy="10" rx="20" ry="15" fill={belly} stroke={line} strokeWidth="2.5" />
          <ellipse cx="40" cy="3" rx="8" ry="6" fill="#3a2418" />
          <ellipse cx="38" cy="1" rx="3" ry="1.6" fill="#fff" opacity="0.6" />
          <Move move="a-blink">
            <ellipse cx="12" cy="-9" rx="4.5" ry={face === "surprised" ? 7 : 5.5} fill="#2b1d14" />
          </Move>
          <circle cx="13.5" cy="-11" r="1.6" fill="#fff" />
          <circle cx="0" cy="8" r="6" fill="#ff8a8a" opacity="0.4" />
          {face === "happy" ? (
            <path d="M22 17 q8 8 16 0" stroke="#3a2418" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          ) : (
            <ellipse cx="30" cy="19" rx="5" ry="6.5" fill="#3a2418" />
          )}
          {bow && (
            <g transform="translate(-24 -40)">
              <path d="M0 0 l-14 -9 v18 z M0 0 l14 -9 v18 z" fill="#f472b6" stroke="#be185d" strokeWidth="2" strokeLinejoin="round" />
              <circle r="4.5" fill="#fde047" stroke="#be185d" strokeWidth="1.5" />
            </g>
          )}
        </Move>
      </g>
    </g>
  );
}

// ---------------- The cottage ----------------

/** The bears' cottage. The door stands open and it is dark inside. */
export function Cottage() {
  return (
    <g>
      <rect x="54" y="-226" width="28" height="70" fill="#9b6a3d" stroke={WOOD_LINE} strokeWidth="3" />
      <g fill="#eef2f7" opacity="0.9">
        {[0, 0.9, 1.8].map((d) => (
          <Move key={d} move="a-smoke" delay={d}>
            <circle cx="68" cy="-238" r="11" />
          </Move>
        ))}
      </g>
      <rect x="-110" y="-140" width="220" height="140" rx="4" fill="#f3dcae" stroke="#a0703c" strokeWidth="3" />
      <path d="M-110 -70 H-30 M30 -70 H110" stroke="#c99a5c" strokeWidth="5" />
      <path d="M-138 -128 L0 -232 L138 -128 Z" fill="#c0563a" stroke="#8a3520" strokeWidth="3" strokeLinejoin="round" />
      {[-150, -172, -194].map((y) => {
        const half = (138 * (y + 232)) / 104 - 14;
        return <path key={y} d={`M${-half} ${y} H${half}`} stroke="#d97757" strokeWidth="4" strokeLinecap="round" />;
      })}
      {/* Open door: dark inside, door panel swung out */}
      <path d="M-28 0 V-68 a28 28 0 0 1 56 0 V0 Z" fill="#3b2414" stroke="#2a180c" strokeWidth="3" />
      <path d="M-28 0 V-68 L-50 -58 V6 Z" fill="#a8672f" stroke={WOOD_LINE} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="-44" cy="-28" r="3" fill="#ffd95e" />
      <ellipse cx="0" cy="6" rx="40" ry="7" fill="#b9a58a" />
      {/* Windows with flower boxes */}
      {[-72, 72].map((x) => (
        <g key={x}>
          <rect x={x - 20} y="-116" width="40" height="34" rx="4" fill="#bfe6ff" stroke={WOOD_LINE} strokeWidth="4" />
          <path d={`M${x} -116 V-82 M${x - 20} -99 H${x + 20}`} stroke={WOOD_LINE} strokeWidth="3" />
          <rect x={x - 24} y="-82" width="48" height="10" rx="3" fill="#8b5a2b" />
          {[-14, 0, 14].map((f) => (
            <circle key={f} cx={x + f} cy="-86" r="5" fill={f ? "#ff7aa8" : "#ffd23f"} />
          ))}
        </g>
      ))}
    </g>
  );
}

// ---------------- Inside the house ----------------

/** A room: wall, window, floor. `night` makes it dark with the moon outside. */
function Room({ night, win = 400 }: { night?: boolean; win?: number }) {
  const id = useId().replace(/:/g, "");
  const wall = night ? "#6d6a9c" : "#fde7c4";
  const stripe = night ? "#7a77aa" : "#f8d9a8";
  return (
    <g>
      <defs>
        <linearGradient id={`floor${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? "#8a6242" : "#c98d55"} />
          <stop offset="1" stopColor={night ? "#6e4b30" : "#a8703f"} />
        </linearGradient>
      </defs>
      <rect width="800" height="300" fill={wall} />
      {Array.from({ length: 20 }, (_, i) => (
        <rect key={i} x={i * 40 + 10} y="0" width="14" height="300" fill={stripe} />
      ))}
      <rect y="290" width="800" height="110" fill={`url(#floor${id})`} />
      {[320, 352, 386].map((y) => (
        <path key={y} d={`M0 ${y} H800`} stroke="#00000022" strokeWidth="2" />
      ))}
      <rect y="282" width="800" height="12" fill={night ? "#4f3a5e" : "#a0703c"} />
      {/* Window */}
      <g transform={`translate(${win} 40)`}>
        <rect x="-70" y="0" width="140" height="120" rx="8" fill={night ? "#1e2a5a" : "#9fdcff"} stroke="#7a4a22" strokeWidth="6" />
        {night ? (
          <g>
            <circle cx="30" cy="34" r="20" fill="#fff6c7" />
            <circle cx="40" cy="28" r="17" fill="#1e2a5a" />
            {[
              [-40, 26],
              [-14, 64],
              [-46, 92],
              [38, 88],
            ].map(([x, y], i) => (
              <Move key={i} move="a-blink" delay={i * 0.7}>
                <path d={`M${x} ${y - 6} l2 4 l5 1 l-4 3 l1 5 l-4 -3 l-4 3 l1 -5 l-4 -3 l5 -1 z`} fill="#fde68a" />
              </Move>
            ))}
          </g>
        ) : (
          <g>
            <circle cx="-36" cy="114" r="34" fill="#6cc04f" />
            <circle cx="30" cy="120" r="40" fill="#5cae45" />
            <rect x="-30" y="30" width="44" height="12" rx="6" fill="#fff" />
            <circle cx="-14" cy="30" r="12" fill="#fff" />
          </g>
        )}
        <path d="M0 0 V120 M-70 60 H70" stroke="#7a4a22" strokeWidth="5" />
        <path d="M-84 -6 Q-66 60 -86 128 L-60 128 Q-70 60 -54 -6 Z" fill={night ? "#a75b8a" : "#ef6b6b"} />
        <path d="M84 -6 Q66 60 86 128 L60 128 Q70 60 54 -6 Z" fill={night ? "#a75b8a" : "#ef6b6b"} />
        <rect x="-92" y="-12" width="184" height="10" rx="5" fill="#7a4a22" />
      </g>
    </g>
  );
}

/** A soft shadow on the wooden floor. */
const FloorShadow = ({ w = 60 }: { w?: number }) => <ellipse cx="0" cy="2" rx={w} ry={w * 0.14} fill="#4a2a10" opacity="0.25" />;

/** A table with a cloth. Its top is at y = -126. */
function Table({ w = 440 }: { w?: number }) {
  const half = w / 2;
  return (
    <g>
      <FloorShadow w={half} />
      <rect x={-half + 14} y="-104" width="18" height="104" rx="5" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
      <rect x={half - 32} y="-104" width="18" height="104" rx="5" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
      <rect x={-half} y="-112" width={w} height="14" rx="5" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
      <rect x={-half - 6} y="-128" width={w + 12} height="28" rx="6" fill="#fff" stroke="#e7a3a3" strokeWidth="2.5" />
      {Array.from({ length: Math.floor(w / 24) }, (_, i) => (
        <rect key={i} x={-half + 4 + i * 24} y="-120" width="12" height="12" rx="2" fill="#f87171" opacity="0.7" />
      ))}
    </g>
  );
}

/** A bowl of porridge. It sits on (0, 0). */
function Bowl({ color, line, kind }: { color: string; line: string; kind: "hot" | "cold" | "empty" }) {
  const top = kind === "cold" ? "#dbe8ef" : kind === "empty" ? "#fff7e6" : "#f3e2b3";
  return (
    <g>
      <path d="M-42 -26 H42 Q40 2 0 2 Q-40 2 -42 -26 Z" fill={color} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="0" cy="-26" rx="42" ry="9" fill={top} stroke={line} strokeWidth="3" />
      <ellipse cx="-22" cy="-12" rx="7" ry="4" fill="#fff" opacity="0.45" />
      {kind === "hot" && (
        <g>
          <ellipse cx="6" cy="-28" rx="12" ry="3" fill="#e8cf8f" />
          <g stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.95">
            {[-18, 0, 18].map((x, i) => (
              <Move key={x} move="a-smoke" delay={i * 0.6}>
                <path d={`M${x} -38 q-8 -10 0 -20 q8 -10 0 -20`} />
              </Move>
            ))}
          </g>
        </g>
      )}
      {kind === "cold" && (
        <g transform="translate(26 -58)">
          <Move move="a-sway-slow">
            <g stroke="#7cc8ff" strokeWidth="3.5" strokeLinecap="round">
              <path d="M0 -12 V12 M-10 -6 L10 6 M-10 6 L10 -6" />
            </g>
          </Move>
        </g>
      )}
      {kind === "empty" && (
        <g>
          <path d="M-20 -27 q6 3 10 0 M8 -25 q5 2 8 0" stroke="#e8cf8f" strokeWidth="3" fill="none" strokeLinecap="round" />
          <g transform="translate(30 -30) rotate(35)">
            <rect x="-2" y="-34" width="4" height="34" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
          </g>
        </g>
      )}
    </g>
  );
}

/** A chair, seen from the front. "soft" has pink cushions. "broken" lies in bits on the floor. */
function Chair({ color, line, kind }: { color: string; line: string; kind: "hard" | "soft" | "broken" }) {
  if (kind === "broken") {
    return (
      <g>
        <FloorShadow w={60} />
        <Move move="goldi-shake">
          <g fill={color} stroke={line} strokeWidth="2.5">
            <rect x="-64" y="-12" width="10" height="52" rx="3" transform="rotate(-70 -64 -12)" />
            <rect x="34" y="-40" width="10" height="44" rx="3" transform="rotate(30 34 -40)" />
            <rect x="-30" y="-30" width="84" height="12" rx="4" transform="rotate(-14 -30 -30)" />
            <rect x="-16" y="-14" width="10" height="40" rx="3" transform="rotate(80 -16 -14)" />
            <g transform="translate(-40 -46) rotate(-24)">
              <rect x="0" y="0" width="64" height="12" rx="5" />
              <rect x="0" y="0" width="9" height="40" rx="3" />
              <rect x="55" y="0" width="9" height="28" rx="3" />
            </g>
          </g>
        </Move>
      </g>
    );
  }
  return (
    <g>
      <FloorShadow w={50} />
      <g fill={color} stroke={line} strokeWidth="2.5">
        <rect x="-38" y="-150" width="10" height="94" rx="3" />
        <rect x="28" y="-150" width="10" height="94" rx="3" />
        <rect x="-40" y="-156" width="80" height="16" rx="6" />
        <rect x="-36" y="-120" width="72" height="10" rx="4" />
        <rect x="-36" y="-56" width="10" height="56" rx="3" />
        <rect x="26" y="-56" width="10" height="56" rx="3" />
        <rect x="-44" y="-66" width="88" height="13" rx="4" />
      </g>
      <rect x="-30" y="-152" width="30" height="5" rx="2.5" fill="#fff" opacity="0.35" />
      {kind === "soft" && (
        <g>
          <rect x="-34" y="-146" width="68" height="78" rx="18" fill="#f9a8d4" stroke="#db2777" strokeWidth="2.5" />
          <ellipse cx="0" cy="-70" rx="48" ry="14" fill="#f9a8d4" stroke="#db2777" strokeWidth="2.5" />
          {[
            [-14, -122],
            [14, -122],
            [0, -100],
          ].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" fill="#db2777" />
          ))}
          <ellipse cx="-16" cy="-136" rx="10" ry="4" fill="#fff" opacity="0.45" />
        </g>
      )}
    </g>
  );
}

/** A bed, side view, head end on the left. `messy` rumples it. `sleeper` shows golden curls on the pillow. */
function Bed({ w, cover, line, messy, sleeper }: { w: number; cover: string; line: string; messy?: boolean; sleeper?: boolean }) {
  const L = -w / 2;
  const R = w / 2;
  return (
    <g>
      <FloorShadow w={w / 2} />
      <rect x={L} y="-124" width="18" height="124" rx="6" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
      <circle cx={L + 9} cy="-128" r="10" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
      <rect x={R - 18} y="-86" width="18" height="86" rx="6" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
      <circle cx={R - 9} cy="-90" r="9" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
      <rect x={L + 10} y="-48" width={w - 20} height="16" rx="4" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
      <rect x={L + 16} y="-70" width={w - 32} height="24" rx="8" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
      <ellipse cx={L + 46} cy={messy ? -80 : -78} rx="28" ry="12" fill="#fff" stroke="#cbd5e1" strokeWidth="2.5" transform={messy ? `rotate(-14 ${L + 46} -80)` : undefined} />
      {sleeper && (
        <g>
          <g fill={HAIR} stroke={HAIR_LINE} strokeWidth="2.5">
            {[
              [L + 30, -90, 11],
              [L + 48, -98, 13],
              [L + 66, -90, 11],
              [L + 36, -76, 10],
              [L + 60, -76, 10],
              [L + 48, -82, 12],
            ].map(([x, y, r]) => (
              <circle key={`${x}${y}`} cx={x} cy={y} r={r} />
            ))}
          </g>
          <RedBow x={L + 48} y={-112} s={0.85} />
        </g>
      )}
      {sleeper ? (
        <g transform={`translate(${L + 64} -44)`}>
          <Move move="a-breathe">
            <path d={`M0 0 V-30 Q${(w - 80) / 2} -64 ${w - 80} -30 V0 Z`} fill={cover} stroke={line} strokeWidth="3" strokeLinejoin="round" />
          </Move>
        </g>
      ) : messy ? (
        <path
          d={`M${L + 60} -44 V-70 Q${L + 80} -84 ${L + 100} -70 Q${L + 120} -88 ${R - 30} -68 V-20 l-12 10 l-8 -14 V-44 Z`}
          fill={cover}
          stroke={line}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      ) : (
        <path d={`M${L + 64} -44 V-72 H${R - 18} V-44 Z`} fill={cover} stroke={line} strokeWidth="3" />
      )}
      <circle cx={L + 100} cy="-56" r="3" fill="#fff" opacity="0.6" />
      <circle cx={R - 40} cy="-58" r="3" fill="#fff" opacity="0.6" />
    </g>
  );
}

/** A big mark above a head, like "!" or "?". */
function Mark({ x, y, text, color = "#ef4444", delay = 0 }: { x: number; y: number; text: string; color?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="goldi-pop" delay={delay}>
        <text x="0" y="0" textAnchor="middle" fontSize="40" fontWeight="900" fill={color} stroke="#fff" strokeWidth="3" paintOrder="stroke">
          {text}
        </text>
      </Move>
    </g>
  );
}

// ---------------- The scenes ----------------

/** 1. Goldilocks walks in the woods and finds a little house. The door is open. */
function Scene1() {
  return (
    <Art label="Goldilocks walks in the woods to a little house with an open door">
      <Land kind="woods" />
      <Place x={540} y={GROUND - 4}>
        <Shadow w={130} />
        <Cottage />
      </Place>
      <Steps x1={80} x2={200} y={GROUND + 30} />
      <Place x={260} y={GROUND + 30} s={1.2}>
        <Shadow w={30} />
        <Move move="a-hop">
          <Goldi />
        </Move>
      </Place>
      <g transform="translate(360 160)">
        <Butterfly color="#f472b6" />
      </g>
      <g transform="translate(680 120)">
        <Butterfly color="#facc15" delay={-2} />
      </g>
    </Art>
  );
}

/** 2. Three bowls: too hot, too cold, just right. She eats the little one all up. */
function Scene2() {
  return (
    <Art label="Three bowls of porridge: one too hot, one too cold, and the little one eaten up">
      <Room win={140} />
      <Place x={420} y={GROUND + 10}>
        <Table w={480} />
      </Place>
      <Place x={260} y={GROUND - 116} s={1.25}>
        <Bowl color={PAPA.scarf} line="#1d4ed8" kind="hot" />
      </Place>
      <Place x={420} y={GROUND - 116}>
        <Bowl color={MAMA.scarf} line="#7e22ce" kind="cold" />
      </Place>
      <Place x={570} y={GROUND - 116} s={0.72}>
        <Bowl color={BABY.scarf} line="#ca8a04" kind="empty" />
      </Place>
      <Place x={580} y={392} s={1.25}>
        <Move move="a-hop">
          <Goldi pose="up" spoon />
        </Move>
      </Place>
      <g transform="translate(640 150)">
        <Heart />
      </g>
      <g transform="translate(520 140)">
        <Heart delay={1.2} />
      </g>
    </Art>
  );
}

/** 3. Three chairs: too hard, too soft, and the little one breaks. Crack! */
function Scene3() {
  return (
    <Art label="A big hard chair, a soft middle chair, and the little chair broken on the floor">
      <Room win={620} />
      <Place x={150} y={GROUND + 20} s={1.45}>
        <Chair color={WOOD} line={WOOD_LINE} kind="hard" />
      </Place>
      <Place x={340} y={GROUND + 20} s={1.1}>
        <Chair color="#c98d55" line={WOOD_LINE} kind="soft" />
      </Place>
      <Place x={520} y={GROUND + 40} s={1.2}>
        <Chair color="#e0a96d" line={WOOD_LINE} kind="broken" />
      </Place>
      {/* Crack! */}
      <g transform="translate(500 230)">
        <Move move="goldi-pop">
          <path
            d="M0 -48 L12 -20 L44 -30 L24 -4 L48 18 L16 16 L8 46 L-6 18 L-40 30 L-22 2 L-46 -22 L-14 -18 Z"
            fill="#fde047"
            stroke="#f59e0b"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <text x="0" y="8" textAnchor="middle" fontSize="18" fontWeight="900" fill="#b91c1c">
            CRACK!
          </text>
        </Move>
      </g>
      <Place x={680} y={GROUND + 50} s={1.3}>
        <FloorShadow w={28} />
        <Move move="a-cheer">
          <Goldi pose="up" />
        </Move>
      </Place>
    </Art>
  );
}

/** 4. Upstairs: big bed, middle bed, and Goldilocks fast asleep in the little bed. */
function Scene4() {
  return (
    <Art label="Three beds at night, and Goldilocks asleep in the little bed">
      <Room night win={400} />
      <Place x={160} y={GROUND + 30} s={1.15}>
        <Bed w={210} cover={PAPA.scarf} line="#1d4ed8" messy />
      </Place>
      <Place x={400} y={GROUND + 30}>
        <Bed w={180} cover={MAMA.scarf} line="#7e22ce" messy />
      </Place>
      <Place x={640} y={GROUND + 30} s={1.05}>
        <Bed w={160} cover={BABY.scarf} line="#ca8a04" sleeper />
      </Place>
      {[0, 0.9, 1.8].map((d, i) => (
        <g key={d} transform={`translate(${600 + i * 22} ${200 - i * 16})`}>
          <Move move="a-rise" delay={d}>
            <text x="0" y="0" fontSize={26 + i * 8} fontWeight="800" fill="#fff" opacity="0.9">
              z
            </text>
          </Move>
        </g>
      ))}
    </Art>
  );
}

/** 5. The three bears come home. Someone ate the food and broke the chair! */
function Scene5() {
  return (
    <Art label="The three bears come home and find the empty bowl and the broken chair">
      <Room win={420} />
      <Place x={640} y={GROUND + 10} s={0.9}>
        <Table w={240} />
      </Place>
      <Place x={590} y={GROUND - 104}>
        <Bowl color={PAPA.scarf} line="#1d4ed8" kind="hot" />
      </Place>
      <Place x={680} y={GROUND - 104} s={0.65}>
        <Bowl color={BABY.scarf} line="#ca8a04" kind="empty" />
      </Place>
      <Place x={470} y={GROUND + 52} s={0.8}>
        <Chair color="#e0a96d" line={WOOD_LINE} kind="broken" />
      </Place>
      <Place x={120} y={GROUND + 30} s={1.05}>
        <FloorShadow w={50} />
        <Move move="a-breathe">
          <Bear look={PAPA} face="surprised" />
        </Move>
      </Place>
      <Place x={250} y={GROUND + 34} s={0.88}>
        <FloorShadow w={44} />
        <Move move="a-breathe">
          <Bear look={MAMA} bow face="surprised" />
        </Move>
      </Place>
      <Place x={360} y={GROUND + 44} s={0.6}>
        <FloorShadow w={34} />
        <Move move="a-hop">
          <Bear look={BABY} face="surprised" />
        </Move>
      </Place>
      <Mark x={404} y={244} text="!" />
      <Mark x={150} y={84} text="?" color="#2563eb" delay={0.4} />
      <Mark x={278} y={110} text="?" color="#7e22ce" delay={0.8} />
    </Art>
  );
}

/** 6. Goldilocks wakes, sees the bears, and runs all the way home. */
function Scene6() {
  return (
    <Art label="Goldilocks runs away home while the three bears watch from their house">
      <Land kind="woods" />
      <Place x={180} y={GROUND - 6} s={0.85}>
        <Shadow w={110} />
        <Cottage />
      </Place>
      <Place x={320} y={GROUND + 6} s={0.7}>
        <Shadow w={40} />
        <Bear look={PAPA} face="surprised" />
      </Place>
      <Place x={405} y={GROUND + 12} s={0.58}>
        <Shadow w={34} />
        <Bear look={MAMA} bow face="surprised" />
      </Place>
      <Place x={475} y={GROUND + 18} s={0.42}>
        <Shadow w={26} />
        <Move move="a-hop">
          <Bear look={BABY} face="surprised" />
        </Move>
      </Place>
      <Mark x={500} y={200} text="!" />
      <Steps x1={540} x2={640} y={GROUND + 40} n={5} />
      <g fill="#eadcc0">
        {[0, 0.5].map((d, i) => (
          <g key={d} transform={`translate(${656 - i * 14} ${GROUND + 44})`}>
            <Move move="a-smoke" delay={d}>
              <circle r="10" />
            </Move>
          </g>
        ))}
      </g>
      <Place x={700} y={GROUND + 50} s={1.1}>
        <Shadow w={26} />
        <Move move="a-run">
          <Goldi pose="run" />
        </Move>
      </Place>
    </Art>
  );
}

export const GOLDI_ART = {
  "goldi-1": Scene1,
  "goldi-2": Scene2,
  "goldi-3": Scene3,
  "goldi-4": Scene4,
  "goldi-5": Scene5,
  "goldi-6": Scene6,
};
