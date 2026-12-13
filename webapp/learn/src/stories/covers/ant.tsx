import { useId } from "react";
import { Ant, FlyingDove, LilyPad, SmallLeaf } from "../art/ant";
import { Move } from "../art/kit";
import { CoverArt } from "./frame";
import "./covers-ant.css";

/** A small four-point star that twinkles. Middle on (x, y). */
function Sparkle({ x, y, r = 6, delay = 0, c = "#fff" }: { x: number; y: number; r?: number; delay?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="cov-ant-twinkle" delay={delay}>
        <path d={`M0 ${-r} Q0 0 ${r} 0 Q0 0 0 ${r} Q0 0 ${-r} 0 Q0 0 0 ${-r} Z`} fill={c} />
      </Move>
    </g>
  );
}

/** A reed with a brown cattail top, standing on (x, y). */
function Reed({ x, y, h = 90, lean = 0, c = "#4f9d3a", delay = 0 }: { x: number; y: number; h?: number; lean?: number; c?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="a-sway-slow" delay={delay}>
        <path d={`M0 0 Q${lean / 2} ${-h / 2} ${lean} ${-h}`} stroke={c} strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x={lean - 5} y={-h - 24} width="10" height="28" rx="5" fill="#8b5a2b" stroke="#5a3312" strokeWidth="2" />
        <path d={`M0 -10 q${12 + lean / 3} -20 ${10 + lean / 2} ${-h * 0.55}`} stroke={c} strokeWidth="4" fill="none" strokeLinecap="round" />
      </Move>
    </g>
  );
}

/** Cover: the kind dove glides down with a leaf for the little ant, who waits on a stone by the sparkling water. */
export function AntCover() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const url = (n: string) => `url(#${n}${id})`;
  return (
    <CoverArt label="The Ant and the Dove: a white dove flies down with a green leaf for a little ant on a stone by the water">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0f5" />
          <stop offset="0.45" stopColor="#d4efff" />
          <stop offset="0.62" stopColor="#fff2cc" />
        </linearGradient>
        <radialGradient id={`sun${id}`}>
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.3" stopColor="#fff3b0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`water${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fe0ff" />
          <stop offset="0.4" stopColor="#5fb6ec" />
          <stop offset="1" stopColor="#2f7fc8" />
        </linearGradient>
        <linearGradient id={`beam${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbe0" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fffbe0" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`stone${id}`} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#c9c3b6" />
          <stop offset="1" stopColor="#8d8577" />
        </radialGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.62" stopColor="#173a5c" stopOpacity="0" />
          <stop offset="1" stopColor="#173a5c" stopOpacity="0.38" />
        </radialGradient>
      </defs>

      {/* Morning sky and the sun in the top right corner */}
      <rect width="300" height="400" fill={url("sky")} />
      <circle cx="286" cy="34" r="150" fill={url("sun")} />

      {/* Far bank: soft hills and round trees */}
      <path d="M0 232 Q60 206 130 222 T300 214 V270 H0 Z" fill="#b9dfa0" />
      {[
        [40, 226, 22],
        [70, 222, 16],
        [190, 222, 20],
        [222, 218, 26],
        [262, 222, 18],
      ].map(([x, y, r]) => (
        <g key={x}>
          <rect x={x - 2.5} y={y - 4} width="5" height="14" fill="#9b8466" opacity="0.7" />
          <circle cx={x} cy={y - r * 0.6} r={r} fill="#9ccf83" />
        </g>
      ))}
      <path d="M0 246 Q90 232 170 244 T300 240 V270 H0 Z" fill="#8cc46f" />

      {/* Sunbeams from the corner */}
      <g transform="translate(300 0)">
        <Move move="cov-ant-beams">
          {[38, 52, 66].map((r) => (
            <path key={r} d="M0 0 L-14 420 L14 420 Z" fill={url("beam")} transform={`rotate(${r})`} />
          ))}
        </Move>
      </g>

      {/* The pond */}
      <path d="M0 256 Q80 250 150 256 T300 254 V400 H0 Z" fill={url("water")} />
      <path d="M0 256 Q80 250 150 256 T300 254" stroke="#e6f8ff" strokeWidth="3" fill="none" />
      {/* Light on the water */}
      <g stroke="#ffffff" strokeLinecap="round" opacity="0.7">
        <path d="M170 276 h44 M196 286 h26 M150 300 h30" strokeWidth="3" />
        <path d="M232 318 h40 M54 300 h26" strokeWidth="2.5" />
      </g>
      {[
        [200, 330, 0],
        [130, 380, -1.2],
        [250, 372, -2.2],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Move move="ant-ripple" delay={d}>
            <path d="M-24 0 q8 -5 16 0 q8 5 16 0 q8 -5 16 0" stroke="#e8f7ff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
          </Move>
        </g>
      ))}

      {/* Lily pads */}
      <g transform="translate(244 300) scale(0.8)">
        <LilyPad />
      </g>
      <g transform="translate(214 384) scale(1)">
        <LilyPad />
      </g>

      {/* Reeds at the back, on the left */}
      <Reed x={40} y={310} h={78} lean={-6} c="#5fae45" />
      <Reed x={56} y={318} h={60} lean={4} c="#5fae45" delay={-1.4} />

      {/* The stone, with a ring of ripples round it */}
      <ellipse cx="104" cy="362" rx="66" ry="12" fill="none" stroke="#e8f7ff" strokeWidth="3" opacity="0.8" />
      <path d="M48 360 Q52 320 104 318 Q158 320 160 360 Q104 372 48 360 Z" fill={url("stone")} stroke="#6b6458" strokeWidth="3" strokeLinejoin="round" />
      <path d="M64 334 Q90 318 124 322" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.5" />
      <path d="M118 322 q20 2 30 12 q-14 -2 -30 -12 z M70 330 q10 -8 22 -8 q-10 6 -22 8 z" fill="#7cc25a" />
      <path d="M48 360 Q104 374 160 360" stroke="#2f7fc8" strokeWidth="4" fill="none" opacity="0.5" />

      {/* The little ant on the stone, looking up */}
      <g transform="translate(102 330) scale(0.92)">
        <Ant />
      </g>

      {/* The dove gliding down with a leaf */}
      <g transform="translate(206 178)">
        <Move move="cov-ant-glide">
          <g className="cov-ant-dove" transform="rotate(-16) scale(-1.2 1.2)">
            <FlyingDove />
          </g>
          {/* The leaf, held by its stem */}
          <g transform="translate(-80 20) rotate(165) scale(1.25)">
            <SmallLeaf />
          </g>
        </Move>
      </g>

      {/* Reeds in front, on the right */}
      <Reed x={282} y={404} h={150} lean={-10} c="#3f8a2c" delay={-0.8} />
      <Reed x={298} y={404} h={118} lean={-4} c="#3f8a2c" delay={-2.1} />

      {/* Twinkles on the water and in the air */}
      <Sparkle x={186} y={278} r={7} />
      <Sparkle x={262} y={334} r={5} delay={0.9} />
      <Sparkle x={70} y={392} r={5} delay={1.7} />
      <Sparkle x={150} y={150} r={5} delay={0.5} c="#fff6c8" />
      <Sparkle x={58} y={196} r={4} delay={2.2} c="#fff6c8" />
      <Sparkle x={240} y={252} r={4} delay={1.3} />

      <rect width="300" height="400" fill={url("vig")} pointerEvents="none" />
    </CoverArt>
  );
}
