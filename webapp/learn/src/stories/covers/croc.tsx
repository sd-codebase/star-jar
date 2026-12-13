import { useId } from "react";
import { Croc, Fruit, Monkey } from "../art/croc";
import { Move } from "../art/kit";
import { CoverArt } from "./frame";
import "./covers-croc.css";

/** A small four-point star that twinkles. Middle on (x, y). */
function Sparkle({ x, y, r = 6, delay = 0, c = "#fff" }: { x: number; y: number; r?: number; delay?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="cov-croc-twinkle" delay={delay}>
        <path d={`M0 ${-r} Q0 0 ${r} 0 Q0 0 0 ${r} Q0 0 ${-r} 0 Q0 0 0 ${-r} Z`} fill={c} />
      </Move>
    </g>
  );
}

/** Cover: the monkey rides on the smiling crocodile's back across a sparkling river at sunset, under the fruit tree. */
/** Cover: the monkey rides on the smiling crocodile's back across a sparkling river at sunset, under the fruit tree. */
export function CrocCover() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const url = (n: string) => `url(#${n}${id})`;
  const leaves: [number, number, number, string][] = [
    [-14, 150, 40, "#3f8a2c"],
    [28, 108, 46, "#4f9d3a"],
    [94, 94, 40, "#4f9d3a"],
    [150, 110, 30, "#5cae45"],
    [46, 156, 34, "#5cae45"],
    [100, 136, 30, "#6cc04f"],
    [-16, 100, 36, "#5cae45"],
    [60, 76, 28, "#6cc04f"],
  ];
  const fruit: [number, number][] = [
    [18, 128],
    [70, 106],
    [122, 118],
    [156, 108],
    [-6, 166],
    [42, 168],
    [96, 148],
  ];
  return (
    <CoverArt label="The Monkey and the Crocodile: a happy monkey rides on a smiling green crocodile across a sparkling river at sunset, under a fruit tree">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9ec9f0" />
          <stop offset="0.3" stopColor="#d9d2f0" />
          <stop offset="0.5" stopColor="#ffd2a8" />
          <stop offset="0.64" stopColor="#ffe3a6" />
        </linearGradient>
        <radialGradient id={`glow${id}`}>
          <stop offset="0" stopColor="#fff6cc" />
          <stop offset="0.35" stopColor="#ffe08a" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffd08a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`water${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9a0" />
          <stop offset="0.18" stopColor="#8cc8ee" />
          <stop offset="0.6" stopColor="#4a92d8" />
          <stop offset="1" stopColor="#2c66b4" />
        </linearGradient>
        <linearGradient id={`path${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c4" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`wl${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6aaee6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#4a92d8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.62" stopColor="#2a2350" stopOpacity="0" />
          <stop offset="1" stopColor="#2a2350" stopOpacity="0.36" />
        </radialGradient>
      </defs>

      {/* Sunset sky, calm at the top */}
      <rect width="300" height="400" fill={url("sky")} />
      <circle cx="228" cy="244" r="110" fill={url("glow")} />
      <circle cx="228" cy="244" r="34" fill="#ffcf5a" stroke="#ffb53d" strokeWidth="3" />

      {/* Birds going home */}
      <g transform="translate(236 168)">
        <Move move="cov-croc-birds">
          <g stroke="#6b4f7a" strokeWidth="2.5" fill="none" strokeLinecap="round">
            <path d="M-10 0 q5 -6 10 0 q5 -6 10 0" />
            <path d="M14 14 q4 -5 8 0 q4 -5 8 0" />
          </g>
        </Move>
      </g>

      {/* Far hills */}
      <path d="M120 250 Q170 226 220 240 T300 232 V256 H120 Z" fill="#b99ac4" />
      <path d="M0 254 Q60 238 130 250 T300 248 V258 H0 Z" fill="#9d86b8" />

      {/* The river */}
      <path d="M0 252 Q75 246 150 252 T300 250 V400 H0 Z" fill={url("water")} />
      {/* The sun's golden path on the water */}
      <g transform="translate(228 256)">
        <path d="M-26 0 H26 L50 144 H-50 Z" fill={url("path")} opacity="0.7" />
        <Move move="cov-croc-shimmer">
          <g stroke="#fff6d0" strokeLinecap="round" strokeWidth="3">
            <path d="M-20 8 h40 M-14 18 h26 M-28 30 h34" />
            <path d="M-10 44 h36 M-30 58 h22" />
          </g>
        </Move>
      </g>

      {/* The fruit tree on the far left bank, arching over the top corner */}
      <path d="M0 244 Q46 238 90 254 Q50 266 0 268 Z" fill="#7cb85a" />
      <path d="M-6 262 Q12 220 28 190 Q56 146 112 126 L116 138 Q66 158 46 194 Q32 226 28 262 Z" fill="#8b5a2b" stroke="#5a3312" strokeWidth="3" strokeLinejoin="round" />
      <Move move="a-sway-slow">
        <g>
          {leaves.map(([x, y, r, c]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={c} />
          ))}
          <circle cx="30" cy="86" r="11" fill="#fff" opacity="0.18" />
          {fruit.map(([x, y]) => (
            <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
              <Fruit r={8} />
            </g>
          ))}
        </g>
      </Move>
      {/* Fruit hanging down */}
      <path d="M150 136 v12 M74 186 v10" stroke="#5a3312" strokeWidth="2" />
      <g transform="translate(150 156)">
        <Fruit r={8} />
      </g>
      <g transform="translate(74 204)">
        <Fruit r={7} />
      </g>

      {/* Ripples */}
      {[
        [110, 380, 0],
        [250, 360, -1.4],
        [260, 296, -2.2],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Move move="croc-ripple" delay={d}>
            <path d="M-22 0 q7 -5 14 0 q7 5 14 0 q7 -5 14 0" stroke="#e8f7ff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.85" />
          </Move>
        </g>
      ))}

      {/* The crocodile with the monkey on his back */}
      <g transform="translate(144 334) scale(0.68)">
        <Move move="cov-croc-float">
          <Croc mouth="smile" />
          <g transform="translate(-34 -58) scale(1.22)">
            <Monkey mood="happy" arm="wave" />
          </g>
          <path d="M-230 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 V40 H-230 Z" fill={url("wl")} />
          <path d="M-230 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0 q10 8 20 0 q10 -8 20 0" stroke="#f2fbff" strokeWidth="5" fill="none" strokeLinecap="round" />
        </Move>
      </g>

      {/* Twinkles on the water */}
      <Sparkle x={206} y={276} r={7} c="#fffbe0" />
      <Sparkle x={240} y={318} r={5} delay={0.9} />
      <Sparkle x={150} y={372} r={6} delay={1.7} />
      <Sparkle x={272} y={384} r={5} delay={0.4} />
      <Sparkle x={88} y={300} r={4} delay={2.2} />

      <rect width="300" height="400" fill={url("vig")} pointerEvents="none" />
    </CoverArt>
  );
}
