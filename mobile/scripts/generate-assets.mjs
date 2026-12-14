// Renders the app icon, Android adaptive icon layers, splash image and store graphics
// from one vector drawing of the in-app star jar. Run: node scripts/generate-assets.mjs
import { Buffer } from "node:buffer";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { svgText } from "./svg-text.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const assets = join(root, "assets");
const store = join(root, "store-assets");
mkdirSync(store, { recursive: true });

// The Candy Pop colours of the app (src/lib/theme.ts).
const INK = "#3d1248";
const PINK = "#ffeaf4";
const MAGENTA = "#b8257f";
const VIOLET = "#6b3fd4";
const SUN = "#ffd23f";

/** 5-point star centred on (x, y). */
function starPath(x, y, r, rot = 0) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = ((i * 36 + rot - 90) * Math.PI) / 180;
    const rr = i % 2 ? r * 0.48 : r;
    pts.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
}

/** 4-point sparkle centred on (x, y). */
const sparkle = (x, y, r) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;

/*
 * The mark: a round jar of stars, with one big smiling star peeping out of the top.
 * Drawn in a 200 x 240 box.
 */
const JAR = "M52 92 H148 C150 108 178 118 178 162 C178 210 148 232 100 232 C52 232 22 210 22 162 C22 118 50 108 52 92 Z";

/** The mascot star: rounded, with a face. */
function friend(mono) {
  const line = mono ? "#fff" : INK;
  const face = mono
    ? ""
    : `<ellipse cx="83" cy="70" rx="6" ry="8" fill="${INK}"/><ellipse cx="117" cy="70" rx="6" ry="8" fill="${INK}"/>
       <circle cx="85" cy="67" r="2.2" fill="#fff"/><circle cx="119" cy="67" r="2.2" fill="#fff"/>
       <path d="M85 85 Q100 100 115 85" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
       <circle cx="70" cy="83" r="6" fill="#ff8ab8"/><circle cx="130" cy="83" r="6" fill="#ff8ab8"/>`;
  // Raised so the whole smile shows above the lid.
  return `<g transform="translate(0 -20)"><path d="${starPath(100, 72, 66)}" fill="${mono ? "none" : SUN}" stroke="${line}" stroke-width="9" stroke-linejoin="round"/>${face}</g>`;
}

function mark({ mono = false } = {}) {
  const line = mono ? "#fff" : INK;
  const small = [
    [66, 184, 22, -14, "#ffd23f"],
    [112, 196, 25, 10, "#ff8ab8"],
    [142, 160, 17, 24, "#7ad9ff"],
    [96, 148, 16, -8, "#9be58b"],
  ];
  const stars = small
    .map(([x, y, r, rot, c]) => `<path d="${starPath(x, y, r, rot)}" fill="${mono ? "#fff" : c}" stroke="${line}" stroke-width="4" stroke-linejoin="round"/>`)
    .join("");
  if (mono)
    return `${friend(true)}<path d="${JAR}" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round"/>${stars}
      <rect x="40" y="90" width="120" height="24" rx="12" fill="#fff"/>`;
  return `
    <ellipse cx="100" cy="236" rx="70" ry="8" fill="rgba(61,18,72,0.22)"/>
    ${friend(false)}
    <path d="${JAR}" fill="#ffffff"/>
    <path d="${JAR}" fill="#d9f4ff" opacity="0.55"/>
    ${stars}
    <path d="${JAR}" fill="none" stroke="${line}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M44 142 Q34 164 43 190" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
    <rect x="40" y="90" width="120" height="24" rx="12" fill="${VIOLET}" stroke="${line}" stroke-width="7"/>
    <path d="M54 99 H112" stroke="#b9a2ff" stroke-width="5" stroke-linecap="round"/>`;
}

/** The drawing's own box, used to centre it. */
const BOX = { x: 16, y: -18, w: 168, h: 262 };

const DEFS = `
  <defs>
    <linearGradient id="candy" x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="#ff7ac0"/><stop offset="1" stop-color="${MAGENTA}"/>
    </linearGradient>
  </defs>`;

/** Places the mark so its box is `height` px tall, centred on (cx, cy). */
function placed(cx, cy, height, opts) {
  const s = height / BOX.h;
  const tx = cx - (BOX.x + BOX.w / 2) * s;
  const ty = cy - (BOX.y + BOX.h / 2) * s;
  return `<g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${s.toFixed(4)})">${mark(opts)}</g>`;
}

/** Candy confetti: soft dots and sparkles towards the edges. */
function confetti(w, h, soft) {
  const dots = [[0.1, 0.16, 0.035], [0.9, 0.12, 0.022], [0.06, 0.62, 0.018], [0.93, 0.55, 0.032], [0.14, 0.88, 0.026], [0.86, 0.9, 0.018]];
  const u = Math.min(w, h);
  return (
    dots.map(([x, y, r]) => `<circle cx="${w * x}" cy="${h * y}" r="${u * r}" fill="${soft ? MAGENTA : "#fff"}" opacity="${soft ? 0.18 : 0.35}"/>`).join("") +
    `<path d="${sparkle(w * 0.2, h * 0.34, u * 0.04)}" fill="${soft ? "#ffb703" : "#fff"}"/><path d="${sparkle(soft ? w * 0.93 : w * 0.82, soft ? h * 0.72 : h * 0.3, u * 0.03)}" fill="${soft ? "#ffb703" : "#fff"}"/>`
  );
}

const background = (w, h) => `<rect width="${w}" height="${h}" fill="url(#candy)"/>${confetti(w, h)}`;

const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${DEFS}${body}</svg>`);

async function out(file, w, h, body, { opaque = false } = {}) {
  let img = sharp(svg(w, h, body));
  // App Store icons must have no alpha channel.
  if (opaque) img = img.flatten({ background: MAGENTA }).removeAlpha();
  await img.png().toFile(file);
  console.log("wrote", file.replace(root + "/", ""));
}

// iOS / generic app icon: full-bleed, square, opaque (the OS rounds the corners).
await out(join(assets, "icon.png"), 1024, 1024, background(1024, 1024) + placed(512, 524, 800), { opaque: true });

// Android adaptive icon: 108dp canvas, launchers mask to a shape inside the central 66dp,
// so the mark stays within ~61% of the canvas.
await out(join(assets, "android-icon-background.png"), 1024, 1024, background(1024, 1024), { opaque: true });
await out(join(assets, "android-icon-foreground.png"), 1024, 1024, placed(512, 520, 590));
await out(join(assets, "android-icon-monochrome.png"), 1024, 1024, placed(512, 520, 590, { mono: true }));

// Splash: the mark alone on transparent, shown on the pink splash background.
await out(join(assets, "splash-icon.png"), 1024, 1024, placed(512, 512, 960));

// In-app logo, tightly cropped to the drawing's proportions.
await out(join(assets, "logo.png"), 400, 580, placed(200, 290, 560));

// Play Store listing: 512×512 icon, 1024×500 feature graphic.
await out(join(store, "play-icon-512.png"), 512, 512, background(512, 512) + placed(256, 262, 400), { opaque: true });

await out(
  join(store, "feature-graphic-1024x500.png"),
  1024,
  500,
  `<rect width="1024" height="500" fill="${PINK}"/>${confetti(1024, 500, true)}` +
    placed(245, 250, 410) +
    svgText("Star Jar", { x: 458, y: 250, size: 112, fill: MAGENTA }) +
    svgText("Learn, Play, Reward", { x: 462, y: 338, size: 40, fill: INK }),
  { opaque: true },
);
