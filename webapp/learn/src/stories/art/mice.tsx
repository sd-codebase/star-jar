import { useId, type ReactNode } from "react";
import { Art, Butterfly, GROUND, Heart, Land, Move, Place, Shadow } from "./kit";
import "./mice.css";

/**
 * The Town Mouse and the Country Mouse.
 * Country Mouse: brown-grey, a green scarf and a little straw hat.
 * Town Mouse: light grey, a pink bow and a tiny pearl necklace.
 */

// ---------------- Colours ----------------

type Look = { fur: string; line: string; belly: string };
const COUNTRY: Look = { fur: "#a08c78", line: "#6b5847", belly: "#e2d3c0" };
const TOWN: Look = { fur: "#cdd1dc", line: "#7d8496", belly: "#f3f4f8" };
const PINK = "#f6b6c6";
const PINK_LINE = "#c97f93";

// ---------------- The mice ----------------

type Face = "happy" | "scared" | "snooty";
type Arm = "rest" | "hold" | "wave";

/**
 * A mouse, facing right, about 110 tall. Feet on (0, 0).
 * `hold` is drawn in the paw (only with arm = "hold").
 */
export function Mouse({
  town,
  face = "happy",
  arm = "rest",
  hold,
  nibble,
  shake,
}: {
  town?: boolean;
  face?: Face;
  arm?: Arm;
  hold?: ReactNode;
  nibble?: boolean;
  shake?: boolean;
}) {
  const { fur, line, belly } = town ? TOWN : COUNTRY;
  const body = (
    <g>
      {/* Tail */}
      <path d="M-26 -14 C-62 -8 -58 -52 -92 -40" stroke={PINK_LINE} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M-26 -14 C-62 -8 -58 -52 -92 -40" stroke={PINK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* Back foot */}
      <ellipse cx="-12" cy="-4" rx="12" ry="5.5" fill={PINK} stroke={PINK_LINE} strokeWidth="2.5" />
      {/* Body */}
      <ellipse cx="-2" cy="-36" rx="29" ry="33" fill={fur} stroke={line} strokeWidth="3" />
      <ellipse cx="9" cy="-30" rx="16" ry="22" fill={belly} />
      <ellipse cx="-14" cy="-52" rx="8" ry="5" fill="#fff" opacity="0.35" />
      {/* Front foot */}
      <ellipse cx="17" cy="-4" rx="13" ry="5.5" fill={PINK} stroke={PINK_LINE} strokeWidth="2.5" />
      {/* Scarf or pearls */}
      {town ? (
        <g fill="#fff" stroke="#aab0c0" strokeWidth="1.2">
          {[0, 0.17, 0.34, 0.5, 0.66, 0.83, 1].map((t) => {
            const x = (1 - t) ** 2 * -8 + 2 * t * (1 - t) * 12 + t ** 2 * 30;
            const y = (1 - t) ** 2 * -60 + 2 * t * (1 - t) * -46 + t ** 2 * -58;
            return <circle key={t} cx={x} cy={y} r="3.4" />;
          })}
        </g>
      ) : (
        <g>
          <path d="M-10 -56 l-10 26 l14 -2 z" fill="#2fae5f" stroke="#1d7a40" strokeWidth="2" strokeLinejoin="round" />
          <path d="M-12 -60 Q10 -46 32 -58" stroke="#1d7a40" strokeWidth="11" fill="none" strokeLinecap="round" />
          <path d="M-12 -60 Q10 -46 32 -58" stroke="#2fae5f" strokeWidth="7" fill="none" strokeLinecap="round" />
        </g>
      )}
      {/* Head */}
      <g transform={face === "snooty" ? "rotate(-14 12 -68)" : undefined}>
        <Head town={town} face={face} nibble={nibble} look={{ fur, line, belly }} />
      </g>
      {/* Arm */}
      {arm === "rest" && <ellipse cx="14" cy="-38" rx="6.5" ry="13" fill={fur} stroke={line} strokeWidth="2.5" transform="rotate(-24 14 -38)" />}
      {arm === "hold" && (
        <g>
          <ellipse cx="28" cy="-46" rx="14" ry="6.5" fill={fur} stroke={line} strokeWidth="2.5" transform="rotate(-20 28 -46)" />
          <g transform="translate(44 -54)">{hold}</g>
          <circle cx="40" cy="-50" r="5" fill={PINK} stroke={PINK_LINE} strokeWidth="2" />
        </g>
      )}
      {arm === "wave" && (
        <g transform="translate(16 -46)">
          <Move move="mice-wave">
            <rect x="0" y="-6" width="34" height="12" rx="6" fill={fur} stroke={line} strokeWidth="2.5" />
            <circle cx="36" cy="0" r="7" fill={PINK} stroke={PINK_LINE} strokeWidth="2" />
          </Move>
        </g>
      )}
      {/* Fear drops */}
      {face === "scared" && (
        <g fill="#7cc8ff">
          <Move move="a-drip">
            <path d="M-10 -112 q-6 10 0 14 q6 -4 0 -14 z" />
          </Move>
          <Move move="a-drip" delay={0.6}>
            <path d="M-26 -100 q-5 9 0 12 q5 -3 0 -12 z" />
          </Move>
        </g>
      )}
    </g>
  );
  return shake ? <Move move="mice-shake">{body}</Move> : body;
}

function Head({ town, face, nibble, look }: { town?: boolean; face: Face; nibble?: boolean; look: Look }) {
  const { fur, line } = look;
  const inner = (
    <g>
      {/* Ears */}
      <circle cx="-12" cy="-88" r="14" fill={fur} stroke={line} strokeWidth="2.5" />
      <circle cx="-12" cy="-88" r="7.5" fill={PINK} />
      <path d="M-6 -74 C-6 -92 14 -97 28 -89 C40 -83 54 -75 58 -68 C54 -60 40 -54 24 -53 C6 -52 -6 -60 -6 -74 Z" fill={fur} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="3" cy="-96" r="16" fill={fur} stroke={line} strokeWidth="2.5" />
      <circle cx="4" cy="-95" r="9" fill={PINK} />
      <ellipse cx="12" cy="-82" rx="7" ry="4" fill="#fff" opacity="0.45" />
      {/* Eye */}
      {face === "snooty" ? (
        <path d="M24 -78 q6 5 12 0" stroke="#2b2230" strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <Move move="a-blink">
            <ellipse cx="30" cy="-76" rx={face === "scared" ? 5.5 : 4.5} ry={face === "scared" ? 7 : 5.5} fill="#2b2230" />
          </Move>
          <circle cx="31.5" cy="-78" r="1.7" fill="#fff" />
        </g>
      )}
      {town && <path d="M34 -82 l4 -5 M31 -83 l2 -6" stroke="#2b2230" strokeWidth="1.8" strokeLinecap="round" />}
      {face === "scared" && <path d="M22 -88 q8 -6 16 -2" stroke={line} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
      {/* Nose and whiskers */}
      <circle cx="58" cy="-68" r="5" fill="#f472b6" stroke="#be4b85" strokeWidth="1.5" />
      <path d="M48 -67 l20 -8 M48 -64 l21 1 M48 -61 l18 7" stroke={line} strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      <circle cx="22" cy="-63" r="5.5" fill="#ff8aa8" opacity="0.4" />
      {/* Mouth */}
      {face === "happy" && <path d="M36 -60 q6 6 12 0" stroke={line} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
      {face === "scared" && <ellipse cx="42" cy="-58" rx="4" ry="5" fill="#5a2a3a" />}
      {face === "snooty" && <path d="M38 -58 h9" stroke={line} strokeWidth="2.5" strokeLinecap="round" />}
      {/* Hat or bow */}
      {town ? (
        <g transform="translate(-4 -110)">
          <path d="M0 0 l-14 -9 v18 z M0 0 l14 -9 v18 z" fill="#f472b6" stroke="#be185d" strokeWidth="2" strokeLinejoin="round" />
          <circle r="4.5" fill="#f9a8d4" stroke="#be185d" strokeWidth="1.5" />
        </g>
      ) : (
        <g transform="translate(22 -94) rotate(14)">
          <path d="M-13 -1 Q-12 -20 0 -20 Q12 -20 13 -1 Z" fill="#f2cf6b" stroke="#b8860b" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="-13" y="-8" width="26" height="5" fill="#e0533d" />
          <ellipse cx="0" cy="0" rx="25" ry="5.5" fill="#f2cf6b" stroke="#b8860b" strokeWidth="2.5" />
          <path d="M-18 0 h6 M-4 1 h6 M10 0 h6" stroke="#d9a532" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
  return <Move move={nibble ? "mice-nibble" : "a-nod"}>{inner}</Move>;
}

// ---------------- Food and things ----------------

const Seed = ({ x = 0, y = 0, r = 0 }: { x?: number; y?: number; r?: number }) => (
  <ellipse cx={x} cy={y} rx="6" ry="4" fill="#e7c27a" stroke="#a87b32" strokeWidth="1.8" transform={`rotate(${r} ${x} ${y})`} />
);

/** A little pile of seeds and corn bits on the ground. */
function Seeds({ n = 7 }: { n?: number }) {
  const spots: [number, number, number][] = [
    [-26, -4, 20],
    [-10, -6, -30],
    [6, -4, 10],
    [22, -5, -15],
    [-16, -14, 40],
    [2, -14, 0],
    [16, -13, 25],
    [-4, -22, -20],
  ];
  return (
    <g>
      {spots.slice(0, n).map(([x, y, r], i) => (
        <Seed key={i} x={x} y={y} r={r} />
      ))}
      <circle cx="34" cy="-4" r="4.5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
      <circle cx="-38" cy="-3" r="4.5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
    </g>
  );
}

/** A tall corn plant with a cob. Stands on (0, 0). */
export function Corn({ delay = 0, s = 1 }: { delay?: number; s?: number }) {
  return (
    <g transform={`scale(${s})`}>
      <Move move="a-sway-slow" delay={delay}>
        <rect x="-5" y="-200" width="10" height="200" rx="5" fill="#5fae45" stroke="#3f7d2c" strokeWidth="2.5" />
        <path d="M0 -60 Q-50 -80 -64 -40 Q-36 -66 0 -48 Z" fill="#6cc04f" stroke="#3f7d2c" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M0 -110 Q50 -130 66 -92 Q38 -116 0 -98 Z" fill="#6cc04f" stroke="#3f7d2c" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M0 -160 Q-44 -186 -58 -150 Q-32 -172 0 -150 Z" fill="#6cc04f" stroke="#3f7d2c" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M0 -200 l-8 -22 M0 -200 l2 -26 M0 -200 l10 -20" stroke="#d9a532" strokeWidth="3" strokeLinecap="round" />
        <g transform="translate(12 -128) rotate(18)">
          <ellipse cx="0" cy="0" rx="11" ry="26" fill="#facc15" stroke="#ca8a04" strokeWidth="2.5" />
          <path d="M-6 -14 h12 M-8 -4 h16 M-8 6 h16 M-6 16 h12" stroke="#eab308" strokeWidth="2" />
          <path d="M-12 18 Q-16 -10 -4 -30 Q-8 0 0 26 Z" fill="#86d36a" stroke="#3f7d2c" strokeWidth="2" strokeLinejoin="round" />
        </g>
      </Move>
    </g>
  );
}

/** A grassy bank with Country Mouse's round hole. The hole's middle is at (0, 0). */
export function Bank() {
  return (
    <g>
      <path d="M-170 6 Q-160 -110 -30 -118 Q120 -122 170 6 Z" fill="#7cc25a" />
      <path d="M-170 6 Q-160 -110 -30 -118 Q120 -122 170 6" fill="none" stroke="#4f8f36" strokeWidth="3" />
      <path d="M-120 -70 Q-90 -104 -30 -106" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.25" />
      {/* Grass tufts on top */}
      {[-110, -50, 20, 90].map((x, i) => (
        <path key={x} d={`M${x - 8} ${-100 + (i % 2) * 8} l4 -14 l4 10 l4 -16 l4 12`} stroke="#3f7d2c" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {/* The hole */}
      <path d="M-46 4 V-30 a46 46 0 0 1 92 0 V4 Z" fill="#9a6b3f" stroke="#6b4423" strokeWidth="3" />
      <path d="M-36 4 V-28 a36 36 0 0 1 72 0 V4 Z" fill="#3a2618" />
      {/* Little flowers by the door */}
      {[
        [-80, -16, "#ff7aa8"],
        [70, -22, "#ffd23f"],
      ].map(([x, y, c]) => (
        <g key={String(x)} transform={`translate(${x} ${y})`}>
          <path d="M0 0 V20" stroke="#3f7d2c" strokeWidth="2.5" />
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx="0" cy="-6" r="5" fill={String(c)} transform={`rotate(${r})`} />
          ))}
          <circle r="4" fill="#f59e0b" />
        </g>
      ))}
    </g>
  );
}

/** Town Mouse's little suitcase. Sits on (0, 0). */
function Case() {
  return (
    <g>
      <path d="M-8 -30 v-6 a4 4 0 0 1 4 -4 h8 a4 4 0 0 1 4 4 v6" stroke="#9d174d" strokeWidth="3" fill="none" />
      <rect x="-22" y="-30" width="44" height="30" rx="5" fill="#f472b6" stroke="#9d174d" strokeWidth="2.5" />
      <path d="M-22 -16 h44" stroke="#9d174d" strokeWidth="2" />
      <circle cx="0" cy="-16" r="3" fill="#fde047" />
    </g>
  );
}

/** A tiered pink cake on a plate. Sits on (0, 0). */
export function Cake() {
  return (
    <g>
      <ellipse cx="0" cy="0" rx="70" ry="9" fill="#fff" stroke="#c7cbd6" strokeWidth="2.5" />
      <rect x="-54" y="-48" width="108" height="46" rx="8" fill="#fbcfe8" stroke="#db2777" strokeWidth="2.5" />
      <path d="M-54 -38 q9 12 18 0 q9 12 18 0 q9 12 18 0 q9 12 18 0 q9 12 18 0 q9 12 18 0" fill="#fff" stroke="#f9a8d4" strokeWidth="2" />
      <rect x="-34" y="-84" width="68" height="38" rx="8" fill="#fbcfe8" stroke="#db2777" strokeWidth="2.5" />
      <path d="M-34 -74 q8.5 11 17 0 q8.5 11 17 0 q8.5 11 17 0 q8.5 11 17 0" fill="#fff" stroke="#f9a8d4" strokeWidth="2" />
      <circle cx="0" cy="-92" r="9" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
      <path d="M0 -100 q4 -10 10 -12" stroke="#3f7d2c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="-3" cy="-95" r="2.5" fill="#fff" opacity="0.7" />
      {[-36, -12, 12, 36].map((x) => (
        <circle key={x} cx={x} cy="-18" r="3" fill="#ef4444" />
      ))}
      <ellipse cx="-36" cy="-60" rx="6" ry="10" fill="#fff" opacity="0.4" />
    </g>
  );
}

/** A big wedge of cheese with holes. Sits on (0, 0). */
function Cheese({ bitten }: { bitten?: boolean }) {
  return (
    <g>
      <path
        d={bitten ? "M-44 0 V-34 L40 -58 V-30 q-12 4 -10 14 q-8 6 0 16 Z" : "M-44 0 V-34 L40 -58 V0 Z"}
        fill="#fcd34d"
        stroke="#c58a0c"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M-44 -34 L40 -58 L52 -50 L-30 -28 Z" fill="#fde68a" stroke="#c58a0c" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="-24" cy="-16" r="6" fill="#e9b52a" />
      <circle cx="4" cy="-26" r="7" fill="#e9b52a" />
      <circle cx="-4" cy="-8" r="4" fill="#e9b52a" />
      <circle cx="24" cy="-12" r="5" fill="#e9b52a" />
    </g>
  );
}

/** A glass jar of red jam. Sits on (0, 0). */
function Jam() {
  return (
    <g>
      <rect x="-24" y="-58" width="48" height="58" rx="10" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
      <rect x="-18" y="-50" width="8" height="34" rx="4" fill="#fff" opacity="0.35" />
      <rect x="-16" y="-36" width="32" height="20" rx="3" fill="#fff7e6" stroke="#b45309" strokeWidth="1.5" />
      <text x="0" y="-21" textAnchor="middle" fontSize="12" fontWeight="900" fill="#b91c1c">
        JAM
      </text>
      <path d="M-28 -60 Q-22 -76 0 -74 Q22 -76 28 -60 Q0 -54 -28 -60 Z" fill="#fff" stroke="#c7cbd6" strokeWidth="2" />
      <path d="M-20 -66 h8 M-6 -68 h8 M8 -66 h8" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
      <path d="M-26 -60 H26" stroke="#ef4444" strokeWidth="3" />
    </g>
  );
}

/** A teacup. Sits on (0, 0). `upside` turns it over (to hide under). */
function Cup({ upside }: { upside?: boolean }) {
  if (upside) {
    return (
      <g>
        <path d="M-40 0 L-30 -56 Q0 -64 30 -56 L40 0 Z" fill="#bfdbfe" stroke="#3b6fc4" strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="0" cy="0" rx="44" ry="5" fill="#93c5fd" stroke="#3b6fc4" strokeWidth="2.5" />
        <path d="M-34 -24 h68" stroke="#3b82f6" strokeWidth="4" />
        <circle cx="-14" cy="-40" r="4" fill="#3b82f6" />
        <circle cx="10" cy="-38" r="4" fill="#3b82f6" />
        <path d="M38 -40 q22 -2 20 18 q-2 14 -16 12" stroke="#3b6fc4" strokeWidth="5" fill="none" strokeLinecap="round" />
        <ellipse cx="-22" cy="-30" rx="4" ry="10" fill="#fff" opacity="0.5" />
      </g>
    );
  }
  return (
    <g>
      <ellipse cx="0" cy="0" rx="34" ry="5" fill="#fff" stroke="#93a3c4" strokeWidth="2" />
      <path d="M-24 -32 H24 Q22 -2 0 -2 Q-22 -2 -24 -32 Z" fill="#bfdbfe" stroke="#3b6fc4" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="0" cy="-32" rx="24" ry="5" fill="#8b5a2b" stroke="#3b6fc4" strokeWidth="2" />
      <path d="M22 -26 q14 0 12 12 q-2 8 -12 6" stroke="#3b6fc4" strokeWidth="4" fill="none" />
    </g>
  );
}

// ---------------- The town house room ----------------

/** The fancy town room: striped wallpaper, a gold picture, a lamp and a wooden floor. `door` draws the door on the right. */
function TownRoom({ door = "shut" }: { door?: "shut" | "open" | "none" }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`mfloor${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9814c" />
          <stop offset="1" stopColor="#8e5c2f" />
        </linearGradient>
      </defs>
      <rect width="800" height="300" fill="#fde8ef" />
      {Array.from({ length: 27 }, (_, i) => (
        <rect key={i} x={i * 30 + 6} y="0" width="12" height="300" fill="#f9cfdc" />
      ))}
      {/* Wallpaper flowers */}
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={i * 90 + 42} cy={i % 2 ? 140 : 110} r="4" fill="#e879a6" opacity="0.5" />
      ))}
      {/* Border at the top */}
      <rect width="800" height="16" fill="#be5b86" />
      <path d="M0 16 h800" stroke="#fcd34d" strokeWidth="4" />
      <rect y="290" width="800" height="110" fill={`url(#mfloor${id})`} />
      {[322, 356, 390].map((y) => (
        <path key={y} d={`M0 ${y} H800`} stroke="#00000022" strokeWidth="2" />
      ))}
      {/* Skirting board */}
      <rect y="272" width="800" height="22" fill="#fff4f7" stroke="#d6a3b8" strokeWidth="2" />
      {/* A hanging lamp */}
      <path d="M400 16 V44" stroke="#a16207" strokeWidth="3" />
      <path d="M372 64 Q400 34 428 64 Z" fill="#fcd34d" stroke="#a16207" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="400" cy="66" r="6" fill="#fff7c2" />
      {/* Gold picture of hills */}
      <g transform="translate(150 50)">
        <rect x="-56" y="0" width="112" height="80" rx="4" fill="#9fdcff" stroke="#d4a017" strokeWidth="8" />
        <path d="M-52 62 Q-20 30 10 54 T52 46 V76 H-52 Z" fill="#7cc25a" />
        <circle cx="26" cy="22" r="10" fill="#fde047" />
      </g>
      {door !== "none" && <Door open={door === "open"} />}
    </g>
  );
}

/** The room's door on the right side. Open means it has burst open with a bang. */
function Door({ open }: { open?: boolean }) {
  return (
    <g transform="translate(700 0)">
      <rect x="-62" y="88" width="124" height="206" rx="6" fill="#7a4a22" />
      {open ? (
        <g>
          <rect x="-54" y="96" width="108" height="194" fill="#3b2a3a" />
          <path d="M-54 96 h108 v194 h-108 z" fill="#4a3550" opacity="0.6" />
          {/* The door swung in toward us */}
          <path d="M54 96 L96 80 L96 300 L54 290 Z" fill="#b77a43" stroke="#5a3519" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="86" cy="196" r="5" fill="#fcd34d" stroke="#a16207" strokeWidth="1.5" />
        </g>
      ) : (
        <g>
          <rect x="-54" y="96" width="108" height="194" fill="#b77a43" stroke="#5a3519" strokeWidth="3" />
          <rect x="-40" y="110" width="80" height="70" rx="4" fill="none" stroke="#8a5428" strokeWidth="3" />
          <rect x="-40" y="196" width="80" height="80" rx="4" fill="none" stroke="#8a5428" strokeWidth="3" />
          <circle cx="38" cy="192" r="5" fill="#fcd34d" stroke="#a16207" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
}

/** A mouse hole in the skirting board. The hole's middle is at (0, 0) on the floor line. */
function WallHole() {
  return (
    <g>
      <path d="M-40 0 V-30 a40 40 0 0 1 80 0 V0 Z" fill="#d6a3b8" />
      <path d="M-32 0 V-28 a32 32 0 0 1 64 0 V0 Z" fill="#2a1d24" />
    </g>
  );
}

/** Two eyes peeking out of the dark. */
const Peek = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <Move move="a-blink">
      <ellipse cx="-7" cy="0" rx="5" ry="6.5" fill="#fff" />
      <ellipse cx="9" cy="0" rx="5" ry="6.5" fill="#fff" />
      <circle cx="-6" cy="1" r="2.6" fill="#2b2230" />
      <circle cx="10" cy="1" r="2.6" fill="#2b2230" />
    </Move>
  </g>
);

const FloorShadow = ({ w = 60 }: { w?: number }) => <ellipse cx="0" cy="2" rx={w} ry={w * 0.14} fill="#4a2a10" opacity="0.25" />;

/** A grand table with a lace cloth. Its top is at y = -120. */
function FancyTable({ w = 560 }: { w?: number }) {
  const half = w / 2;
  return (
    <g>
      <FloorShadow w={half} />
      {[-half + 24, half - 44].map((x) => (
        <path key={x} d={`M${x} -100 h20 v84 q0 8 6 14 h-32 q6 -6 6 -14 z`} fill="#8a5428" stroke="#5a3519" strokeWidth="2.5" strokeLinejoin="round" />
      ))}
      <rect x={-half - 8} y="-124" width={w + 16} height="30" rx="6" fill="#fff" stroke="#d6a3b8" strokeWidth="2.5" />
      {/* Lace edge */}
      <path
        d={`M${-half - 8} -94 ` + Array.from({ length: Math.floor((w + 16) / 20) }, () => "q10 12 20 0").join(" ")}
        fill="#fff"
        stroke="#d6a3b8"
        strokeWidth="2"
      />
      {Array.from({ length: Math.floor(w / 40) }, (_, i) => (
        <circle key={i} cx={-half + 20 + i * 40} cy="-108" r="4" fill="#f9a8d4" />
      ))}
    </g>
  );
}

/** A little star burst with a word in it. */
function Burst({ x, y, text, s = 1 }: { x: number; y: number; text: string; s?: number }) {
  const pts = Array.from({ length: 20 }, (_, i) => {
    const r = i % 2 ? 30 : 52;
    const a = (i * Math.PI) / 10;
    return `${(Math.cos(a) * r * 1.3).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="mice-pop">
        <polygon points={pts} fill="#fde047" stroke="#ea580c" strokeWidth="3" strokeLinejoin="round" />
        <text x="0" y="9" textAnchor="middle" fontSize="22" fontWeight="900" fill="#c2410c">
          {text}
        </text>
      </Move>
    </g>
  );
}

/** A speech bubble. The tail points down to the left or the right. */
function Bubble({ x, y, w, text, tail = "left" }: { x: number; y: number; w: number; text: string; tail?: "left" | "right" }) {
  const tx = tail === "left" ? -w / 4 : w / 4;
  const tip = tail === "left" ? tx - 22 : tx + 22;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="mice-pop">
        <rect x={-w / 2} y="-28" width={w} height="56" rx="22" fill="#fff" stroke="#9aa5b8" strokeWidth="3" />
        <path d={`M${tx - 12} 26 L${tip} 50 L${tx + 12} 26`} fill="#fff" stroke="#9aa5b8" strokeWidth="3" strokeLinejoin="round" />
        <path d={`M${tx - 10} 26 H${tx + 10}`} stroke="#fff" strokeWidth="5" />
        <text x="0" y="10" textAnchor="middle" fontSize="28" fontWeight="900" fill="#3a2e39">
          {text}
        </text>
      </Move>
    </g>
  );
}

// ---------------- The cat and the dog ----------------

const CAT = { fur: "#f4a340", line: "#a85a17", light: "#fde4bf", stripe: "#d9771f" };

/** A big ginger cat leaping, facing right. (0, 0) is the middle of its body. */
function Cat() {
  return (
    <g>
      {/* Tail */}
      <path d="M-78 -8 C-122 -16 -132 -70 -108 -96" stroke={CAT.line} strokeWidth="20" fill="none" strokeLinecap="round" />
      <path d="M-78 -8 C-122 -16 -132 -70 -108 -96" stroke={CAT.fur} strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M-122 -60 l12 2 M-116 -82 l12 4" stroke={CAT.stripe} strokeWidth="5" strokeLinecap="round" />
      {/* Back legs stretched out */}
      <rect x="-128" y="8" width="70" height="20" rx="10" fill={CAT.fur} stroke={CAT.line} strokeWidth="3" transform="rotate(18 -58 18)" />
      <rect x="-122" y="-4" width="64" height="20" rx="10" fill={CAT.fur} stroke={CAT.line} strokeWidth="3" transform="rotate(8 -58 6)" />
      {/* Body */}
      <ellipse cx="0" cy="0" rx="84" ry="36" fill={CAT.fur} stroke={CAT.line} strokeWidth="3" transform="rotate(-6)" />
      <ellipse cx="14" cy="16" rx="52" ry="15" fill={CAT.light} />
      {[-46, -22, 2, 26].map((x) => (
        <path key={x} d={`M${x} ${-34 - x * 0.06} q8 14 2 26`} stroke={CAT.stripe} strokeWidth="6" fill="none" strokeLinecap="round" />
      ))}
      <ellipse cx="-30" cy="-22" rx="20" ry="7" fill="#fff" opacity="0.3" />
      {/* Front legs reaching out */}
      {[
        [48, 4, 14],
        [52, 14, 26],
      ].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <rect x={x} y={y - 9} width="72" height="20" rx="10" fill={CAT.fur} stroke={CAT.line} strokeWidth="3" />
          <circle cx={x + 74} cy={y + 1} r="12" fill={CAT.light} stroke={CAT.line} strokeWidth="2.5" />
        </g>
      ))}
      {/* Head */}
      <g transform="translate(96 -34)">
        <path d="M-30 -14 L-34 -60 L-2 -32 Z" fill={CAT.fur} stroke={CAT.line} strokeWidth="3" strokeLinejoin="round" />
        <path d="M-26 -22 L-28 -48 L-10 -32 Z" fill="#f9a8c4" />
        <path d="M8 -32 L30 -62 L36 -16 Z" fill={CAT.fur} stroke={CAT.line} strokeWidth="3" strokeLinejoin="round" />
        <path d="M14 -32 L28 -50 L30 -24 Z" fill="#f9a8c4" />
        <ellipse cx="0" cy="0" rx="40" ry="35" fill={CAT.fur} stroke={CAT.line} strokeWidth="3" />
        <path d="M-10 -34 l4 12 M2 -35 l0 12 M14 -33 l-3 12" stroke={CAT.stripe} strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="18" cy="14" rx="22" ry="14" fill={CAT.light} />
        {/* Eyes */}
        {[-2, 24].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="-8" rx="9" ry="10" fill="#bef264" stroke={CAT.line} strokeWidth="2" />
            <Move move="a-blink">
              <ellipse cx={x + 2} cy="-8" rx="2.5" ry="8" fill="#1f2937" />
            </Move>
          </g>
        ))}
        <path d="M-12 -22 L8 -16 M14 -16 L34 -22" stroke={CAT.line} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M28 4 l8 0 l-4 6 z" fill="#f472b6" stroke="#be4b85" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Open mouth with two small teeth */}
        <path d="M18 16 Q32 34 44 14 Z" fill="#7f1d1d" stroke={CAT.line} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M22 18 l3 6 l3 -5 M36 17 l3 5 l2 -6" fill="#fff" stroke="#fff" strokeWidth="1" />
        <path d="M44 8 l22 -6 M44 12 l24 2 M44 16 l20 8" stroke={CAT.line} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </g>
  );
}

const DOG = { fur: "#b9824f", line: "#6e4520", light: "#f0d8b4", ear: "#7a4f28" };

/** A big brown dog standing and barking, facing right. Feet on (0, 0). */
function Dog() {
  return (
    <g>
      <g transform="translate(-66 -100)">
        <Move move="a-wag">
          <path d="M0 0 Q-26 -20 -18 -56" stroke={DOG.line} strokeWidth="17" fill="none" strokeLinecap="round" />
          <path d="M0 0 Q-26 -20 -18 -56" stroke={DOG.fur} strokeWidth="11" fill="none" strokeLinecap="round" />
        </Move>
      </g>
      {[-56, 22].map((x) => (
        <rect key={x} x={x} y="-60" width="22" height="58" rx="10" fill="#9b6a3d" stroke={DOG.line} strokeWidth="2.5" />
      ))}
      <ellipse cx="0" cy="-86" rx="76" ry="44" fill={DOG.fur} stroke={DOG.line} strokeWidth="3" />
      <ellipse cx="14" cy="-70" rx="44" ry="20" fill={DOG.light} />
      <ellipse cx="-30" cy="-110" rx="22" ry="8" fill="#fff" opacity="0.3" />
      <ellipse cx="-20" cy="-96" rx="18" ry="14" fill={DOG.ear} opacity="0.5" />
      {[-38, 42].map((x) => (
        <g key={x}>
          <rect x={x} y="-58" width="22" height="58" rx="10" fill={DOG.fur} stroke={DOG.line} strokeWidth="2.5" />
          <ellipse cx={x + 13} cy="-4" rx="16" ry="7" fill={DOG.light} stroke={DOG.line} strokeWidth="2.5" />
        </g>
      ))}
      {/* Collar */}
      <path d="M40 -124 Q60 -100 86 -112" stroke="#dc2626" strokeWidth="12" fill="none" strokeLinecap="round" />
      <circle cx="64" cy="-102" r="7" fill="#fcd34d" stroke="#a16207" strokeWidth="2" />
      {/* Head */}
      <g transform="translate(74 -150)">
        <Move move="mice-bark">
          <ellipse cx="0" cy="0" rx="42" ry="38" fill={DOG.fur} stroke={DOG.line} strokeWidth="3" />
          <ellipse cx="-10" cy="-20" rx="12" ry="6" fill="#fff" opacity="0.3" />
          {/* Snout with the mouth open wide */}
          <path d="M20 -14 Q56 -22 70 -8 Q72 2 62 4 L28 6 Z" fill={DOG.light} stroke={DOG.line} strokeWidth="3" strokeLinejoin="round" />
          <path d="M26 8 L62 6 Q66 28 40 32 Q24 30 22 16 Z" fill="#7f1d1d" stroke={DOG.line} strokeWidth="3" strokeLinejoin="round" />
          <path d="M30 22 Q42 34 52 22 Q46 30 36 28 Z" fill="#f472b6" />
          <path d="M28 34 Q46 44 60 30" stroke={DOG.line} strokeWidth="3" fill={DOG.light} />
          <ellipse cx="68" cy="-12" rx="9" ry="7" fill="#2b1d14" />
          <ellipse cx="66" cy="-14" rx="3" ry="1.6" fill="#fff" opacity="0.6" />
          <Move move="a-blink">
            <ellipse cx="18" cy="-20" rx="5" ry="6.5" fill="#2b1d14" />
          </Move>
          <circle cx="19.5" cy="-22" r="1.8" fill="#fff" />
          <path d="M8 -34 L28 -28" stroke={DOG.line} strokeWidth="4" strokeLinecap="round" />
          {/* Floppy ear */}
          <path d="M-20 -30 Q-44 -30 -42 4 Q-40 30 -24 26 Q-14 0 -6 -26 Z" fill={DOG.ear} stroke={DOG.line} strokeWidth="3" strokeLinejoin="round" />
        </Move>
      </g>
    </g>
  );
}

/** Loud lines coming out of a mouth, pointing right. */
function Loud() {
  return (
    <g stroke="#ea580c" strokeWidth="5" strokeLinecap="round">
      {[
        [-22, 0],
        [0, 0.2],
        [22, 0.4],
      ].map(([y, d], i) => (
        <Move key={i} move="mice-pop" delay={d}>
          <path d={`M0 ${y} l26 ${y * 0.6}`} />
        </Move>
      ))}
    </g>
  );
}

// ---------------- The scenes ----------------

/** Page 1: Country Mouse at his hole in a quiet field, eating a seed. */
function Scene1() {
  return (
    <Art label="Country Mouse sits by his little hole in a quiet field and eats a seed.">
      <Land />
      <Place x={700} y={GROUND + 6}>
        <Corn delay={-1} />
      </Place>
      <Place x={610} y={GROUND + 2} s={0.85}>
        <Corn delay={-2.4} />
      </Place>
      <Place x={760} y={GROUND + 14} s={0.75}>
        <Corn delay={-0.5} />
      </Place>
      <Place x={190} y={GROUND + 10}>
        <Bank />
      </Place>
      <Place x={420} y={GROUND + 30}>
        <Seeds n={8} />
      </Place>
      <Place x={350} y={GROUND + 24} s={1.05}>
        <Shadow w={44} />
        <Mouse arm="hold" nibble hold={<Seed r={-20} />} />
      </Place>
      <Place x={520} y={150}>
        <Butterfly color="#fbbf24" />
      </Place>
      <Place x={260} y={120}>
        <Butterfly color="#a78bfa" delay={-2} />
      </Place>
    </Art>
  );
}

/** Page 2: Town Mouse comes to visit and turns her nose up at the seeds. */
function Scene2() {
  return (
    <Art label="Town Mouse comes to visit. She turns her nose up at the seeds and says come to town.">
      <Land />
      <Place x={740} y={GROUND + 12} s={0.85}>
        <Corn delay={-1.4} />
      </Place>
      <Place x={150} y={GROUND + 10}>
        <Bank />
      </Place>
      <Place x={360} y={GROUND + 32}>
        <Seeds n={8} />
      </Place>
      <Place x={280} y={GROUND + 26} s={1.05}>
        <Shadow w={44} />
        <Mouse arm="hold" hold={<Seed r={-20} />} />
      </Place>
      <Place x={610} y={GROUND + 30}>
        <Case />
      </Place>
      <Place x={520} y={GROUND + 26} s={1.05} flip>
        <Shadow w={44} />
        <Mouse town face="snooty" />
      </Place>
      <Bubble x={560} y={110} w={230} text="Come to town!" tail="left" />
    </Art>
  );
}

/** Page 3: The fancy town room. The two mice stand on the table with cake, cheese and jam. */
function Scene3() {
  const top = GROUND - 124;
  return (
    <Art label="In the big town house, the two mice stand on a table with cake, cheese and jam.">
      <TownRoom />
      <Place x={390}>
        <FancyTable w={600} />
      </Place>
      <Place x={190} y={top}>
        <Jam />
      </Place>
      <Place x={410} y={top}>
        <Cake />
      </Place>
      <Place x={632} y={top}>
        <Cheese />
      </Place>
      <Place x={290} y={top} s={0.85}>
        <Mouse town arm="hold" nibble hold={<circle r="7" fill="#fbcfe8" stroke="#db2777" strokeWidth="2" />} />
      </Place>
      <Place x={505} y={top} s={0.85} flip>
        <Mouse arm="hold" hold={<path d="M-8 6 L8 -8 V6 Z" fill="#fcd34d" stroke="#c58a0c" strokeWidth="2" strokeLinejoin="round" />} />
      </Place>
      <g transform="translate(470 96)">
        <Heart />
      </g>
      <g transform="translate(350 96)">
        <Heart delay={1.2} />
      </g>
      <Bubble x={190} y={46} w={190} text="Let us eat!" tail="right" />
    </Art>
  );
}

/** Page 4: The door bursts open and a big cat leaps in. The mice run to hide. */
function Scene4() {
  const top = GROUND - 124;
  return (
    <Art label="The door opens with a bang and a big cat leaps in. The mice run to hide. Country Mouse shakes.">
      <TownRoom door="open" />
      <Place x={86} y={290}>
        <WallHole />
      </Place>
      <Place x={300}>
        <FancyTable w={360} />
      </Place>
      <Place x={250} y={top}>
        <Cake />
      </Place>
      <Place x={390} y={top} s={0.8}>
        <Cheese />
      </Place>
      {/* Town Mouse already in the hole */}
      <Peek x={86} y={268} />
      {/* Country Mouse at the hole, shaking */}
      <Place x={158} y={GROUND + 24} s={1} flip>
        <FloorShadow w={40} />
        <Mouse face="scared" shake />
      </Place>
      {/* The cat leaps in from the door */}
      <g transform="translate(585 196) scale(-0.85 0.85)">
        <Move move="mice-leap">
          <Cat />
        </Move>
      </g>
      <g stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.9">
        <path d="M700 160 h46 M708 200 h40 M700 240 h46" />
      </g>
      <Burst x={690} y={70} text="BANG!" />
    </Art>
  );
}

/** Page 5: A big dog barks "Woof!" and the mice hide again. */
function Scene5() {
  const top = GROUND - 124;
  return (
    <Art label="A big dog barks Woof! The mice hide again, one in the wall and one under a cup.">
      <TownRoom door="open" />
      <Place x={70} y={290}>
        <WallHole />
      </Place>
      <Peek x={70} y={266} />
      <Place x={330}>
        <FancyTable w={340} />
      </Place>
      <Place x={280} y={top}>
        <Jam />
      </Place>
      <Place x={400} y={top} s={0.8}>
        <Cheese bitten />
      </Place>
      {/* Country Mouse hides under a cup on the floor: only his tail shows */}
      <Place x={190} y={GROUND + 30}>
        <FloorShadow w={48} />
        <Move move="mice-shake">
          <path d="M-34 -4 C-60 0 -62 -24 -84 -18" stroke={PINK_LINE} strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M-34 -4 C-60 0 -62 -24 -84 -18" stroke={PINK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <Cup upside />
        </Move>
      </Place>
      {/* The dog */}
      <Place x={640} y={GROUND + 40} s={1.05} flip>
        <FloorShadow w={80} />
        <Dog />
      </Place>
      <g transform="translate(468 214) scale(-1 1)">
        <Loud />
      </g>
      <Burst x={450} y={80} text="Woof!" s={1.1} />
    </Art>
  );
}

/** Page 6: Country Mouse is home in his calm field again, waving goodbye. */
function Scene6() {
  return (
    <Art label="Country Mouse is home in his quiet field again. He waves goodbye and is happy.">
      <Land />
      {/* Far away town on the hill */}
      <g transform="translate(560 228)" opacity="0.75">
        {[
          [0, 30, "#e0775a"],
          [34, 40, "#93c5fd"],
          [70, 28, "#f9a8d4"],
        ].map(([x, h, c]) => (
          <g key={String(x)} transform={`translate(${x} 0)`}>
            <rect x="0" y={-Number(h)} width="28" height={Number(h)} fill={String(c)} stroke="#6b7280" strokeWidth="1.5" />
            <path d={`M-3 ${-Number(h)} L14 ${-Number(h) - 16} L31 ${-Number(h)} Z`} fill="#6b7280" />
          </g>
        ))}
      </g>
      <Place x={740} y={GROUND + 14} s={0.8}>
        <Corn delay={-1.4} />
      </Place>
      <Place x={160} y={GROUND + 10}>
        <Bank />
      </Place>
      <Place x={250} y={GROUND + 36}>
        <Seeds n={6} />
      </Place>
      <Place x={340} y={GROUND + 24} s={1.1}>
        <Shadow w={46} />
        <Mouse arm="wave" />
      </Place>
      {/* Town Mouse walking back to town, small and far away */}
      <Place x={590} y={GROUND - 6} s={0.48}>
        <Move move="a-run">
          <Mouse town arm="wave" />
        </Move>
        <g transform="translate(-60 0)">
          <Case />
        </g>
      </Place>
      <g transform="translate(360 150)">
        <Heart />
      </g>
      <g transform="translate(400 170)">
        <Heart delay={1.3} />
      </g>
      <Place x={470} y={120}>
        <Butterfly color="#f472b6" />
      </Place>
      <Place x={240} y={100}>
        <Butterfly color="#fbbf24" delay={-2.5} />
      </Place>
    </Art>
  );
}

export const MICE_ART = {
  "mice-1": Scene1,
  "mice-2": Scene2,
  "mice-3": Scene3,
  "mice-4": Scene4,
  "mice-5": Scene5,
  "mice-6": Scene6,
};
