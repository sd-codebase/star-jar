/**
 * "Smooth 3D" picture theme (chosen Dec 2026). Every picture in the app uses this kit.
 *
 * Rules:
 * - No outlines. Each shape is filled with a soft fade: light at the top, the main colour in the middle, dark at the bottom.
 * - Chunky, rounded, toy-like shapes. Simple: 2 to 7 parts.
 * - Our own drawings. Keep the meaning of a thing, never copy an emoji's look.
 * - Living things: two dark oval eyes (`Eyes`), and at most a tiny nose. No big smiles, no rosy cheeks, no emoji faces.
 * - Small flat details (eyes, stripes, windows) are plain colours on top.
 * - Box is 100 x 100. Keep the drawing in 6..90 across and 6..88 down. The app adds a soft ground shadow under it.
 */
import { useId, type ReactNode } from "react";

/** Each colour: [main, light top, dark bottom]. */
export const PAL = {
  red: ["#ff6b78", "#ff9ca4", "#e04656"],
  orange: ["#ffab5e", "#ffc995", "#ef8a35"],
  yellow: ["#ffd35c", "#ffe596", "#f5b82e"],
  green: ["#5cc98d", "#8fe0b2", "#3aa86e"],
  lime: ["#a3d977", "#c6ea9f", "#7fbf4d"],
  teal: ["#4cc9c4", "#86e0dc", "#2ea6a1"],
  blue: ["#6aa8ff", "#a3c9ff", "#4683e0"],
  navy: ["#4f6bd8", "#7f95ea", "#3a50b0"],
  purple: ["#a98bfa", "#c8b6fd", "#8463e8"],
  pink: ["#ff9ec4", "#ffc2da", "#f075a6"],
  brown: ["#b07a4f", "#cf9d73", "#8a5a33"],
  tan: ["#f3c99a", "#fbe0c0", "#dba574"],
  skin: ["#f5c29a", "#fcdcc0", "#df9f72"],
  grey: ["#c6cbd6", "#e2e6ee", "#a5abb8"],
  white: ["#f7f8fb", "#ffffff", "#dde2ec"],
  black: ["#4a4458", "#6b6580", "#2f2a3a"],
  glass: ["#e6f3ff", "#ffffff", "#c9e2fb"],
} as const;
export type Tone = keyof typeof PAL;
/** For flat details like eyes and mouths. */
export const INK = "#3a2e39";

function Fade({ id, c }: { id: string; c: Tone }) {
  const [main, light, dark] = PAL[c];
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0.25" y2="1">
      <stop offset="0" stopColor={light} />
      <stop offset=".55" stopColor={main} />
      <stop offset="1" stopColor={dark} />
    </linearGradient>
  );
}
function useFill(c: Tone): [ReactNode, string] {
  const id = "s3" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return [<defs key="d"><Fade id={id} c={c} /></defs>, `url(#${id})`];
}

/** Any shape from a path. `t` is an SVG transform, like "rotate(20 50 50)". */
export function Part({ d, c, t, o }: { d: string; c: Tone; t?: string; o?: number }) {
  const [defs, fill] = useFill(c);
  return (
    <g transform={t} opacity={o}>
      {defs}
      <path d={d} fill={fill} />
    </g>
  );
}
export function Circle({ cx, cy, r, c }: { cx: number; cy: number; r: number; c: Tone }) {
  const [defs, fill] = useFill(c);
  return (
    <g>
      {defs}
      <circle cx={cx} cy={cy} r={r} fill={fill} />
    </g>
  );
}
export function Oval({ cx, cy, rx, ry, c, t }: { cx: number; cy: number; rx: number; ry: number; c: Tone; t?: string }) {
  const [defs, fill] = useFill(c);
  return (
    <g transform={t}>
      {defs}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} />
    </g>
  );
}
export function Box({ x, y, w, h, r = 6, c, t }: { x: number; y: number; w: number; h: number; r?: number; c: Tone; t?: string }) {
  const [defs, fill] = useFill(c);
  return (
    <g transform={t}>
      {defs}
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
    </g>
  );
}
/** Two dark oval eyes. gap = distance between them. */
export function Eyes({ x, y, gap = 18, s = 1 }: { x: number; y: number; gap?: number; s?: number }) {
  return (
    <g fill={INK}>
      <ellipse cx={x - gap / 2} cy={y} rx={3.4 * s} ry={4.4 * s} />
      <ellipse cx={x + gap / 2} cy={y} rx={3.4 * s} ry={4.4 * s} />
    </g>
  );
}
/** A small soft white shine, for round shiny things (a ball, an apple). */
export function Shine({ x, y, r = 6 }: { x: number; y: number; r?: number }) {
  return <ellipse cx={x} cy={y} rx={r} ry={r * 0.6} fill="#fff" opacity="0.45" transform={`rotate(-30 ${x} ${y})`} />;
}
/** The soft shadow on the ground. The app adds it; drawings do not. */
export function Ground({ w = 30 }: { w?: number }) {
  return <ellipse cx="50" cy="95" rx={w} ry="4" fill="#000" opacity="0.08" />;
}
