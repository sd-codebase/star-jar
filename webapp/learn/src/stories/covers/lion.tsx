import { useId } from "react";
import { Lion, Mouse } from "../art/lion";
import { Move } from "../art/kit";
import { CoverArt } from "./frame";
import "./covers-lion.css";

const ROPE = "#9a6a35";
const ROPE_DARK = "#6e4720";

/** A small four-point star that twinkles. Middle on (x, y). */
function Sparkle({ x, y, r = 6, delay = 0, c = "#fff6c8" }: { x: number; y: number; r?: number; delay?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="cov-lion-twinkle" delay={delay}>
        <path d={`M0 ${-r} Q0 0 ${r} 0 Q0 0 0 ${r} Q0 0 ${-r} 0 Q0 0 0 ${-r} Z`} fill={c} />
      </Move>
    </g>
  );
}

/** A torn bit of the hunter's net, lying on the grass. Middle on (0, 0). */
function TornNet() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const shape = "M-56 6 Q-60 -14 -40 -22 Q-10 -30 20 -24 Q48 -20 58 -4 Q60 8 40 10 Q0 14 -56 6 Z";
  return (
    <g>
      <defs>
        <clipPath id={`torn${id}`}>
          <path d={shape} />
        </clipPath>
      </defs>
      <ellipse cx="0" cy="8" rx="62" ry="8" fill="#2f5a1f" opacity="0.25" />
      <g clipPath={`url(#torn${id})`} stroke={ROPE} strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => -90 + i * 16).map((a) => (
          <path key={a} d={`M${a} 20 l40 -50 M${a} -30 l40 50`} />
        ))}
      </g>
      <path d={shape} fill="none" stroke={ROPE_DARK} strokeWidth="5" strokeLinejoin="round" />
      <path d={shape} fill="none" stroke={ROPE} strokeWidth="2.5" strokeDasharray="6 4" strokeLinejoin="round" />
      {/* Chewed ends sticking out */}
      <path d="M58 -4 l10 -6 M58 -4 l12 2 M54 4 l9 6" stroke={ROPE} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** A tuft of grass in front. */
function Grass({ x, y, s = 1, c = "#3f7d2e" }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M-18 0 Q-16 -16 -20 -26 Q-10 -14 -8 0 Q-6 -22 0 -34 Q4 -20 4 0 Q8 -16 16 -24 Q12 -12 14 0 Z"
      fill={c}
    />
  );
}

/** Cover: the big gentle lion lies under a tree at sunset, smiling at the tiny mouse on his paw. */
export function LionCover() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const url = (n: string) => `url(#${n}${id})`;
  // The leafy top: a dark back layer, a lighter front layer, then bright spots where the sun hits.
  const back: [number, number, number][] = [
    [304, 176, 58],
    [258, 142, 50],
    [208, 128, 42],
    [162, 132, 34],
    [122, 142, 26],
    [92, 152, 16],
  ];
  const front: [number, number, number][] = [
    [286, 150, 44],
    [240, 124, 38],
    [196, 116, 30],
    [154, 122, 24],
    [118, 134, 16],
  ];
  const bright: [number, number, number][] = [
    [272, 122, 16],
    [228, 106, 13],
    [186, 104, 10],
    [148, 112, 8],
  ];
  return (
    <CoverArt label="The Lion and the Mouse: a big lion lies under a tree and smiles at a tiny mouse on his paw">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a7ad0" />
          <stop offset="0.32" stopColor="#f29bb4" />
          <stop offset="0.55" stopColor="#ffb86e" />
          <stop offset="0.72" stopColor="#ffe3a3" />
        </linearGradient>
        <radialGradient id={`glow${id}`}>
          <stop offset="0" stopColor="#fff8d8" />
          <stop offset="0.4" stopColor="#ffe3a0" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffcf86" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9cc95e" />
          <stop offset="1" stopColor="#5f9a3c" />
        </linearGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#3b1f3a" stopOpacity="0" />
          <stop offset="1" stopColor="#3b1f3a" stopOpacity="0.38" />
        </radialGradient>
      </defs>

      {/* Sunset sky and the low sun, right behind the lion's head */}
      <rect width="300" height="400" fill={url("sky")} />
      <circle cx="150" cy="226" r="140" fill={url("glow")} />
      <circle cx="150" cy="226" r="44" fill="#fff3c4" />
      <circle cx="150" cy="226" r="44" fill="none" stroke="#ffd98a" strokeWidth="6" opacity="0.8" />

      {/* Far hills and a flat-top tree far away */}
      <path d="M0 268 Q70 244 140 262 T300 254 V400 H0 Z" fill="#c993b3" />
      <g transform="translate(58 262)" fill="#a8759a">
        <rect x="-2" y="-26" width="4" height="26" />
        <ellipse cx="0" cy="-28" rx="22" ry="6" />
      </g>
      <path d="M0 290 Q90 270 190 286 T300 280 V400 H0 Z" fill="#b6c77a" />

      {/* Near meadow */}
      <path d="M0 318 Q120 300 220 314 T300 310 V400 H0 Z" fill={url("grass")} />

      {/* The big tree arching over them */}
      <path d="M262 360 Q276 270 262 176 Q256 150 230 128 L246 120 Q272 140 284 170 Q300 260 300 360 Z" fill="#7a4a24" />
      <path d="M270 340 Q280 270 272 200" stroke="#5e3a18" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M262 176 Q230 150 180 150" stroke="#7a4a24" strokeWidth="9" fill="none" strokeLinecap="round" />
      <Move move="a-sway-slow">
        {back.map(([x, y, r]) => (
          <circle key={`b${x}`} cx={x} cy={y} r={r} fill="#356a2e" />
        ))}
        {front.map(([x, y, r]) => (
          <circle key={`f${x}`} cx={x} cy={y} r={r} fill="#4f9440" />
        ))}
        {bright.map(([x, y, r]) => (
          <circle key={`l${x}`} cx={x} cy={y} r={r} fill="#8cc865" opacity="0.5" />
        ))}
        {/* Hanging vines */}
        {[
          [126, 156, 30],
          [176, 152, 40],
        ].map(([x, y, h]) => (
          <g key={x}>
            <path d={`M${x} ${y} q-4 ${h / 2} 0 ${h}`} stroke="#3d7434" strokeWidth="2.5" fill="none" />
            <ellipse cx={x - 1} cy={y + h * 0.5} rx="4" ry="2.5" fill="#5fa64e" />
            <ellipse cx={x + 1} cy={y + h} rx="4.5" ry="3" fill="#5fa64e" />
          </g>
        ))}
      </Move>

      {/* Soft light from the sun on the grass */}
      <ellipse cx="160" cy="352" rx="150" ry="30" fill="#fff1b8" opacity="0.25" />

      {/* The lion lying down, smiling. Part of his back goes off the left edge. */}
      <g transform="translate(24 386) scale(1.1)">
        <ellipse cx="20" cy="2" rx="190" ry="14" fill="#2f5a1f" opacity="0.25" />
        <Lion face="smile" lie />
        {/* The mouse stands on his paw and looks up at him */}
        <g transform="translate(190 -22) scale(1.18)">
          <g transform="scale(-1 1)">
            <Mouse />
          </g>
        </g>
      </g>

      {/* A heart between the two friends */}
      <g transform="translate(214 282)">
        <Move move="cov-lion-pulse">
          <path d="M0 8 C-16 -4 -10 -18 0 -10 C10 -18 16 -4 0 8 Z" fill="#ff5d8f" stroke="#fff" strokeWidth="2" />
        </Move>
      </g>

      {/* The torn net, left on the grass */}
      <g transform="translate(70 388)">
        <TornNet />
      </g>

      {/* Front grass */}
      <Grass x={20} y={404} s={1.1} />
      <Grass x={150} y={406} s={0.8} c="#4a8a34" />
      <Grass x={286} y={404} s={1.2} />

      {/* Fireflies and twinkles in the warm air */}
      <Sparkle x={78} y={200} r={6} />
      <Sparkle x={238} y={238} r={5} delay={0.8} />
      <Sparkle x={112} y={176} r={4} delay={1.5} />
      <Sparkle x={196} y={196} r={5} delay={2.2} />
      <Sparkle x={262} y={292} r={4} delay={1.1} />

      <rect width="300" height="400" fill={url("vig")} pointerEvents="none" />
    </CoverArt>
  );
}
