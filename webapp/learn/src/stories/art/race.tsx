import { useId } from "react";
import { Art, Butterfly, GROUND, Heart, Land, Move, Place, Shadow } from "./kit";
import "./race.css";

// ---------------- Colours ----------------

const T_SKIN = "#7cc96b";
const T_SKIN_FAR = "#5fa84e";
const T_LINE = "#2f6b26";
const T_SHELL = "#4f9d3a";
const T_PLATE = "#86cc66";
const T_RIM = "#e3c565";

const H_FUR = "#b9a089";
const H_FAR = "#9c8370";
const H_LINE = "#6e5643";
const H_BELLY = "#f4ead9";
const H_PINK = "#f7a8b8";

const FOX = "#f08a3c";
const FOX_LINE = "#b4561a";
const CREAM = "#fff6ea";

const EYE = "#3a2e39";

// ---------------- The tortoise ----------------

/** One stumpy tortoise leg. It swings when the tortoise walks. */
function TLeg({ x, far, walk, delay = 0 }: { x: number; far?: boolean; walk?: boolean; delay?: number }) {
  const leg = <rect x="-9" y="-30" width="18" height="30" rx="8" fill={far ? T_SKIN_FAR : T_SKIN} stroke={T_LINE} strokeWidth="2.5" />;
  return <g transform={`translate(${x} 0)`}>{walk ? <Move move="race-leg" delay={delay}>{leg}</Move> : leg}</g>;
}

/** A hexagon plate on the shell. */
function Plate({ x, y, r }: { x: number; y: number; r: number }) {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a) * 0.85).toFixed(1)}`;
  }).join(" ");
  return <polygon points={pts} fill={T_PLATE} stroke={T_LINE} strokeWidth="2.5" strokeLinejoin="round" />;
}

/** A slow green tortoise with a patterned shell, facing right. */
export function Tortoise({ walk, medal, cheer }: { walk?: boolean; medal?: boolean; cheer?: boolean }) {
  return (
    <g>
      {/* Tail */}
      <path d="M-60 -22 l-18 5 l16 8 z" fill={T_SKIN} stroke={T_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      {/* Far legs, then near legs */}
      <TLeg x={-30} far walk={walk} delay={-0.8} />
      <TLeg x={36} far walk={walk} />
      {/* Neck and head */}
      <ellipse cx="60" cy="-36" rx="20" ry="11" fill={T_SKIN} stroke={T_LINE} strokeWidth="2.5" />
      <Move move="a-nod">
        <ellipse cx="84" cy="-50" rx="25" ry="20" fill={T_SKIN} stroke={T_LINE} strokeWidth="3" />
        <ellipse cx="80" cy="-60" rx="10" ry="4" fill="#fff" opacity="0.35" />
        <Move move="a-blink">
          <ellipse cx="91" cy="-56" rx="4.2" ry="5.2" fill={EYE} />
        </Move>
        <circle cx="92.5" cy="-58" r="1.5" fill="#fff" />
        <circle cx="80" cy="-42" r="5" fill="#ff8fa8" opacity="0.45" />
        {cheer ? (
          <path d="M90 -44 q8 12 17 0 z" fill="#c2415d" stroke={T_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        ) : (
          <path d="M91 -43 q7 6 14 -1" stroke={T_LINE} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        )}
      </Move>
      {/* Shell */}
      <path d="M-62 -24 C-62 -80 -30 -100 0 -100 C30 -100 62 -80 62 -24 Z" fill={T_SHELL} stroke={T_LINE} strokeWidth="3" />
      <Plate x={0} y={-68} r={18} />
      <Plate x={-36} y={-48} r={14} />
      <Plate x={36} y={-48} r={14} />
      <path d="M-18 -68 L-24 -86 M18 -68 L24 -86 M-22 -50 H22 M-50 -48 L-58 -40 M50 -48 L58 -40" stroke={T_LINE} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="-26" cy="-84" rx="14" ry="5" fill="#fff" opacity="0.35" transform="rotate(-24 -26 -84)" />
      <rect x="-66" y="-31" width="132" height="12" rx="6" fill={T_RIM} stroke="#a8892f" strokeWidth="2.5" />
      {/* Near legs */}
      <TLeg x={-44} walk={walk} />
      <TLeg x={22} walk={walk} delay={-0.8} />
      {medal && (
        <g>
          <path d="M54 -40 l6 22 M66 -42 l0 22" stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
          <circle cx="63" cy="-14" r="11" fill="#ffd34d" stroke="#c99512" strokeWidth="2.5" />
          <path d="M63 -20 l2 4 l4.5 0.5 l-3.4 3 l1 4.5 l-4.1 -2.4 l-4.1 2.4 l1 -4.5 l-3.4 -3 l4.5 -0.5 z" fill="#fff6c2" />
        </g>
      )}
    </g>
  );
}

// ---------------- The hare ----------------

type HarePose = "stand" | "laugh" | "run" | "surprised";

/** The hare's head. It sits at (0, 0) and looks right. */
function HareHead({ pose }: { pose: HarePose }) {
  const earTilt = pose === "run" ? -58 : pose === "surprised" ? 0 : -10;
  return (
    <g>
      {/* Ears */}
      <g transform={`rotate(${earTilt} -6 -16)`}>
        <ellipse cx="-14" cy="-48" rx="10" ry="34" fill={H_FAR} stroke={H_LINE} strokeWidth="2.5" transform="rotate(-10 -14 -48)" />
        <ellipse cx="4" cy="-50" rx="10.5" ry="36" fill={H_FUR} stroke={H_LINE} strokeWidth="2.5" transform="rotate(8 4 -50)" />
        <ellipse cx="4" cy="-50" rx="4.5" ry="25" fill={H_PINK} transform="rotate(8 4 -50)" />
      </g>
      <ellipse cx="0" cy="0" rx="28" ry="24" fill={H_FUR} stroke={H_LINE} strokeWidth="3" />
      <ellipse cx="-8" cy="-12" rx="10" ry="5" fill="#fff" opacity="0.35" />
      <ellipse cx="18" cy="9" rx="13" ry="10" fill={H_BELLY} />
      <ellipse cx="29" cy="3" rx="4.5" ry="3.5" fill="#e9778f" />
      <circle cx="2" cy="8" r="5" fill="#ff8fa8" opacity="0.45" />
      <path d="M22 8 l16 -3 M22 11 l16 3" stroke={H_LINE} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      {pose === "laugh" && (
        <>
          <path d="M5 -8 q5 -7 10 0" stroke={EYE} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M12 14 q8 12 18 0 z" fill="#c2415d" stroke={H_LINE} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="17" y="13.5" width="7" height="5" rx="1" fill="#fff" />
        </>
      )}
      {pose === "surprised" && (
        <>
          <circle cx="10" cy="-6" r="8" fill="#fff" stroke={H_LINE} strokeWidth="2" />
          <circle cx="12" cy="-6" r="4" fill={EYE} />
          <ellipse cx="22" cy="17" rx="4.5" ry="6" fill="#c2415d" stroke={H_LINE} strokeWidth="2" />
        </>
      )}
      {(pose === "stand" || pose === "run") && (
        <>
          <Move move="a-blink">
            <ellipse cx="10" cy="-6" rx="4.2" ry="5.2" fill={EYE} />
          </Move>
          <circle cx="11.5" cy="-8" r="1.5" fill="#fff" />
          <path d="M16 15 q6 5 12 -1" stroke={H_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="19" y="16" width="6" height="5" rx="1" fill="#fff" stroke={H_LINE} strokeWidth="1.2" />
        </>
      )}
    </g>
  );
}

/** A fast grey-brown hare with long ears, facing right. */
function Hare({ pose = "stand" }: { pose?: HarePose }) {
  const run = pose === "run" || pose === "surprised";
  return (
    <g>
      {/* Puffy tail */}
      <circle cx="-50" cy="-58" r="13" fill="#fff" stroke={H_LINE} strokeWidth="2.5" />
      {/* Far legs */}
      {run ? (
        <>
          <ellipse cx="-58" cy="-26" rx="26" ry="8" fill={H_FAR} transform="rotate(-25 -58 -26)" />
          <rect x="34" y="-40" width="12" height="38" rx="6" fill={H_FAR} transform="rotate(-55 40 -40)" />
        </>
      ) : (
        <>
          <ellipse cx="-22" cy="-6" rx="24" ry="8" fill={H_FAR} />
          <rect x="20" y="-36" width="12" height="36" rx="6" fill={H_FAR} />
        </>
      )}
      {/* Body */}
      <ellipse cx="-4" cy="-52" rx="48" ry="33" fill={H_FUR} stroke={H_LINE} strokeWidth="3" />
      <ellipse cx="16" cy="-44" rx="22" ry="20" fill={H_BELLY} />
      <ellipse cx="-20" cy="-72" rx="18" ry="6" fill="#fff" opacity="0.3" />
      {/* Near legs */}
      {run ? (
        <>
          <ellipse cx="-44" cy="-14" rx="30" ry="9" fill={H_FUR} stroke={H_LINE} strokeWidth="2.5" transform="rotate(-18 -44 -14)" />
          <rect x="30" y="-36" width="13" height="40" rx="6" fill={H_FUR} stroke={H_LINE} strokeWidth="2.5" transform="rotate(-70 36 -36)" />
        </>
      ) : (
        <>
          <ellipse cx="-12" cy="-6" rx="28" ry="9" fill={H_FUR} stroke={H_LINE} strokeWidth="2.5" />
          <rect x="30" y="-36" width="13" height="36" rx="6" fill={H_FUR} stroke={H_LINE} strokeWidth="2.5" />
        </>
      )}
      <g transform={run ? "translate(52 -86) rotate(6)" : "translate(44 -92)"}>
        <Move move="a-nod">
          <HareHead pose={pose} />
        </Move>
      </g>
    </g>
  );
}

/** The hare lying down fast asleep, facing right. */
export function SleepyHare() {
  return (
    <g>
      <Move move="a-breathe">
        <circle cx="-56" cy="-30" r="13" fill="#fff" stroke={H_LINE} strokeWidth="2.5" />
        <ellipse cx="0" cy="-26" rx="58" ry="26" fill={H_FUR} stroke={H_LINE} strokeWidth="3" />
        <ellipse cx="-14" cy="-40" rx="20" ry="6" fill="#fff" opacity="0.3" />
        <ellipse cx="-20" cy="-6" rx="32" ry="8" fill={H_FUR} stroke={H_LINE} strokeWidth="2.5" />
        <ellipse cx="56" cy="-6" rx="16" ry="6" fill={H_FUR} stroke={H_LINE} strokeWidth="2.5" />
        {/* Floppy ears lie back over the body */}
        <ellipse cx="14" cy="-48" rx="36" ry="9" fill={H_FAR} stroke={H_LINE} strokeWidth="2.5" transform="rotate(-6 14 -48)" />
        <ellipse cx="18" cy="-40" rx="36" ry="10" fill={H_FUR} stroke={H_LINE} strokeWidth="2.5" transform="rotate(4 18 -40)" />
        <ellipse cx="18" cy="-40" rx="26" ry="4" fill={H_PINK} transform="rotate(4 18 -40)" />
        {/* Head */}
        <ellipse cx="62" cy="-28" rx="26" ry="21" fill={H_FUR} stroke={H_LINE} strokeWidth="3" />
        <ellipse cx="78" cy="-20" rx="12" ry="9" fill={H_BELLY} />
        <ellipse cx="88" cy="-26" rx="4" ry="3" fill="#e9778f" />
        <path d="M62 -34 q6 5 12 0" stroke={EYE} strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="62" cy="-20" r="5" fill="#ff8fa8" opacity="0.45" />
        <path d="M76 -14 q5 4 10 0" stroke={H_LINE} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </Move>
    </g>
  );
}

/** "z z z" floating up from a sleeper. */
function Zzz() {
  return (
    <g>
      {[0, 0.9, 1.8].map((d, i) => (
        <g key={d} transform={`translate(${i * 18} ${-i * 16})`}>
          <Move move="a-rise" delay={d}>
            <text x="0" y="0" fontSize={26 + i * 8} fontWeight="800" fill="#4b5d8a" opacity="0.8">
              z
            </text>
          </Move>
        </g>
      ))}
    </g>
  );
}

/** Lines behind something fast. They streak to the left. */
function SpeedLines() {
  return (
    <g stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.95">
      {[
        [-80, 0],
        [-55, 0.2],
        [-30, 0.4],
      ].map(([y, d]) => (
        <Move key={y} move="race-dash" delay={d}>
          <path d={`M0 ${y} h-70`} />
        </Move>
      ))}
    </g>
  );
}

/** Little dust puffs kicked up behind. */
function Dust({ big }: { big?: boolean }) {
  return (
    <g fill="#efe2c4">
      {[0, 0.7, 1.4].map((d, i) => (
        <g key={d} transform={`translate(${-i * 14} 0)`}>
          <Move move="a-smoke" delay={d}>
            <circle r={big ? 14 : 8} />
          </Move>
        </g>
      ))}
    </g>
  );
}

// ---------------- The other animals ----------------

/** Fox stands up and waves a checked flag. Faces right. */
function Fox({ flag }: { flag?: boolean }) {
  return (
    <g>
      {/* Bushy tail */}
      <path d="M-18 -18 C-60 -20 -66 -70 -40 -84 C-40 -56 -26 -38 -10 -34 Z" fill={FOX} stroke={FOX_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-40 -84 C-48 -76 -48 -66 -44 -60 C-40 -70 -36 -76 -40 -84 Z" fill={CREAM} />
      <rect x="-16" y="-22" width="12" height="22" rx="6" fill="#6b3a1a" />
      <rect x="6" y="-22" width="12" height="22" rx="6" fill="#6b3a1a" />
      <ellipse cx="0" cy="-44" rx="26" ry="34" fill={FOX} stroke={FOX_LINE} strokeWidth="3" />
      <ellipse cx="6" cy="-42" rx="13" ry="22" fill={CREAM} />
      {/* Head */}
      <g transform="translate(4 -94)">
        <Move move="a-nod">
          <path d="M-20 -10 l-4 -30 l20 16 z" fill={FOX} stroke={FOX_LINE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M6 -14 l10 -28 l10 24 z" fill={FOX} stroke={FOX_LINE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-16 -14 l-2 -14 l9 8 z" fill="#3b2216" />
          <ellipse cx="0" cy="0" rx="24" ry="21" fill={FOX} stroke={FOX_LINE} strokeWidth="3" />
          <path d="M10 -2 Q36 0 40 8 Q30 18 6 14 Z" fill={CREAM} stroke={FOX_LINE} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="39" cy="7" r="4.5" fill="#2b1d17" />
          <Move move="a-blink">
            <ellipse cx="10" cy="-6" rx="3.8" ry="4.8" fill={EYE} />
          </Move>
          <circle cx="11.5" cy="-8" r="1.3" fill="#fff" />
          <path d="M18 12 q6 5 12 0" stroke={FOX_LINE} strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <ellipse cx="-6" cy="-10" rx="7" ry="3" fill="#fff" opacity="0.35" />
        </Move>
      </g>
      {flag ? (
        <g transform="translate(50 -50)">
          <path d="M-34 -6 L0 0" stroke={FOX} strokeWidth="10" strokeLinecap="round" />
          <Move move="a-wag">
            {/* Cloth to the left of the pole, so it swings from the hand */}
            <rect x="-48" y="-92" width="44" height="32" fill="#fff" stroke="#333" strokeWidth="2.5" />
            {[0, 1, 2, 3].map((c) =>
              [0, 1].map((r) => ((c + r) % 2 ? null : <rect key={`${c}-${r}`} x={-48 + c * 11} y={-92 + r * 16} width="11" height="16" fill="#333" />)),
            )}
            <rect x="-4" y="-96" width="6" height="100" rx="3" fill="#8b5a2b" />
            <circle cx="0" cy="0" r="8" fill={FOX} stroke={FOX_LINE} strokeWidth="2.5" />
          </Move>
        </g>
      ) : (
        <g transform="translate(18 -54)">
          <Move move="a-wag">
            <path d="M0 0 l18 -14" stroke={FOX} strokeWidth="11" strokeLinecap="round" />
          </Move>
        </g>
      )}
    </g>
  );
}

/** A small grey mouse. Faces right. */
function Mouse() {
  return (
    <g>
      <path d="M-26 -10 q-30 4 -30 -20" stroke="#c48b9a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <ellipse cx="0" cy="-22" rx="28" ry="22" fill="#b8bcc8" stroke="#6b7080" strokeWidth="2.5" />
      <ellipse cx="-8" cy="-34" rx="10" ry="4" fill="#fff" opacity="0.4" />
      <circle cx="10" cy="-50" r="13" fill="#b8bcc8" stroke="#6b7080" strokeWidth="2.5" />
      <circle cx="10" cy="-50" r="7" fill={H_PINK} />
      <ellipse cx="26" cy="-30" rx="16" ry="13" fill="#b8bcc8" stroke="#6b7080" strokeWidth="2.5" />
      <circle cx="42" cy="-28" r="3.5" fill="#e9778f" />
      <Move move="a-blink">
        <ellipse cx="30" cy="-34" rx="3" ry="3.8" fill={EYE} />
      </Move>
      <path d="M30 -24 q4 3 8 0" stroke="#6b7080" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** A happy green frog. Faces right. */
function Frog() {
  return (
    <g>
      <ellipse cx="0" cy="-24" rx="32" ry="24" fill="#4fc06b" stroke="#23733a" strokeWidth="2.5" />
      <ellipse cx="4" cy="-16" rx="20" ry="12" fill="#c9f2c4" />
      {[-14, 14].map((x) => (
        <g key={x}>
          <circle cx={x} cy="-46" r="11" fill="#4fc06b" stroke="#23733a" strokeWidth="2.5" />
          <circle cx={x} cy="-46" r="6" fill="#fff" />
          <Move move="a-blink">
            <circle cx={x + 1.5} cy="-46" r="3.4" fill={EYE} />
          </Move>
        </g>
      ))}
      <path d="M-12 -28 q14 12 28 0" stroke="#23733a" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <ellipse cx="-22" cy="-2" rx="14" ry="5" fill="#3fa85a" stroke="#23733a" strokeWidth="2" />
      <ellipse cx="22" cy="-2" rx="14" ry="5" fill="#3fa85a" stroke="#23733a" strokeWidth="2" />
      <ellipse cx="-12" cy="-36" rx="8" ry="3" fill="#fff" opacity="0.35" />
    </g>
  );
}

/** A little blue bird. Faces right. */
function Bird() {
  return (
    <g>
      <path d="M-20 -18 l-14 -6 l4 12 z" fill="#2f7fd1" stroke="#1d4f86" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="0" cy="-18" rx="20" ry="17" fill="#5aa7f0" stroke="#1d4f86" strokeWidth="2.5" />
      <ellipse cx="4" cy="-12" rx="10" ry="8" fill="#dff0ff" />
      <path d="M18 -22 l12 4 l-12 4 z" fill="#ffb02e" stroke="#c77a00" strokeWidth="1.5" strokeLinejoin="round" />
      <Move move="a-blink">
        <circle cx="9" cy="-24" r="3" fill={EYE} />
      </Move>
      <Move move="a-wag">
        <path d="M-10 -20 q-4 -20 10 -18 q4 8 -10 18 z" fill="#2f7fd1" stroke="#1d4f86" strokeWidth="2" />
      </Move>
      <path d="M-4 -2 v4 M4 -2 v4" stroke="#c77a00" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

// ---------------- Props ----------------

/** A big shady tree to nap under. Stands on (0, 0). */
export function ShadyTree() {
  return (
    <g>
      <ellipse cx="10" cy="4" rx="150" ry="22" fill="#2f5a1f" opacity="0.22" />
      <path d="M-18 0 C-14 -50 -16 -110 -8 -150 H10 C16 -110 14 -50 20 0 Z" fill="#8b5a2b" stroke="#5e3a17" strokeWidth="3" />
      <path d="M-30 0 q12 -10 14 -26 M32 0 q-12 -10 -14 -26" stroke="#5e3a17" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M-4 -60 q4 -20 0 -40" stroke="#6b4422" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Move move="a-sway-slow">
        <g transform="translate(0 -160)">
          <circle cx="-80" cy="10" r="52" fill="#4f9d3a" />
          <circle cx="80" cy="6" r="54" fill="#4f9d3a" />
          <circle cx="-40" cy="-40" r="60" fill="#5cae45" />
          <circle cx="44" cy="-36" r="62" fill="#5cae45" />
          <circle cx="0" cy="-70" r="58" fill="#6cc04f" />
          <circle cx="0" cy="16" r="50" fill="#5cae45" />
          <circle cx="-20" cy="-90" r="16" fill="#fff" opacity="0.18" />
          {[
            [-60, -10],
            [30, -50],
            [70, 10],
            [-20, -30],
          ].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="6" fill="#e0453a" stroke="#9e2a22" strokeWidth="1.5" />
          ))}
        </g>
      </Move>
    </g>
  );
}

/** A race gate with a word on the banner. Posts at x1 and x2, both on the ground. */
function Gate({ x1, x2, word, color, checks }: { x1: number; x2: number; word: string; color: string; checks?: boolean }) {
  const top = GROUND - 196;
  const mid = (x1 + x2) / 2;
  return (
    <g>
      {[x1, x2].map((x) => (
        <g key={x}>
          <rect x={x - 7} y={top} width="14" height="196" rx="5" fill="#f3f3f3" stroke="#8d8d8d" strokeWidth="2.5" />
          <ellipse cx={x} cy={GROUND} rx="18" ry="4" fill="#2f5a1f" opacity="0.22" />
        </g>
      ))}
      <rect x={x1 - 10} y={top - 4} width={x2 - x1 + 20} height="46" rx="10" fill={color} stroke="#7a2e1c" strokeWidth="3" />
      {checks &&
        Array.from({ length: Math.floor((x2 - x1) / 16) }, (_, i) => (
          <rect key={i} x={x1 + i * 16} y={top + 42} width="16" height="10" fill={i % 2 ? "#fff" : "#333"} />
        ))}
      <text x={mid} y={top + 30} textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff" letterSpacing="4">
        {word}
      </text>
      <rect x={x1 - 2} y={top + 2} width={(x2 - x1) * 0.4} height="6" rx="3" fill="#fff" opacity="0.3" />
    </g>
  );
}

/** A white line across the race path. */
const Line = ({ x }: { x: number }) => <path d={`M${x - 6} 400 L${x + 10} 400 L${x + 6} ${GROUND - 18} L${x - 4} ${GROUND - 18} Z`} fill="#fff" opacity="0.9" />;

/** A round green bush. */
const Bush = () => (
  <g>
    <circle cx="-30" cy="-22" r="26" fill="#4f9d3a" />
    <circle cx="28" cy="-22" r="26" fill="#4f9d3a" />
    <circle cx="0" cy="-36" r="32" fill="#5cae45" />
    <circle cx="-10" cy="-50" r="9" fill="#fff" opacity="0.2" />
  </g>
);

/** A speech bubble with short words. The tail points down-left. */
function Bubble({ x, y, w, text }: { x: number; y: number; w: number; text: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="race-pop">
        <path d={`M-${w / 2} -26 h${w} a14 14 0 0 1 14 14 v24 a14 14 0 0 1 -14 14 h-${w - 40} l-22 18 l4 -18 h-${18} a14 14 0 0 1 -14 -14 v-24 a14 14 0 0 1 14 -14 Z`} fill="#fff" stroke="#9aa5b8" strokeWidth="3" strokeLinejoin="round" />
        <text x={2} y={10} textAnchor="middle" fontSize="26" fontWeight="900" fill="#3a2e39">
          {text}
        </text>
      </Move>
    </g>
  );
}

/** Bits of bright paper falling down. */
function Confetti() {
  const bits: [number, number, string, number][] = [
    [380, 60, "#ef4444", 0],
    [440, 90, "#facc15", 0.4],
    [500, 50, "#3b82f6", 0.8],
    [560, 80, "#22c55e", 1.2],
    [620, 60, "#f472b6", 0.2],
    [680, 95, "#a78bfa", 0.6],
    [330, 100, "#fb923c", 1],
    [740, 70, "#facc15", 1.4],
  ];
  return (
    <g>
      {bits.map(([x, y, c, d], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <Move move="a-drop" delay={d}>
            <rect x="-5" y="-8" width="10" height="16" rx="2" fill={c} transform={`rotate(${i * 37})`} />
          </Move>
        </g>
      ))}
    </g>
  );
}

// ---------------- Scenes ----------------

/** 1. Hare shows off and laughs at slow Tortoise. */
function ShowOff() {
  return (
    <Art label="Hare laughs at slow Tortoise">
      <Land />
      <Place x={720} y={GROUND + 6} s={0.9}>
        <Bush />
      </Place>
      <Place x={260} s={1.1}>
        <Shadow w={60} />
        <Move move="a-hop">
          <Hare pose="laugh" />
        </Move>
      </Place>
      <Bubble x={420} y={130} w={110} text="Ha ha!" />
      <Place x={560} y={GROUND + 10} flip>
        <Shadow w={70} />
        <Move move="a-breathe">
          <Tortoise />
        </Move>
      </Place>
      <g transform="translate(120 170)">
        <Butterfly color="#fb923c" />
      </g>
    </Art>
  );
}

/** 2. The animals come to watch. Fox waves the flag. Ready, steady, go! */
function ReadyGo() {
  return (
    <Art label="Tortoise and Hare wait at the start line while Fox waves the flag">
      <Land />
      <Gate x1={230} x2={560} word="START" color="#ef4444" />
      <Line x={560} />
      <Place x={330} y={GROUND + 18} s={0.9}>
        <Shadow w={70} />
        <Move move="a-nod">
          <Tortoise />
        </Move>
      </Place>
      <Place x={470} y={GROUND - 4} s={0.95}>
        <Shadow w={56} />
        <Move move="a-breathe">
          <Hare />
        </Move>
      </Place>
      <Place x={665} y={GROUND + 8} flip>
        <Shadow w={34} />
        <Fox flag />
      </Place>
      <Bubble x={690} y={90} w={70} text="Go!" />
      {/* The crowd */}
      <Place x={80} y={GROUND + 30} s={0.9}>
        <Shadow w={30} />
        <Move move="a-cheer">
          <Mouse />
        </Move>
      </Place>
      <Place x={160} y={GROUND + 42} s={0.9}>
        <Shadow w={32} />
        <Move move="a-cheer" delay={0.3}>
          <Frog />
        </Move>
      </Place>
      <Place x={735} y={GROUND + 44} s={0.85} flip>
        <Shadow w={30} />
        <Move move="a-cheer" delay={0.15}>
          <Mouse />
        </Move>
      </Place>
      <Place x={230} y={GROUND - 198}>
        <Move move="a-hop" delay={0.2}>
          <Bird />
        </Move>
      </Place>
    </Art>
  );
}

/** 3. Hare runs off like the wind. Tortoise is far behind. */
function RunOff() {
  return (
    <Art label="Hare runs far ahead and Tortoise is far behind">
      <Land />
      <Place x={90} y={GROUND - 6} s={0.5}>
        <Shadow w={70} />
        <Move move="race-step">
          <Tortoise walk />
        </Move>
      </Place>
      <Place x={600} y={GROUND - 4} s={1.05}>
        <Shadow w={60} />
        <g transform="translate(-60 0)">
          <SpeedLines />
        </g>
        <g transform="translate(-70 -6)">
          <Dust big />
        </g>
        <Move move="a-run">
          <Hare pose="run" />
        </Move>
      </Place>
      <Place x={740} y={GROUND + 4} s={0.8}>
        <Bush />
      </Place>
      <g transform="translate(330 150)">
        <Butterfly color="#c084fc" delay={-2} />
      </g>
    </Art>
  );
}

/** 4. Hare has a little nap under a tree. */
function Nap() {
  return (
    <Art label="Hare is fast asleep under a shady tree">
      <Land kind="woods" />
      <Place x={330}>
        <ShadyTree />
      </Place>
      <Place x={370} y={GROUND + 8} s={1.3}>
        <SleepyHare />
      </Place>
      <g transform="translate(500 250)">
        <Zzz />
      </g>
      <g transform="translate(600 180)">
        <Butterfly color="#facc15" />
      </g>
      {/* Small mushrooms */}
      {[180, 560].map((x) => (
        <Place key={x} x={x} y={GROUND + 20} s={0.8}>
          <rect x="-6" y="-20" width="12" height="20" rx="4" fill="#f4ead9" stroke="#b9a089" strokeWidth="2" />
          <path d="M-20 -18 a20 16 0 0 1 40 0 Z" fill="#ef4444" stroke="#9e2a22" strokeWidth="2.5" />
          <circle cx="-7" cy="-26" r="3" fill="#fff" />
          <circle cx="7" cy="-24" r="2.5" fill="#fff" />
        </Place>
      ))}
    </Art>
  );
}

/** 5. Tortoise keeps going, step by step, past the sleeping Hare. */
function KeepGoing() {
  return (
    <Art label="Tortoise walks past the tree and the sleeping Hare">
      <Land />
      <Place x={190}>
        <ShadyTree />
      </Place>
      <Place x={210} y={GROUND + 8} s={1.1}>
        <SleepyHare />
      </Place>
      <g transform="translate(315 260)">
        <Zzz />
      </g>
      <Place x={530} y={GROUND + 22}>
        <Shadow w={70} />
        <g transform="translate(-70 -4)">
          <Dust />
        </g>
        <Move move="race-step">
          <Tortoise walk />
        </Move>
      </Place>
      {/* Footprints on the path behind Tortoise */}
      <g fill="#c9a96a" opacity="0.7">
        {[380, 410, 440].map((x, i) => (
          <ellipse key={x} cx={x} cy={GROUND + 38 + (i % 2) * 8} rx="7" ry="4" />
        ))}
      </g>
      <Place x={740} y={GROUND + 4} s={0.7}>
        <Bush />
      </Place>
    </Art>
  );
}

/** 6. Tortoise wins! He breaks the ribbon. Hare wakes up and runs too late. */
function Win() {
  const id = useId().replace(/:/g, "");
  return (
    <Art label="Tortoise breaks the finish ribbon and wins while Hare runs up too late">
      <defs>
        <linearGradient id={`rib${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ef4444" />
          <stop offset="1" stopColor="#f87171" />
        </linearGradient>
      </defs>
      <Land />
      <Gate x1={400} x2={640} word="FINISH" color="#3b82f6" checks />
      <Line x={520} />
      {/* The broken ribbon hangs from both posts */}
      <path d={`M400 ${GROUND - 56} q40 10 70 40 l-6 6 q-30 -28 -64 -36 Z`} fill={`url(#rib${id})`} stroke="#9e2a22" strokeWidth="2" />
      <path d={`M640 ${GROUND - 56} q-30 12 -50 42 l6 5 q22 -28 44 -37 Z`} fill={`url(#rib${id})`} stroke="#9e2a22" strokeWidth="2" />
      <Confetti />
      <Place x={510} y={GROUND + 18}>
        <Shadow w={70} />
        <Move move="a-cheer">
          <Tortoise medal cheer />
        </Move>
      </Place>
      {/* Hare wakes up and runs, too late */}
      <Place x={170} y={GROUND + 6} s={0.85}>
        <Shadow w={56} />
        <g transform="translate(-40 -4)">
          <Dust />
        </g>
        <Move move="a-run">
          <Hare pose="surprised" />
        </Move>
      </Place>
      <g transform="translate(262 205)">
        <Move move="race-pop">
          <text x="0" y="0" fontSize="54" fontWeight="900" fill="#ef4444" stroke="#fff" strokeWidth="3" paintOrder="stroke">
            !
          </text>
        </Move>
      </g>
      {/* The crowd cheers */}
      <Place x={720} y={GROUND + 10} s={0.8} flip>
        <Shadow w={30} />
        <Move move="a-cheer" delay={0.2}>
          <Fox />
        </Move>
      </Place>
      <Place x={665} y={GROUND + 62} s={0.7} flip>
        <Shadow w={30} />
        <Move move="a-cheer" delay={0.45}>
          <Frog />
        </Move>
      </Place>
      <Place x={340} y={GROUND + 50} s={0.75}>
        <Shadow w={28} />
        <Move move="a-cheer" delay={0.3}>
          <Mouse />
        </Move>
      </Place>
      <Place x={640} y={GROUND - 198}>
        <Move move="a-hop">
          <g transform="scale(-1 1)">
            <Bird />
          </g>
        </Move>
      </Place>
      <g transform="translate(560 200)">
        <Heart />
      </g>
      <g transform="translate(470 190)">
        <Heart delay={1.2} />
      </g>
    </Art>
  );
}

export const RACE_ART = {
  "race-1": ShowOff,
  "race-2": ReadyGo,
  "race-3": RunOff,
  "race-4": Nap,
  "race-5": KeepGoing,
  "race-6": Win,
};
