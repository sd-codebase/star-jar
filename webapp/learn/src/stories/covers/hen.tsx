import { useId } from "react";
import { Cloud, Move, Place } from "../art/kit";
import { Barn, Bread, Hen, Steam, Wheat } from "../art/hen";
import { CoverArt } from "./frame";
import "./covers-hen.css";

/** A four-point twinkle star. */
function Sparkle({ x, y, r = 8, delay = 0, color = "#fffbe6" }: { x: number; y: number; r?: number; delay?: number; color?: string }) {
  const k = r * 0.2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="cov-hen-twinkle" delay={delay}>
        <path d={`M0 ${-r} Q${k} ${-k} ${r} 0 Q${k} ${k} 0 ${r} Q${-k} ${k} ${-r} 0 Q${-k} ${-k} 0 ${-r} Z`} fill={color} />
      </Move>
    </g>
  );
}

/** One stalk of wheat that leans and sways. */
function Stalk({ x, y, h, lean, s = 1, delay = 0 }: { x: number; y: number; h: number; lean: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${s})`}>
      <Move move="a-sway-slow" delay={delay}>
        <Wheat h={h} />
      </Move>
    </g>
  );
}

/** Cover: the proud little red hen beside her big warm loaf, the red barn behind, morning sun. */
export function HenCover() {
  const id = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${n}${id})`;
  return (
    <CoverArt label="The little red hen stands proudly by her big warm loaf of bread, with her red barn behind">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fc8f2" />
          <stop offset="0.38" stopColor="#bfe3f4" />
          <stop offset="0.62" stopColor="#ffe6b0" />
          <stop offset="0.72" stopColor="#ffd08a" />
        </linearGradient>
        <radialGradient id={`glow${id}`}>
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.25" stopColor="#ffe9a0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`hill${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfe9a6" />
          <stop offset="1" stopColor="#b2da8a" />
        </linearGradient>
        <linearGradient id={`field${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7d774" />
          <stop offset="1" stopColor="#e9b84a" />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd16a" />
          <stop offset="1" stopColor="#4f9d3a" />
        </linearGradient>
        <radialGradient id={`loaf${id}`} cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#fff2b8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff2b8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#5a2a0a" stopOpacity="0" />
          <stop offset="1" stopColor="#5a2a0a" stopOpacity="0.3" />
        </radialGradient>
        <linearGradient id={`haze${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4dc" stopOpacity="0" />
          <stop offset="0.7" stopColor="#fff4dc" stopOpacity="0.4" />
          <stop offset="1" stopColor="#fff4dc" stopOpacity="0.15" />
        </linearGradient>
        <filter id={`halo${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="2.5" result="fat" />
          <feGaussianBlur in="fat" stdDeviation="2.5" result="soft" />
          <feFlood floodColor="#fff6d6" floodOpacity="0.95" />
          <feComposite in2="soft" operator="in" result="rim" />
          <feMerge>
            <feMergeNode in="rim" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={`basket${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a35c" />
          <stop offset="1" stopColor="#a8692f" />
        </linearGradient>
      </defs>

      {/* Sky and morning sun */}
      <rect width="300" height="400" fill={u("sky")} />
      <g transform="translate(150 212)">
        <Move move="cov-hen-rays">
          <g fill="#fffbe6" opacity="0.28">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M0 0 L-14 -250 L14 -250 Z" transform={`rotate(${i * 30})`} />
            ))}
          </g>
        </Move>
      </g>
      <g transform="translate(150 212)">
        <Move move="cov-hen-glow">
          <circle r="120" fill={u("glow")} />
        </Move>
      </g>
      <circle cx="150" cy="212" r="32" fill="#fff4c2" />
      <Cloud x={70} y={128} s={0.42} delay={-3} />
      <Cloud x={250} y={146} s={0.34} delay={-8} />

      {/* Far hills, the barn, and the golden field */}
      <path d="M0 262 Q60 226 130 246 T300 236 V400 H0 Z" fill={u("hill")} />
      <g fill="#a9d184">
        <rect x="247" y="250" width="6" height="18" fill="#9c7a52" />
        <circle cx="242" cy="246" r="14" />
        <circle cx="258" cy="242" r="16" />
        <rect x="273" y="246" width="5" height="16" fill="#9c7a52" />
        <circle cx="276" cy="240" r="12" />
      </g>
      <Place x={62} y={272} s={0.4}>
        <ellipse cx="0" cy="4" rx="110" ry="12" fill="#5a7a2f" opacity="0.25" />
        <Barn />
      </Place>
      {/* Morning haze makes the far things soft */}
      <rect y="150" width="300" height="140" fill={u("haze")} />
      <path d="M0 282 Q80 268 160 278 T300 272 V320 H0 Z" fill={u("field")} />
      <g stroke="#d9a532" strokeWidth="2" opacity="0.6" fill="none" strokeLinecap="round">
        <path d="M10 292 Q90 280 170 290 T296 286" />
        <path d="M6 304 Q90 292 170 302 T296 298" />
      </g>

      {/* Near meadow */}
      <path d="M0 316 Q90 300 170 312 T300 306 V400 H0 Z" fill={u("grass")} />
      <ellipse cx="160" cy="378" rx="130" ry="14" fill="#2f5a1f" opacity="0.22" />

      {/* Back wheat on the right, behind the loaf */}
      <Stalk x={292} y={386} h={130} lean={10} s={0.9} delay={-1.1} />
      <Stalk x={274} y={392} h={110} lean={4} s={0.85} delay={-2.3} />

      {/* The big warm loaf in its basket */}
      <ellipse cx="230" cy="318" rx="76" ry="56" fill={u("loaf")} />
      <g transform="translate(230 362) scale(1.12)">
        <path d="M-58 -22 H58 L48 18 Q0 28 -48 18 Z" fill={u("basket")} stroke="#7a4a1c" strokeWidth="3" strokeLinejoin="round" />
        <path d="M-52 -6 H52 M-48 8 H48" stroke="#8a561f" strokeWidth="2.5" opacity="0.7" />
        <path d="M-36 -20 L-32 18 M-12 -20 L-11 22 M12 -20 L11 22 M36 -20 L32 18" stroke="#8a561f" strokeWidth="2" opacity="0.5" />
        {/* Cloth with red dots */}
        <path d="M-60 -24 H60 L52 -8 L40 -20 L28 -6 L16 -20 L4 -6 L-8 -20 L-20 -6 L-32 -20 L-44 -6 L-56 -18 Z" fill="#fff" stroke="#e0b4b4" strokeWidth="2" strokeLinejoin="round" />
        {[-38, -14, 10, 34].map((x) => (
          <circle key={x} cx={x} cy="-17" r="2.6" fill="#ef4444" />
        ))}
        <g transform="translate(0 -22)">
          <Bread />
          <path d="M-42 -6 Q-38 -42 0 -44" stroke="#fff3c6" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.75" />
        </g>
      </g>
      <g transform="translate(230 280) scale(0.95)">
        <Steam />
      </g>

      {/* The proud hen */}
      <g filter={u("halo")}>
        <Place x={96} y={376} s={1.42}>
          <Hen apron />
        </Place>
      </g>

      {/* Front wheat framing the left side */}
      <Stalk x={14} y={404} h={150} lean={-9} delay={0} />
      <Stalk x={32} y={404} h={118} lean={-3} s={0.9} delay={-1.6} />

      {/* Sparkles round the loaf and in the sky */}
      <Sparkle x={178} y={300} r={9} delay={0} />
      <Sparkle x={282} y={312} r={7} delay={-1} />
      <Sparkle x={272} y={270} r={6} delay={-1.9} color="#ffe680" />
      <Sparkle x={112} y={170} r={6} delay={-0.6} />
      <Sparkle x={200} y={180} r={5} delay={-2.2} />
      <Sparkle x={212} y={226} r={5} delay={-1.4} color="#ffe680" />

      {/* Soft frame */}
      <rect width="300" height="400" fill={u("vig")} />
      <rect x="7" y="7" width="286" height="386" rx="16" fill="none" stroke="#fff6dc" strokeWidth="3" opacity="0.55" />
    </CoverArt>
  );
}
