import { useId } from "react";
import { Butterfly, Move, Place } from "../art/kit";
import { Bank, Cake, Corn, Mouse } from "../art/mice";
import { CoverArt } from "./frame";
import "./covers-mice.css";

/**
 * Cover for "The Town Mouse and the Country Mouse".
 * Two worlds side by side. On the left, the calm green field with corn and Country Mouse's hole.
 * On the right, the grand town house with a glowing window and a pink cake.
 * The two cousins stand in the middle, face to face, friends.
 */

/** A little star of light. */
function Twinkle({ x, y, s = 1, delay = 0, c = "#fff7c2" }: { x: number; y: number; s?: number; delay?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="cov-mice-twinkle" delay={delay}>
        <path d="M0 -10 Q1.8 -1.8 10 0 Q1.8 1.8 0 10 Q-1.8 1.8 -10 0 Q-1.8 -1.8 0 -10 Z" fill={c} />
      </Move>
    </g>
  );
}

/** Where the town house wall starts. */
const WALL = 160;
/** The middle of the window. */
const WX = 234;

export function MiceCover() {
  const id = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${n}${id})`;
  return (
    <CoverArt label="Country Mouse and Town Mouse stand face to face. Behind them, a green field with corn on one side and a grand town house window with a cake on the other.">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc6f5" />
          <stop offset="0.6" stopColor="#cdeeff" />
          <stop offset="1" stopColor="#fff4d6" />
        </linearGradient>
        <radialGradient id={`sun${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6c2" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff6c2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#97d872" />
          <stop offset="1" stopColor="#56a83c" />
        </linearGradient>
        <linearGradient id={`wall${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f3c7d6" />
          <stop offset="0.25" stopColor="#fbe0ea" />
          <stop offset="1" stopColor="#f9d3e1" />
        </linearGradient>
        <radialGradient id={`lamp${id}`} cx="0.5" cy="0.6" r="0.6">
          <stop offset="0" stopColor="#fff7cf" />
          <stop offset="0.6" stopColor="#ffdf86" />
          <stop offset="1" stopColor="#f5b54a" />
        </radialGradient>
        <radialGradient id={`spill${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff1a8" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff1a8" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`win${id}`}>
          <path d={`M${WX - 46} 232 V160 a46 46 0 0 1 92 0 V232 Z`} />
        </clipPath>
      </defs>

      {/* Sky */}
      <rect width="300" height="400" fill={u("sky")} />
      <circle cx="54" cy="150" r="70" fill={u("sun")} />
      <circle cx="54" cy="150" r="24" fill="#ffe27a" stroke="#f6b733" strokeWidth="3" />
      <circle cx="47" cy="143" r="7" fill="#fff" opacity="0.5" />
      <g fill="#fff" opacity="0.85">
        <g transform="translate(90 64)">
          <Move move="a-drift" delay={-3}>
            <ellipse cx="0" cy="0" rx="36" ry="11" />
            <ellipse cx="-12" cy="-8" rx="17" ry="11" />
            <ellipse cx="12" cy="-10" rx="19" ry="13" />
          </Move>
        </g>
      </g>

      {/* Country side: hills, corn and the mouse hole */}
      <path d="M-10 270 Q50 230 120 252 Q150 262 170 258 V400 H-10 Z" fill="#b8e39a" />
      <path d="M-10 294 Q60 268 170 290 V400 H-10 Z" fill="#9fd77e" />
      <Place x={22} y={318} s={0.62}>
        <Corn delay={-1.2} />
      </Place>
      <Place x={128} y={300} s={0.48}>
        <Corn delay={-2.6} />
      </Place>
      <Place x={38} y={306} s={0.38}>
        <Bank />
      </Place>

      {/* Town side: the grand house */}
      <rect x={WALL} y="70" width={300 - WALL} height="270" fill={u("wall")} />
      {/* Stone corner */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <rect key={i} x={WALL - 2} y={84 + i * 26} width={i % 2 ? 14 : 22} height="22" rx="2" fill="#efe4d6" stroke="#c9b49c" strokeWidth="1.5" />
      ))}
      {/* Fancy trim under the roof line */}
      <rect x={WALL - 4} y="108" width={310 - WALL} height="8" fill="#be5b86" />
      <path d={`M${WALL - 4} 118 h${310 - WALL}`} stroke="#fcd34d" strokeWidth="3" />

      {/* Warm light spills out of the window */}
      <circle cx={WX} cy="196" r="84" fill={u("spill")} />
      {/* The window */}
      <path d={`M${WX - 54} 240 V160 a54 54 0 0 1 108 0 V240 Z`} fill="#fff" stroke="#c48aa3" strokeWidth="3" />
      <path d={`M${WX - 46} 232 V160 a46 46 0 0 1 92 0 V232 Z`} fill={u("lamp")} />
      <g clipPath={u("win")}>
        {/* A little chandelier glow inside */}
        <circle cx={WX} cy="138" r="10" fill="#fffbe6" />
        <path d={`M${WX} 112 V128`} stroke="#c58a0c" strokeWidth="2" />
        {/* Pink curtains, tied back */}
        <path d={`M${WX - 48} 112 Q${WX - 22} 120 ${WX - 30} 176 Q${WX - 36} 206 ${WX - 48} 234 Z`} fill="#f472b6" stroke="#be185d" strokeWidth="2" />
        <path d={`M${WX + 48} 112 Q${WX + 22} 120 ${WX + 30} 176 Q${WX + 36} 206 ${WX + 48} 234 Z`} fill="#f472b6" stroke="#be185d" strokeWidth="2" />
        <circle cx={WX - 33} cy="180" r="4" fill="#fcd34d" />
        <circle cx={WX + 33} cy="180" r="4" fill="#fcd34d" />
      </g>
      {/* Sill and the cake */}
      <rect x={WX - 62} y="236" width="124" height="12" rx="4" fill="#fff" stroke="#c48aa3" strokeWidth="2.5" />
      <Place x={WX} y={237} s={0.52}>
        <Cake />
      </Place>
      <Twinkle x={WX - 34} y={150} s={0.7} delay={-0.5} />
      <Twinkle x={WX + 30} y={196} s={0.6} delay={-1.4} />
      <Twinkle x={WX + 6} y={124} s={0.5} delay={-2} />
      {/* Flower box under the sill */}
      <rect x={WX - 52} y="248" width="104" height="14" rx="3" fill="#8a5428" stroke="#5a3519" strokeWidth="2" />
      {[-40, -20, 0, 20, 40].map((dx, i) => (
        <circle key={dx} cx={WX + dx} cy="247" r="6" fill={i % 2 ? "#facc15" : "#ef4444"} stroke="#fff" strokeWidth="1.5" />
      ))}
      {/* The house step: a stone path */}
      <path d={`M${WALL - 6} 336 H306 V400 H${WALL - 30} Z`} fill="#e6d8c4" />
      {[348, 366, 386].map((y, r) =>
        [0, 1, 2, 3].map((c) => (
          <rect key={`${r}-${c}`} x={WALL - 14 + c * 38 + (r % 2) * 18 - r * 6} y={y - 9} width="32" height="14" rx="5" fill="#d3c2a9" />
        )),
      )}

      {/* Near grass, along the bottom and up into the field */}
      <path d="M-10 330 Q70 316 150 330 Q160 336 168 400 H-10 Z" fill={u("grass")} />
      {[
        [40, 372],
        [112, 388],
      ].map(([x, y]) => (
        <path key={x} d={`M${x - 10} ${y} l3 -13 l4 11 l3 -16 l4 16 l3 -11 l3 13`} fill="none" stroke="#3f7d2c" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      ))}
      <g transform="translate(122 186)">
        <Butterfly color="#fbbf24" delay={-1} />
      </g>

      {/* The two cousins, face to face */}
      <ellipse cx="84" cy="380" rx="44" ry="7" fill="#2f5a1f" opacity="0.25" />
      <ellipse cx="220" cy="380" rx="44" ry="7" fill="#4a2a10" opacity="0.22" />
      <Place x={82} y={380} s={1.16}>
        <Mouse />
      </Place>
      <Place x={222} y={380} s={1.16} flip>
        <Mouse town />
      </Place>
      {/* A little heart between them */}
      <g transform="translate(152 222)">
        <Move move="cov-mice-pulse">
          <path d="M0 9 C-22 -6 -13 -24 0 -13 C13 -24 22 -6 0 9 Z" fill="#ff5d8f" stroke="#fff" strokeWidth="2.5" />
        </Move>
      </g>
    </CoverArt>
  );
}
