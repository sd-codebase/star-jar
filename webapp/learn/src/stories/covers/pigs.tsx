import { useId } from "react";
import { BrickHouse, Cloud, Move, Pig, Place, StickHouse, StrawHouse } from "../art/kit";
import { CoverArt } from "./frame";
import "./covers-pigs.css";

/** Scarf colours, the same as inside the book: straw, sticks, bricks. */
const P1 = "#facc15";
const P2 = "#22c55e";
const P3 = "#3b82f6";

const WOLF = "#8d97ab";
const WOLF_LINE = "#4b5363";

/** A four-point twinkle star. */
function Sparkle({ x, y, r = 8, delay = 0, color = "#fffbe6" }: { x: number; y: number; r?: number; delay?: number; color?: string }) {
  const k = r * 0.2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="cov-pigs-twinkle" delay={delay}>
        <path d={`M0 ${-r} Q${k} ${-k} ${r} 0 Q${k} ${k} 0 ${r} Q${-k} ${k} ${-r} 0 Q${-k} ${-k} 0 ${-r} Z`} fill={color} />
      </Move>
    </g>
  );
}

/** The wolf's ears and eyes, peeking over a bush. Cheeky, not scary. */
function PeekingWolf() {
  return (
    <g>
      <path d="M-22 -6 l-6 -30 l22 16 z" fill={WOLF} stroke={WOLF_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-20 -12 l-3 -16 l11 9 z" fill="#f4a3b8" />
      <path d="M22 -6 l6 -30 l-22 16 z" fill={WOLF} stroke={WOLF_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M20 -12 l3 -16 l-11 9 z" fill="#f4a3b8" />
      <ellipse cx="0" cy="4" rx="30" ry="22" fill={WOLF} stroke={WOLF_LINE} strokeWidth="2.5" />
      <ellipse cx="-4" cy="-8" rx="12" ry="4" fill="#fff" opacity="0.3" />
      <path d="M-18 -9 q6 -5 12 -1 M6 -10 q6 -4 12 1" stroke={WOLF_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Move move="a-blink">
        <ellipse cx="-10" cy="4" rx="7" ry="8" fill="#fff" stroke={WOLF_LINE} strokeWidth="1.5" />
        <ellipse cx="10" cy="4" rx="7" ry="8" fill="#fff" stroke={WOLF_LINE} strokeWidth="1.5" />
        <circle cx="-14" cy="5" r="3.6" fill="#222" />
        <circle cx="6" cy="5" r="3.6" fill="#222" />
        <circle cx="-13" cy="3.6" r="1.2" fill="#fff" />
        <circle cx="7" cy="3.6" r="1.2" fill="#fff" />
      </Move>
    </g>
  );
}

/** A round leafy bush with a few pink flowers. */
function Bush() {
  return (
    <g>
      <circle cx="-34" cy="-24" r="28" fill="#3f8a32" />
      <circle cx="34" cy="-22" r="28" fill="#3f8a32" />
      <circle cx="0" cy="-36" r="34" fill="#4f9d3a" />
      <circle cx="-14" cy="-26" r="26" fill="#5cae45" />
      <circle cx="20" cy="-28" r="24" fill="#5cae45" />
      <ellipse cx="-12" cy="-54" rx="12" ry="6" fill="#fff" opacity="0.2" />
      {[
        [-30, -30],
        [8, -46],
        [36, -20],
        [-6, -14],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill="#ff8fb8" stroke="#fff" strokeWidth="1.5" />
      ))}
    </g>
  );
}

/** Cover: the three little pigs safe in front of the strong brick house; the wolf peeks from a bush. */
export function PigsCover() {
  const id = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${n}${id})`;
  return (
    <CoverArt label="The three little pigs stand in front of their strong brick house, while the wolf peeks out from behind a bush">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#78c6f2" />
          <stop offset="0.42" stopColor="#c4e8fa" />
          <stop offset="0.62" stopColor="#fff0d2" />
        </linearGradient>
        <radialGradient id={`glow${id}`}>
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.3" stopColor="#ffeeaa" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`far${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cdebb2" />
          <stop offset="1" stopColor="#b5de96" />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd16a" />
          <stop offset="1" stopColor="#4f9d3a" />
        </linearGradient>
        <linearGradient id={`haze${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6fbff" stopOpacity="0" />
          <stop offset="0.7" stopColor="#f6fbff" stopOpacity="0.4" />
          <stop offset="1" stopColor="#f6fbff" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={`path${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1dcae" />
          <stop offset="1" stopColor="#e2c083" />
        </linearGradient>
        <radialGradient id={`warm${id}`}>
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#3a1a2a" stopOpacity="0" />
          <stop offset="1" stopColor="#3a1a2a" stopOpacity="0.3" />
        </radialGradient>
        <filter id={`halo${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="fat" />
          <feGaussianBlur in="fat" stdDeviation="2.2" result="soft" />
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
      <g transform="translate(232 196)">
        <Move move="cov-pigs-rays">
          <g fill="#fffbe6" opacity="0.26">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M0 0 L-13 -260 L13 -260 Z" transform={`rotate(${i * 30})`} />
            ))}
          </g>
        </Move>
      </g>
      <circle cx="232" cy="196" r="100" fill={u("glow")} />
      <Cloud x={70} y={136} s={0.4} delay={-2} />
      <Cloud x={262} y={124} s={0.3} delay={-7} />

      {/* Far hills with the straw house and the stick house */}
      <path d="M0 238 Q40 212 86 226 Q140 244 190 230 Q240 210 300 222 V400 H0 Z" fill={u("far")} />
      <Place x={58} y={236} s={0.24}>
        <StrawHouse />
      </Place>
      <Place x={262} y={234} s={0.24}>
        <StickHouse />
      </Place>
      <rect y="170" width="300" height="100" fill={u("haze")} />

      {/* Middle ground: the strong brick house */}
      <path d="M0 290 Q80 266 160 280 T300 276 V400 H0 Z" fill="#8fd16a" />
      <circle cx="156" cy="250" r="110" fill={u("warm")} />
      <ellipse cx="156" cy="298" rx="96" ry="9" fill="#2f5a1f" opacity="0.22" />
      <Place x={156} y={296} s={0.72}>
        <BrickHouse />
      </Place>
      <Sparkle x={86} y={196} r={7} delay={-0.5} />
      <Sparkle x={236} y={232} r={6} delay={-1.7} />

      {/* The wolf peeks from the bush */}
      <g transform="translate(260 262)">
        <Move move="cov-pigs-peek">
          <PeekingWolf />
        </Move>
      </g>
      <Place x={262} y={326} s={0.78}>
        <Bush />
      </Place>

      {/* Near grass and the path to the door */}
      <path d="M0 318 Q100 304 180 314 T300 312 V400 H0 Z" fill={u("grass")} />
      <path d="M140 296 L174 296 Q190 340 236 400 L70 400 Q128 340 140 296 Z" fill={u("path")} />
      <ellipse cx="150" cy="386" rx="128" ry="12" fill="#2f5a1f" opacity="0.2" />

      {/* The three pigs, safe and happy */}
      <g filter={u("halo")}>
        <Place x={58} y={364} s={0.64}>
          <Pig scarf={P1} />
        </Place>
        <Place x={246} y={366} s={0.64} flip>
          <Pig scarf={P2} />
        </Place>
        <Place x={142} y={392} s={0.8}>
          <Pig scarf={P3} />
        </Place>
      </g>

      {/* Little flowers in the grass */}
      {[
        [42, 388, "#ff7aa8"],
        [278, 392, "#ffd23f"],
        [22, 352, "#ffffff"],
        [290, 350, "#ff7aa8"],
      ].map(([x, y, c]) => (
        <g key={`${x}`} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx="0" cy="-4" r="3.5" fill={c as string} transform={`rotate(${r})`} />
          ))}
          <circle r="3" fill="#f59e0b" />
        </g>
      ))}
      <Sparkle x={196} y={300} r={5} delay={-2.4} />

      {/* Soft frame */}
      <rect width="300" height="400" fill={u("vig")} />
      <rect x="7" y="7" width="286" height="386" rx="16" fill="none" stroke="#fff4fa" strokeWidth="3" opacity="0.55" />
    </CoverArt>
  );
}
