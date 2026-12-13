import { useId } from "react";
import { Bridge, Dog, Reflection, Ripples } from "../art/bone";
import { Move } from "../art/kit";
import { CoverArt } from "./frame";
import "./covers-bone.css";

/**
 * Cover for "The Dog and the Bone".
 * Golden evening. The dog stands on a little wooden bridge with his big bone.
 * He looks down at the dog in the sparkling water, who has a bone too.
 */

/** A small four-point star that twinkles. Middle on (x, y). */
function Twinkle({ x, y, s = 1, delay = 0, c = "#fffbe0" }: { x: number; y: number; s?: number; delay?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="cov-bone-twinkle" delay={delay}>
        <path d="M0 -10 Q1.8 -1.8 10 0 Q1.8 1.8 0 10 Q-1.8 1.8 -10 0 Q-1.8 -1.8 0 -10 Z" fill={c} />
      </Move>
    </g>
  );
}

/** A big round tree that frames the picture. Trunk foot on (x, y). */
function FrameTree({ x, y, s = 1, dark, light }: { x: number; y: number; s?: number; dark: string; light: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-10 0 Q-6 -50 -8 -90 H8 Q6 -50 12 0 Z" fill="#7a4a22" stroke="#4a2a10" strokeWidth="3" />
      <g stroke="#2f6b22" strokeWidth="3">
        <circle cx="-30" cy="-100" r="34" fill={dark} />
        <circle cx="30" cy="-104" r="34" fill={dark} />
        <circle cx="0" cy="-138" r="40" fill={light} />
      </g>
      <circle cx="-12" cy="-150" r="12" fill="#fff" opacity="0.2" />
    </g>
  );
}

/** Where the water starts. */
const WATER = 274;
/** The bridge deck, and where the dog stands on it. */
const DECK = 252;
const DX = 150;
const DS = 0.94;

export function BoneCover() {
  const id = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${n}${id})`;
  return (
    <CoverArt label="A brown dog with a big bone stands on a little wooden bridge and looks down at his picture in the sparkling water.">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fcaf0" />
          <stop offset="0.35" stopColor="#cfe6f2" />
          <stop offset="0.6" stopColor="#ffe0a8" />
          <stop offset="1" stopColor="#ffc978" />
        </linearGradient>
        <radialGradient id={`glow${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe6" stopOpacity="1" />
          <stop offset="0.35" stopColor="#fff0b5" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`water${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3f4" />
          <stop offset="0.45" stopColor="#4fa6dd" />
          <stop offset="1" stopColor="#2f7fc4" />
        </linearGradient>
        <linearGradient id={`path${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c4" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`wclip${id}`}>
          <rect x="0" y={WATER + 2} width="300" height={400 - WATER} />
        </clipPath>
      </defs>

      {/* Calm sky with two soft clouds */}
      <rect width="300" height="400" fill={u("sky")} />
      <g fill="#fff" opacity="0.75">
        <g transform="translate(84 58)">
          <Move move="a-drift" delay={-3}>
            <ellipse cx="0" cy="0" rx="36" ry="11" />
            <ellipse cx="-12" cy="-8" rx="17" ry="11" />
            <ellipse cx="10" cy="-10" rx="19" ry="13" />
          </Move>
        </g>
        <g transform="translate(240 92)">
          <Move move="a-drift" delay={-8}>
            <ellipse cx="0" cy="0" rx="26" ry="8" />
            <ellipse cx="6" cy="-6" rx="14" ry="9" />
          </Move>
        </g>
      </g>

      {/* The low sun glows behind the dog */}
      <g transform="translate(206 196)">
        <Move move="cov-bone-rays">
          <g fill="#fff6cf" opacity="0.3">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M0 0 L-14 -230 L14 -230 Z" transform={`rotate(${i * 30})`} />
            ))}
          </g>
        </Move>
      </g>
      <circle cx="206" cy="196" r="110" fill={u("glow")} />
      <circle cx="206" cy="196" r="34" fill="#fff7d1" opacity="0.9" />

      {/* Far hills and the far bank */}
      <path d="M0 226 Q70 196 150 214 T300 206 V280 H0 Z" fill="#c8dd8a" />
      <path d="M0 250 Q100 236 200 246 T300 242 V280 H0 Z" fill="#8fc965" />

      {/* Trees frame the picture at both sides */}
      <FrameTree x={14} y={262} s={0.95} dark="#4f9d3a" light="#6cc04f" />
      <FrameTree x={292} y={258} s={0.85} dark="#4f9d3a" light="#6cc04f" />

      {/* The stream */}
      <rect x="0" y={WATER} width="300" height={400 - WATER} fill={u("water")} />
      <path d={`M0 ${WATER} H300`} stroke="#e6f6ff" strokeWidth="3" />
      {/* A golden path of sun light on the water */}
      <path d={`M176 ${WATER} L236 ${WATER} L268 400 L144 400 Z`} fill={u("path")} />

      {/* The dog in the water, with a bone too */}
      <g clipPath={u("wclip")}>
        <Reflection x={DX} y={WATER + 8} s={DS} squash={0.82} opacity={0.6}>
          <Dog mouth="bone" tilt={34} eyes="open" />
        </Reflection>
      </g>
      <Ripples
        w={0.7}
        spots={[
          [40, 300, 0],
          [250, 316, -1.4],
          [70, 362, -0.8],
          [236, 378, -2.2],
        ]}
      />
      <Twinkle x={208} y={300} s={0.8} delay={-0.3} />
      <Twinkle x={262} y={344} s={0.9} delay={-1.2} />
      <Twinkle x={44} y={330} s={0.7} delay={-2} />
      <Twinkle x={184} y={386} s={0.7} delay={-0.8} />

      {/* The bridge and the dog */}
      <Bridge from={-20} to={320} y={DECK} foot={WATER + 16} />
      <ellipse cx={DX + 10} cy={DECK + 2} rx="62" ry="6" fill="#5a3312" opacity="0.25" />
      <g transform={`translate(${DX} ${DECK + 2}) scale(${DS})`}>
        <Dog mouth="bone" tilt={34} eyes="open" />
      </g>
      <Twinkle x={DX + 112} y={DECK - 60} s={0.8} delay={-1.6} c="#fff" />

      {/* Reeds and a lily pad at the front */}
      <g stroke="#3f7f2c" strokeWidth="3.5" strokeLinecap="round" fill="none">
        <path d="M22 400 Q18 370 10 340" />
        <path d="M34 400 Q36 364 42 334" />
        <path d="M14 400 Q4 384 -6 376" />
      </g>
      <rect x="4" y="318" width="9" height="26" rx="4.5" fill="#8a5a2c" transform="rotate(-10 8 330)" />
      <rect x="38" y="312" width="9" height="26" rx="4.5" fill="#8a5a2c" transform="rotate(6 42 324)" />
      <g transform="translate(262 384)">
        <path d="M0 0 m-28 0 a28 9 0 1 0 56 0 a28 9 0 1 0 -56 0 Z M0 0 L24 -5 L26 3 Z" fill="#5cae45" stroke="#3f7f2c" strokeWidth="2" fillRule="evenodd" />
        <path d="M-6 -4 L-14 -16 L-8 -10 L-6 -20 L-4 -10 L2 -16 Z" fill="#ff9dbd" stroke="#e0628f" strokeWidth="1.5" strokeLinejoin="round" />
      </g>
    </CoverArt>
  );
}
