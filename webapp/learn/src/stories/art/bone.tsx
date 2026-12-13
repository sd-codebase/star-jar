import { useId, type ReactNode } from "react";
import { Art, Butterfly, Cloud, H, Heart, Land, Move, Place, Shadow, Sun, Tree, W } from "./kit";
import "./bone.css";

// ---------------- The bone ----------------

const BONE = "#fffaf0";
const BONE_LINE = "#8f7650";

/** A big white bone, lying flat, middle on (0, 0). About 76 wide. */
export function Bone() {
  return (
    <g>
      <g fill={BONE} stroke={BONE_LINE} strokeWidth="3">
        <circle cx="-30" cy="-8" r="10" />
        <circle cx="-30" cy="8" r="10" />
        <circle cx="30" cy="-8" r="10" />
        <circle cx="30" cy="8" r="10" />
        <rect x="-32" y="-8" width="64" height="16" rx="6" />
      </g>
      {/* Fill over the inner lines so it reads as one bone */}
      <rect x="-30" y="-6.5" width="60" height="13" rx="5" fill={BONE} />
      <circle cx="-30" cy="-8" r="7.5" fill={BONE} />
      <circle cx="-30" cy="8" r="7.5" fill={BONE} />
      <circle cx="30" cy="-8" r="7.5" fill={BONE} />
      <circle cx="30" cy="8" r="7.5" fill={BONE} />
      <path d="M-20 -3 H18" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="-33" cy="-11" r="3" fill="#fff" />
    </g>
  );
}

// ---------------- The dog ----------------

const FUR = "#c98a4b";
const FUR_DARK = "#a96d33";
const FUR_LINE = "#6b3f1a";
const CREAM = "#f6dfba";
const EAR = "#7a4a22";
const EYE = "#2b1a12";
const COLLAR = "#e0483e";
const TAG = "#ffd23f";

/** One leg, hanging down from the hip at (0, 0). About 42 long. */
function Leg({ far }: { far?: boolean }) {
  return (
    <g>
      <rect x="-8" y="-4" width="16" height="40" rx="8" fill={far ? FUR_DARK : FUR} stroke={FUR_LINE} strokeWidth="2.5" />
      <ellipse cx="4" cy="36" rx="11" ry="6" fill={far ? "#e2c59a" : CREAM} stroke={FUR_LINE} strokeWidth="2.5" />
    </g>
  );
}

function LegAt({ x, walk, delay, far }: { x: number; walk: boolean; delay: number; far?: boolean }) {
  return (
    <g transform={`translate(${x} -40)`}>
      {walk ? (
        <Move move="bone-step" delay={delay}>
          <Leg far={far} />
        </Move>
      ) : (
        <Leg far={far} />
      )}
    </g>
  );
}

export type DogProps = {
  walk?: boolean;
  /** Turn the head down (degrees). */
  tilt?: number;
  /** Tip the whole body forward (degrees), around the feet. */
  lean?: number;
  mouth?: "bone" | "bark" | "sad" | "smile";
  /** The bone slips out of the open mouth. */
  slip?: boolean;
  eyes?: "happy" | "open" | "sad";
  ears?: "up" | "down";
  tear?: boolean;
  /** Wag the tail. */
  wag?: boolean;
};

/** A friendly brown dog with floppy ears and a red collar, facing right. Feet at (0, 0). About 130 tall. */
export function Dog({ walk = false, tilt = 0, lean = 0, mouth = "smile", slip, eyes = "open", ears = "up", tear, wag = true }: DogProps) {
  const sad = ears === "down";
  const tail = sad ? (
    <path d="M-50 -64 q-22 8 -34 30 q-2 7 4 6 q14 -18 32 -24 z" fill={FUR} stroke={FUR_LINE} strokeWidth="3" strokeLinejoin="round" />
  ) : (
    <path d="M-50 -70 q-26 -8 -30 -38 q0 -8 7 -6 q6 18 26 30 z" fill={FUR} stroke={FUR_LINE} strokeWidth="3" strokeLinejoin="round" />
  );
  return (
    <g transform={lean ? `rotate(${lean} 30 0)` : undefined}>
      {/* Tail */}
      {wag ? <Move move="a-wag">{tail}</Move> : tail}
      {/* Far legs */}
      <LegAt x={-32} walk={walk} delay={-0.3} far />
      <LegAt x={26} walk={walk} delay={0} far />
      {/* Body */}
      <ellipse cx="0" cy="-60" rx="54" ry="28" fill={FUR} stroke={FUR_LINE} strokeWidth="3" />
      <ellipse cx="14" cy="-42" rx="30" ry="10" fill={CREAM} />
      <ellipse cx="-20" cy="-72" rx="17" ry="10" fill={FUR_DARK} />
      <ellipse cx="4" cy="-78" rx="20" ry="5" fill="#fff" opacity="0.3" />
      {/* Near legs */}
      <LegAt x={-18} walk={walk} delay={0} />
      <LegAt x={38} walk={walk} delay={-0.3} />
      {/* Neck */}
      <path d="M26 -78 Q38 -108 60 -104 L68 -70 Q50 -52 30 -60 Z" fill={FUR} />
      {/* Red collar with a gold tag */}
      <path d="M26 -92 Q36 -74 54 -66" stroke={FUR_LINE} strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M26 -92 Q36 -74 54 -66" stroke={COLLAR} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M44 -70 v10" stroke="#c58a0e" strokeWidth="2" />
      <circle cx="44" cy="-56" r="6.5" fill={TAG} stroke="#c58a0e" strokeWidth="2" />
      {/* Head, around the neck */}
      <g transform={`translate(54 -98) rotate(${tilt})`}>
        {/* Far ear, peeking out behind the head */}
        <path d="M14 -38 Q30 -44 34 -24 Q34 -10 26 -12 Z" fill={EAR} stroke={FUR_LINE} strokeWidth="2.5" strokeLinejoin="round" />
        {/* Head */}
        <circle cx="8" cy="-16" r="28" fill={FUR} stroke={FUR_LINE} strokeWidth="3" />
        <ellipse cx="0" cy="-34" rx="11" ry="5" fill="#fff" opacity="0.3" />
        {/* Snout */}
        <ellipse cx="38" cy="-4" rx="23" ry="15" fill={CREAM} stroke={FUR_LINE} strokeWidth="2.5" />
        <ellipse cx="58" cy="-11" rx="8" ry="6" fill={EYE} />
        <ellipse cx="56" cy="-13" rx="2.5" ry="1.6" fill="#fff" opacity="0.8" />
        {/* Eye */}
        {eyes === "happy" && <path d="M10 -24 q7 -7 14 0" stroke={EYE} strokeWidth="3.5" fill="none" strokeLinecap="round" />}
        {eyes === "open" && (
          <g>
            <Move move="a-blink">
              <ellipse cx="18" cy="-22" rx="5" ry="6" fill={EYE} />
            </Move>
            <circle cx="19.5" cy="-24" r="1.8" fill="#fff" />
          </g>
        )}
        {eyes === "sad" && (
          <g>
            <ellipse cx="18" cy="-20" rx="5" ry="5.5" fill={EYE} />
            <circle cx="19.5" cy="-22" r="1.6" fill="#fff" />
            <path d="M10 -34 L26 -29" stroke={FUR_LINE} strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        <circle cx="8" cy="-6" r="5.5" fill="#ff8f7a" opacity="0.4" />
        {/* Mouth */}
        {mouth === "smile" && <path d="M34 6 q8 6 16 -1" stroke={FUR_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
        {mouth === "sad" && <path d="M34 9 q8 -6 16 0" stroke={FUR_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
        {mouth === "bone" && (
          <g>
            <g transform="translate(40 8) rotate(-6)">
              <Bone />
            </g>
            {/* The lips close over the middle of the bone */}
            <path d="M28 0 Q40 20 54 0" fill={CREAM} stroke={FUR_LINE} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        )}
        {mouth === "bark" && (
          <g>
            <path d="M18 4 Q40 6 60 -2 L54 26 Q36 32 22 14 Z" fill="#6b1f1f" stroke={FUR_LINE} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M28 18 Q40 30 52 20 Q44 12 30 14 Z" fill="#ff7a8a" />
            <path d="M22 14 Q36 34 56 26 Q56 36 40 38 Q24 34 22 14 Z" fill={CREAM} stroke={FUR_LINE} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        )}
        {slip && (
          <g transform="translate(44 46)">
            <Move move="bone-slip">
              <g transform="rotate(28) scale(0.9)">
                <Bone />
              </g>
            </Move>
          </g>
        )}
        {/* Near ear: long and floppy. Sad ears hang straight down. */}
        {/* The ear hangs down, so it turns back against the head tilt. */}
        <g transform={`translate(0 -34) rotate(${(sad ? -2 : 12) - tilt * 0.85})`}>
          {sad ? (
            <path d="M-2 0 Q-24 0 -24 36 Q-22 64 -6 62 Q6 58 8 30 Q10 12 12 4 Z" fill={EAR} stroke={FUR_LINE} strokeWidth="2.5" strokeLinejoin="round" />
          ) : (
            <Move move="bone-flap">
              <path d="M-2 0 Q-26 2 -26 32 Q-24 56 -8 54 Q4 50 8 28 Q10 12 12 4 Z" fill={EAR} stroke={FUR_LINE} strokeWidth="2.5" strokeLinejoin="round" />
            </Move>
          )}
        </g>
        {tear && (
          <g transform="translate(16 -12)">
            <Move move="a-drip">
              <path d="M0 0 q-7 12 0 16 q7 -4 0 -16 z" fill="#7cc8ff" stroke="#3b8fd0" strokeWidth="1.2" />
            </Move>
          </g>
        )}
      </g>
    </g>
  );
}

/**
 * A flipped, faded, wavy copy of whatever is inside, for a reflection in water.
 * Feet go up at (x, y), the picture hangs down from there. `squash` makes it a little shorter.
 */
export function Reflection({ x, y, s = 1, squash = 0.9, opacity = 0.55, children }: { x: number; y: number; s?: number; squash?: number; opacity?: number; children: ReactNode }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <filter id={`wave${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.07" numOctaves="1" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter={`url(#wave${id})`} opacity={opacity}>
        <g transform={`translate(${x} ${y}) scale(${s} ${-s * squash})`}>
          <Move move="bone-shimmer">{children}</Move>
        </g>
      </g>
    </g>
  );
}

// ---------------- The bridge and the stream ----------------

const WOOD = "#b07a45";
const WOOD_DARK = "#8a5a2c";
const WOOD_LINE = "#5a3312";

/** A small wooden bridge. The deck top runs from x `from` to x `to` at height y. Posts go down to `foot`. */
export function Bridge({ from, to, y, foot, rail = true }: { from: number; to: number; y: number; foot: number; rail?: boolean }) {
  const len = to - from;
  const posts = [0.12, 0.38, 0.62, 0.88].map((f) => from + len * f);
  const railPosts = Array.from({ length: 6 }, (_, i) => from + 14 + ((len - 28) * i) / 5);
  const planks = Array.from({ length: Math.floor(len / 22) }, (_, i) => from + 11 + i * 22);
  return (
    <g>
      {/* Posts down into the water */}
      {posts.map((x) => (
        <rect key={x} x={x - 9} y={y + 10} width="18" height={foot - y - 10} rx="4" fill={WOOD_DARK} stroke={WOOD_LINE} strokeWidth="3" />
      ))}
      {/* Cross brace */}
      <path d={`M${posts[0]} ${y + 18} L${posts[1]} ${foot - 10} M${posts[2]} ${foot - 10} L${posts[3]} ${y + 18}`} stroke={WOOD_DARK} strokeWidth="7" strokeLinecap="round" />
      {/* Back rail */}
      {rail && (
        <g>
          {railPosts.map((x) => (
            <rect key={x} x={x - 6} y={y - 48} width="12" height="50" rx="3" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
          ))}
          <rect x={from + 6} y={y - 50} width={len - 12} height="11" rx="5" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
          <rect x={from + 6} y={y - 28} width={len - 12} height="8" rx="4" fill={WOOD} stroke={WOOD_LINE} strokeWidth="2.5" />
        </g>
      )}
      {/* The deck */}
      <rect x={from} y={y} width={len} height="18" rx="5" fill={WOOD} stroke={WOOD_LINE} strokeWidth="3" />
      {planks.map((x) => (
        <path key={x} d={`M${x} ${y + 3} V${y + 15}`} stroke={WOOD_LINE} strokeWidth="2" opacity="0.6" />
      ))}
      <path d={`M${from + 6} ${y + 4} H${to - 6}`} stroke="#d9a46b" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

/** Soft white lines on the water that slide to and fro. */
export function Ripples({ spots, w = 1 }: { spots: [number, number, number][]; w?: number }) {
  return (
    <g stroke="#fff" strokeWidth={3 * w} strokeLinecap="round" fill="none" opacity="0.7">
      {spots.map(([x, y, d]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <Move move="bone-ripple" delay={d}>
            <path d={`M${-22 * w} 0 q${11 * w} ${-5 * w} ${22 * w} 0 t${22 * w} 0`} />
          </Move>
        </g>
      ))}
    </g>
  );
}

/** Where the water starts, and where the bridge deck is, in the stream scenes. */
const WATER = 232;
const DECK = 190;

/** Reeds with brown tops, standing on (0, 0). */
function Reeds({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <Place x={x} y={y} s={s} flip={flip}>
      <g stroke="#3f7f2c" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M0 0 Q-4 -40 -10 -80" />
        <path d="M10 0 Q12 -50 18 -96" />
        <path d="M-12 0 Q-24 -30 -40 -44" />
        <path d="M20 0 Q34 -26 46 -36" />
      </g>
      <rect x="-15" y="-104" width="10" height="28" rx="5" fill="#8a5a2c" transform="rotate(-7 -10 -90)" />
      <rect x="13" y="-120" width="10" height="28" rx="5" fill="#8a5a2c" transform="rotate(4 18 -106)" />
    </Place>
  );
}

/** A lily pad with a pink flower. */
function Lily({ x, y, s = 1, flower }: { x: number; y: number; s?: number; flower?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 m-26 0 a26 9 0 1 0 52 0 a26 9 0 1 0 -52 0 Z M0 0 L22 -5 L24 3 Z" fill="#5cae45" stroke="#3f7f2c" strokeWidth="2" fillRule="evenodd" />
      {flower && (
        <g transform="translate(-6 -4)">
          <path d="M0 0 L-8 -12 L-2 -6 L0 -16 L2 -6 L8 -12 Z" fill="#ff9dbd" stroke="#e0628f" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
}

/** Sky, hills, trees, a blue stream, and grassy banks at the left and right. Draw the near banks with <Banks /> after the dog. */
function Stream() {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <linearGradient id={`bsky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#e6f6ff" />
        </linearGradient>
        <linearGradient id={`bwater${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc8f2" />
          <stop offset="1" stopColor="#3b8fd0" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#bsky${id})`} />
      <Sun x={700} y={72} />
      <Cloud x={200} y={66} s={0.85} delay={-2} />
      <Cloud x={480} y={48} s={0.6} delay={-7} />
      {/* Far hills and far bank */}
      <path d="M0 172 Q140 118 300 156 T600 144 T800 160 V240 H0 Z" fill="#b8e39a" />
      <Tree x={250} y={204} s={0.5} delay={-0.4} />
      <Tree x={560} y={200} s={0.55} delay={-1.4} />
      <Tree x={330} y={208} s={0.4} delay={-2} />
      <path d="M0 204 Q200 194 400 202 T800 200 V240 H0 Z" fill="#8fd16a" />
      {/* The stream */}
      <rect x="0" y={WATER} width={W} height={H - WATER} fill={`url(#bwater${id})`} />
      <path d={`M0 ${WATER} H${W}`} stroke="#d4f0ff" strokeWidth="4" />
    </g>
  );
}

/** The grassy banks at the near left and right, with reeds. They hold up the bridge ends. */
function Banks() {
  return (
    <g>
      <path d="M0 182 Q90 176 150 196 Q196 226 192 290 Q186 360 150 400 H0 Z" fill="#7cc35a" stroke="#4f9d3a" strokeWidth="3" />
      <path d="M800 182 Q710 176 650 196 Q604 226 608 290 Q614 360 650 400 H800 Z" fill="#7cc35a" stroke="#4f9d3a" strokeWidth="3" />
      <path d="M0 204 Q80 198 130 212" stroke="#a6dc84" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M800 204 Q720 198 670 212" stroke="#a6dc84" strokeWidth="6" fill="none" strokeLinecap="round" />
      <Reeds x={178} y={322} s={0.9} />
      <Reeds x={628} y={346} s={0.85} flip />
      <Tree x={50} y={218} s={0.85} delay={-0.8} />
      <Tree x={752} y={220} s={0.8} delay={-1.8} />
      {/* Flowers on the banks */}
      {[
        [60, 280, "#ff7aa8"],
        [110, 340, "#ffd23f"],
        [700, 290, "#ffffff"],
        [750, 360, "#ff7aa8"],
      ].map(([x, y, c]) => (
        <g key={x as number} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <circle key={r} cx="0" cy="-6" r="5" fill={c as string} transform={`rotate(${r})`} />
          ))}
          <circle r="4" fill="#f59e0b" />
        </g>
      ))}
    </g>
  );
}

/** Clips a reflection so it stays in the water. */
function InWater({ children }: { children: ReactNode }) {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <clipPath id={`water${id}`}>
          <rect x="0" y={WATER + 2} width={W} height={H - WATER} />
        </clipPath>
      </defs>
      <g clipPath={`url(#water${id})`}>{children}</g>
    </g>
  );
}

/** A word in big comic letters. */
function Word({ x, y, text, color, size = 30, move = "a-nod", delay = 0 }: { x: number; y: number; text: string; color: string; size?: number; move?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Move move={move} delay={delay}>
        <text x="0" y="0" textAnchor="middle" fontSize={size} fontWeight="800" fill={color} stroke="#fff" strokeWidth="6" paintOrder="stroke">
          {text}
        </text>
      </Move>
    </g>
  );
}

/** A little doghouse with a red roof. Stands on (0, 0). */
function Kennel() {
  return (
    <g>
      <Shadow w={70} />
      <rect x="-52" y="-74" width="104" height="74" rx="4" fill="#e9a15a" stroke={WOOD_LINE} strokeWidth="3" />
      {[-52 + 26, 0, 26].map((x) => (
        <path key={x} d={`M${x} -70 V-4`} stroke="#c98140" strokeWidth="3" />
      ))}
      <path d="M-66 -68 L0 -122 L66 -68 Z" fill="#d9483b" stroke="#8f2a20" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-46 -84 L0 -112 L46 -84" stroke="#f07a6a" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M-22 0 V-34 a22 22 0 0 1 44 0 V0 Z" fill="#4a2a10" stroke={WOOD_LINE} strokeWidth="3" />
      <g transform="translate(0 -96) scale(0.32)">
        <Bone />
      </g>
      {/* A food bowl */}
      <path d="M58 0 Q58 -12 72 -12 H92 Q106 -12 106 0 Z" fill="#3b82f6" stroke="#1e4fa8" strokeWidth="2.5" />
    </g>
  );
}

// ---------------- The scenes ----------------

const DX = 380;
const DS = 1.05;

/** 1. The happy dog trots home with a big bone in his mouth. */
function FoundBone() {
  return (
    <Art label="A happy brown dog trots along a path with a big white bone in his mouth. His little doghouse is far away.">
      <Land />
      <Place x={672} y={276} s={0.52}>
        <Kennel />
      </Place>
      <Tree x={80} y={300} s={1} delay={-0.4} />
      <Tree x={170} y={292} s={0.7} delay={-1.6} />
      {/* Dust puffs behind his feet */}
      <g fill="#f3e2b8" opacity="0.9">
        {[0, 0.5, 1].map((d) => (
          <g key={d} transform={`translate(${270 - d * 34} ${360})`}>
            <Move move="a-smoke" delay={d}>
              <circle r="9" />
            </Move>
          </g>
        ))}
      </g>
      <Place x={390} y={362} s={1.45}>
        <Shadow w={66} />
        <Move move="bone-trot">
          <Dog walk mouth="bone" eyes="happy" />
        </Move>
      </Place>
      {[
        [560, 170, 0],
        [600, 130, 0.9],
        [540, 110, 1.7],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Heart delay={d} />
        </g>
      ))}
      <g transform="translate(250 190)">
        <Butterfly color="#fbbf24" delay={-1} />
      </g>
    </Art>
  );
}

/** The dog on the bridge plus his picture in the water. */
function DogOnBridge(props: { dog: DogProps; reflect?: DogProps }) {
  return (
    <>
      <InWater>
        {/* The bridge posts show in the water too */}
        <g opacity="0.25">
          {[0.12, 0.38, 0.62, 0.88].map((f) => (
            <rect key={f} x={150 + 500 * f - 9} y={WATER} width="18" height="60" fill={WOOD_LINE} />
          ))}
        </g>
        <Reflection x={DX} y={WATER + 14} s={DS} squash={0.9}>
          <Dog {...(props.reflect ?? props.dog)} />
        </Reflection>
      </InWater>
      <Ripples
        spots={[
          [260, 300, 0],
          [520, 286, -1.2],
          [420, 372, -0.6],
          [330, 346, -2],
          [560, 350, -1.6],
        ]}
      />
      <Bridge from={150} to={650} y={DECK} foot={WATER + 20} />
      <Place x={DX} y={DECK + 2} s={DS}>
        <Dog {...props.dog} />
      </Place>
    </>
  );
}

/** 2. On the bridge he looks down. Another dog with a bone looks up! */
function SeesDog() {
  return (
    <Art label="The dog stands on a little wooden bridge and looks down. In the water he sees another dog with a bone.">
      <Stream />
      <Lily x={250} y={368} s={1.1} flower />
      <Lily x={560} y={390} s={0.8} />
      <DogOnBridge dog={{ mouth: "bone", tilt: 34, eyes: "open" }} />
      <Banks />
      {/* A question mark over his head */}
      <g transform="translate(590 96)">
        <Move move="a-nod">
          <text x="0" y="0" textAnchor="middle" fontSize="44" fontWeight="800" fill="#7c3aed" stroke="#fff" strokeWidth="6" paintOrder="stroke">
            ?
          </text>
        </Move>
      </g>
    </Art>
  );
}

/** 3. He leans over and barks. Woof! His bone starts to slip. */
function Barks() {
  return (
    <Art label="The dog leans over the bridge and barks woof. His bone slips out of his open mouth.">
      <Stream />
      <Lily x={250} y={368} s={1.1} flower />
      <Lily x={560} y={390} s={0.8} />
      <DogOnBridge dog={{ mouth: "bark", slip: true, tilt: 30, lean: 6, eyes: "open", wag: false }} />
      <Banks />
      {/* Bark lines */}
      <g stroke="#e0483e" strokeWidth="5" strokeLinecap="round" fill="none">
        {[
          "M538 96 l24 -14",
          "M546 120 l30 0",
          "M538 144 l24 14",
        ].map((d, i) => (
          <Move key={d} move="bone-pop" delay={i * 0.12}>
            <path d={d} />
          </Move>
        ))}
      </g>
      <Word x={655} y={182} text="Woof!" color="#e0483e" size={46} move="bone-pop" />
    </Art>
  );
}

/** 4. Splash! The bone sinks down, down, down. The dog is sad. The other dog has no bone now. */
function Splash() {
  const SX = 525;
  return (
    <Art label="Splash! The bone sinks down into the water with bubbles. The sad dog has no bone now, and neither does the dog in the water.">
      <Stream />
      <Lily x={250} y={368} s={1.1} flower />
      {/* The bone sinks, with bubbles */}
      <InWater>
        <g transform={`translate(${SX} 300)`}>
          <Move move="bone-sink">
            <g opacity="0.85" transform="rotate(-20)">
              <Bone />
            </g>
          </Move>
        </g>
        <g fill="#e6f6ff" stroke="#fff" strokeWidth="1.5">
          {[
            [-14, 0, 6],
            [10, -0.7, 4],
            [-2, -1.4, 7],
            [18, -2.1, 5],
          ].map(([x, d, r]) => (
            <g key={d} transform={`translate(${SX + x} 350)`}>
              <Move move="bone-bubble" delay={d}>
                <circle r={r} fillOpacity="0.6" />
              </Move>
            </g>
          ))}
        </g>
      </InWater>
      <DogOnBridge dog={{ mouth: "sad", tilt: 18, eyes: "sad", ears: "down", tear: true, wag: false }} />
      {/* Rings on the water where the bone fell */}
      <g stroke="#fff" strokeWidth="3" fill="none">
        {[0, -0.8].map((d) => (
          <g key={d} transform={`translate(${SX} ${WATER + 12})`}>
            <Move move="bone-ring" delay={d}>
              <ellipse rx="46" ry="9" />
            </Move>
          </g>
        ))}
      </g>
      {/* Splash drops */}
      <g fill="#bfe6ff" stroke="#3b8fd0" strokeWidth="2">
        {[
          [-34, 0, -24],
          [-14, -10, -8],
          [12, -12, 8],
          [34, 0, 24],
        ].map(([x, y, r]) => (
          <g key={x} transform={`translate(${SX + x} ${WATER + y}) rotate(${r})`}>
            <Move move="bone-splash" delay={x / 200}>
              <path d="M0 -10 Q8 4 0 8 Q-8 4 0 -10 Z" />
            </Move>
          </g>
        ))}
      </g>
      <Banks />
      <Word x={640} y={150} text="Splash!" color="#1e6fd0" size={44} move="bone-pop" />
    </Art>
  );
}

export const BONE_ART = {
  "bone-1": FoundBone,
  "bone-2": SeesDog,
  "bone-3": Barks,
  "bone-4": Splash,
};
