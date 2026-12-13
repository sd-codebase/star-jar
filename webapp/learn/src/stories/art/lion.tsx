import { useId } from "react";
import { Art, Butterfly, GROUND, Heart, Land, Move, Place, Shadow } from "./kit";
import "./lion.css";

// ---------------- Colours ----------------

const FUR = "#f5b942";
const FUR_DARK = "#e3a12f";
const FUR_LIGHT = "#fbd88a";
const LION_LINE = "#b9791c";
const MANE = "#d9772b";
const MANE_LINE = "#a5531a";
const MUZZLE = "#fff0c8";
const NOSE = "#6b3a1a";
const MOUTH = "#7a2b20";

const MOUSE = "#b7b7c6";
const MOUSE_LIGHT = "#e4e4ee";
const MOUSE_LINE = "#6e6e86";
const MOUSE_PINK = "#f4a6b8";

const ROPE = "#9a6a35";
const ROPE_DARK = "#6e4720";

// ---------------- The lion ----------------

type LionFace = "sleep" | "laugh" | "roar" | "smile";

/** The lion's head, centred on (0, 0), facing right. */
function LionHead({ face }: { face: LionFace }) {
  const tufts = Array.from({ length: 14 }, (_, i) => (i * 360) / 14);
  const eyesOpen = face === "roar" || face === "smile";
  return (
    <g>
      {/* Mane */}
      {tufts.map((r) => (
        <circle key={r} cx="0" cy="-58" r="22" fill={MANE} stroke={MANE_LINE} strokeWidth="2.5" transform={`rotate(${r})`} />
      ))}
      <circle r="60" fill={MANE} />
      <circle cx="-22" cy="-34" r="10" fill="#fff" opacity="0.22" />
      {/* Ears */}
      <circle cx="-24" cy="-38" r="13" fill={FUR} stroke={LION_LINE} strokeWidth="2.5" />
      <circle cx="-24" cy="-38" r="6" fill="#e89a4a" />
      <circle cx="28" cy="-40" r="13" fill={FUR} stroke={LION_LINE} strokeWidth="2.5" />
      <circle cx="28" cy="-40" r="6" fill="#e89a4a" />
      {/* Face */}
      <circle cx="6" cy="0" r="42" fill={FUR} stroke={LION_LINE} strokeWidth="3" />
      <ellipse cx="-10" cy="-24" rx="12" ry="7" fill="#fff" opacity="0.45" />
      <circle cx="-12" cy="10" r="7" fill="#ff8a6a" opacity="0.4" />
      {/* Eyes */}
      {eyesOpen ? (
        <g>
          <Move move="a-blink">
            <ellipse cx="-2" cy="-12" rx="4.5" ry="6" fill="#3a2a1a" />
            <ellipse cx="24" cy="-14" rx="4.5" ry="6" fill="#3a2a1a" />
          </Move>
          <circle cx="-0.5" cy="-14" r="1.6" fill="#fff" />
          <circle cx="25.5" cy="-16" r="1.6" fill="#fff" />
        </g>
      ) : face === "sleep" ? (
        <path d="M-8 -10 q6 5 12 0 M18 -12 q6 5 12 0" stroke="#3a2a1a" strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M-8 -9 q6 -8 12 0 M18 -11 q6 -8 12 0" stroke="#3a2a1a" strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      {/* Muzzle and nose */}
      <ellipse cx="20" cy="14" rx="24" ry="17" fill={MUZZLE} stroke={LION_LINE} strokeWidth="2.5" />
      <path d="M12 3 q10 -6 20 0 q-4 9 -10 10 q-6 -1 -10 -10 z" fill={NOSE} />
      <circle cx="18" cy="3" r="2" fill="#fff" opacity="0.6" />
      <g fill={LION_LINE}>
        <circle cx="8" cy="18" r="1.6" />
        <circle cx="12" cy="24" r="1.6" />
        <circle cx="34" cy="18" r="1.6" />
        <circle cx="31" cy="24" r="1.6" />
      </g>
      {/* Mouth */}
      {face === "sleep" && <path d="M16 22 q6 4 12 0" stroke={NOSE} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
      {face === "smile" && <path d="M10 22 q12 10 24 0" stroke={NOSE} strokeWidth="2.8" fill="none" strokeLinecap="round" />}
      {face === "laugh" && (
        <g>
          <path d="M8 20 q14 22 28 0 z" fill={MOUTH} stroke={NOSE} strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="22" cy="30" rx="7" ry="4" fill="#ff7f8f" />
        </g>
      )}
      {face === "roar" && (
        <g>
          <ellipse cx="22" cy="28" rx="15" ry="16" fill={MOUTH} stroke={NOSE} strokeWidth="2.5" />
          <path d="M11 17 l3 6 l3 -6 M27 17 l3 6 l3 -6" fill="#fff" />
          <ellipse cx="22" cy="38" rx="8" ry="4" fill="#ff7f8f" />
        </g>
      )}
    </g>
  );
}

/**
 * A big friendly lion, facing right, standing on (0, 0).
 * `lie` makes him lie down with his head on his paws. `pawUp` lifts a front paw at (205, -100).
 */
export function Lion({ face, lie, pawUp }: { face: LionFace; lie?: boolean; pawUp?: boolean }) {
  if (lie) {
    return (
      <g>
        {/* Tail on the grass */}
        <path d="M-120 -26 q-36 18 -52 -4" stroke={FUR} strokeWidth="10" fill="none" strokeLinecap="round" />
        <ellipse cx="-176" cy="-10" rx="13" ry="11" fill={MANE} stroke={MANE_LINE} strokeWidth="2.5" />
        {/* Body */}
        <Move move="a-breathe">
          <ellipse cx="-20" cy="-45" rx="112" ry="45" fill={FUR} stroke={LION_LINE} strokeWidth="3" />
          <ellipse cx="-40" cy="-72" rx="50" ry="9" fill="#fff" opacity="0.35" />
          <ellipse cx="-82" cy="-38" rx="40" ry="33" fill={FUR_DARK} stroke={LION_LINE} strokeWidth="2.5" />
          <ellipse cx="-96" cy="-6" rx="24" ry="9" fill={FUR} stroke={LION_LINE} strokeWidth="2.5" />
        </Move>
        {/* Front paws stretched out */}
        <rect x="50" y="-30" width="150" height="22" rx="11" fill={FUR_DARK} stroke={LION_LINE} strokeWidth="2.5" />
        <rect x="40" y="-22" width="170" height="22" rx="11" fill={FUR} stroke={LION_LINE} strokeWidth="2.5" />
        <path d="M196 -18 v10 M203 -17 v9" stroke={LION_LINE} strokeWidth="2" strokeLinecap="round" />
        <g transform="translate(110 -82) scale(0.9)">
          <LionHead face={face} />
        </g>
      </g>
    );
  }
  return (
    <g>
      {/* Tail with a tuft */}
      <Move move="a-wag">
        <path d="M-102 -104 q-46 6 -54 -42" stroke={FUR} strokeWidth="10" fill="none" strokeLinecap="round" />
        <ellipse cx="-158" cy="-150" rx="13" ry="15" fill={MANE} stroke={MANE_LINE} strokeWidth="2.5" />
      </Move>
      {/* Far legs */}
      <rect x="-90" y="-70" width="28" height="70" rx="12" fill={FUR_DARK} stroke={LION_LINE} strokeWidth="2.5" />
      {!pawUp && <rect x="30" y="-70" width="28" height="70" rx="12" fill={FUR_DARK} stroke={LION_LINE} strokeWidth="2.5" />}
      {/* Body */}
      <ellipse cx="-10" cy="-95" rx="100" ry="52" fill={FUR} stroke={LION_LINE} strokeWidth="3" />
      <ellipse cx="0" cy="-70" rx="62" ry="20" fill={FUR_LIGHT} />
      <ellipse cx="-34" cy="-128" rx="42" ry="10" fill="#fff" opacity="0.35" />
      {/* Near legs and paws */}
      {[-62, 56].map((x) => (
        <g key={x}>
          <rect x={x} y="-66" width="30" height="62" rx="13" fill={FUR} stroke={LION_LINE} strokeWidth="2.5" />
          <ellipse cx={x + 17} cy="-6" rx="19" ry="9" fill={FUR} stroke={LION_LINE} strokeWidth="2.5" />
          <path d={`M${x + 22} -10 v6 M${x + 29} -10 v6`} stroke={LION_LINE} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      {/* Head */}
      <g transform="translate(95 -150)">
        <Move move="a-nod">
          <LionHead face={face} />
        </Move>
      </g>
      {/* A front paw held up */}
      {pawUp && (
        <g>
          <path d="M50 -78 Q120 -64 196 -96" stroke={LION_LINE} strokeWidth="34" fill="none" strokeLinecap="round" />
          <path d="M50 -78 Q120 -64 196 -96" stroke={FUR} strokeWidth="28" fill="none" strokeLinecap="round" />
          <ellipse cx="205" cy="-100" rx="22" ry="13" fill={FUR} stroke={LION_LINE} strokeWidth="2.5" />
          <ellipse cx="200" cy="-104" rx="8" ry="3" fill="#fff" opacity="0.4" />
        </g>
      )}
    </g>
  );
}

// ---------------- The mouse ----------------

/** A tiny mouse, facing right, standing on (0, 0). `beg` puts her paws together. `chew` shows her teeth. */
export function Mouse({ beg, chew }: { beg?: boolean; chew?: boolean }) {
  return (
    <g>
      <path d="M-17 -8 q-20 4 -24 -10 q-3 -10 7 -12" stroke="#c98f9e" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="-8" cy="-1" rx="6" ry="3" fill={MOUSE_PINK} />
      <ellipse cx="9" cy="-1" rx="6" ry="3" fill={MOUSE_PINK} />
      <ellipse cx="0" cy="-14" rx="18" ry="13" fill={MOUSE} stroke={MOUSE_LINE} strokeWidth="2.5" />
      <ellipse cx="4" cy="-10" rx="9" ry="5" fill={MOUSE_LIGHT} />
      <ellipse cx="-6" cy="-21" rx="7" ry="3" fill="#fff" opacity="0.5" />
      {/* Ear */}
      <circle cx="9" cy="-33" r="9" fill={MOUSE} stroke={MOUSE_LINE} strokeWidth="2.5" />
      <circle cx="9" cy="-33" r="5" fill={MOUSE_PINK} />
      {/* Head */}
      <ellipse cx="19" cy="-23" rx="13" ry="10" fill={MOUSE} stroke={MOUSE_LINE} strokeWidth="2.5" />
      <circle cx="32" cy="-22" r="3.2" fill="#ff7f9f" />
      <Move move="a-blink">
        <circle cx="21" cy="-27" r="2.6" fill="#2b2b3a" />
      </Move>
      <circle cx="21.8" cy="-28" r="0.9" fill="#fff" />
      <path d="M28 -19 l9 -2 M28 -17 l9 2" stroke={MOUSE_LINE} strokeWidth="1" strokeLinecap="round" />
      {chew && <rect x="27" y="-17" width="4" height="4" rx="1" fill="#fff" stroke={MOUSE_LINE} strokeWidth="0.8" />}
      {beg && (
        <g fill={MOUSE_PINK} stroke={MOUSE_LINE} strokeWidth="1.2">
          <circle cx="22" cy="-12" r="3.5" />
          <circle cx="25" cy="-14" r="3.5" />
        </g>
      )}
    </g>
  );
}

// ---------------- Props ----------------

/** A big shady tree. `branch` reaches out to the right, ending at (branch, -262). */
function BigTree({ branch }: { branch?: number }) {
  return (
    <g>
      <path d="M-26 0 Q-18 -120 -22 -210 H22 Q18 -120 26 0 Z" fill="#8b5a2b" stroke="#5e3a18" strokeWidth="3" />
      <path d="M-26 0 q-14 -2 -20 6 M26 0 q14 -2 20 6" stroke="#5e3a18" strokeWidth="6" strokeLinecap="round" />
      <path d="M-6 -40 q4 -30 0 -60" stroke="#6e4520" strokeWidth="3" fill="none" strokeLinecap="round" />
      {branch && (
        <path d={`M10 -200 Q${branch * 0.5} -270 ${branch} -262`} stroke="#8b5a2b" strokeWidth="14" fill="none" strokeLinecap="round" />
      )}
      <Move move="a-sway-slow">
        <g transform="translate(0 -230)">
          <circle cx="-62" cy="10" r="52" fill="#4f9d3a" />
          <circle cx="60" cy="8" r="50" fill="#4f9d3a" />
          <circle cx="-30" cy="-30" r="58" fill="#5cae45" />
          <circle cx="36" cy="-34" r="56" fill="#5cae45" />
          <circle cx="0" cy="-10" r="56" fill="#6cc04f" />
          <circle cx="-24" cy="-56" r="14" fill="#fff" opacity="0.18" />
        </g>
      </Move>
    </g>
  );
}

/**
 * A rope net shaped like a dome, standing on (0, 0), `w` wide and `h` tall.
 * `gap` cuts a ragged hole at (x, y) with radius r, where the rope was chewed.
 */
function Net({ w, h, gap }: { w: number; h: number; gap?: { x: number; y: number; r: number } }) {
  const id = useId().replace(/:/g, "");
  const hw = w / 2;
  const shape = `M${-hw} 0 L${-hw} ${-h * 0.5} Q${-hw} ${-h} 0 ${-h} Q${hw} ${-h} ${hw} ${-h * 0.5} L${hw} 0`;
  const step = 34;
  const starts: number[] = [];
  for (let a = -hw - h - step; a <= hw + h + step; a += step) starts.push(a);
  const knots: [number, number][] = [];
  for (let m = Math.floor((-2 * hw) / step); m <= Math.ceil((2 * hw) / step); m++) {
    for (let n = 0; n <= Math.ceil((2 * h) / step); n++) {
      if ((m + n) % 2 === 0) knots.push([(m * step) / 2, (-n * step) / 2]);
    }
  }
  // A ragged hole: points round a circle, in and out.
  const hole = gap
    ? Array.from({ length: 12 }, (_, i) => {
        const t = (i / 12) * Math.PI * 2;
        const r = gap.r * (i % 2 ? 0.7 : 1.1);
        return `${(gap.x + Math.cos(t) * r).toFixed(1)},${(gap.y + Math.sin(t) * r).toFixed(1)}`;
      }).join(" ")
    : "";
  return (
    <g>
      <defs>
        <clipPath id={`netclip${id}`}>
          <path d={`${shape} Z`} />
        </clipPath>
        <mask id={`nethole${id}`}>
          <rect x={-hw - 20} y={-h - 20} width={w + 40} height={h + 40} fill="#fff" />
          {gap && <polygon points={hole} fill="#000" />}
        </mask>
      </defs>
      <g mask={`url(#nethole${id})`}>
        <g clipPath={`url(#netclip${id})`} stroke={ROPE} strokeWidth="4.5" strokeLinecap="round">
          {starts.map((a) => (
            <path key={a} d={`M${a} 0 L${a + h} ${-h} M${a} 0 L${a - h} ${-h}`} />
          ))}
          <g fill={ROPE_DARK} stroke="none">
            {knots.map(([x, y]) => (
              <circle key={`${x},${y}`} cx={x} cy={y} r="3.8" />
            ))}
          </g>
        </g>
        <path d={shape} stroke={ROPE_DARK} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={shape} stroke={ROPE} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 8" />
      </g>
      {/* Frayed rope ends round the hole */}
      {gap && (
        <g stroke={ROPE} strokeWidth="4" strokeLinecap="round">
          {[30, 100, 170, 250, 320].map((deg) => {
            const t = (deg * Math.PI) / 180;
            const x1 = gap.x + Math.cos(t) * gap.r * 1.15;
            const y1 = gap.y + Math.sin(t) * gap.r * 1.15;
            const x2 = gap.x + Math.cos(t) * gap.r * 0.75;
            const y2 = gap.y + Math.sin(t) * gap.r * 0.75;
            return <path key={deg} d={`M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`} />;
          })}
        </g>
      )}
    </g>
  );
}

/** A small bit of rope. */
const RopeBit = () => <path d="M-7 0 q7 -5 14 0" stroke={ROPE} strokeWidth="4" fill="none" strokeLinecap="round" />;

/** Fast lines that show something is running. */
function SpeedLines() {
  return (
    <g stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.9">
      <path d="M-30 -24 h-18 M-34 -14 h-24 M-30 -4 h-16" />
    </g>
  );
}

/** A floating "z" for sleep. */
function Zed({ x, y, size, delay }: { x: number; y: number; size: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="a-rise" delay={delay}>
        <text x="0" y="0" fontSize={size} fontWeight="800" fill="#7a4a1a" opacity="0.75">
          z
        </text>
      </Move>
    </g>
  );
}

// ---------------- Scenes ----------------

/** 1. The lion sleeps under a tree. A mouse runs over his nose. */
function Asleep() {
  return (
    <Art label="A big lion sleeps under a tree while a little mouse runs over his nose">
      <Land kind="woods" />
      <Place x={250}>
        <Shadow w={120} />
        <BigTree />
      </Place>
      <Place x={380} s={1.1}>
        <Shadow w={170} />
        <Lion face="sleep" lie />
        {/* The mouse on his nose */}
        <g transform="translate(130 -58) scale(1.1)">
          <SpeedLines />
          <Move move="a-hop">
            <Mouse />
          </Move>
        </g>
      </Place>
      <Zed x={440} y={170} size={30} delay={0} />
      <Zed x={462} y={150} size={40} delay={0.9} />
      <Zed x={486} y={128} size={50} delay={1.8} />
      <g transform="translate(660 170)">
        <Butterfly color="#fb923c" />
      </g>
      <g transform="translate(120 190)">
        <Butterfly color="#c084fc" delay={-2} />
      </g>
    </Art>
  );
}

/** 2. The lion holds the mouse in his paw. She begs. He laughs. */
function Caught() {
  return (
    <Art label="The lion laughs and holds the little mouse up on his big paw">
      <Land kind="woods" />
      <Place x={320} s={1.05}>
        <Shadow w={150} />
        <Move move="a-breathe">
          <Lion face="laugh" pawUp />
        </Move>
        {/* The mouse sits on his paw */}
        <g transform="translate(212 -110) scale(1.2)">
          <Move move="lion-shake">
            <Place x={0} y={0} flip>
              <Mouse beg />
            </Place>
          </Move>
        </g>
      </Place>
      {/* "Please!" bubble */}
      <g transform="translate(610 96)">
        <rect x="-82" y="-30" width="164" height="54" rx="27" fill="#fff" stroke="#9aa3b5" strokeWidth="3" />
        <path d="M-30 22 l-16 26 l30 -24" fill="#fff" stroke="#9aa3b5" strokeWidth="3" strokeLinejoin="round" />
        <rect x="-36" y="18" width="24" height="8" fill="#fff" />
        <text x="0" y="8" textAnchor="middle" fontSize="28" fontWeight="800" fill="#4b5363">
          Please!
        </text>
      </g>
      {/* Ha ha */}
      <g transform="translate(250 110)">
        <Move move="a-rise">
          <text x="0" y="0" textAnchor="middle" fontSize="30" fontWeight="800" fill="#a5531a">
            Ha ha!
          </text>
        </Move>
      </g>
    </Art>
  );
}

/** 3. The lion is caught in a net. He pulls and roars. */
function InTheNet() {
  return (
    <Art label="The lion is caught in a rope net and gives a loud roar">
      <Land kind="woods" />
      <Place x={140}>
        <Shadow w={110} />
        <BigTree branch={320} />
      </Place>
      {/* The rope from the branch to the top of the net */}
      <path d={`M460 56 L450 ${GROUND - 250}`} stroke={ROPE_DARK} strokeWidth="6" strokeLinecap="round" />
      <Place x={450}>
        <Shadow w={190} />
        <Move move="a-wobble">
          <g transform="scale(0.95)">
            <Lion face="roar" />
          </g>
          <Net w={380} h={250} />
          <circle cx="0" cy="-250" r="9" fill={ROPE_DARK} />
        </Move>
      </Place>
      {/* Roar lines */}
      <g transform="translate(664 206)" stroke="#ffffff" strokeWidth="6" fill="none" strokeLinecap="round">
        {[0, 0.35, 0.7].map((d, i) => (
          <Move key={d} move="a-blow" delay={d}>
            <path d={`M${i * 14} ${-14 - i * 10} q${14 + i * 6} ${14 + i * 10} 0 ${28 + i * 20}`} />
          </Move>
        ))}
      </g>
      <g transform="translate(690 120)">
        <Move move="a-cheer">
          <text x="0" y="0" textAnchor="middle" fontSize="36" fontWeight="900" fill="#e0662b" stroke="#fff" strokeWidth="2">
            ROAR!
          </text>
        </Move>
      </g>
    </Art>
  );
}

/** 4. The mouse chews the rope. Snip, snip! The lion is free. They are friends. */
function Free() {
  return (
    <Art label="The mouse chews a hole in the net and the lion is free, now they are friends">
      <Land kind="woods" />
      {/* The torn net, left on the grass */}
      <Place x={230}>
        <Shadow w={160} />
        <Net w={300} h={170} gap={{ x: 100, y: -90, r: 52 }} />
        {/* Bits of rope falling from the hole */}
        {[0, 0.5, 1.0].map((d, i) => (
          <g key={d} transform={`translate(${84 + i * 14} ${-84 + i * 8})`}>
            <Move move="lion-fall" delay={d}>
              <RopeBit />
            </Move>
          </g>
        ))}
        {/* The mouse chewing at the edge of the hole */}
        <g transform="translate(10 -70) scale(1.3)">
          <Move move="lion-chew">
            <Mouse chew />
          </Move>
        </g>
      </Place>
      <g transform="translate(330 120)">
        <Move move="a-rise">
          <text x="0" y="0" textAnchor="middle" fontSize="28" fontWeight="800" fill="#6e4720">
            snip!
          </text>
        </Move>
      </g>
      <g transform="translate(250 100)">
        <Move move="a-rise" delay={1.2}>
          <text x="0" y="0" textAnchor="middle" fontSize="24" fontWeight="800" fill="#6e4720">
            snip!
          </text>
        </Move>
      </g>
      {/* The lion, free, smiling at his small friend */}
      <Place x={590} s={1.0} flip>
        <Shadow w={150} />
        <Move move="a-hop">
          <Lion face="smile" />
        </Move>
      </Place>
      <g transform="translate(410 150)">
        <Heart />
      </g>
      <g transform="translate(450 120)">
        <Heart delay={0.8} />
      </g>
      <g transform="translate(380 110)">
        <Heart delay={1.6} />
      </g>
    </Art>
  );
}

export const LION_ART = {
  "lion-1": Asleep,
  "lion-2": Caught,
  "lion-3": InTheNet,
  "lion-4": Free,
};
