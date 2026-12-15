// Frames raw device captures into store screenshots with a caption on a candy background.
// Run: node scripts/frame-screenshots.mjs <raw dir> <phone|tab7|tab10|ios> [--top N] [--bottom N]
// --top / --bottom cut the status and navigation bars (raw pixels). Files are matched by name (see SHOTS).
import { Buffer } from "node:buffer";
import { existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { svgText } from "./svg-text.mjs";

const [raw, device, ...flags] = process.argv.slice(2);
// Canvas and output folder per store slot.
const DEVICES = {
  phone: { W: 1080, H: 1920, dir: "screenshots" },
  tab7: { W: 1200, H: 1920, dir: "screenshots-tab7" },
  tab10: { W: 1600, H: 2560, dir: "screenshots-tab10" },
  ios: { W: 1206, H: 2622, dir: "screenshots-ios" },
};
if (!raw || !DEVICES[device]) throw new Error("usage: node scripts/frame-screenshots.mjs <raw dir> <phone|tab7|tab10|ios> [--top N] [--bottom N]");
const flag = (name) => Number(flags[flags.indexOf(name) + 1] ?? 0) * Number(flags.includes(name));
const { W, H, dir } = DEVICES[device];
const out = join(dirname(fileURLToPath(import.meta.url)), "..", "store-assets", dir);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const K = W / 1080;
const INK = "#3d1248";
const CAPTION = Math.round(80 * K);
const HEAD = Math.round(CAPTION * 3.3);
const BOTTOM = Math.round(64 * K);
const RADIUS = Math.round(44 * K);
const IOS = device === "ios";
const PHONE = device === "phone";
// Phone shots sit in a drawn handset and keep their status bar. The iPhone capture already has the
// Dynamic Island; an Android capture has no camera hole, so one is drawn over it.
const BORDER = Math.round((IOS ? 26 : PHONE ? 18 : 10) * K);
const corner = (w) => (IOS ? Math.round(w * 0.14) : PHONE ? Math.round(w * 0.11) : RADIUS);

// [raw file, caption]; Google Play takes eight per device.
const SHOTS = [
  ["1-jar.png", "Good habits\nfill the jar"],
  ["7-learn.png", "Over 100\nlearning activities"],
  ["8-play.png", "Play and learn\nlevel by level"],
  ["9-stories.png", "A library of\nstories"],
  ["9b-story.png", "Stories that\nread aloud"],
  ["5-milestones.png", "Stars lead to\nreal rewards"],
  ["4-home.png", "Every child gets\ntheir own jar"],
  ["6-log.png", "Parents stay\nin control"],
];

const frame = (text, left, top, w, h) => {
  const lines = text.split("\n").length;
  const block = CAPTION * (0.72 + (lines - 1) * 1.15);
  const caption = svgText(text, { x: W / 2, y: (top - block) / 2 + CAPTION * 0.72, size: CAPTION, fill: "#b8257f", center: true });
  const dots = [[0.07, 0.04, 34], [0.93, 0.09, 24], [0.04, 0.3, 16], [0.96, 0.46, 30], [0.03, 0.72, 26], [0.95, 0.83, 18]]
    .map(([x, y, r]) => `<circle cx="${x * W}" cy="${y * H}" r="${r * K}" fill="#f4c4df"/>`)
    .join("");
  const radius = corner(w);
  const button = (x, y, len) => `<rect x="${x}" y="${top + h * y}" width="${12 * K}" height="${h * len}" rx="${5 * K}" fill="#4a4a50"/>`;
  const rect = (stroke) => `<rect x="${left - BORDER}" y="${top - BORDER}" width="${w + 2 * BORDER}" height="${h + 2 * BORDER}" rx="${radius + BORDER}" fill="${stroke ? "#1c1c1f" : "#fff"}" ${stroke ? `stroke="${stroke}" stroke-width="${5 * K}"` : ""} filter="url(#shadow)"/>`;
  const right = left + w + BORDER - 5 * K;
  // iPhone: buttons on both sides. Android: power above the volume rocker, both on the right.
  const body = IOS
    ? `${button(left - BORDER - 7 * K, 0.17, 0.035)}${button(left - BORDER - 7 * K, 0.235, 0.07)}${button(left - BORDER - 7 * K, 0.32, 0.07)}${button(right, 0.26, 0.11)}${rect("#6e6e76")}`
    : PHONE
      ? `${button(right, 0.2, 0.065)}${button(right, 0.29, 0.13)}${rect("#8b8d94")}`
      : rect();
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="${Math.round(18 * K)}" stdDeviation="${Math.round(22 * K)}" flood-color="${INK}" flood-opacity="0.25"/></filter></defs>
  <rect width="${W}" height="${H}" fill="#ffd9ec"/>
  ${dots}
  ${caption}
  ${body}
</svg>`);
};

let n = 0;
for (const [file, text] of SHOTS) {
  const path = join(raw, file);
  if (!existsSync(path)) continue;
  const meta = await sharp(path).metadata();
  const cut = { left: 0, top: flag("--top"), width: meta.width, height: meta.height - flag("--top") - flag("--bottom") };
  const scale = Math.min((W * (IOS ? 0.82 : 0.86)) / cut.width, (H - HEAD - BOTTOM) / cut.height);
  const w = Math.round(cut.width * scale);
  const h = Math.round(cut.height * scale);
  const left = Math.round((W - w) / 2);
  const top = H - h - BOTTOM;
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${corner(w)}" fill="#fff"/></svg>`);
  const layers = [{ input: mask, blend: "dest-in" }];
  if (PHONE) {
    // The camera hole, centred in the status bar.
    const r = Math.round(w * 0.022);
    layers.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><circle cx="${w / 2}" cy="${w * 0.042}" r="${r}" fill="#0b0b0d"/><circle cx="${w / 2}" cy="${w * 0.042}" r="${r * 0.42}" fill="#23263a"/></svg>`) });
  }
  const shot = await sharp(path).extract(cut).resize(w, h).composite(layers).png().toBuffer();
  const name = `${String(++n).padStart(2, "0")}-${file.replace(/^\d+b?-/, "")}`;
  await sharp(frame(text, left, top, w, h))
    .composite([{ input: shot, left, top }])
    .flatten({ background: "#ffd9ec" })
    .removeAlpha()
    .png()
    .toFile(join(out, name));
  console.log("wrote", `store-assets/${dir}/${name}`);
}
