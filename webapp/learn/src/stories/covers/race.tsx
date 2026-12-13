import { useId } from "react";
import { Cloud, Move, Place } from "../art/kit";
import { ShadyTree, SleepyHare, Tortoise } from "../art/race";
import { CoverArt } from "./frame";
import "./covers-race.css";

/** A four-point twinkle star. */
function Sparkle({ x, y, r = 8, delay = 0, color = "#fffbe6" }: { x: number; y: number; r?: number; delay?: number; color?: string }) {
  const k = r * 0.2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="cov-race-twinkle" delay={delay}>
        <path d={`M0 ${-r} Q${k} ${-k} ${r} 0 Q${k} ${k} 0 ${r} Q${-k} ${k} ${-r} 0 Q${-k} ${-k} 0 ${-r} Z`} fill={color} />
      </Move>
    </g>
  );
}

/** A striped finish post with a little flag on top. */
function Post({ x, flag }: { x: number; flag: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx="0" cy="392" rx="14" ry="4" fill="#2f5a1f" opacity="0.3" />
      <rect x="-6" y="262" width="12" height="130" rx="5" fill="#fff" stroke="#7a2e1c" strokeWidth="2.5" />
      {[276, 304, 332, 360].map((y) => (
        <rect key={y} x="-4.5" y={y} width="9" height="12" fill="#ef4444" />
      ))}
      <circle cx="0" cy="260" r="6" fill="#ffd34d" stroke="#c99512" strokeWidth="2" />
      <Move move="a-sway-slow">
        <path d={`M0 262 V230 L${x < 150 ? 26 : -26} 240 L0 250`} fill={flag} stroke="#7a2e1c" strokeWidth="2" strokeLinejoin="round" />
      </Move>
    </g>
  );
}

/** A small "z", drawn with lines. */
const Z = ({ s }: { s: number }) => <path d={`M0 0 h${s} l${-s} ${s * 1.1} h${s}`} stroke="#4b5d8a" strokeWidth={s / 3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />;

/** Cover: the slow tortoise breaks the finish ribbon with a gold medal; the hare sleeps far up the hill. */
export function RaceCover() {
  const id = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${n}${id})`;
  const confetti: [number, number, string, number][] = [
    [64, 140, "#ef4444", 0],
    [118, 186, "#facc15", -0.7],
    [172, 132, "#3b82f6", -1.5],
    [226, 160, "#22c55e", -2.2],
    [272, 128, "#f472b6", -2.9],
    [90, 232, "#a78bfa", -1.1],
    [150, 220, "#fb923c", -3.3],
    [262, 228, "#facc15", -0.4],
    [44, 196, "#3b82f6", -2.6],
    [200, 250, "#ef4444", -1.8],
  ];
  return (
    <CoverArt label="The tortoise breaks the finish ribbon and wins a gold medal, while the hare sleeps far away under a tree">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fc0f0" />
          <stop offset="0.4" stopColor="#bfe6fa" />
          <stop offset="0.62" stopColor="#fff2cf" />
        </linearGradient>
        <radialGradient id={`glow${id}`}>
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.25" stopColor="#ffeeaa" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`far${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6efc0" />
          <stop offset="1" stopColor="#c2e3a6" />
        </linearGradient>
        <linearGradient id={`hill${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8dc84" />
          <stop offset="1" stopColor="#6fbf55" />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc85e" />
          <stop offset="1" stopColor="#4a9a38" />
        </linearGradient>
        <linearGradient id={`path${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6e4b8" />
          <stop offset="1" stopColor="#e6c487" />
        </linearGradient>
        <linearGradient id={`haze${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4fbff" stopOpacity="0" />
          <stop offset="0.75" stopColor="#f4fbff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f4fbff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`rib${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ef4444" />
          <stop offset="1" stopColor="#f87171" />
        </linearGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#123a2a" stopOpacity="0" />
          <stop offset="1" stopColor="#123a2a" stopOpacity="0.3" />
        </radialGradient>
        <filter id={`halo${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="2.5" result="fat" />
          <feGaussianBlur in="fat" stdDeviation="2.5" result="soft" />
          <feFlood floodColor="#fffbe6" floodOpacity="0.95" />
          <feComposite in2="soft" operator="in" result="rim" />
          <feMerge>
            <feMergeNode in="rim" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Sky and sun */}
      <rect width="300" height="400" fill={u("sky")} />
      <g transform="translate(96 196)">
        <Move move="cov-race-rays">
          <g fill="#fffbe6" opacity="0.26">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M0 0 L-13 -260 L13 -260 Z" transform={`rotate(${i * 30})`} />
            ))}
          </g>
        </Move>
      </g>
      <circle cx="96" cy="196" r="96" fill={u("glow")} />
      <circle cx="96" cy="196" r="26" fill="#fff4c2" />
      <Cloud x={232} y={132} s={0.4} delay={-4} />
      <Cloud x={54} y={120} s={0.3} delay={-9} />

      {/* Far hills, then the big hill with the tree on top */}
      <path d="M0 236 Q50 214 110 226 T220 214 T300 222 V400 H0 Z" fill={u("far")} />
      <path d="M0 290 Q50 262 110 250 Q170 236 220 206 Q262 190 300 200 V400 H0 Z" fill={u("hill")} />
      <rect y="170" width="300" height="110" fill={u("haze")} />

      {/* The winding path, from the finish up the hill */}
      <path
        d="M58 400 C66 360 120 344 150 322 C176 302 118 284 132 266 C144 250 190 232 214 214 L222 216 C206 232 166 250 158 266 C150 282 206 300 188 324 C166 352 154 372 214 400 Z"
        fill={u("path")}
      />
      <path d="M150 322 C176 302 118 284 132 266" stroke="#fff6dc" strokeWidth="3" fill="none" opacity="0.6" strokeLinecap="round" />

      {/* The hare, fast asleep under the tree */}
      <Place x={250} y={204} s={0.34}>
        <ShadyTree />
      </Place>
      <Place x={210} y={210} s={0.35}>
        <SleepyHare />
      </Place>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${234 + i * 9} ${182 - i * 12})`}>
          <Move move="a-rise" delay={i * 0.9}>
            <Z s={6 + i * 2} />
          </Move>
        </g>
      ))}

      {/* Near grass */}
      <path d="M0 352 Q60 338 120 346 T300 340 V400 H0 Z" fill={u("grass")} />
      <path d="M40 400 C62 368 110 356 150 350 C176 352 188 362 230 400 Z" fill={u("path")} />

      {/* Checked finish line under the tortoise */}
      <g transform="translate(150 386)">
        <path d="M-120 -8 L120 -8 L130 8 L-130 8 Z" fill="#fff" />
        {Array.from({ length: 13 }, (_, i) => (
          <g key={i}>
            <path d={`M${-120 + i * 20} -8 h10 l1 8 h-10 Z`} fill="#333" />
            <path d={`M${-124 + i * 20 + 10} 0 h10 l1 8 h-10 Z`} fill="#333" />
          </g>
        ))}
      </g>

      {/* Finish posts and the broken ribbon */}
      <Post x={20} flag="#3b82f6" />
      <Post x={284} flag="#facc15" />
      <path d="M20 320 q22 6 36 28 l-7 4 q-12 -18 -29 -24 Z" fill={u("rib")} stroke="#9e2a22" strokeWidth="1.5" />
      <path d="M284 318 q-10 10 -8 34 l-7 0 q-2 -22 15 -42 Z" fill={u("rib")} stroke="#9e2a22" strokeWidth="1.5" />

      {/* The tortoise, the winner */}
      <ellipse cx="146" cy="377" rx="96" ry="10" fill="#2f5a1f" opacity="0.25" />
      <g filter={u("halo")}>
        <Place x={136} y={376} s={1.24}>
          <Move move="a-breathe">
            <Tortoise medal cheer />
          </Move>
        </Place>
      </g>
      <Sparkle x={222} y={348} r={10} delay={0} />
      <Sparkle x={234} y={366} r={5} delay={-1.3} color="#fff6c2" />

      {/* Confetti */}
      {confetti.map(([x, y, c, d], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <Move move="cov-race-fall" delay={d}>
            {i % 3 ? <rect x="-3" y="-5" width="6" height="10" rx="1.5" fill={c} transform={`rotate(${i * 37})`} /> : <circle r="3.5" fill={c} />}
          </Move>
        </g>
      ))}
      <Sparkle x={70} y={256} r={6} delay={-0.8} />
      <Sparkle x={196} y={140} r={5} delay={-2} />

      {/* Soft frame */}
      <rect width="300" height="400" fill={u("vig")} />
      <rect x="7" y="7" width="286" height="386" rx="16" fill="none" stroke="#f4fff0" strokeWidth="3" opacity="0.55" />
    </CoverArt>
  );
}
