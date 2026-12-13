import { useId } from "react";
import { Move, Place } from "../art/kit";
import { LilyPad, Reeds, Ripple, Sparkle, Swan } from "../art/duck";
import { CoverArt } from "./frame";
import "./covers-duck.css";

/**
 * Cover for "The Ugly Duckling".
 * Sunrise on a calm lake. The white swan glides toward the sun, with its reflection below.
 * One small grey feather drifts down: a hint of the little grey duckling he used to be.
 */

/** A soft pink cloud. */
function PinkCloud({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="a-drift" delay={delay}>
        <g fill="#ffe3ec" opacity="0.85">
          <ellipse cx="0" cy="0" rx="40" ry="10" />
          <ellipse cx="-10" cy="-8" rx="18" ry="10" />
          <ellipse cx="12" cy="-6" rx="14" ry="8" />
        </g>
      </Move>
    </g>
  );
}

/** A small grey feather from the duckling. */
function GreyFeather() {
  return (
    <g>
      <path d="M0 0 Q-9 -14 -2 -30 Q8 -16 0 0 Z" fill="#a7afb9" stroke="#5f6873" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M0 2 Q-2 -14 -2 -28" stroke="#5f6873" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M-1 -10 l-4 -3 M-1 -16 l-4 -3 M-1 -12 l3 -4 M-1 -19 l3 -4" stroke="#8d96a1" strokeWidth="1" strokeLinecap="round" />
    </g>
  );
}

export function DuckCover() {
  const id = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${n}${id})`;
  const H = 226; // the far shore line
  return (
    <CoverArt label="Sunrise on a calm lake. A beautiful white swan glides on the water, and a little grey feather drifts down.">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#86ace6" />
          <stop offset="0.3" stopColor="#cdb9ee" />
          <stop offset="0.48" stopColor="#ffc1d2" />
          <stop offset="0.6" stopColor="#ffd9a6" />
        </linearGradient>
        <linearGradient id={`water${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd2b4" />
          <stop offset="0.22" stopColor="#d9c3e6" />
          <stop offset="0.55" stopColor="#86bde6" />
          <stop offset="1" stopColor="#3f86c2" />
        </linearGradient>
        <radialGradient id={`sun${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe6" />
          <stop offset="0.3" stopColor="#ffeaa8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffc98a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`halo${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff4d6" stopOpacity="0.8" />
          <stop offset="1" stopColor="#fff4d6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#2a2350" stopOpacity="0" />
          <stop offset="1" stopColor="#2a2350" stopOpacity="0.35" />
        </radialGradient>
      </defs>

      {/* Dawn sky */}
      <rect width="300" height="400" fill={u("sky")} />
      <PinkCloud x={90} y={74} s={1.1} />
      <PinkCloud x={222} y={150} s={0.8} delay={-6} />
      <PinkCloud x={70} y={176} s={0.6} delay={-3} />

      {/* Two far birds */}
      <g stroke="#7d6a9c" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7">
        <path d="M228 120 q5 -5 10 0 q5 -5 10 0" />
        <path d="M252 132 q4 -4 8 0 q4 -4 8 0" />
      </g>

      {/* The rising sun with slow rays */}
      <g transform={`translate(214 ${H})`}>
        <Move move="a-spin">
          <g fill="#fff4c4" opacity="0.32">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M-6 -34 L0 -120 L6 -34 Z" transform={`rotate(${i * 30})`} />
            ))}
          </g>
        </Move>
        <circle r="64" fill={u("sun")} />
        <circle r="24" fill="#fff3c2" />
      </g>

      {/* Far shore: soft hills and trees */}
      <path d={`M0 ${H} Q40 196 96 212 Q130 200 160 ${H} Z`} fill="#b6a7d8" />
      <path d={`M250 ${H} Q270 200 300 204 V${H} Z`} fill="#b6a7d8" />
      <g fill="#a091cc">
        {[
          [26, 210, 12],
          [48, 204, 15],
          [72, 212, 11],
          [282, 206, 13],
        ].map(([x, y, r]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={r} />
            <rect x={x - 1.5} y={y} width="3" height={H - y} />
          </g>
        ))}
      </g>

      {/* The lake */}
      <rect y={H} width="300" height={400 - H} fill={u("water")} />
      {/* Sun reflection: a path of glints on the water */}
      <g fill="#fff6d6">
        {[
          [214, 232, 30],
          [214, 240, 22],
          [210, 249, 34],
          [218, 259, 18],
          [212, 270, 26],
          [220, 282, 14],
        ].map(([x, y, w], i) => (
          <Move key={y} move="cov-duck-glint" delay={i * 0.4}>
            <rect x={x - w / 2} y={y} width={w} height="2.6" rx="1.3" />
          </Move>
        ))}
      </g>
      {/* Soft water lines */}
      <g stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.5">
        <path d="M40 252 h30 M110 262 h22 M60 290 h18 M250 300 h26 M40 348 h22" />
      </g>

      {/* A far lily pad */}
      <LilyPad x={268} y={262} s={0.45} />

      {/* The swan's reflection */}
      <g transform="translate(140 322) scale(1.15 -0.62)" opacity="0.3">
        <Swan />
      </g>
      <Ripple x={140} y={320} w={96} />
      <Ripple x={140} y={320} w={96} delay={1.5} />

      {/* A warm glow behind the swan */}
      <ellipse cx="160" cy="262" rx="92" ry="70" fill={u("halo")} />

      {/* The swan */}
      <Place x={140} y={320} s={1.15}>
        <Move move="duck-bob">
          <Swan proud />
        </Move>
      </Place>

      {/* One grey feather drifts down: once he was the little grey duckling */}
      <g transform="translate(78 196)">
        <Move move="cov-duck-feather">
          <GreyFeather />
        </Move>
      </g>

      {/* Front: reeds and lily pads */}
      <LilyPad x={230} y={370} s={1.05} flower />
      <LilyPad x={70} y={384} s={0.8} />
      <LilyPad x={276} y={340} s={0.6} />
      <Reeds x={16} y={404} s={0.85} />
      <Reeds x={292} y={400} s={0.7} delay={-1.5} />

      {/* Sparkles */}
      <Sparkle x={250} y={196} s={0.55} />
      <Sparkle x={118} y={150} s={0.45} delay={0.7} />
      <Sparkle x={262} y={300} s={0.45} delay={1.3} />
      <Sparkle x={52} y={300} s={0.4} delay={1.9} />

      {/* Soft edges and a thin frame */}
      <rect width="300" height="400" fill={u("vig")} />
      <rect x="7" y="7" width="286" height="386" rx="10" fill="none" stroke="#fff2f6" strokeWidth="2" opacity="0.55" />
    </CoverArt>
  );
}
