import { useId } from "react";
import { Art, GROUND, Heart, Land, Move, Place, Shadow } from "./kit";
import "./ant.css";

// ---------------- Colours ----------------

const ANT = "#c4553a";
const ANT_BACK = "#9c3c26";
const ANT_LINE = "#6e2716";

const DOVE = "#ffffff";
const DOVE_WING = "#e3e9f2";
const DOVE_LINE = "#8f9db3";
const BEAK = "#f59e0b";
const BEAK_LINE = "#c2710c";

const LEAF = "#6cc04f";
const LEAF_LINE = "#3f8a2c";

const WATER_TOP = 262;

// ---------------- The ant ----------------

/** A little ant, facing right, feet on (0, 0). About 88 tall. */
export function Ant({ mood = "happy" }: { mood?: "happy" | "scared" | "bite" }) {
  const scared = mood === "scared";
  return (
    <g>
      {/* Legs at the back */}
      <g stroke={ANT_BACK} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-6 -26 l-12 10 l-2 16" />
        <path d="M4 -26 l8 12 l4 14" />
      </g>
      {/* Back body */}
      <ellipse cx="-34" cy="-30" rx="24" ry="19" fill={ANT} stroke={ANT_LINE} strokeWidth="3" />
      <path d="M-44 -46 q-6 16 0 32 M-30 -48 q-6 18 0 36" stroke={ANT_BACK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="-40" cy="-40" rx="9" ry="5" fill="#fff" opacity="0.45" />
      {/* Middle body */}
      <ellipse cx="-2" cy="-30" rx="13" ry="11" fill={ANT} stroke={ANT_LINE} strokeWidth="3" />
      {/* Legs at the front */}
      <g stroke={ANT_LINE} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-10 -22 l-16 8 l-6 14" />
        <path d="M-2 -20 l-2 10 l-2 10" />
        {scared ? <path d="M6 -26 l14 -16 l4 -16" /> : <path d="M6 -22 l14 8 l4 14" />}
      </g>
      {/* Head */}
      <Move move="a-nod">
        <g stroke={ANT_LINE} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M18 -62 q-4 -14 -14 -20" />
          <path d="M30 -65 q6 -12 18 -16" />
        </g>
        <circle cx="3" cy="-83" r="4.5" fill={ANT} stroke={ANT_LINE} strokeWidth="2.5" />
        <circle cx="49" cy="-82" r="4.5" fill={ANT} stroke={ANT_LINE} strokeWidth="2.5" />
        <circle cx="26" cy="-46" r="21" fill={ANT} stroke={ANT_LINE} strokeWidth="3" />
        <ellipse cx="18" cy="-58" rx="7" ry="4" fill="#fff" opacity="0.45" />
        <ellipse cx="33" cy="-50" rx="7.5" ry="9" fill="#fff" stroke={ANT_LINE} strokeWidth="2" />
        <Move move="a-blink">
          <ellipse cx="35" cy="-49" rx="4" ry="5.2" fill="#2b1d1a" />
        </Move>
        <circle cx="36.5" cy="-51.5" r="1.6" fill="#fff" />
        <circle cx="23" cy="-38" r="5" fill="#ff8a8a" opacity="0.55" />
        {scared && <path d="M27 -63 l11 4" stroke={ANT_LINE} strokeWidth="2.5" strokeLinecap="round" />}
        {mood === "happy" && <path d="M34 -36 q6 5 11 -1" stroke={ANT_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
        {scared && <ellipse cx="40" cy="-35" rx="3.5" ry="4.5" fill={ANT_LINE} />}
        {mood === "bite" && (
          <g>
            <path d="M33 -38 q8 8 15 -2 z" fill={ANT_LINE} stroke={ANT_LINE} strokeWidth="2" strokeLinejoin="round" />
            <path d="M38 -37 l2 4 l2 -4 z" fill="#fff" />
          </g>
        )}
      </Move>
    </g>
  );
}

// ---------------- The dove ----------------

/** A white dove sitting, facing right, feet on (0, 0). */
function Dove() {
  return (
    <g>
      <path d="M-38 -34 L-80 -52 L-74 -26 Z" fill={DOVE_WING} stroke={DOVE_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-8 -10 v10 M6 -10 v10" stroke={BEAK} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="-6" cy="-32" rx="38" ry="24" fill={DOVE} stroke={DOVE_LINE} strokeWidth="3" />
      <ellipse cx="-14" cy="-44" rx="14" ry="5" fill="#fff" />
      <path d="M-36 -36 q22 -22 50 -4 q-22 18 -50 4 z" fill={DOVE_WING} stroke={DOVE_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-24 -36 q10 -6 22 0 M-18 -30 q8 -4 16 0" stroke={DOVE_LINE} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Move move="a-nod">
        <DoveHead />
      </Move>
    </g>
  );
}

function DoveHead() {
  return (
    <g>
      <circle cx="28" cy="-58" r="18" fill={DOVE} stroke={DOVE_LINE} strokeWidth="3" />
      <path d="M44 -62 l15 4 l-15 6 z" fill={BEAK} stroke={BEAK_LINE} strokeWidth="2" strokeLinejoin="round" />
      <Move move="a-blink">
        <ellipse cx="35" cy="-62" rx="3.6" ry="4.4" fill="#2b2b3a" />
      </Move>
      <circle cx="36.3" cy="-63.6" r="1.3" fill="#fff" />
      <circle cx="27" cy="-50" r="4.5" fill="#ffb3c7" opacity="0.6" />
    </g>
  );
}

/** A white dove flying, facing right, middle on (0, 0). */
export function FlyingDove() {
  return (
    <g>
      {/* Far wing */}
      <g transform="translate(-6 -10)">
        <Move move="ant-flap" delay={0.08}>
          <path d="M0 0 q-6 -46 -44 -58 q10 30 -8 58 z" fill="#cfd8e6" stroke={DOVE_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        </Move>
      </g>
      <path d="M-34 2 L-74 -10 L-70 16 Z" fill={DOVE_WING} stroke={DOVE_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="-4" cy="4" rx="38" ry="18" fill={DOVE} stroke={DOVE_LINE} strokeWidth="3" />
      <ellipse cx="-10" cy="-4" rx="14" ry="4" fill="#fff" />
      <g transform="translate(4 30)">
        <DoveHead />
      </g>
      {/* Near wing */}
      <g transform="translate(-10 -6)">
        <Move move="ant-flap">
          <path d="M0 0 q-2 -52 -40 -70 q16 26 -18 70 z" fill={DOVE_WING} stroke={DOVE_LINE} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-12 -12 q-2 -20 -14 -34 M-20 -6 q-4 -14 -12 -22" stroke={DOVE_LINE} strokeWidth="2" fill="none" strokeLinecap="round" />
        </Move>
      </g>
    </g>
  );
}

// ---------------- Leaves ----------------

/** A big leaf lying on the water like a little boat. Middle on (0, 0). */
function LeafBoat() {
  return (
    <g>
      <path d="M-66 -12 Q-34 16 0 16 Q36 16 68 -14 Q34 -2 0 -2 Q-34 -2 -66 -12 Z" fill={LEAF} stroke={LEAF_LINE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-58 -8 Q0 6 62 -10" stroke={LEAF_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M-30 0 l-8 8 M0 4 l-6 9 M30 0 l-6 9" stroke={LEAF_LINE} strokeWidth="2" strokeLinecap="round" />
      <path d="M-66 -12 q-10 -4 -14 -12" stroke={LEAF_LINE} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M-20 8 q20 4 40 0" stroke="#fff" strokeWidth="3" opacity="0.45" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** A small loose leaf. Middle on (0, 0). */
export function SmallLeaf() {
  return (
    <g>
      <path d="M0 -20 C16 -12 16 12 0 20 C-16 12 -16 -12 0 -20 Z" fill={LEAF} stroke={LEAF_LINE} strokeWidth="2.5" />
      <path d="M0 -16 V24" stroke={LEAF_LINE} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="-5" cy="-6" rx="3" ry="6" fill="#fff" opacity="0.4" />
    </g>
  );
}

// ---------------- Water and land ----------------

/** A river over the bottom of the picture, with moving ripples. */
function River() {
  const id = useId().replace(/:/g, "");
  const t = WATER_TOP;
  const ripples: [number, number, number][] = [
    [90, 300, 0],
    [250, 330, -1],
    [420, 296, -2],
    [560, 350, -0.5],
    [700, 310, -1.5],
    [150, 375, -2.5],
    [360, 380, -0.8],
    [640, 385, -1.8],
  ];
  return (
    <g>
      <defs>
        <linearGradient id={`water${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fd0fb" />
          <stop offset="1" stopColor="#3b8fd9" />
        </linearGradient>
      </defs>
      <path d={`M0 ${t} Q100 ${t - 8} 200 ${t} T400 ${t} T600 ${t} T800 ${t} V400 H0 Z`} fill={`url(#water${id})`} />
      <path d={`M0 ${t} Q100 ${t - 8} 200 ${t} T400 ${t} T600 ${t} T800 ${t}`} stroke="#b9e8ff" strokeWidth="6" fill="none" />
      {ripples.map(([x, y, d], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <Move move="ant-ripple" delay={d}>
            <path d="M-30 0 q10 -7 20 0 q10 7 20 0 q10 -7 20 0" stroke="#e8f7ff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.85" />
          </Move>
        </g>
      ))}
    </g>
  );
}

/** A grassy river bank on the left, with reeds. */
function Bank() {
  return (
    <g>
      <path d="M0 236 Q140 228 210 256 Q262 300 236 400 H0 Z" fill="#a0744a" />
      <path d="M0 228 Q140 220 200 250 Q246 290 220 400 H0 Z" fill="#7cc25a" />
      <path d="M0 228 Q140 220 200 250" stroke="#5fae45" strokeWidth="4" fill="none" />
      {[
        [196, 300, 0],
        [214, 320, -1],
        [182, 330, -2],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Move move="a-sway-slow" delay={d}>
            <path d="M0 0 V-70" stroke="#4f9d3a" strokeWidth="4" strokeLinecap="round" />
            <rect x="-5" y="-92" width="10" height="26" rx="5" fill="#8b5a2b" stroke="#5a3312" strokeWidth="2" />
            <path d="M0 -20 q14 -20 12 -44" stroke="#5fae45" strokeWidth="4" fill="none" strokeLinecap="round" />
          </Move>
        </g>
      ))}
    </g>
  );
}

/** A lily pad with a pink flower. */
export function LilyPad() {
  return (
    <g>
      <path d="M0 0 m-34 0 a34 11 0 1 0 68 0 a34 11 0 1 0 -68 0 Z" fill="#4f9d3a" stroke="#2f6e22" strokeWidth="2.5" />
      <path d="M0 0 L30 -5 L26 6 Z" fill="#4fa0e0" />
      <g transform="translate(-8 -4)">
        {[-30, 0, 30].map((r) => (
          <ellipse key={r} cx="0" cy="-10" rx="6" ry="12" fill="#ff9dbd" stroke="#e0628d" strokeWidth="2" transform={`rotate(${r})`} />
        ))}
        <circle cy="-4" r="4" fill="#ffd23f" />
      </g>
    </g>
  );
}

/** A big tree with a long branch to the right for a bird to sit on. Base on (0, 0). */
function BranchTree() {
  return (
    <g>
      <path d="M-16 0 Q-10 -110 -12 -220 H12 Q10 -110 18 0 Z" fill="#8b5a2b" stroke="#5a3312" strokeWidth="3" />
      <path d="M8 -150 Q70 -160 130 -150" stroke="#8b5a2b" strokeWidth="13" fill="none" strokeLinecap="round" />
      <path d="M8 -150 Q70 -160 130 -150" stroke="#5a3312" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
      <path d="M100 -154 q10 -14 24 -14" stroke="#8b5a2b" strokeWidth="6" fill="none" strokeLinecap="round" />
      <ellipse cx="124" cy="-168" rx="10" ry="6" fill={LEAF} transform="rotate(-20 124 -168)" />
      <Move move="a-sway-slow">
        <g transform="translate(0 -230)">
          <circle cx="-50" cy="10" r="46" fill="#4f9d3a" />
          <circle cx="48" cy="6" r="48" fill="#5cae45" />
          <circle cx="0" cy="-30" r="58" fill="#6cc04f" />
          <circle cx="-20" cy="-50" r="16" fill="#fff" opacity="0.18" />
        </g>
      </Move>
    </g>
  );
}

/** A leafy bush. Base on (0, 0). */
function Bush() {
  return (
    <g>
      <circle cx="-60" cy="-40" r="44" fill="#3f8a2c" />
      <circle cx="50" cy="-44" r="48" fill="#4f9d3a" />
      <circle cx="-4" cy="-80" r="58" fill="#5cae45" />
      <rect x="-104" y="-44" width="202" height="44" rx="20" fill="#4f9d3a" />
      <circle cx="-24" cy="-108" r="14" fill="#fff" opacity="0.18" />
      {[
        [-50, -70],
        [30, -96],
        [60, -40],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" fill="#ff7aa8" />
      ))}
    </g>
  );
}

/** The toe of a big boot. Heel on the left, toe on the right. */
function Boot() {
  return (
    <g>
      <path d="M-60 -64 H30 Q52 -64 62 -46 Q104 -40 114 -18 Q118 0 96 0 H-60 Z" fill="#6b4226" stroke="#3f2512" strokeWidth="3" strokeLinejoin="round" />
      <rect x="-60" y="-10" width="174" height="10" rx="5" fill="#3f2512" />
      <path d="M20 -58 l14 8 M26 -66 l14 8" stroke="#e9cf98" strokeWidth="3" strokeLinecap="round" />
      <path d="M70 -40 q20 6 32 18" stroke="#fff" strokeWidth="4" opacity="0.25" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** A net on a long pole. The pole comes from the bottom left; the hoop is on (0, 0). */
function Net() {
  return (
    <g>
      <path d="M-300 80 L-40 8" stroke="#a16a37" strokeWidth="10" strokeLinecap="round" />
      <path d="M-300 80 L-40 8" stroke="#6b3f1a" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M-38 0 Q0 110 38 0" fill="#ffffff" fillOpacity="0.3" stroke="#d9d4c7" strokeWidth="2.5" />
      <g stroke="#d9d4c7" strokeWidth="2" fill="none">
        <path d="M-30 20 Q0 32 30 20 M-22 44 Q0 54 22 44 M-12 66 Q0 72 12 66" />
        <path d="M-20 4 Q-14 50 0 80 M0 6 V82 M20 4 Q14 50 0 80" />
      </g>
      <ellipse cx="0" cy="0" rx="40" ry="12" fill="none" stroke="#8b5a2b" strokeWidth="6" />
    </g>
  );
}

/** A "Help!" or "Ouch!" shout in a speech bubble. */
function Bubble({ text, tail }: { text: string; tail: "left" | "right" }) {
  return (
    <g>
      <rect x="-70" y="-34" width="140" height="62" rx="26" fill="#fff" stroke="#3a2e39" strokeWidth="3" />
      <path d={tail === "left" ? "M-30 26 L-48 54 L-8 27" : "M30 26 L48 54 L8 27"} fill="#fff" stroke="#3a2e39" strokeWidth="3" strokeLinejoin="round" />
      <rect x="-40" y="20" width="80" height="10" fill="#fff" />
      <text x="0" y="10" textAnchor="middle" fontSize="32" fontWeight="800" fill="#e0453a">
        {text}
      </text>
    </g>
  );
}

/** A spiky yellow "Ouch!" star. */
function Ouch() {
  const pts = Array.from({ length: 20 }, (_, i) => {
    const r = i % 2 ? 46 : 70;
    const a = (i * Math.PI) / 10;
    return `${Math.round(Math.cos(a) * r * 1.25)},${Math.round(Math.sin(a) * r * 0.8)}`;
  }).join(" ");
  return (
    <g>
      <polygon points={pts} fill="#ffd23f" stroke="#e08a00" strokeWidth="3" strokeLinejoin="round" />
      <text x="0" y="11" textAnchor="middle" fontSize="32" fontWeight="900" fill="#e0453a">
        OUCH!
      </text>
    </g>
  );
}

// ---------------- The scenes ----------------

/** 1. The ant slips into the river and cries for help. */
function Slip() {
  const id = useId().replace(/:/g, "");
  return (
    <Art label="A little ant falls into the river and cries for help">
      <Land sun />
      <River />
      <Bank />
      <Place x={660} y={340}>
        <Move move="ant-bob" delay={-0.7}>
          <LilyPad />
        </Move>
      </Place>
      <Place x={560} y={288}>
        <Move move="ant-bob" delay={-1.3}>
          <LilyPad />
        </Move>
      </Place>
      {/* Rings in the water round the ant */}
      {[0, 1.1].map((d) => (
        <g key={d} transform="translate(400 330)">
          <Move move="ant-ring" delay={d}>
            <ellipse rx="70" ry="14" fill="none" stroke="#e8f7ff" strokeWidth="4" />
          </Move>
        </g>
      ))}
      {/* Only the top of the ant shows above the water */}
      <defs>
        <clipPath id={`above${id}`}>
          <rect x="300" y="0" width="200" height="334" />
        </clipPath>
      </defs>
      <g clipPath={`url(#above${id})`}>
        <Place x={400} y={352} s={1.15} flip>
          <Move move="ant-bob">
            <Ant mood="scared" />
          </Move>
        </Place>
      </g>
      <g transform="translate(400 334)">
        <Move move="ant-ripple">
          <path d="M-70 0 q15 -8 30 0 q15 8 30 0 q15 -8 30 0 q15 8 30 0" stroke="#e8f7ff" strokeWidth="4" fill="none" strokeLinecap="round" />
        </Move>
      </g>
      {/* Splashes */}
      <g fill="#b9e8ff">
        {[
          [340, 300, 0],
          [462, 296, 0.5],
          [450, 318, 0.9],
        ].map(([x, y, d]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <Move move="a-drip" delay={d}>
              <path d="M0 -10 q-7 10 0 14 q7 -4 0 -14 z" />
            </Move>
          </g>
        ))}
      </g>
      <Place x={300} y={170}>
        <Move move="a-hop">
          <Bubble text="Help!" tail="right" />
        </Move>
      </Place>
    </Art>
  );
}

/** 2. A dove drops a leaf. The ant floats on it to the bank. */
function Leaf() {
  return (
    <Art label="A dove in a tree drops a leaf and the ant floats to the side on it">
      <Land sun={false} />
      <River />
      <Bank />
      <Place x={110} y={290}>
        <BranchTree />
        {/* The dove sits on the branch */}
        <g transform="translate(100 -156)">
          <Dove />
        </g>
      </Place>
      {/* A second leaf falls from the tree */}
      <g transform="translate(300 160)">
        <Move move="ant-fall">
          <SmallLeaf />
        </Move>
      </g>
      <Place x={660} y={300}>
        <Move move="ant-bob" delay={-0.9}>
          <LilyPad />
        </Move>
      </Place>
      {/* The ant on her leaf boat, sailing to the bank */}
      <g transform="translate(400 330)">
        <Move move="ant-sail">
          <g transform="translate(70 0)">
            <Move move="ant-ripple">
              <path d="M-10 6 q16 -8 32 0 q16 8 32 0" stroke="#e8f7ff" strokeWidth="4" fill="none" strokeLinecap="round" />
            </Move>
          </g>
          <Move move="ant-bob">
            <g transform="translate(-4 -2) scale(0.9)">
              <Place x={0} y={0} flip>
                <Ant />
              </Place>
            </g>
            <g transform="scale(-1.2 1.2)">
              <LeafBoat />
            </g>
          </Move>
        </Move>
      </g>
      <g transform="translate(560 180)">
        <Heart />
      </g>
    </Art>
  );
}

/** 3. The next day, a net creeps up on the dove. */
function Creep() {
  return (
    <Art label="The next day, a net on a long pole creeps up on the dove in the tree">
      <Land kind="woods" />
      <Place x={640} y={GROUND - 6} flip>
        <Shadow w={70} />
        <BranchTree />
        {/* The dove on the branch faces away and does not see */}
        <g transform="translate(96 -156) scale(-1 1)">
          <Dove />
        </g>
      </Place>
      {/* The net creeps up from behind the bush */}
      <g transform="translate(400 136)">
        <Move move="ant-creep">
          <Net />
        </Move>
      </g>
      <Place x={150} y={GROUND + 6}>
        <Move move="ant-creep" delay={-1}>
          <g transform="translate(30 0)">
            <Boot />
          </g>
        </Move>
        <Bush />
      </Place>
      {/* Tiptoe marks */}
      <g fill="#3a2e39" opacity="0.5">
        <circle cx="300" cy="300" r="4" />
        <circle cx="316" cy="296" r="4" />
        <circle cx="332" cy="300" r="4" />
      </g>
      {/* The ant sees it */}
      <Place x={510} y={GROUND + 30} s={0.9} flip>
        <Shadow w={44} />
        <Move move="a-breathe">
          <Ant mood="scared" />
        </Move>
      </Place>
      <g transform="translate(486 246)">
        <Move move="a-hop">
          <text x="0" y="0" textAnchor="middle" fontSize="44" fontWeight="900" fill="#e0453a" stroke="#fff" strokeWidth="2">
            !
          </text>
        </Move>
      </g>
    </Art>
  );
}

/** 4. The ant bites the foot. Ouch! The dove flies away. */
function Bite() {
  return (
    <Art label="The ant bites the boot, the net falls, and the dove flies away">
      <Land kind="woods" />
      <Place x={640} y={GROUND - 6} flip>
        <Shadow w={70} />
        <BranchTree />
      </Place>
      {/* The dropped net lies on the grass */}
      <g transform="translate(610 332) rotate(-8) scale(0.6)">
        <Net />
      </g>
      <Place x={150} y={GROUND + 6}>
        <Move move="a-cheer">
          <g transform="translate(30 0)">
            <Boot />
          </g>
        </Move>
        <Bush />
      </Place>
      <Place x={250} y={150}>
        <Move move="a-hop">
          <Ouch />
        </Move>
      </Place>
      {/* The ant bites the toe */}
      <Place x={340} y={GROUND + 16} s={0.95} flip>
        <Shadow w={44} />
        <Move move="a-hop">
          <Ant mood="bite" />
        </Move>
      </Place>
      {/* The dove flies off, safe */}
      <g transform="translate(470 120)">
        <Move move="ant-fly-away">
          <FlyingDove />
        </Move>
      </g>
      {[
        [390, 250, 0],
        [430, 220, 0.9],
        [480, 240, 1.8],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Heart delay={d} />
        </g>
      ))}
    </Art>
  );
}

export const ANT_ART = {
  "ant-1": Slip,
  "ant-2": Leaf,
  "ant-3": Creep,
  "ant-4": Bite,
};
