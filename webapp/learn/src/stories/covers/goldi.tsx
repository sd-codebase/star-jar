import { useId } from "react";
import { Move, Place } from "../art/kit";
import { Bear, Cottage, Goldi } from "../art/goldi";
import { CoverArt } from "./frame";
import "./covers-goldi.css";

/**
 * Cover for "Goldilocks and the Three Bears".
 * Golden hour in the woods. The bears walk home on the path, happy.
 * Goldilocks stands at the cottage window, seen from behind (no face), peeking in at the three bowls.
 */

// Same colours as the bears inside the book (art/goldi.tsx).
const PAPA = { fur: "#8a5a32", line: "#5a3519", belly: "#d9b08a", scarf: "#3b82f6" };
const MAMA = { fur: "#b07a45", line: "#7a4a22", belly: "#ecc9a0", scarf: "#a855f7" };
const BABY = { fur: "#d39a5e", line: "#9a6535", belly: "#f6dcb8", scarf: "#facc15" };

/** A soft round tree for the back of the woods. */
function FarTree({ x, y, s = 1, c }: { x: number; y: number; s?: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
      <rect x="-4" y="-26" width="8" height="26" />
      <circle cx="0" cy="-46" r="22" />
      <circle cx="-14" cy="-32" r="15" />
      <circle cx="14" cy="-32" r="15" />
    </g>
  );
}

/** A little star of light. */
function Twinkle({ x, y, s = 1, delay = 0, c = "#fff3b0" }: { x: number; y: number; s?: number; delay?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Move move="cov-goldi-twinkle" delay={delay}>
        <path d="M0 -9 Q1.6 -1.6 9 0 Q1.6 1.6 0 9 Q-1.6 1.6 -9 0 Q-1.6 -1.6 0 -9 Z" fill={c} />
      </Move>
    </g>
  );
}

/** A firefly: a small warm dot with a glow that floats. */
function Firefly({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move="cov-goldi-float" delay={delay}>
        <circle r="5" fill="#ffe27a" opacity="0.35" />
        <circle r="2" fill="#fff6c2" />
      </Move>
    </g>
  );
}

/** A tiny bowl with steam, for the window. Sits on (0, 0). */
function TinyBowl({ c, s = 1, delay = 0 }: { c: string; s?: number; delay?: number }) {
  return (
    <g transform={`scale(${s})`}>
      <g stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.9">
        <Move move="a-smoke" delay={delay}>
          <path d="M0 -8 q-3 -4 0 -8 q3 -4 0 -8" />
        </Move>
      </g>
      <path d="M-9 -6 H9 Q8 1 0 1 Q-8 1 -9 -6 Z" fill={c} stroke="#5a3519" strokeWidth="1.2" />
      <ellipse cx="0" cy="-6" rx="9" ry="2" fill="#f3e2b3" />
    </g>
  );
}

/** The path to the door: a curve that gets thinner as it goes away from us. */
const PATH_PTS: [number, number][] = [
  [30, 430],
  [150, 352],
  [250, 320],
  [186, 262],
];
function pathShape() {
  const [a, b, c, d] = PATH_PTS;
  const at = (t: number, i: 0 | 1) => (1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * b[i] + 3 * (1 - t) * t ** 2 * c[i] + t ** 3 * d[i];
  const left: string[] = [];
  const right: string[] = [];
  for (let k = 0; k <= 24; k++) {
    const t = k / 24;
    const e = 0.01;
    const dx = at(Math.min(1, t + e), 0) - at(Math.max(0, t - e), 0);
    const dy = at(Math.min(1, t + e), 1) - at(Math.max(0, t - e), 1);
    const len = Math.hypot(dx, dy) || 1;
    const w = 36 * (1 - t) + 9 * t;
    const x = at(t, 0);
    const y = at(t, 1);
    left.push(`${(x - (dy / len) * w).toFixed(1)} ${(y + (dx / len) * w).toFixed(1)}`);
    right.push(`${(x + (dy / len) * w).toFixed(1)} ${(y - (dx / len) * w).toFixed(1)}`);
  }
  return `M${left.join(" L")} L${right.reverse().join(" L")} Z`;
}

export function GoldiCover() {
  const id = useId().replace(/:/g, "");
  const u = (n: string) => `url(#${n}${id})`;
  return (
    <CoverArt label="Golden evening in the woods. The three bears walk home to their cottage, and Goldilocks peeks in the window.">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6d9ee0" />
          <stop offset="0.22" stopColor="#b9b4e6" />
          <stop offset="0.42" stopColor="#f7c3b0" />
          <stop offset="0.62" stopColor="#ffd98a" />
          <stop offset="1" stopColor="#ffb85c" />
        </linearGradient>
        <radialGradient id={`sun${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.3" stopColor="#ffe9a0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`hill${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9c27a" />
          <stop offset="1" stopColor="#9fb365" />
        </linearGradient>
        <linearGradient id={`grass${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9ccf5e" />
          <stop offset="1" stopColor="#4e8c34" />
        </linearGradient>
        <linearGradient id={`path${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe3a6" />
          <stop offset="1" stopColor="#d9a866" />
        </linearGradient>
        <radialGradient id={`lamp${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff0a8" />
          <stop offset="1" stopColor="#ff9a3c" />
        </radialGradient>
        <radialGradient id={`spill${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe08a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#3a1f0a" stopOpacity="0" />
          <stop offset="1" stopColor="#3a1f0a" stopOpacity="0.38" />
        </radialGradient>
      </defs>

      {/* Sky at golden hour */}
      <rect width="300" height="400" fill={u("sky")} />
      {/* Soft clouds high up, calm behind the title */}
      <g fill="#fff0f4" opacity="0.7">
        <Move move="a-drift">
          <ellipse cx="90" cy="70" rx="46" ry="11" />
          <ellipse cx="110" cy="62" rx="24" ry="10" />
        </Move>
      </g>
      <g fill="#ffe6d0" opacity="0.6">
        <Move move="a-drift" delay={-5}>
          <ellipse cx="230" cy="138" rx="36" ry="8" />
          <ellipse cx="246" cy="131" rx="18" ry="8" />
        </Move>
      </g>

      {/* The low sun, with slow rays */}
      <g transform="translate(78 214)">
        <Move move="a-spin">
          <g fill="#fff2b8" opacity="0.35">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M-7 -40 L0 -130 L7 -40 Z" transform={`rotate(${i * 30})`} />
            ))}
          </g>
        </Move>
        <circle r="62" fill={u("sun")} />
        <circle r="24" fill="#fff6cf" />
      </g>

      {/* Far hills and the woods behind */}
      <path d="M0 232 Q70 196 150 222 T300 210 V300 H0 Z" fill={u("hill")} opacity="0.85" />
      <g opacity="0.75">
        <FarTree x={20} y={242} s={0.9} c="#8aa35a" />
        <FarTree x={250} y={236} s={1} c="#86a056" />
        <FarTree x={285} y={244} s={0.8} c="#7e9950" />
      </g>
      <g>
        <FarTree x={45} y={258} s={1.05} c="#6f9a48" />
        <FarTree x={268} y={262} s={1.15} c="#5f8c3d" />
      </g>

      {/* Meadow */}
      <path d="M0 252 Q90 240 170 250 T300 248 V400 H0 Z" fill={u("grass")} />

      {/* Light spills out of the door onto the grass */}
      <ellipse cx="180" cy="262" rx="60" ry="14" fill={u("spill")} />

      {/* The path winds from the front up to the door */}
      <path d={pathShape()} fill={u("path")} />
      <path d="M70 398 C140 352 228 330 214 300" stroke="#fff3cf" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.45" />

      {/* The cottage, with warm light in the windows and the open door */}
      <g transform="translate(182 258) scale(0.56)">
        <Cottage />
        {/* Warm door light */}
        <Move move="cov-goldi-glow">
          <path d="M-25 -2 V-68 a25 25 0 0 1 50 0 V-2 Z" fill={u("lamp")} />
        </Move>
        <path d="M-20 -2 V-40 h40 V-2 Z" fill="#ff9a3c" opacity="0.35" />
        {/* Warm windows; the left one shows three steaming bowls */}
        {[-72, 72].map((x) => (
          <g key={x}>
            <Move move="cov-goldi-glow" delay={x > 0 ? 1.2 : 0}>
              <rect x={x - 18} y="-114" width="36" height="30" rx="2" fill={u("lamp")} />
            </Move>
            <path d={`M${x} -114 V-84 M${x - 18} -99 H${x + 18}`} stroke="#7a4a22" strokeWidth="3" />
          </g>
        ))}
        <g transform="translate(-72 -87)">
          <g transform="translate(-10 0)">
            <TinyBowl c={PAPA.scarf} s={0.85} />
          </g>
          <g transform="translate(3 0)">
            <TinyBowl c={MAMA.scarf} s={0.7} delay={0.8} />
          </g>
          <g transform="translate(13 0)">
            <TinyBowl c={BABY.scarf} s={0.55} delay={1.6} />
          </g>
        </g>
        {/* Window boxes drawn again on top of the glow */}
        {[-72, 72].map((x) => (
          <g key={`f${x}`}>
            <rect x={x - 24} y="-82" width="48" height="10" rx="3" fill="#8b5a2b" />
            {[-14, 0, 14].map((f) => (
              <circle key={f} cx={x + f} cy="-86" r="5" fill={f ? "#ff7aa8" : "#ffd23f"} />
            ))}
          </g>
        ))}
        {/* Golden rim light on the sunny (left) side of the roof */}
        <path d="M-138 -128 L0 -232" stroke="#ffe7a0" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* Goldilocks at the right window, seen from behind, peeking in */}
      <Place x={226} y={262} s={0.36}>
        <ellipse cx="0" cy="2" rx="30" ry="6" fill="#2f5a1f" opacity="0.25" />
        <Goldi />
      </Place>

      {/* The three bears walk home along the path */}
      <Place x={200} y={316} s={0.3}>
        <ellipse cx="0" cy="2" rx="52" ry="9" fill="#2f5a1f" opacity="0.25" />
        <Bear look={BABY} />
      </Place>
      <Place x={160} y={350} s={0.4}>
        <ellipse cx="0" cy="2" rx="52" ry="9" fill="#2f5a1f" opacity="0.25" />
        <Bear look={MAMA} bow />
      </Place>
      <Place x={98} y={388} s={0.52}>
        <ellipse cx="0" cy="2" rx="52" ry="9" fill="#2f5a1f" opacity="0.25" />
        <Bear look={PAPA} />
      </Place>

      {/* Front grass, flowers and a mushroom */}
      <g fill="#3f7a2a">
        <path d="M6 400 q4 -26 12 -36 q-2 18 2 36 z M20 400 q6 -20 14 -26 q-4 12 -2 26 z" />
        <path d="M232 400 q4 -22 10 -30 q-2 14 2 30 z M248 400 q6 -26 16 -34 q-6 16 -4 34 z M266 400 q2 -18 8 -24 q0 12 2 24 z" />
      </g>
      {[
        [250, 368, "#ff7aa8"],
        [282, 384, "#fff"],
        [236, 386, "#ffd23f"],
        [36, 352, "#ffd23f"],
        [22, 374, "#ff7aa8"],
      ].map(([x, y, c]) => (
        <g key={`${x}`} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx="0" cy="-4" r="3.6" fill={c as string} transform={`rotate(${r})`} />
          ))}
          <circle r="2.6" fill="#f59e0b" />
        </g>
      ))}
      <g transform="translate(274 352)">
        <rect x="-3" y="-8" width="6" height="10" rx="2" fill="#fff1dc" />
        <path d="M-11 -7 Q0 -20 11 -7 Z" fill="#e8513a" />
        <circle cx="-4" cy="-11" r="1.6" fill="#fff" />
        <circle cx="4" cy="-9" r="1.3" fill="#fff" />
      </g>

      {/* A leafy branch frames the top right */}
      <g fill="#4f8a36">
        <path d="M300 150 Q262 156 236 176" stroke="#6b4423" strokeWidth="4" fill="none" />
        <ellipse cx="282" cy="146" rx="16" ry="9" transform="rotate(-20 282 146)" />
        <ellipse cx="262" cy="166" rx="14" ry="8" transform="rotate(25 262 166)" />
        <ellipse cx="246" cy="168" rx="12" ry="7" transform="rotate(-25 246 168)" />
        <ellipse cx="292" cy="166" rx="13" ry="7" transform="rotate(30 292 166)" />
      </g>

      {/* Magic: twinkles and fireflies in the evening air */}
      <Twinkle x={128} y={176} s={0.9} />
      <Twinkle x={240} y={200} s={0.7} delay={0.9} />
      <Twinkle x={52} y={300} s={0.6} delay={1.6} />
      <Twinkle x={180} y={150} s={0.55} delay={2.1} />
      <Firefly x={110} y={252} />
      <Firefly x={250} y={290} delay={1.5} />
      <Firefly x={200} y={360} delay={3} />

      {/* Soft dark edges, like a printed picture book */}
      <rect width="300" height="400" fill={u("vig")} />
      <rect x="7" y="7" width="286" height="386" rx="10" fill="none" stroke="#fff2c4" strokeWidth="2" opacity="0.55" />
    </CoverArt>
  );
}
