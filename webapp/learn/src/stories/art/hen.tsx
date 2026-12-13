import { Art, GROUND, Land, Move, Place, Shadow, Tree } from "./kit";
import "./hen.css";

// ---------------- The little red hen ----------------

const HEN = "#e8503a";
const HEN_DARK = "#c4361f";
const HEN_LINE = "#8f2414";
const COMB = "#d61f3c";
const BEAK = "#ffb02e";
const BEAK_LINE = "#c47a0c";
const EYE = "#2b1d1d";

/** The little red hen, facing right. `apron` for baking. `bite` opens her beak with a crumb. */
export function Hen({ apron, bite }: { apron?: boolean; bite?: boolean }) {
  return (
    <g>
      <g stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M-10 -26 V0 M-19 2 L-10 0 L-1 2" />
        <path d="M12 -26 V0 M3 2 L12 0 L22 2" />
      </g>
      <path d="M-34 -62 Q-66 -84 -54 -108 Q-40 -92 -30 -82 Q-46 -104 -30 -118 Q-18 -98 -14 -80 Z" fill={HEN_DARK} stroke={HEN_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="0" cy="-54" rx="42" ry="32" fill={HEN} stroke={HEN_LINE} strokeWidth="3" />
      <ellipse cx="-10" cy="-70" rx="18" ry="7" fill="#fff" opacity="0.35" />
      {apron && (
        <g>
          <path d="M10 -72 Q32 -68 40 -46 Q32 -26 6 -26 Q14 -48 10 -72 Z" fill="#fff" stroke="#d9d4cc" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="24" cy="-48" r="3" fill="#f59e0b" />
        </g>
      )}
      <Move move="a-nod">
        <path d="M-28 -58 Q-4 -76 16 -56 Q0 -34 -26 -44 Z" fill={HEN_DARK} stroke={HEN_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-16 -54 q8 -4 16 0 M-14 -46 q8 -4 16 0" stroke={HEN_LINE} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
      </Move>
      <Move move="a-nod">
        <circle cx="30" cy="-92" r="21" fill={HEN} stroke={HEN_LINE} strokeWidth="3" />
        {/* Hide the seam between head and body */}
        <ellipse cx="22" cy="-74" rx="13" ry="9" fill={HEN} />
        <path d="M17 -108 q-4 -14 8 -12 q2 -12 12 -6 q8 -8 12 4 q2 6 -6 10 Z" fill={COMB} stroke="#9b1028" strokeWidth="2.5" strokeLinejoin="round" />
        {bite ? (
          <g>
            <path d="M49 -99 L65 -96 L49 -91 Z" fill={BEAK} stroke={BEAK_LINE} strokeWidth="2" strokeLinejoin="round" />
            <path d="M49 -88 L61 -84 L49 -83 Z" fill={BEAK} stroke={BEAK_LINE} strokeWidth="2" strokeLinejoin="round" />
            <rect x="56" y="-93" width="12" height="9" rx="3" fill="#e9a65a" stroke="#9a5b22" strokeWidth="1.5" />
          </g>
        ) : (
          <path d="M49 -97 L65 -91 L49 -85 Z" fill={BEAK} stroke={BEAK_LINE} strokeWidth="2" strokeLinejoin="round" />
        )}
        <path d="M47 -83 q5 12 -3 13 q-7 -4 -1 -13 Z" fill={COMB} />
        <Move move="a-blink">
          <ellipse cx="38" cy="-97" rx="3.6" ry="4.6" fill={EYE} />
        </Move>
        <circle cx="39.4" cy="-99" r="1.4" fill="#fff" />
        <circle cx="31" cy="-85" r="5" fill="#ff8a80" opacity="0.6" />
      </Move>
    </g>
  );
}

// ---------------- The lazy friends ----------------

const DOG = "#c98b55";
const DOG_DARK = "#9c6235";
const DOG_LINE = "#6e4220";
const DOG_LIGHT = "#f1d2a8";

/** The dog, lying down fast asleep. */
function DogNap() {
  return (
    <g>
      <path d="M-56 -22 q-22 -4 -26 -20" stroke={DOG_LINE} strokeWidth="13" fill="none" strokeLinecap="round" />
      <path d="M-56 -22 q-22 -4 -26 -20" stroke={DOG} strokeWidth="7" fill="none" strokeLinecap="round" />
      <ellipse cx="-34" cy="-6" rx="18" ry="8" fill={DOG_DARK} />
      <ellipse cx="-4" cy="-24" rx="56" ry="24" fill={DOG} stroke={DOG_LINE} strokeWidth="3" />
      <ellipse cx="-20" cy="-30" rx="16" ry="10" fill={DOG_DARK} />
      <ellipse cx="-10" cy="-40" rx="20" ry="5" fill="#fff" opacity="0.3" />
      <ellipse cx="46" cy="-6" rx="16" ry="7" fill={DOG_LIGHT} stroke={DOG_LINE} strokeWidth="2.5" />
      <ellipse cx="72" cy="-6" rx="16" ry="7" fill={DOG_LIGHT} stroke={DOG_LINE} strokeWidth="2.5" />
      <circle cx="56" cy="-32" r="24" fill={DOG} stroke={DOG_LINE} strokeWidth="3" />
      <ellipse cx="78" cy="-23" rx="16" ry="11" fill={DOG_LIGHT} stroke={DOG_LINE} strokeWidth="2.5" />
      <ellipse cx="92" cy="-27" rx="5" ry="4" fill={EYE} />
      <path d="M44 -48 q-18 4 -16 30 q10 2 16 -14 Z" fill={DOG_DARK} stroke={DOG_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M56 -38 q6 5 12 0" stroke={EYE} strokeWidth="2.8" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** The dog, sitting up and looking hungry. `drool` adds a drip. */
function DogSit({ drool }: { drool?: boolean }) {
  return (
    <g>
      <Move move="a-wag">
        <path d="M-28 -16 q-26 -6 -30 -34" stroke={DOG_LINE} strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d="M-28 -16 q-26 -6 -30 -34" stroke={DOG} strokeWidth="7" fill="none" strokeLinecap="round" />
      </Move>
      <ellipse cx="-10" cy="-22" rx="30" ry="22" fill={DOG} stroke={DOG_LINE} strokeWidth="3" />
      <ellipse cx="4" cy="-52" rx="28" ry="40" fill={DOG} stroke={DOG_LINE} strokeWidth="3" />
      <ellipse cx="16" cy="-50" rx="13" ry="22" fill={DOG_LIGHT} />
      <ellipse cx="-6" cy="-70" rx="10" ry="16" fill="#fff" opacity="0.25" />
      <rect x="6" y="-38" width="13" height="38" rx="6" fill={DOG} stroke={DOG_LINE} strokeWidth="2.5" />
      <rect x="22" y="-36" width="13" height="36" rx="6" fill={DOG} stroke={DOG_LINE} strokeWidth="2.5" />
      <Move move="a-nod">
        <circle cx="24" cy="-100" r="28" fill={DOG} stroke={DOG_LINE} strokeWidth="3" />
        <ellipse cx="50" cy="-90" rx="18" ry="12" fill={DOG_LIGHT} stroke={DOG_LINE} strokeWidth="2.5" />
        <ellipse cx="66" cy="-94" rx="6" ry="5" fill={EYE} />
        <path d="M48 -82 q4 14 11 1 Z" fill="#ff7b9c" stroke="#c2557e" strokeWidth="2" strokeLinejoin="round" />
        <path d="M8 -120 q-18 6 -14 36 q12 0 18 -20 Z" fill={DOG_DARK} stroke={DOG_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        <Move move="a-blink">
          <ellipse cx="34" cy="-108" rx="4.2" ry="5.4" fill={EYE} />
        </Move>
        <circle cx="35.6" cy="-110" r="1.6" fill="#fff" />
        {drool && (
          <g transform="translate(56 -74)">
            <Move move="a-drip">
              <path d="M0 0 q-5 9 0 12 q5 -3 0 -12 z" fill="#bfe6ff" />
            </Move>
          </g>
        )}
      </Move>
    </g>
  );
}

const CAT = "#f5a24b";
const CAT_DARK = "#d9822b";
const CAT_LINE = "#a35a12";
const CAT_LIGHT = "#ffe2bd";
const PINK = "#ff9db5";

/** The cat, curled up asleep. */
function CatNap() {
  return (
    <g>
      <ellipse cx="0" cy="-24" rx="46" ry="24" fill={CAT} stroke={CAT_LINE} strokeWidth="3" />
      <path d="M-20 -46 q5 10 0 18 M-4 -47 q5 10 0 18 M-36 -38 q4 8 0 14" stroke={CAT_DARK} strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="-12" cy="-38" rx="16" ry="4" fill="#fff" opacity="0.3" />
      <path d="M-44 -14 Q-40 4 0 2 Q30 0 36 -10" stroke={CAT_LINE} strokeWidth="13" fill="none" strokeLinecap="round" />
      <path d="M-44 -14 Q-40 4 0 2 Q30 0 36 -10" stroke={CAT} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M24 -38 l2 -22 l14 13 Z M42 -44 l10 -19 l6 21 Z" fill={CAT} stroke={CAT_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M28 -42 l1 -11 l7 6 Z M46 -46 l5 -10 l3 11 Z" fill={PINK} />
      <circle cx="40" cy="-26" r="20" fill={CAT} stroke={CAT_LINE} strokeWidth="3" />
      <path d="M31 -29 q4 4 8 0 M45 -29 q4 4 8 0" stroke={EYE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M44 -21 h5 l-2.5 3 Z" fill={PINK} />
      <path d="M52 -18 l12 -2 M52 -15 l12 2" stroke={CAT_LINE} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

/** The cat, sitting up with big hungry eyes. */
function CatSit({ drool }: { drool?: boolean }) {
  return (
    <g>
      <Move move="a-wag">
        <path d="M-20 -8 Q-50 -10 -46 -40 Q-44 -56 -34 -58" stroke={CAT_LINE} strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d="M-20 -8 Q-50 -10 -46 -40 Q-44 -56 -34 -58" stroke={CAT} strokeWidth="7" fill="none" strokeLinecap="round" />
      </Move>
      <ellipse cx="0" cy="-40" rx="28" ry="40" fill={CAT} stroke={CAT_LINE} strokeWidth="3" />
      <ellipse cx="10" cy="-42" rx="13" ry="22" fill={CAT_LIGHT} />
      <path d="M-24 -54 q8 2 12 -2 M-26 -40 q8 2 12 -2 M-24 -26 q8 2 12 -2" stroke={CAT_DARK} strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="6" cy="-4" rx="10" ry="6" fill={CAT_LIGHT} stroke={CAT_LINE} strokeWidth="2.5" />
      <ellipse cx="24" cy="-4" rx="10" ry="6" fill={CAT_LIGHT} stroke={CAT_LINE} strokeWidth="2.5" />
      <Move move="a-nod">
        <path d="M-6 -108 l0 -30 l20 16 Z M26 -120 l16 -22 l4 30 Z" fill={CAT} stroke={CAT_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M-1 -114 l0 -15 l10 8 Z M31 -120 l8 -11 l2 15 Z" fill={PINK} />
        <circle cx="16" cy="-94" r="26" fill={CAT} stroke={CAT_LINE} strokeWidth="3" />
        <path d="M12 -119 v8 M19 -120 v8" stroke={CAT_DARK} strokeWidth="3" strokeLinecap="round" />
        <Move move="a-blink">
          <ellipse cx="14" cy="-98" rx="4.4" ry="6.4" fill={EYE} />
          <ellipse cx="32" cy="-98" rx="4.4" ry="6.4" fill={EYE} />
        </Move>
        <circle cx="15.6" cy="-101" r="1.7" fill="#fff" />
        <circle cx="33.6" cy="-101" r="1.7" fill="#fff" />
        <path d="M21 -89 h7 l-3.5 4 Z" fill={PINK} />
        <path d="M24.5 -85 q-3 5 -7 2 M24.5 -85 q3 5 7 2" stroke={CAT_LINE} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M36 -88 l16 -3 M36 -84 l16 2 M8 -88 l-14 -3 M8 -84 l-14 2" stroke={CAT_LINE} strokeWidth="1.5" strokeLinecap="round" />
        {drool && (
          <g transform="translate(26 -80)">
            <Move move="a-drip" delay={0.5}>
              <path d="M0 0 q-4 8 0 11 q4 -3 0 -11 z" fill="#bfe6ff" />
            </Move>
          </g>
        )}
      </Move>
    </g>
  );
}

const DUCK = "#fffaf0";
const DUCK_LINE = "#b8a37a";
const DUCK_SHADE = "#efe4cc";
const BILL = "#ff9f1c";
const BILL_LINE = "#c46d00";

/** The duck, sitting with her head tucked in, asleep. */
function DuckNap() {
  return (
    <g>
      <path d="M-36 -34 l-16 -12 l4 20 Z" fill={DUCK} stroke={DUCK_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="0" cy="-26" rx="42" ry="26" fill={DUCK} stroke={DUCK_LINE} strokeWidth="3" />
      <path d="M-26 -30 Q0 -46 20 -30 Q0 -14 -26 -22 Z" fill={DUCK_SHADE} stroke={DUCK_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="28" cy="-46" r="18" fill={DUCK} stroke={DUCK_LINE} strokeWidth="3" />
      <path d="M38 -40 q14 2 16 10 q-10 4 -18 -2 Z" fill={BILL} stroke={BILL_LINE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M26 -50 q4 4 8 0" stroke={EYE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="-8" cy="-42" rx="16" ry="4" fill="#fff" opacity="0.8" />
    </g>
  );
}

/** The duck, standing and looking hungry. */
function DuckStand() {
  return (
    <g>
      <g stroke={BILL} strokeWidth="4.5" strokeLinecap="round">
        <path d="M-10 -18 V-2 M8 -18 V-2" />
      </g>
      <path d="M-19 2 L-10 -3 L-1 2 Z M-1 2 L8 -3 L17 2 Z" fill={BILL} stroke={BILL_LINE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M-38 -46 l-16 -14 l6 22 Z" fill={DUCK} stroke={DUCK_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="-4" cy="-40" rx="38" ry="24" fill={DUCK} stroke={DUCK_LINE} strokeWidth="3" />
      <path d="M-28 -44 Q-4 -58 14 -42 Q-4 -28 -28 -36 Z" fill={DUCK_SHADE} stroke={DUCK_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <Move move="a-nod">
        <circle cx="24" cy="-82" r="20" fill={DUCK} stroke={DUCK_LINE} strokeWidth="3" />
        <ellipse cx="18" cy="-62" rx="11" ry="12" fill={DUCK} />
        <path d="M40 -87 Q60 -89 62 -81 Q56 -73 40 -77 Z" fill={BILL} stroke={BILL_LINE} strokeWidth="2" strokeLinejoin="round" />
        <path d="M43 -81 H57" stroke={BILL_LINE} strokeWidth="1.5" strokeLinecap="round" />
        <Move move="a-blink">
          <ellipse cx="30" cy="-89" rx="3.6" ry="4.6" fill={EYE} />
        </Move>
        <circle cx="31.4" cy="-91" r="1.4" fill="#fff" />
        <circle cx="24" cy="-76" r="4.5" fill="#ffb0a8" opacity="0.6" />
      </Move>
      <ellipse cx="-12" cy="-56" rx="14" ry="4" fill="#fff" opacity="0.9" />
    </g>
  );
}

// ---------------- Farm things ----------------

/** A red barn with a hay loft. */
export function Barn() {
  return (
    <g>
      <rect x="-90" y="-130" width="180" height="130" fill="#d9483b" stroke="#8f2a20" strokeWidth="3" />
      {[-70, -50, -30, 30, 50, 70].map((x) => (
        <path key={x} d={`M${x} -128 V-2`} stroke="#c23c30" strokeWidth="2.5" />
      ))}
      <path d="M-102 -126 L-84 -186 L0 -216 L84 -186 L102 -126 Z" fill="#8a5a3c" stroke="#5a3520" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-92 -144 H92 M-86 -166 H86" stroke="#a87552" strokeWidth="3" />
      <rect x="-20" y="-180" width="40" height="32" rx="3" fill="#f3d27a" stroke="#fff" strokeWidth="4" />
      <path d="M-14 -154 q6 -10 12 -2 q6 -10 14 0" stroke="#c9a227" strokeWidth="2.5" fill="none" />
      <rect x="-46" y="-94" width="92" height="94" fill="#b83a2e" stroke="#fff" strokeWidth="5" />
      <path d="M-46 -94 L0 0 M0 -94 L-46 0 M0 -94 L46 0 M46 -94 L0 0 M0 -94 V0" stroke="#fff" strokeWidth="4" />
      <ellipse cx="-60" cy="-120" rx="20" ry="4" fill="#fff" opacity="0.2" />
    </g>
  );
}

/** A white wooden fence between two x points. */
function Fence({ from, to, y = 306 }: { from: number; to: number; y?: number }) {
  const posts: number[] = [];
  for (let x = from; x <= to; x += 44) posts.push(x);
  return (
    <g>
      {[42, 22].map((h) => (
        <rect key={h} x={from - 6} y={y - h} width={to - from + 12} height="8" rx="3" fill="#f6e7c8" stroke="#b9956a" strokeWidth="2" />
      ))}
      {posts.map((x) => (
        <rect key={x} x={x - 5} y={y - 54} width="10" height="54" rx="3" fill="#fbf0d9" stroke="#b9956a" strokeWidth="2.5" />
      ))}
    </g>
  );
}

/** A hay bale. */
function HayBale() {
  return (
    <g>
      <rect x="-46" y="-44" width="92" height="44" rx="10" fill="#f2cf5b" stroke="#b8901f" strokeWidth="3" />
      <path d="M-30 -36 q4 14 0 28 M-8 -38 q4 14 0 30 M14 -36 q4 14 0 28 M34 -34 q3 12 0 24" stroke="#d4a72c" strokeWidth="2.5" fill="none" />
      <path d="M-46 -24 H46" stroke="#b8901f" strokeWidth="3" />
    </g>
  );
}

/** One stalk of wheat. Gold when ripe, green when young. */
export function Wheat({ h, ripe = true }: { h: number; ripe?: boolean }) {
  const stem = ripe ? "#c9a227" : "#6aa84f";
  const grain = ripe ? "#f2c94c" : "#9ccc65";
  const line = ripe ? "#b8860b" : "#5b8c3a";
  return (
    <g>
      <path d={`M0 0 Q4 ${-h / 2} 0 ${-h}`} stroke={stem} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d={`M1 ${-h * 0.35} q16 -6 22 -22 q-16 4 -22 14 Z`} fill={stem} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(0 ${-h - i * 9})`}>
          <ellipse cx="-5" cy="0" rx="5" ry="8" fill={grain} stroke={line} strokeWidth="1.5" transform="rotate(-22 -5 0)" />
          <ellipse cx="5" cy="0" rx="5" ry="8" fill={grain} stroke={line} strokeWidth="1.5" transform="rotate(22 5 0)" />
        </g>
      ))}
      <ellipse cx="0" cy={-h - 46} rx="4.5" ry="8" fill={grain} stroke={line} strokeWidth="1.5" />
      <path d={`M0 ${-h - 52} v-14 M-4 ${-h - 50} l-6 -12 M4 ${-h - 50} l6 -12`} stroke={line} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

/** A row of tall wheat swaying in the wind. */
function WheatField({ from, to, step = 20, ripe = true, h = 120 }: { from: number; to: number; step?: number; ripe?: boolean; h?: number }) {
  const xs: number[] = [];
  for (let x = from; x <= to; x += step) xs.push(x);
  return (
    <g>
      {xs.map((x, i) => (
        <g key={x} transform={`translate(${x} ${GROUND + (i % 2) * 6})`}>
          <Move move="a-sway-slow" delay={-(i % 5) * 0.7}>
            <Wheat h={h + ((i * 37) % 40)} ripe={ripe} />
          </Move>
        </g>
      ))}
    </g>
  );
}

/** A little green sprout. */
function Sprout() {
  return (
    <g>
      <path d="M0 0 V-16" stroke="#4f9d3a" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M0 -14 q-14 -2 -14 -12 q12 0 14 10 Z M0 -16 q12 -4 16 -14 q-14 0 -16 12 Z" fill="#6cc04f" stroke="#4f9d3a" strokeWidth="1.5" />
    </g>
  );
}

/** A sack of seeds, open at the top. */
function SeedSack() {
  return (
    <g>
      <path d="M-26 0 Q-34 -30 -20 -52 L20 -52 Q34 -30 26 0 Z" fill="#d8b98a" stroke="#9c7a4a" strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="0" cy="-52" rx="20" ry="6" fill="#8a6a3a" stroke="#9c7a4a" strokeWidth="2.5" />
      {[-10, -2, 6, 12].map((x, i) => (
        <ellipse key={x} cx={x} cy={-54 - (i % 2) * 3} rx="3" ry="4.5" fill="#f2c94c" stroke="#b8860b" strokeWidth="1" />
      ))}
      <ellipse cx="-12" cy="-30" rx="5" ry="12" fill="#fff" opacity="0.25" />
    </g>
  );
}

/** A grey cloud with rain falling. */
function RainCloud() {
  return (
    <g>
      <g fill="#7cc8ff">
        {[-50, -25, 0, 25, 50].map((x, i) => (
          <g key={x} transform={`translate(${x} 30)`}>
            <Move move="hen-rain" delay={i * 0.23}>
              <path d="M0 0 q-6 10 0 14 q6 -4 0 -14 z" />
            </Move>
          </g>
        ))}
        {[-38, -12, 14, 38].map((x, i) => (
          <g key={x} transform={`translate(${x} 30)`}>
            <Move move="hen-rain" delay={0.55 + i * 0.2}>
              <path d="M0 0 q-6 10 0 14 q6 -4 0 -14 z" />
            </Move>
          </g>
        ))}
      </g>
      <g fill="#c3cfdc">
        <circle cx="-42" cy="6" r="24" />
        <circle cx="0" cy="-8" r="32" />
        <circle cx="40" cy="6" r="24" />
        <rect x="-66" y="6" width="130" height="24" rx="12" />
      </g>
      <circle cx="-8" cy="-20" r="10" fill="#fff" opacity="0.4" />
    </g>
  );
}

/** A round clay oven with a fire, a loaf inside, and smoke. */
function Oven() {
  return (
    <g>
      <rect x="26" y="-118" width="18" height="34" rx="3" fill="#b5653f" stroke="#7a3a20" strokeWidth="3" />
      <g fill="#eef2f7">
        {[0, 0.9, 1.8].map((d) => (
          <Move key={d} move="a-smoke" delay={d}>
            <circle cx="35" cy="-128" r="11" />
          </Move>
        ))}
      </g>
      <rect x="-72" y="-34" width="144" height="34" rx="4" fill="#b5653f" stroke="#7a3a20" strokeWidth="3" />
      <path d="M-72 -17 H72 M-48 -34 V-17 M-16 -34 V-17 M16 -34 V-17 M48 -34 V-17 M-32 -17 V0 M0 -17 V0 M32 -17 V0" stroke="#7a3a20" strokeWidth="2" />
      <path d="M-64 -34 A64 64 0 0 1 64 -34 Z" fill="#e08a5c" stroke="#9c4a2a" strokeWidth="3" />
      <path d="M-40 -60 q14 -26 40 -30" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.3" />
      <path d="M-28 -34 V-54 A28 28 0 0 1 28 -54 V-34 Z" fill="#3b1d12" stroke="#9c4a2a" strokeWidth="3" />
      <g transform="translate(0 -36)">
        <Move move="a-wobble">
          <path d="M-18 0 q-4 -16 6 -24 q0 10 6 12 q2 -14 10 -18 q2 14 8 18 q4 -6 2 -12 q10 10 4 24 Z" fill="#ff9f1c" />
          <path d="M-8 0 q0 -10 6 -14 q2 8 6 8 q4 -4 4 -8 q6 8 0 14 Z" fill="#ffe066" />
        </Move>
      </g>
      <g transform="translate(0 -52) scale(0.42)">
        <Bread />
      </g>
    </g>
  );
}

/** A wooden table. `cloth` adds a cloth with dots. */
function Table({ cloth }: { cloth?: boolean }) {
  return (
    <g>
      <rect x="-68" y="-60" width="12" height="60" rx="4" fill="#9b6a3d" stroke="#6b3f1a" strokeWidth="2.5" />
      <rect x="56" y="-60" width="12" height="60" rx="4" fill="#9b6a3d" stroke="#6b3f1a" strokeWidth="2.5" />
      <rect x="-82" y="-72" width="164" height="14" rx="4" fill="#c08a52" stroke="#6b3f1a" strokeWidth="3" />
      {cloth && (
        <g>
          <path d="M-86 -74 H86 V-50 q-11 8 -21.5 0 q-11 8 -21.5 0 q-11 8 -21.5 0 q-11 8 -21.5 0 q-11 8 -21.5 0 q-11 8 -21.5 0 q-11 8 -21.5 0 q-11 8 -21.5 0 Z" fill="#fff" stroke="#e0b4b4" strokeWidth="2.5" strokeLinejoin="round" />
          {[-64, -32, 0, 32, 64].map((x) => (
            <circle key={x} cx={x} cy="-62" r="4" fill="#ef4444" />
          ))}
        </g>
      )}
    </g>
  );
}

/** A loaf of bread. It sits on (0, 0). */
export function Bread() {
  return (
    <g>
      <path d="M-52 0 Q-56 -46 0 -48 Q56 -46 52 0 Z" fill="#e0a050" stroke="#9a5b22" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-28 -12 q6 -16 18 -26 M-4 -10 q6 -16 18 -28 M20 -10 q6 -14 16 -22" stroke="#f6c98a" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="-24" cy="-34" rx="14" ry="5" fill="#fff" opacity="0.35" />
    </g>
  );
}

/** Steam rising from hot bread. */
export function Steam() {
  return (
    <g stroke="#ffffff" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.95">
      {[
        [-26, 0],
        [0, 0.8],
        [26, 1.6],
      ].map(([x, d]) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <Move move="a-smoke" delay={d}>
            <path d="M0 0 q-9 -12 0 -24 q9 -12 0 -24" />
          </Move>
        </g>
      ))}
    </g>
  );
}

/** A soft ball of dough in a bowl, plus a rolling pin. */
function Dough() {
  return (
    <g>
      <ellipse cx="0" cy="-12" rx="28" ry="13" fill="#fbefd5" stroke="#d2b48c" strokeWidth="2.5" />
      <ellipse cx="-8" cy="-19" rx="10" ry="3.5" fill="#fff" opacity="0.8" />
      <g transform="translate(70 -6)">
        <rect x="-26" y="-6" width="52" height="12" rx="6" fill="#e3b77e" stroke="#9a6a35" strokeWidth="2.5" />
        <rect x="-36" y="-3" width="12" height="6" rx="3" fill="#9a6a35" />
        <rect x="24" y="-3" width="12" height="6" rx="3" fill="#9a6a35" />
      </g>
      {[-28, -18, 30, 40].map((x, i) => (
        <circle key={x} cx={x} cy={-3 - (i % 2) * 3} r="2.5" fill="#fff" />
      ))}
    </g>
  );
}

/** A speech bubble. (x, y) is its middle. The tail points down at `tail` (from the middle). */
function Bubble({ x, y, w, text, tail = 0 }: { x: number; y: number; w: number; text: string; tail?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y="-22" width={w} height="42" rx="20" fill="#fff" stroke="#9aa7b8" strokeWidth="3" />
      <path d={`M${tail - 10} 18 L${tail - 4} 38 L${tail + 10} 18 Z`} fill="#fff" />
      <path d={`M${tail - 10} 20 L${tail - 4} 38 L${tail + 10} 20`} fill="none" stroke="#9aa7b8" strokeWidth="3" strokeLinejoin="round" />
      <text x="0" y="7" textAnchor="middle" fontSize="21" fontWeight="800" fill="#3a2e39">
        {text}
      </text>
    </g>
  );
}

/** Sleepy z's floating up. */
function Zs({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[0, 0.9].map((d, i) => (
        <g key={d} transform={`translate(${x + i * 14} ${y - i * 12})`}>
          <Move move="a-rise" delay={d}>
            <text x="0" y="0" fontSize={22 + i * 6} fontWeight="800" fill="#5a3312" opacity="0.75">
              z
            </text>
          </Move>
        </g>
      ))}
    </g>
  );
}

// ---------------- The scenes ----------------

/** 1. The hen finds wheat. The dog, cat and duck all say "Not I". */
function Found() {
  return (
    <Art label="The little red hen finds wheat but the dog, cat and duck are too lazy to help">
      <Land />
      <Fence from={360} to={790} />
      <Place x={115} s={0.82}>
        <Shadow w={100} />
        <Barn />
      </Place>
      {/* The wheat she found */}
      <g transform="translate(300 0)">
        <WheatField from={0} to={44} step={22} />
      </g>
      <Place x={225}>
        <Shadow w={44} />
        <Move move="a-hop">
          <Hen />
        </Move>
      </Place>
      <Bubble x={210} y={152} w={190} text="Who will help?" tail={10} />
      {/* The dog sleeps */}
      <Place x={430} s={0.8}>
        <Shadow w={70} />
        <Move move="a-breathe">
          <DogNap />
        </Move>
      </Place>
      <Zs x={490} y={250} />
      {/* The cat naps on a hay bale */}
      <Place x={585} s={0.9}>
        <Shadow w={52} />
        <HayBale />
        <g transform="translate(0 -42)">
          <Move move="a-breathe">
            <CatNap />
          </Move>
        </g>
      </Place>
      {/* The duck sleeps by a little pond */}
      <Place x={715} y={GROUND + 20}>
        <ellipse cx="10" cy="0" rx="66" ry="16" fill="#7cc8f0" stroke="#4ea3d6" strokeWidth="3" />
        <ellipse cx="-14" cy="-4" rx="18" ry="3" fill="#fff" opacity="0.6" />
      </Place>
      <Place x={700} y={GROUND + 4} s={0.8}>
        <Move move="a-breathe">
          <DuckNap />
        </Move>
      </Place>
      <Bubble x={430} y={205} w={92} text="Not I" tail={-6} />
      <Bubble x={585} y={180} w={92} text="Not I" />
      <Bubble x={712} y={220} w={92} text="Not I" />
    </Art>
  );
}

/** 2. She plants it by herself. Sun and rain. The wheat grows tall and gold. */
function Grow() {
  const seeds = [232, 262, 292];
  return (
    <Art label="The hen plants seeds by herself, the sun shines, the rain falls and the wheat grows tall and gold">
      <Land />
      <Fence from={360} to={660} />
      <Place x={725} s={0.72}>
        <Shadow w={100} />
        <Barn />
      </Place>
      <WheatField from={380} to={620} step={20} h={96} />
      <g transform="translate(500 70)">
        <RainCloud />
      </g>
      {/* A row of dug soil with seeds and sprouts */}
      <rect x="205" y={GROUND - 2} width="160" height="16" rx="8" fill="#8b5a2b" stroke="#6b3f1a" strokeWidth="2.5" />
      {seeds.map((x, i) => (
        <g key={x} transform={`translate(${x} ${GROUND + 2})`}>
          <Move move="a-drop" delay={i * 0.6}>
            <ellipse cx="0" cy="-3" rx="4" ry="5.5" fill="#f2c94c" stroke="#b8860b" strokeWidth="1.5" />
          </Move>
        </g>
      ))}
      {[322, 350].map((x) => (
        <Place key={x} x={x} y={GROUND + 2}>
          <Move move="a-sway-slow">
            <Sprout />
          </Move>
        </Place>
      ))}
      <Place x={85} s={0.95}>
        <Shadow w={34} />
        <SeedSack />
      </Place>
      <Place x={165}>
        <Shadow w={44} />
        <Move move="a-work">
          <Hen />
        </Move>
      </Place>
    </Art>
  );
}

/** 3. Nobody helps make bread. She makes it by herself. */
function Bake() {
  return (
    <Art label="The hen makes bread by herself while the dog, cat and duck lie about">
      <Land />
      <Tree x={150} y={300} s={0.95} />
      {/* The lazy friends under the tree */}
      <Place x={80} s={0.7}>
        <Shadow w={70} />
        <Move move="a-breathe">
          <DogNap />
        </Move>
      </Place>
      <Place x={200} s={0.72}>
        <Shadow w={50} />
        <Move move="a-breathe">
          <CatNap />
        </Move>
      </Place>
      <Place x={292} s={0.72}>
        <Shadow w={42} />
        <Move move="a-breathe">
          <DuckNap />
        </Move>
      </Place>
      <Zs x={122} y={282} />
      <Bubble x={82} y={222} w={84} text="Not I" tail={6} />
      <Bubble x={190} y={214} w={84} text="Not I" />
      <Bubble x={292} y={232} w={84} text="Not I" tail={-4} />
      {/* The busy hen at her table */}
      <Place x={505}>
        <Shadow w={86} />
        <Table />
        <g transform="translate(-30 -72)">
          <Dough />
        </g>
      </Place>
      <Place x={400}>
        <Shadow w={44} />
        <Move move="a-work">
          <Hen apron />
        </Move>
      </Place>
      <Place x={680} s={0.95}>
        <Shadow w={78} />
        <Oven />
      </Place>
    </Art>
  );
}

/** 4. Everyone wants the bread. The hen says no and eats it. */
function Eat() {
  return (
    <Art label="The dog, cat and duck want the warm bread but the hen eats it herself">
      <Land />
      <Fence from={30} to={590} />
      <Place x={730} s={0.76}>
        <Shadow w={100} />
        <Barn />
      </Place>
      <Place x={110} s={0.85}>
        <Shadow w={46} />
        <Move move="a-hop">
          <DogSit drool />
        </Move>
      </Place>
      <Place x={210} s={0.85}>
        <Shadow w={38} />
        <Move move="a-hop" delay={0.3}>
          <CatSit drool />
        </Move>
      </Place>
      <Place x={295} s={0.85}>
        <Shadow w={38} />
        <Move move="a-hop" delay={0.6}>
          <DuckStand />
        </Move>
      </Place>
      <Bubble x={190} y={150} w={120} text="I will!" />
      {/* The warm bread on the table */}
      <Place x={440}>
        <Shadow w={86} />
        <Table cloth />
        <g transform="translate(0 -74) scale(1.05)">
          <Bread />
        </g>
        <g transform="translate(0 -130)">
          <Steam />
        </g>
      </Place>
      <Place x={590} flip>
        <Shadow w={44} />
        <Move move="a-hop">
          <Hen bite />
        </Move>
      </Place>
      <Bubble x={620} y={142} w={150} text="No! I will." tail={-14} />
    </Art>
  );
}

export const HEN_ART = {
  "hen-1": Found,
  "hen-2": Grow,
  "hen-3": Bake,
  "hen-4": Eat,
};
