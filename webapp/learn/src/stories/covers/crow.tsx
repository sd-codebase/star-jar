import { useId } from "react";
import { Crow, Pot, Stone } from "../art/crow";
import { Cloud, Move } from "../art/kit";
import { CoverArt } from "./frame";
import "./covers-crow.css";

/** A small four-point star that twinkles. Middle on (x, y). */
function Sparkle({ x, y, r = 7, delay = 0, c = "#fff" }: { x: number; y: number; r?: number; delay?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="cov-crow-twinkle" delay={delay}>
        <path d={`M0 ${-r} Q0 0 ${r} 0 Q0 0 0 ${r} Q0 0 ${-r} 0 Q0 0 0 ${-r} Z`} fill={c} />
      </Move>
    </g>
  );
}

/** A dry grass tuft standing on (x, y). */
function Tuft({ x, y, s = 1, c = "#8a6526" }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M-14 0 l3 -20 l4 16 l4 -26 l4 26 l4 -18 l4 22"
      fill="none"
      stroke={c}
      strokeWidth="3.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  );
}

/** Cover: the clever crow stands proud on the rim of the tall pot, a stone in its beak, the sun behind. */
export function CrowCover() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const url = (n: string) => `url(#${n}${id})`;
  const rays = Array.from({ length: 14 }, (_, i) => i * (360 / 14));
  return (
    <CoverArt label="The Thirsty Crow: a clever crow stands on a tall clay pot with a stone in its beak">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f39a4c" />
          <stop offset="0.45" stopColor="#ffc56d" />
          <stop offset="0.75" stopColor="#ffe6a6" />
        </linearGradient>
        <radialGradient id={`glow${id}`}>
          <stop offset="0" stopColor="#fffbe6" />
          <stop offset="0.35" stopColor="#fff0b5" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`ground${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcaa55" />
          <stop offset="1" stopColor="#a8732f" />
        </linearGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#5a2a08" stopOpacity="0" />
          <stop offset="1" stopColor="#5a2a08" stopOpacity="0.35" />
        </radialGradient>
        <radialGradient id={`shadow${id}`}>
          <stop offset="0" stopColor="#6b3d12" stopOpacity="0.45" />
          <stop offset="1" stopColor="#6b3d12" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Warm sky */}
      <rect width="300" height="400" fill={url("sky")} />
      <Cloud x={70} y={62} s={0.32} delay={-3} />
      <Cloud x={250} y={96} s={0.24} delay={-8} />

      {/* Sun rays and a big soft glow behind the crow */}
      <g transform="translate(196 156)">
        <Move move="cov-crow-rays">
          {rays.map((r) => (
            <path key={r} d="M0 0 L-16 -330 L16 -330 Z" fill="#fff8d6" opacity="0.32" transform={`rotate(${r})`} />
          ))}
        </Move>
      </g>
      <circle cx="196" cy="156" r="150" fill={url("glow")} />
      <circle cx="196" cy="156" r="40" fill="#fff6c8" />
      <circle cx="196" cy="156" r="40" fill="none" stroke="#ffe28a" strokeWidth="6" opacity="0.8" />

      {/* Far hills and a little dry tree */}
      <path d="M0 292 Q60 262 130 284 T300 276 V400 H0 Z" fill="#f0c97c" />
      <g transform="translate(262 284) scale(0.55)" stroke="#c99447" strokeLinecap="round" fill="none">
        <path d="M0 0 V-50" strokeWidth="9" />
        <path d="M0 -30 L-22 -60 M0 -44 L20 -72 M0 -50 L-4 -84" strokeWidth="5" />
      </g>
      <path d="M0 316 Q80 292 170 310 T300 304 V400 H0 Z" fill="#e3b764" />

      {/* Near dry ground with cracks */}
      <path d="M0 344 Q90 330 180 342 T300 338 V400 H0 Z" fill={url("ground")} />
      <path d="M40 372 l14 6 l10 -6 l16 8 M226 384 l12 -6 l10 6 l12 -4" fill="none" stroke="#8c5f24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />

      {/* The pot, with water and stones inside */}
      <ellipse cx="165" cy="392" rx="96" ry="14" fill={url("shadow")} />
      <g transform="translate(165 392) scale(0.85)">
        <Pot level={0.6} rows={4} />
      </g>

      {/* Drops jumping out of the pot, glinting */}
      <g fill="#6cc6ff" stroke="#2f8bd6" strokeWidth="1.5">
        <path d="M222 206 q-5 8 0 11 q5 -3 0 -11 z" />
        <path d="M234 194 q-4 6 0 9 q4 -3 0 -9 z" />
      </g>

      {/* The crow, proud on the rim, stone in its beak */}
      <g transform="translate(152 228) scale(0.95)">
        <Crow tilt={-6} stone />
      </g>

      {/* Stones waiting at the foot of the pot */}
      <Stone x={252} y={384} r={11} />
      <Stone x={272} y={390} r={8} c="#8a919e" />
      <Stone x={240} y={394} r={7} c="#a3aab6" />
      <Stone x={70} y={388} r={9} c="#8a919e" />
      <Stone x={88} y={394} r={6} />

      {/* Front grass */}
      <Tuft x={46} y={402} s={1.1} />
      <Tuft x={290} y={404} s={1.2} c="#7a561e" />
      <Tuft x={206} y={402} s={0.8} c="#9a7230" />

      {/* Twinkles */}
      <Sparkle x={240} y={200} r={8} />
      <Sparkle x={108} y={170} r={6} delay={0.9} />
      <Sparkle x={262} y={150} r={5} delay={1.6} />
      <Sparkle x={128} y={300} r={5} delay={0.4} c="#e8f7ff" />
      <Sparkle x={70} y={226} r={5} delay={2.1} />

      {/* Soft dark edge, like a printed book */}
      <rect width="300" height="400" fill={url("vig")} pointerEvents="none" />
    </CoverArt>
  );
}
