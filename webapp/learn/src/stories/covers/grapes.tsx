import { useId } from "react";
import { Move, Place } from "../art/kit";
import { Bunch, Fox, Leaf } from "../art/grapes";
import { CoverArt } from "./frame";
import "./covers-grapes.css";

/**
 * Cover for "The Fox and the Grapes".
 * Late afternoon. The low sun glows right behind a big bunch of purple grapes on the vine.
 * The fox stands in the meadow and gazes up at them, mouth open. So close, so high.
 */

/** A little star of light. */
function Twinkle({ x, y, s = 1, delay = 0, c = "#fff7c2" }: { x: number; y: number; s?: number; delay?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="cov-grapes-twinkle" delay={delay}>
        <path d="M0 -10 Q1.8 -1.8 10 0 Q1.8 1.8 0 10 Q-1.8 1.8 -10 0 Q-1.8 -1.8 0 -10 Z" fill={c} />
      </Move>
    </g>
  );
}

/** A soft round tree far away, one flat colour. */
function FarTree({ x, y, s = 1, c }: { x: number; y: number; s?: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
      <rect x="-3" y="-22" width="6" height="22" />
      <circle cx="0" cy="-40" r="20" />
      <circle cx="-13" cy="-28" r="13" />
      <circle cx="13" cy="-28" r="13" />
    </g>
  );
}

/** Where the grapes hang from the vine. */
const GX = 220;
const GY = 124;

export function GrapesCover() {
  const id = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${n}${id})`;
  return (
    <CoverArt label="A hungry fox gazes up at a big bunch of purple grapes that glow on the vine high above him.">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fc4ee" />
          <stop offset="0.3" stopColor="#f7c9b0" />
          <stop offset="0.58" stopColor="#ffd98c" />
          <stop offset="1" stopColor="#ffbf66" />
        </linearGradient>
        <radialGradient id={`glow${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe0" stopOpacity="1" />
          <stop offset="0.35" stopColor="#fff0b0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`hill${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9cf6e" />
          <stop offset="1" stopColor="#a9bb55" />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9cc954" />
          <stop offset="1" stopColor="#5f9a35" />
        </linearGradient>
        <radialGradient id={`rim${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3c4" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`branch${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8723f" />
          <stop offset="1" stopColor="#6b3f1a" />
        </linearGradient>
      </defs>

      {/* Warm evening sky */}
      <rect width="300" height="400" fill={u("sky")} />

      {/* Sun rays fan out from behind the grapes */}
      <g transform={`translate(${GX} ${GY + 62})`}>
        <Move move="cov-grapes-rays">
          <g fill="#fff6cf" opacity="0.32">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M0 0 L-16 -260 L16 -260 Z" transform={`rotate(${i * 30})`} />
            ))}
          </g>
        </Move>
      </g>
      {/* The low sun, right behind the bunch */}
      <circle cx={GX} cy={GY + 62} r="120" fill={u("glow")} />
      <circle cx={GX} cy={GY + 62} r="44" fill="#fff7d1" opacity="0.9" />

      {/* Two soft clouds, high and calm */}
      <g fill="#fff" opacity="0.7">
        <g transform="translate(70 62)">
          <Move move="a-drift" delay={-4}>
            <ellipse cx="0" cy="0" rx="34" ry="11" />
            <ellipse cx="-12" cy="-7" rx="16" ry="10" />
            <ellipse cx="10" cy="-9" rx="18" ry="12" />
          </Move>
        </g>
        <g transform="translate(250 104)">
          <Move move="a-drift" delay={-9}>
            <ellipse cx="0" cy="0" rx="26" ry="8" />
            <ellipse cx="6" cy="-6" rx="14" ry="9" />
          </Move>
        </g>
      </g>

      {/* Far hills and trees in the golden haze */}
      <path d="M0 262 Q60 226 130 248 T300 236 V400 H0 Z" fill="#e7cf86" />
      <FarTree x={44} y={252} s={0.9} c="#c9b46a" />
      <FarTree x={276} y={244} s={0.7} c="#cdb86c" />
      <path d="M0 290 Q90 262 190 284 T300 276 V400 H0 Z" fill={u("hill")} />
      <FarTree x={18} y={290} s={1.1} c="#8ea94a" />

      {/* The meadow in front */}
      <path d="M0 324 Q120 304 300 318 V400 H0 Z" fill={u("grass")} />
      <path d="M0 324 Q120 304 300 318" fill="none" stroke="#fff3b0" strokeWidth="3" opacity="0.5" />

      {/* The vine branch across the top, with leaves in the corners */}
      <path d="M-10 112 Q70 132 150 120 T310 104" stroke="#4b2a10" strokeWidth="13" fill="none" strokeLinecap="round" />
      <path d="M-10 112 Q70 132 150 120 T310 104" stroke={u("branch")} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M40 124 q-14 14 -6 30 q8 10 18 2" stroke="#4f8f2f" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M268 108 q16 10 10 26 q-6 10 -16 4" stroke="#4f8f2f" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <Leaf x={8} y={124} r={200} s={1.35} />
      <Leaf x={52} y={130} r={160} s={1.15} />
      <Leaf x={100} y={128} r={195} s={0.95} />
      <Leaf x={290} y={110} r={150} s={1.35} />
      <Leaf x={258} y={114} r={205} s={1.05} />
      <Leaf x={172} y={118} r={150} s={0.9} />

      {/* The hero: a big glowing bunch of grapes */}
      <circle cx={GX} cy={GY + 62} r="56" fill="#fffbe6" opacity="0.55" />
      <g transform={`translate(${GX} ${GY}) scale(1.18)`}>
        <Bunch sparkle />
      </g>
      <Twinkle x={GX - 62} y={GY + 34} s={0.9} delay={-0.4} />
      <Twinkle x={GX + 58} y={GY + 96} s={0.75} delay={-1.3} />
      <Twinkle x={GX + 50} y={GY + 20} s={0.6} delay={-2.1} />
      <Twinkle x={GX - 40} y={GY + 128} s={0.55} delay={-0.9} />

      {/* Grass tufts and little flowers */}
      {[
        [40, 352],
        [258, 340],
        [188, 384],
      ].map(([x, y]) => (
        <path key={x} d={`M${x - 10} ${y} l3 -13 l4 11 l3 -16 l4 16 l3 -11 l3 13`} fill="none" stroke="#4d7f28" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      ))}
      {[
        [276, 372, "#ff7aa8"],
        [226, 392, "#fff"],
        [58, 384, "#ffd23f"],
      ].map(([x, y, c]) => (
        <g key={x as number} transform={`translate(${x} ${y}) scale(0.8)`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx="0" cy="-6" r="5" fill={c as string} transform={`rotate(${r})`} />
          ))}
          <circle r="4" fill="#f59e0b" />
        </g>
      ))}

      {/* The fox, big in front, gazing up. A warm glow behind him is his rim light. */}
      <ellipse cx="140" cy="330" rx="112" ry="72" fill={u("rim")} />
      <ellipse cx="112" cy="392" rx="76" ry="9" fill="#3d5a18" opacity="0.3" />
      <Place x={104} y={390} s={1.12}>
        <Fox tilt={52} mouth="open" />
      </Place>
    </CoverArt>
  );
}
