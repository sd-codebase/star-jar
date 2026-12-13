import { useId, type ReactNode } from "react";
import { Art, Butterfly, Heart, Land, Move, Place, Sun } from "./kit";
import "./croc.css";

// ---------------- Colours ----------------

const FUR = "#9a6235";
const FUR_DARK = "#7a4a24";
const FUR_LINE = "#4a2a10";
const FACE = "#f4cfa0";

const CROC = { body: "#4fa53a", dark: "#3a8a2c", line: "#245c1a", belly: "#cfe8a3" };
const WIFE = { body: "#8fd16a", dark: "#6fb84f", line: "#3f7f2a", belly: "#eef8d4" };

const BARK = "#8b5a2b";
const BARK_LINE = "#5a3312";

const RED = "#e23b4e";
const RED_LINE = "#9e1c2e";

const WATER_LINE = "#e8f7ff";

// ---------------- Fruit ----------------

/** A round red rose-apple with a leaf. Middle on (0, 0). */
export function Fruit({ r = 10 }: { r?: number }) {
  return (
    <g>
      <path d={`M0 ${-r} q2 -6 6 -8`} stroke={BARK_LINE} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d={`M2 ${-r - 4} q8 -8 14 -2 q-6 6 -14 2 z`} fill="#5cae45" stroke="#3f8a2c" strokeWidth="1.5" />
      <circle r={r} fill={RED} stroke={RED_LINE} strokeWidth="2" />
      <ellipse cx={-r * 0.35} cy={-r * 0.35} rx={r * 0.3} ry={r * 0.22} fill="#fff" opacity="0.6" />
    </g>
  );
}

// ---------------- The monkey ----------------

type MonkeyMood = "happy" | "eat" | "scared" | "laugh" | "idea";
type MonkeyArm = "down" | "eat" | "throw" | "wave" | "hold" | "belly";

/** A cheeky brown monkey sitting, facing right, bottom on (0, 0). About 120 tall. */
export function Monkey({ mood = "happy", arm = "down", sweat }: { mood?: MonkeyMood; arm?: MonkeyArm; sweat?: boolean }) {
  return (
    <g>
      {/* Long curly tail */}
      <g transform="translate(-18 -14)">
        <Move move="croc-mtail">
          <path d="M0 0 C-40 8 -70 -18 -62 -54 C-56 -80 -22 -80 -22 -58 C-22 -42 -40 -42 -40 -54" stroke={FUR_LINE} strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M0 0 C-40 8 -70 -18 -62 -54 C-56 -80 -22 -80 -22 -58 C-22 -42 -40 -42 -40 -54" stroke={FUR} strokeWidth="5" fill="none" strokeLinecap="round" />
        </Move>
      </g>
      {/* Back arm */}
      <path d="M-10 -58 q-20 14 -16 38" stroke={FUR_LINE} strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M-10 -58 q-20 14 -16 38" stroke={FUR_DARK} strokeWidth="7" fill="none" strokeLinecap="round" />
      <circle cx="-26" cy="-19" r="6" fill={FACE} stroke={FUR_LINE} strokeWidth="2" />
      {/* Back leg */}
      <ellipse cx="-6" cy="-12" rx="18" ry="12" fill={FUR_DARK} stroke={FUR_LINE} strokeWidth="2.5" />
      <ellipse cx="12" cy="-4" rx="12" ry="6" fill={FACE} stroke={FUR_LINE} strokeWidth="2" />
      {/* Body */}
      <ellipse cx="0" cy="-42" rx="26" ry="30" fill={FUR} stroke={FUR_LINE} strokeWidth="3" />
      <ellipse cx="8" cy="-38" rx="15" ry="20" fill={FACE} />
      {/* Front leg */}
      <ellipse cx="10" cy="-14" rx="20" ry="13" fill={FUR} stroke={FUR_LINE} strokeWidth="2.5" />
      <ellipse cx="30" cy="-5" rx="13" ry="6" fill={FACE} stroke={FUR_LINE} strokeWidth="2" />
      {/* Head */}
      <g transform="translate(8 -90)">
        <Move move="a-nod">
          <MonkeyHead mood={mood} sweat={sweat} />
        </Move>
      </g>
      {/* Front arm */}
      <MonkeyArmPart arm={arm} />
    </g>
  );
}

function MonkeyArmPart({ arm }: { arm: MonkeyArm }) {
  const paths: Record<MonkeyArm, [string, number, number]> = {
    down: ["M14 -58 q16 18 8 38", 22, -20],
    eat: ["M14 -58 q22 4 16 -18", 30, -76],
    throw: ["M14 -60 q24 -8 30 -38", 44, -98],
    wave: ["M16 -60 q30 -2 40 -40", 56, -100],
    hold: ["M14 -58 q26 4 30 26", 44, -30],
    belly: ["M14 -58 q18 10 4 26", 16, -32],
  };
  const [d, hx, hy] = paths[arm];
  return (
    <g>
      <path d={d} stroke={FUR_LINE} strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d={d} stroke={FUR} strokeWidth="7" fill="none" strokeLinecap="round" />
      {(arm === "eat" || arm === "throw") && (
        <g transform={`translate(${hx + 4} ${hy - 6})`}>
          <Fruit r={arm === "eat" ? 11 : 10} />
        </g>
      )}
      <circle cx={hx} cy={hy} r="6.5" fill={FACE} stroke={FUR_LINE} strokeWidth="2" />
    </g>
  );
}

function MonkeyHead({ mood, sweat }: { mood: MonkeyMood; sweat?: boolean }) {
  const eyeY = -5;
  return (
    <g>
      {/* Ears */}
      <circle cx="-26" cy="-2" r="12" fill={FUR} stroke={FUR_LINE} strokeWidth="2.5" />
      <circle cx="-26" cy="-2" r="6" fill={FACE} />
      <circle cx="30" cy="-6" r="10" fill={FUR} stroke={FUR_LINE} strokeWidth="2.5" />
      <circle cx="30" cy="-6" r="5" fill={FACE} />
      {/* Head and tuft */}
      <path d="M-8 -24 q4 -14 12 -6 q4 -12 12 -2" fill={FUR} stroke={FUR_LINE} strokeWidth="2.5" strokeLinejoin="round" />
      <circle r="27" fill={FUR} stroke={FUR_LINE} strokeWidth="3" />
      {/* Face */}
      <g fill={FACE}>
        <circle cx="0" cy="-5" r="11" />
        <circle cx="17" cy="-5" r="11" />
        <ellipse cx="9" cy="10" rx="18" ry="13" />
      </g>
      {/* Eyes */}
      {mood === "laugh" ? (
        <g stroke={FUR_LINE} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M-5 -3 q5 -7 10 0" />
          <path d="M12 -3 q5 -7 10 0" />
        </g>
      ) : mood === "scared" || mood === "idea" ? (
        <g>
          <ellipse cx="0" cy={eyeY} rx="6" ry="7" fill="#fff" stroke={FUR_LINE} strokeWidth="1.5" />
          <ellipse cx="17" cy={eyeY} rx="6" ry="7" fill="#fff" stroke={FUR_LINE} strokeWidth="1.5" />
          <circle cx={mood === "idea" ? 2 : 1} cy={mood === "idea" ? eyeY - 3 : eyeY} r="3" fill="#2b1d1a" />
          <circle cx={mood === "idea" ? 19 : 18} cy={mood === "idea" ? eyeY - 3 : eyeY} r="3" fill="#2b1d1a" />
        </g>
      ) : (
        <g>
          <Move move="a-blink">
            <ellipse cx="1" cy={eyeY} rx="3.6" ry="4.6" fill="#2b1d1a" />
            <ellipse cx="17" cy={eyeY} rx="3.6" ry="4.6" fill="#2b1d1a" />
          </Move>
          <circle cx="2.3" cy={eyeY - 2} r="1.4" fill="#fff" />
          <circle cx="18.3" cy={eyeY - 2} r="1.4" fill="#fff" />
        </g>
      )}
      {(mood === "scared" || mood === "idea") && (
        <path d="M-6 -16 l8 -3 M14 -19 l8 3" stroke={FUR_LINE} strokeWidth="2.5" strokeLinecap="round" />
      )}
      {/* Nose */}
      <circle cx="7" cy="5" r="1.6" fill={FUR_LINE} />
      <circle cx="12" cy="5" r="1.6" fill={FUR_LINE} />
      {/* Cheeks */}
      <circle cx="-6" cy="10" r="4.5" fill="#ff8a8a" opacity="0.5" />
      <circle cx="25" cy="9" r="4.5" fill="#ff8a8a" opacity="0.5" />
      {/* Mouth */}
      {mood === "happy" && <path d="M1 13 q8 8 16 0" stroke={FUR_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
      {mood === "eat" && <path d="M4 15 q5 3 10 0" stroke={FUR_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
      {mood === "laugh" && (
        <g>
          <path d="M-1 11 q10 18 20 0 z" fill="#6e2a2a" stroke={FUR_LINE} strokeWidth="2" strokeLinejoin="round" />
          <path d="M4 18 q5 -4 10 0 q-5 4 -10 0 z" fill="#ff8fa3" />
        </g>
      )}
      {mood === "scared" && <path d="M1 16 q4 -4 8 0 q4 4 8 0" stroke={FUR_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
      {mood === "idea" && <path d="M2 13 q8 6 16 -1" stroke={FUR_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" />}
      {sweat && (
        <g fill="#7cc8ff" stroke="#3b8fd9" strokeWidth="1.5">
          <Move move="a-drip">
            <path d="M-22 -24 q-7 11 0 15 q7 -4 0 -15 z" />
          </Move>
        </g>
      )}
    </g>
  );
}

// ---------------- The crocodiles ----------------

/** A short round crocodile leg with a wide foot. Top at y -32, foot on y 0. */
const LEG = "M-12 -32 Q-16 -16 -16 -10 Q-28 -8 -28 -2 Q-28 2 -20 2 H22 Q30 2 28 -4 Q24 -10 12 -10 Q12 -20 14 -32 Z";

type CrocMouth = "smile" | "talk" | "sly" | "sheepish";
type CrocLook = "fwd" | "up" | "back";

/**
 * A big friendly crocodile, facing right.
 * (0, 0) is the water line under his middle. With `legs`, it is where his feet touch the ground.
 * About 470 long (tail tip at x -260, snout at x 212).
 */
export function Croc({ wife, mouth = "smile", look = "fwd", legs, tilt = 0, sweat }: { wife?: boolean; mouth?: CrocMouth; look?: CrocLook; legs?: boolean; tilt?: number; sweat?: boolean }) {
  const c = wife ? WIFE : CROC;
  const lift = legs ? 22 : 0;
  const bumps: [number, number][] = [
    [-136, -38],
    [-108, -51],
    [-78, -58],
    [-46, -61],
    [-14, -61],
    [18, -59],
  ];
  return (
    <g>
      {legs && (
        <g fill={c.dark} stroke={c.line} strokeWidth="2.5" strokeLinejoin="round">
          <path d={LEG} transform="translate(-90 0)" />
          <path d={LEG} transform="translate(50 0)" />
        </g>
      )}
      <g transform={`translate(0 ${-lift})`}>
        {/* Tail */}
        <g transform="translate(-150 -14)">
          <Move move="croc-tail">
            <path d="M8 -22 Q-50 -30 -110 -4 Q-56 6 8 14 Z" fill={c.body} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
            <path d="M-20 -24 l6 -8 l6 7 M-46 -20 l5 -7 l5 6 M-70 -14 l4 -6 l4 5" stroke={c.line} strokeWidth="2" fill={c.dark} strokeLinejoin="round" />
          </Move>
        </g>
        {/* Body */}
        <path d="M-162 -10 C-150 -50 -90 -62 -40 -62 C10 -62 50 -58 76 -46 L78 -2 Q0 12 -162 -10 Z" fill={c.body} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
        {legs && <path d="M-150 -8 Q-40 8 76 -4 Q0 16 -150 -8 Z" fill={c.belly} />}
        {bumps.map(([x, y]) => (
          <ellipse key={x} cx={x} cy={y + 4} rx="10" ry="6" fill={c.dark} stroke={c.line} strokeWidth="1.5" />
        ))}
        <path d="M-120 -30 q50 -12 100 -14 M-100 -18 q50 -8 100 -10" stroke={c.dark} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7" />
        <ellipse cx="-70" cy="-50" rx="30" ry="6" fill="#fff" opacity="0.22" />
        {/* Head */}
        <g transform={`translate(62 -42) rotate(${tilt})`}>
          <CrocHead c={c} wife={wife} mouth={mouth} look={look} sweat={sweat} />
        </g>
      </g>
      {legs && (
        <g fill={c.body} stroke={c.line} strokeWidth="2.5" strokeLinejoin="round">
          <path d={LEG} transform="translate(-50 0)" />
          <path d={LEG} transform="translate(90 0)" />
          <path d="M-46 -1 v-6 M-37 -1 v-6 M94 -1 v-6 M103 -1 v-6" stroke={c.line} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

function CrocHead({ c, wife, mouth, look, sweat }: { c: typeof CROC; wife?: boolean; mouth: CrocMouth; look: CrocLook; sweat?: boolean }) {
  const open = mouth === "talk";
  const px = look === "back" ? -5 : look === "up" ? 2 : 4;
  const py = look === "up" ? -5 : look === "back" ? -1 : 1;
  const lid = mouth === "sly" || mouth === "sheepish";
  return (
    <g>
      {/* Far eye bump */}
      <circle cx="8" cy="-28" r="17" fill={c.dark} stroke={c.line} strokeWidth="2.5" />
      <circle cx="9" cy="-30" r="8" fill="#fff" />
      <circle cx={9 + px * 0.6} cy={-30 + py * 0.6} r="4.5" fill="#1f2a1a" />
      {/* Open mouth sits under the head */}
      {open && (
        <g>
          <path d="M20 24 Q90 30 150 12 Q130 58 50 52 Q26 48 20 24 Z" fill="#8a2b3c" stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
          <path d="M60 44 Q90 32 118 40 Q90 54 60 44 Z" fill="#ff8fa3" />
          <path d="M14 30 Q70 64 136 34 Q100 70 40 60 Q18 52 14 30 Z" fill={c.body} stroke={c.line} strokeWidth="3" strokeLinejoin="round" />
        </g>
      )}
      {/* Head and long rounded snout */}
      <path
        d={open ? "M-14 4 Q-6 -26 36 -28 Q80 -28 112 -18 Q152 -10 156 8 Q156 22 140 20 Q90 30 30 26 L-14 34 Z" : "M-14 4 Q-6 -26 36 -28 Q80 -28 112 -18 Q152 -10 156 12 Q156 32 132 34 Q70 44 -14 40 Z"}
        fill={c.body}
        stroke={c.line}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {!open && <path d="M0 34 Q70 42 132 32 Q90 46 0 42 Z" fill={c.belly} opacity="0.9" />}
      {/* Nostrils */}
      <ellipse cx="140" cy="-6" rx="9" ry="6" fill={c.dark} />
      <ellipse cx="137" cy="-8" rx="2.5" ry="1.8" fill={c.line} />
      <ellipse cx="146" cy="-6" rx="2.5" ry="1.8" fill={c.line} />
      {/* Bumps on the snout */}
      <circle cx="70" cy="-20" r="2.5" fill={c.dark} />
      <circle cx="90" cy="-16" r="2.5" fill={c.dark} />
      <circle cx="80" cy="-10" r="2.5" fill={c.dark} />
      {/* Mouth and soft round teeth */}
      {open ? (
        <g fill="#fff" stroke="#c9d6c2" strokeWidth="1">
          {[50, 72, 94, 116].map((x, i) => (
            <path key={x} d={`M${x} ${27 - i * 2} q4 8 8 0 z`} />
          ))}
        </g>
      ) : (
        <g>
          <path d="M26 16 q2 12 14 14 Q96 38 150 20" stroke={c.line} strokeWidth="3" fill="none" strokeLinecap="round" />
          <g fill="#fff" stroke="#c9d6c2" strokeWidth="1">
            {[60, 84, 108, 130].map((x, i) => (
              <path key={x} d={`M${x} ${33 - i * 2.5} q3.5 6 7 0 z`} />
            ))}
          </g>
          {mouth === "sly" && <path d="M26 16 q-6 -6 -4 -12" stroke={c.line} strokeWidth="3" fill="none" strokeLinecap="round" />}
        </g>
      )}
      {/* Cheek */}
      <ellipse cx="44" cy="10" rx="11" ry="6" fill="#ff8a8a" opacity={mouth === "sheepish" ? 0.7 : 0.4} />
      {/* Near eye bump */}
      <circle cx="34" cy="-32" r="22" fill={c.body} stroke={c.line} strokeWidth="3" />
      <ellipse cx="36" cy="-34" rx="13" ry="15" fill="#fff" stroke={c.line} strokeWidth="1.5" />
      <Move move="a-blink">
        <ellipse cx={36 + px} cy={-33 + py} rx="7" ry="8.5" fill="#1f2a1a" />
      </Move>
      <circle cx={38 + px} cy={-37 + py} r="2.6" fill="#fff" />
      {lid && <path d="M22 -36 Q36 -54 50 -36 Q36 -42 22 -36 Z" fill={c.body} stroke={c.line} strokeWidth="2.5" strokeLinejoin="round" />}
      {lid && <path d="M21 -38 Q36 -46 51 -38" fill="none" stroke={c.line} strokeWidth="2.5" />}
      {mouth === "sly" && <path d="M24 -56 q12 -10 26 -4" stroke={c.line} strokeWidth="3" fill="none" strokeLinecap="round" />}
      {wife && !lid && <path d="M26 -46 l-5 -7 M34 -49 l-1 -8 M42 -48 l3 -7" stroke={c.line} strokeWidth="2.2" strokeLinecap="round" />}
      {wife && mouth === "sly" && <path d="M24 -46 l-6 -5 M30 -48 l-3 -7" stroke={c.line} strokeWidth="2.2" strokeLinecap="round" />}
      {/* A pink flower behind her eye */}
      {wife && (
        <g transform="translate(4 -50)">
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="0" cy="-9" rx="6.5" ry="9" fill="#ff8fbf" stroke="#e0628d" strokeWidth="1.5" transform={`rotate(${r})`} />
          ))}
          <circle r="5" fill="#ffd23f" stroke="#e0a800" strokeWidth="1.2" />
        </g>
      )}
      {sweat && (
        <g fill="#b9e8ff" stroke="#3b8fd9" strokeWidth="1.5">
          <Move move="a-drip">
            <path d="M6 -58 q-7 11 0 15 q7 -4 0 -15 z" />
          </Move>
        </g>
      )}
    </g>
  );
}

// ---------------- The fruit tree ----------------

/** A tall leafy rose-apple tree that leans to the right. Base on (0, 0). Low branch at (180, -176), high branch at (170, -258). */
export function FruitTree({ delay = 0 }: { delay?: number }) {
  const fruit: [number, number][] = [
    [-30, -250],
    [20, -300],
    [80, -260],
    [130, -320],
    [170, -230],
    [210, -270],
    [250, -220],
    [40, -350],
    [-50, -310],
    [110, -210],
    [190, -330],
  ];
  return (
    <g>
      {/* Trunk */}
      <path d="M-30 0 Q-18 -110 18 -196 Q40 -250 48 -300 L76 -296 Q70 -240 46 -184 Q18 -110 30 0 Z" fill={BARK} stroke={BARK_LINE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-6 -40 q4 -40 14 -70 M12 -150 q10 -30 18 -50" stroke={BARK_LINE} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.6" />
      <path d="M-30 0 q-16 2 -26 8 M30 0 q16 2 26 8" stroke={BARK} strokeWidth="9" strokeLinecap="round" />
      {/* Low branch over the water */}
      <path d="M24 -164 Q120 -186 250 -172" stroke={BARK_LINE} strokeWidth="18" fill="none" strokeLinecap="round" />
      <path d="M24 -164 Q120 -186 250 -172" stroke={BARK} strokeWidth="13" fill="none" strokeLinecap="round" />
      {/* High branch */}
      <path d="M40 -236 Q110 -264 210 -254" stroke={BARK_LINE} strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M40 -236 Q110 -264 210 -254" stroke={BARK} strokeWidth="9" fill="none" strokeLinecap="round" />
      {/* Leaves */}
      <Move move="a-sway-slow" delay={delay}>
        <g>
          <circle cx="-50" cy="-270" r="58" fill="#3f8a2c" />
          <circle cx="250" cy="-260" r="54" fill="#3f8a2c" />
          <circle cx="10" cy="-330" r="66" fill="#4f9d3a" />
          <circle cx="130" cy="-345" r="70" fill="#4f9d3a" />
          <circle cx="200" cy="-300" r="56" fill="#5cae45" />
          <circle cx="70" cy="-300" r="60" fill="#5cae45" />
          <circle cx="-20" cy="-262" r="40" fill="#5cae45" />
          <circle cx="110" cy="-280" r="42" fill="#6cc04f" />
          <circle cx="40" cy="-360" r="40" fill="#6cc04f" />
          <circle cx="170" cy="-370" r="38" fill="#6cc04f" />
          <circle cx="20" cy="-380" r="16" fill="#fff" opacity="0.16" />
          <circle cx="150" cy="-390" r="14" fill="#fff" opacity="0.16" />
          {fruit.map(([x, y]) => (
            <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
              <circle r="9" fill={RED} stroke={RED_LINE} strokeWidth="1.8" />
              <circle cx="-3" cy="-3" r="2.5" fill="#fff" opacity="0.6" />
            </g>
          ))}
        </g>
      </Move>
      {/* Fruit hanging from the low branch */}
      {[
        [90, -168],
        [150, -174],
        [220, -168],
      ].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} ${y} v12`} stroke={BARK_LINE} strokeWidth="2" />
          <g transform={`translate(${x} ${y + 20})`}>
            <circle r="9" fill={RED} stroke={RED_LINE} strokeWidth="1.8" />
            <circle cx="-3" cy="-3" r="2.5" fill="#fff" opacity="0.6" />
          </g>
        </g>
      ))}
      {/* Leaf tufts on the branch ends */}
      <ellipse cx="256" cy="-178" rx="22" ry="12" fill="#5cae45" stroke="#3f8a2c" strokeWidth="2" />
      <ellipse cx="214" cy="-260" rx="18" ry="10" fill="#5cae45" stroke="#3f8a2c" strokeWidth="2" />
    </g>
  );
}

// ---------------- Water and land ----------------

/** A river from `top` down to the bottom of the picture, with moving ripples. */
function River({ top = 250, deep }: { top?: number; deep?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const t = top;
  const ys = [0.25, 0.45, 0.62, 0.8, 0.92].map((f) => t + (400 - t) * f);
  const ripples: [number, number, number][] = [
    [90, ys[0], 0],
    [300, ys[1], -1],
    [500, ys[0], -2],
    [700, ys[2], -0.5],
    [180, ys[3], -1.5],
    [420, ys[4], -2.5],
    [620, ys[3], -0.8],
    [760, ys[4], -1.8],
  ];
  return (
    <g>
      <defs>
        <linearGradient id={`water${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ad6fb" />
          <stop offset="1" stopColor={deep ? "#2a6fbf" : "#3b8fd9"} />
        </linearGradient>
      </defs>
      <path d={`M0 ${t} Q100 ${t - 8} 200 ${t} T400 ${t} T600 ${t} T800 ${t} V400 H0 Z`} fill={`url(#water${id})`} />
      <path d={`M0 ${t} Q100 ${t - 8} 200 ${t} T400 ${t} T600 ${t} T800 ${t}`} stroke="#c6eeff" strokeWidth="6" fill="none" />
      {ripples.map(([x, y, d], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <Move move="croc-ripple" delay={d}>
            <path d="M-30 0 q10 -7 20 0 q10 7 20 0 q10 -7 20 0" stroke={WATER_LINE} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />
          </Move>
        </g>
      ))}
    </g>
  );
}

/** The water line in front of something that swims. Middle on (0, 0). */
function WaterLine({ w = 200 }: { w?: number }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const n = Math.round(w / 40);
  const start = -n * 20;
  const wave = Array.from({ length: n }, () => "q10 -8 20 0 q10 8 20 0").join(" ");
  return (
    <g>
      <defs>
        <linearGradient id={`wl${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#62b3ea" stopOpacity="0.9" />
          <stop offset="0.6" stopColor="#5aaae6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#5aaae6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M${start} 0 ${wave} Q${-start + 16} 18 ${-start - 30} 34 H${start + 30} Q${start - 16} 18 ${start} 0 Z`} fill={`url(#wl${id})`} />
      <Move move="croc-ripple">
        <path d={`M${start} 0 ${wave}`} stroke={WATER_LINE} strokeWidth="4" fill="none" strokeLinecap="round" />
      </Move>
    </g>
  );
}

/** A grassy bank on the left where the fruit tree grows. */
function Bank({ right = 250 }: { right?: number }) {
  return (
    <g>
      <path d={`M0 250 Q${right - 70} 240 ${right} 280 Q${right + 30} 330 ${right - 10} 400 H0 Z`} fill="#a0744a" />
      <path d={`M0 242 Q${right - 80} 232 ${right - 10} 272 Q${right + 16} 320 ${right - 26} 400 H0 Z`} fill="#7cc25a" />
      <path d={`M0 242 Q${right - 80} 232 ${right - 10} 272`} stroke="#5fae45" strokeWidth="4" fill="none" />
    </g>
  );
}

/** A reed with a brown top. Base on (0, 0). */
function Reed({ h = 80, lean = 0, delay = 0 }: { h?: number; lean?: number; delay?: number }) {
  return (
    <Move move="a-sway-slow" delay={delay}>
      <path d={`M0 0 Q${lean / 2} ${-h / 2} ${lean} ${-h}`} stroke="#4f9d3a" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x={lean - 5} y={-h - 24} width="10" height="26" rx="5" fill="#8b5a2b" stroke="#5a3312" strokeWidth="2" />
      <path d={`M0 -8 q${14 + lean / 3} -20 ${12 + lean / 2} ${-h * 0.55}`} stroke="#5fae45" strokeWidth="4" fill="none" strokeLinecap="round" />
    </Move>
  );
}

function Reeds({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <Place x={x} y={y} s={s}>
      <g transform="translate(-12 4)">
        <Reed h={64} lean={-8} delay={delay - 1} />
      </g>
      <Reed h={86} lean={4} delay={delay} />
      <g transform="translate(14 6)">
        <Reed h={56} lean={12} delay={delay - 2} />
      </g>
    </Place>
  );
}

function LilyPad() {
  return (
    <g>
      <path d="M0 0 m-30 0 a30 10 0 1 0 60 0 a30 10 0 1 0 -60 0 Z" fill="#4f9d3a" stroke="#2f6e22" strokeWidth="2.5" />
      <path d="M0 0 L26 -4 L22 6 Z" fill="#4fa0e0" />
    </g>
  );
}

/** Drops of water that jump up. Middle on (0, 0). */
function Splash({ delay = 0 }: { delay?: number }) {
  const drops: [number, number, number][] = [
    [-26, -10, 0],
    [-10, -24, 0.25],
    [8, -20, 0.5],
    [24, -8, 0.15],
  ];
  return (
    <g fill="#c6eeff" stroke="#5aaee8" strokeWidth="1.5">
      {drops.map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Move move="croc-splash" delay={delay + d}>
            <path d="M0 -10 q-7 10 0 14 q7 -4 0 -14 z" />
          </Move>
        </g>
      ))}
    </g>
  );
}

/** The crocodiles' home: a mud mound with a dark doorway. Base on (0, 0). */
function MudHome() {
  return (
    <g>
      <path d="M-150 0 Q-140 -100 -40 -116 Q60 -124 120 -70 Q150 -40 156 0 Z" fill="#9a6a3e" stroke="#6b4423" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-120 -40 q30 -20 60 -10 M30 -90 q30 0 50 20 M-80 -86 q20 -10 40 -6" stroke="#7d5330" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M-44 0 Q-46 -66 6 -70 Q56 -66 54 0 Z" fill="#3b2413" stroke="#6b4423" strokeWidth="3" />
      <ellipse cx="-90" cy="-60" rx="18" ry="8" fill="#fff" opacity="0.15" />
      {/* Grass on top */}
      <path d="M-70 -110 l-4 -16 l8 12 l2 -16 l6 14 l6 -12 l-2 16" stroke="#5fae45" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 -104 l2 -14 l6 12 l6 -12 l0 14" stroke="#5fae45" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

// ---------------- Bubbles and signs ----------------

/** A thought bubble. Middle on (0, 0). The little puffs go down to the left. */
function ThoughtBubble({ children }: { children: ReactNode }) {
  return (
    <g>
      <circle cx="-62" cy="66" r="7" fill="#fff" stroke="#9aa5b8" strokeWidth="2.5" />
      <circle cx="-44" cy="48" r="11" fill="#fff" stroke="#9aa5b8" strokeWidth="2.5" />
      <g fill="#fff" stroke="#9aa5b8" strokeWidth="2.5">
        <circle cx="-44" cy="0" r="30" />
        <circle cx="0" cy="-20" r="36" />
        <circle cx="46" cy="-2" r="32" />
        <circle cx="10" cy="22" r="30" />
      </g>
      <g fill="#fff">
        <circle cx="-44" cy="0" r="27" />
        <circle cx="0" cy="-20" r="33" />
        <circle cx="46" cy="-2" r="29" />
        <circle cx="10" cy="22" r="27" />
        <ellipse cx="0" cy="0" rx="50" ry="30" />
      </g>
      {children}
    </g>
  );
}

/** A big red heart. Middle on (0, 0). */
function BigHeart({ s = 1 }: { s?: number }) {
  return (
    <g transform={`scale(${s})`}>
      <path d="M0 16 C-36 -8 -22 -36 0 -18 C22 -36 36 -8 0 16 Z" fill="#ff5d8f" stroke="#d63a6c" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="-12" cy="-12" rx="5" ry="3" fill="#fff" opacity="0.6" transform="rotate(-30 -12 -12)" />
    </g>
  );
}

/** A speech bubble with a tail on the bottom left. Middle on (0, 0). */
function SpeechBubble({ children }: { children: ReactNode }) {
  return (
    <g>
      <path d="M-30 26 L-64 62 L-6 30 Z" fill="#fff" stroke="#3a2e39" strokeWidth="3" strokeLinejoin="round" />
      <ellipse rx="80" ry="40" fill="#fff" stroke="#3a2e39" strokeWidth="3" />
      <path d="M-34 28 L-56 54 L-8 31" fill="#fff" />
      {children}
    </g>
  );
}

/** A glowing light bulb: a good idea! Middle on (0, 0). */
function Bulb() {
  return (
    <g>
      <Move move="croc-glow">
        <circle r="40" fill="#fff6b0" opacity="0.6" />
        <g stroke="#ffc94a" strokeWidth="5" strokeLinecap="round">
          {[-90, -45, 0, 180, 225].map((r) => (
            <path key={r} d="M34 0 h14" transform={`rotate(${r})`} />
          ))}
        </g>
      </Move>
      <path d="M-18 -2 a20 20 0 1 1 36 0 q-6 8 -8 18 h-20 q-2 -10 -8 -18 z" fill="#ffe14d" stroke="#e0a800" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-6 6 q6 -10 12 0" stroke="#e0a800" strokeWidth="2.5" fill="none" />
      <ellipse cx="-7" cy="-10" rx="5" ry="7" fill="#fff" opacity="0.7" />
      <rect x="-11" y="16" width="22" height="7" rx="2" fill="#a7b0bf" stroke="#6b7385" strokeWidth="2" />
      <rect x="-9" y="23" width="18" height="6" rx="2" fill="#a7b0bf" stroke="#6b7385" strokeWidth="2" />
    </g>
  );
}

/** Far hills seen across wide water. */
function FarShore() {
  return (
    <g>
      <path d="M0 214 Q120 186 240 206 T480 200 T800 204 V230 H0 Z" fill="#b6deb0" />
      <path d="M0 222 Q160 206 320 218 T640 214 T800 218 V232 H0 Z" fill="#9fd08f" />
    </g>
  );
}

// ---------------- The scenes ----------------

/** 1. The monkey in the tall tree eats sweet red fruit, by the river. */
function TreeHome() {
  return (
    <Art label="A cheeky brown monkey sits in a tall tree by the river and eats sweet red fruit">
      <Land sun={false} />
      <Sun x={500} y={76} />
      <River top={252} />
      <Bank right={290} />
      <Place x={620} y={330}>
        <Move move="croc-bob">
          <LilyPad />
        </Move>
      </Place>
      <Place x={500} y={372}>
        <Move move="croc-bob" delay={-1.2}>
          <LilyPad />
        </Move>
      </Place>
      <Reeds x={740} y={300} />
      <Place x={100} y={360}>
        <FruitTree />
        {/* The monkey on the low branch */}
        <g transform="translate(150 -178) scale(1.15)">
          <Move move="a-breathe">
            <Monkey mood="eat" arm="eat" />
          </Move>
        </g>
      </Place>
      <Reeds x={290} y={360} s={0.9} delay={-0.6} />
      {/* A fruit drops: plop! */}
      <g transform="translate(430 300)">
        <Move move="a-drop">
          <Fruit />
        </Move>
      </g>
      <g transform="translate(560 150)">
        <Butterfly color="#ffb44a" />
      </g>
    </Art>
  );
}

/** 2. The crocodile swims up. The kind monkey throws him fruit. They become friends. */
function Friends() {
  return (
    <Art label="A big green crocodile in the river looks up and the monkey throws him red fruit. A heart floats between them">
      <Land sun={false} />
      <River top={252} />
      <Bank right={260} />
      <Reeds x={760} y={290} s={0.9} />
      <Place x={90} y={360}>
        <FruitTree delay={-1} />
        <g transform="translate(150 -178) scale(1.15)">
          <Monkey mood="happy" arm="throw" />
        </g>
      </Place>
      {/* The fruit flies down to the crocodile */}
      <g transform="translate(296 66)">
        <Move move="croc-toss">
          <Fruit />
        </Move>
      </g>
      {/* The crocodile looks up from the water */}
      <Place x={560} y={318} s={0.8} flip>
        <Move move="croc-bob">
          <Croc mouth="talk" look="up" tilt={-10} />
          <WaterLine w={520} />
        </Move>
      </Place>
      <g transform="translate(400 210)">
        <Heart />
      </g>
      <g transform="translate(460 160)">
        <BigHeart s={1.1} />
      </g>
      <Place x={720} y={372}>
        <Move move="croc-bob" delay={-0.6}>
          <LilyPad />
        </Move>
      </Place>
    </Art>
  );
}

/** 3. At home, the crocodile gives fruit to his wife. She has a sly idea. */
function WifeIdea() {
  return (
    <Art label="At their mud home, the crocodile gives red fruit to his wife. She has a sly look and thinks of the monkey's heart">
      <Land sun={false} />
      <River top={236} />
      {/* The muddy bank */}
      <path d="M0 300 Q200 270 420 282 T800 270 V400 H0 Z" fill="#8a5d34" />
      <path d="M0 308 Q200 282 420 292 T800 280 V400 H0 Z" fill="#b38150" />
      <path d="M60 360 q30 -6 60 0 M520 380 q40 -8 80 0 M300 330 q20 -4 40 0" stroke="#8a5d34" strokeWidth="4" fill="none" strokeLinecap="round" />
      <Place x={130} y={296}>
        <MudHome />
      </Place>
      <Reeds x={300} y={296} s={0.8} delay={-1} />
      <Reeds x={780} y={300} s={0.9} />
      {/* Husband on the left, wife on the right */}
      <Place x={240} y={368} s={0.66}>
        <Move move="a-breathe">
          <Croc mouth="smile" legs />
        </Move>
      </Place>
      <Place x={640} y={372} s={0.66} flip>
        <Move move="a-breathe" delay={-1}>
          <Croc wife mouth="sly" look="fwd" legs />
        </Move>
      </Place>
      {/* The fruit on a big leaf between them */}
      <g transform="translate(448 360)">
        <path d="M-56 0 Q0 -22 56 0 Q0 22 -56 0 Z" fill="#5cae45" stroke="#3f8a2c" strokeWidth="2.5" />
        <path d="M-48 0 H48" stroke="#3f8a2c" strokeWidth="2" />
        <g transform="translate(-20 -10)">
          <Fruit />
        </g>
        <g transform="translate(4 -12)">
          <Fruit />
        </g>
        <g transform="translate(-8 -28)">
          <Fruit />
        </g>
        <g transform="translate(26 -8)">
          <Fruit />
        </g>
      </g>
      {/* Her thought: the monkey and a heart */}
      <g transform="translate(646 140)">
        <Move move="croc-think">
          <ThoughtBubble>
            <g transform="translate(-22 18) scale(0.62)">
              <g transform="translate(0 -90)">
                <MonkeyHead mood="happy" />
              </g>
            </g>
            <g transform="translate(30 -8)">
              <BigHeart s={0.9} />
            </g>
          </ThoughtBubble>
        </Move>
      </g>
    </Art>
  );
}

/** 4. The monkey rides on the crocodile's back across the deep river. */
function Ride() {
  return (
    <Art label="The monkey rides on the crocodile's back across the deep river">
      <Land sun={false} />
      <Sun x={480} y={74} />
      <FarShore />
      <River top={226} deep />
      <g transform="translate(90 232) scale(0.3)">
        <FruitTree />
      </g>
      <g transform="translate(720 234) scale(0.35)">
        <MudHome />
      </g>
      {/* The wake behind */}
      <g stroke={WATER_LINE} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8">
        <path d="M150 300 q-40 -6 -80 -20" />
        <path d="M150 314 q-50 6 -100 22" />
      </g>
      <Place x={420} y={318} s={0.82}>
        <Move move="croc-swim">
          <Croc mouth="smile" />
          <g transform="translate(-30 -60) scale(1.15)">
            <Monkey mood="happy" arm="hold" />
          </g>
          <WaterLine w={560} />
        </Move>
      </Place>
      {/* Waves in front */}
      {[
        [120, 372, 0],
        [380, 388, -1.2],
        [660, 368, -2.2],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Move move="croc-wave" delay={d}>
            <path d="M-70 10 Q-40 -18 -10 0 Q10 10 20 -2 Q40 -20 70 10" stroke={WATER_LINE} strokeWidth="4" fill="none" strokeLinecap="round" />
          </Move>
        </g>
      ))}
      <g transform="translate(200 312)">
        <Splash />
      </g>
    </Art>
  );
}

/** 5. In the middle of the river, the crocodile tells. The scared monkey has an idea. */
function Idea() {
  return (
    <Art label="In the middle of the river the crocodile turns his head to talk. The monkey is scared, then has a bright idea">
      <Land sun={false} />
      <FarShore />
      <River top={226} deep />
      <Place x={360} y={322} s={0.82}>
        <Move move="croc-bob">
          <Croc mouth="talk" look="back" tilt={-12} />
          <g transform="translate(-40 -60) scale(1.15)">
            <Move move="croc-shake">
              <Monkey mood="idea" arm="hold" sweat />
            </Move>
          </g>
          <WaterLine w={560} />
        </Move>
      </Place>
      {/* The idea */}
      <g transform="translate(352 108)">
        <Bulb />
      </g>
      {/* "Your heart!" */}
      <g transform="translate(620 112)">
        <SpeechBubble>
          <g transform="translate(0 4)">
            <BigHeart s={1.1} />
          </g>
          <text x="-44" y="12" textAnchor="middle" fontSize="34" fontWeight="900" fill="#e0453a">
            ?
          </text>
        </SpeechBubble>
      </g>
      {[
        [110, 380, 0],
        [690, 372, -1.6],
      ].map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Move move="croc-wave" delay={d}>
            <path d="M-70 10 Q-40 -18 -10 0 Q10 10 20 -2 Q40 -20 70 10" stroke={WATER_LINE} strokeWidth="4" fill="none" strokeLinecap="round" />
          </Move>
        </g>
      ))}
    </Art>
  );
}

/** 6. The monkey is safe high in the tree and laughs. The crocodile swims away. */
function Safe() {
  return (
    <Art label="The monkey is safe high in his tree and laughs. The crocodile swims away, a little silly, with a splash">
      <Land sun={false} />
      <Sun x={500} y={76} />
      <River top={252} />
      <Bank right={260} />
      <Reeds x={760} y={292} s={0.9} delay={-0.4} />
      <Place x={90} y={382} s={0.9}>
        <FruitTree delay={-0.5} />
        <g transform="translate(150 -256) scale(0.95)">
          <Move move="a-hop">
            <Monkey mood="laugh" arm="belly" />
          </Move>
        </g>
      </Place>
      {/* Ha ha! */}
      <g transform="translate(350 112)">
        <Move move="a-hop" delay={-0.3}>
          <text x="0" y="0" textAnchor="middle" fontSize="34" fontWeight="900" fill="#e0453a" stroke="#fff" strokeWidth="2" paintOrder="stroke">
            Ha ha!
          </text>
        </Move>
      </g>
      {/* The crocodile swims away */}
      <g transform="translate(540 330)">
        <Move move="croc-away">
          <g transform="scale(0.68)">
            <Croc mouth="sheepish" look="back" sweat />
            <WaterLine w={520} />
          </g>
          <g transform="translate(-178 -6)">
            <Splash />
          </g>
          <g transform="translate(-160 0)">
            <Move move="croc-ripple">
              <path d="M-40 4 q-20 -4 -40 -14 M-40 12 q-24 6 -46 18" stroke={WATER_LINE} strokeWidth="4" fill="none" strokeLinecap="round" />
            </Move>
          </g>
        </Move>
      </g>
      <Place x={420} y={372}>
        <Move move="croc-bob" delay={-0.7}>
          <LilyPad />
        </Move>
      </Place>
    </Art>
  );
}

export const CROC_ART = {
  "croc-1": TreeHome,
  "croc-2": Friends,
  "croc-3": WifeIdea,
  "croc-4": Ride,
  "croc-5": Idea,
  "croc-6": Safe,
};
