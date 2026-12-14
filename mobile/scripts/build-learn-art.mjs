/**
 * Turns the web drawings into plain SVG text for the native Learn & Play screens, and makes the
 * small sound effects. The web code in webapp/learn stays the only place a drawing is made.
 *
 *   node scripts/build-learn-art.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const MOBILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEARN = path.resolve(MOBILE, "../webapp/learn");
const OUT = path.join(MOBILE, "src/learn/generated");
const SFX = path.join(MOBILE, "assets/learn/sfx");
mkdirSync(OUT, { recursive: true });
mkdirSync(SFX, { recursive: true });

const need = createRequire(path.join(LEARN, "package.json"));
const { createServer } = await import(pathToFileURL(need.resolve("vite")).href);
const vite = await createServer({
  root: LEARN, configFile: false, logLevel: "error", appType: "custom",
  define: { __BUNDLED_CLIPS__: "{}", __APP_VERSION__: '""', __MOBILE__: "true" },
  optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false },
});
const { createElement } = need("react");
const { renderToStaticMarkup } = need("react-dom/server");
// react-native-svg on iOS ignores dominant-baseline, so centred letters are moved down by hand.
const draw = (el, prefix) => renderToStaticMarkup(el, { identifierPrefix: prefix }).replaceAll('dominant-baseline="central"', 'dy="0.35em"');

try {
  const load = (f) => vite.ssrLoadModule(f);
  const { PICS } = await load("/src/data/pics.ts");
  const { ITEMS } = await load("/src/art/registry.ts");
  const { Pic, picLabel } = await load("/src/art/Pic.tsx");

  const pics = {};
  for (const id of [...new Set([...Object.keys(PICS), ...Object.keys(ITEMS)])].sort()) {
    const html = draw(createElement(Pic, { id, size: "100%", decorative: true }), `p-${id}-`);
    const emoji = html.includes("<text") ? PICS[id]?.emoji : undefined;
    pics[id] = { label: picLabel(id), category: ITEMS[id]?.category, ...(emoji ? { emoji } : { svg: html }) };
  }
  // Activity list and icons.
  const { GAMES } = await load("/src/games/registry.ts");
  const { GameIcon, GroupIcon } = await load("/src/art/game-icons/index.tsx");
  const { UiIcon } = await load("/src/art/soft3d/UiIcon.tsx");
  const games = GAMES.map(({ id, title, instruction, group, order }) => ({ id, title, instruction, group, order }));
  const icons = {
    games: Object.fromEntries(GAMES.map((g) => [g.id, draw(createElement(GameIcon, { id: g.id, fallback: g.icon }), `g-${g.id}-`)])),
    groups: Object.fromEntries([...new Set(GAMES.map((g) => g.group))].map((id) => [id, draw(createElement(GroupIcon, { id }), `gr-${id}-`)])),
    ui: Object.fromEntries(["home", "back", "next", "gift", "lock", "replay", "wave", "heart", "heart-off", "thumb-up", "thumb-down"].map((n) => [n, draw(createElement(UiIcon, { name: n }), `u-${n}-`)])),
  };
  // Picture lists some puzzles pick from. The web reads them from the drawing files.
  const { moreWords } = await load("/src/data/picture-words.ts");
  const { itemsIn } = await load("/src/art/registry.ts");
  const countIds = [...itemsIn("fruit", "veg", "animal", "bug", "sea", "thing", "nature").map((i) => i.id), "dinosaur", "balloon", "duck", "ladybug", "butterfly", "strawberry", "car", "star"];
  writeFileSync(path.join(OUT, "lists.json"), JSON.stringify({ moreWords: moreWords(), countIds }));
  writeFileSync(path.join(OUT, "games.json"), JSON.stringify(games));
  writeFileSync(path.join(OUT, "icons.json"), JSON.stringify(icons));
  console.log(`${games.length} activities, icons ${(JSON.stringify(icons).length / 1024).toFixed(0)} KB`);
  writeFileSync(path.join(OUT, "pics.json"), JSON.stringify(pics));

  const kb = (x) => (Buffer.byteLength(JSON.stringify(x)) / 1024).toFixed(0);
  const emojiOnly = Object.values(pics).filter((p) => p.emoji).length;
  console.log(`${Object.keys(pics).length} pictures (${kb(pics)} KB, ${emojiOnly} emoji)`);
} finally {
  await vite.close();
}

// The same beeps the web makes with Web Audio (src/shared/sounds.ts), saved as small WAV files.
const RATE = 22050;
const WAVE = { sine: (p) => Math.sin(p), triangle: (p) => (2 / Math.PI) * Math.asin(Math.sin(p)), square: (p) => Math.sign(Math.sin(p)) };
const SOUNDS = {
  good: [[784, 0, 0.12, "triangle", 0.18], [1047, 0.1, 0.18, "triangle", 0.18]],
  oops: [[330, 0, 0.18, "sine", 0.12]],
  pop: [[880, 0, 0.06, "square", 0.05]],
  win: [523, 659, 784, 1047, 1319].map((f, i) => [f, i * 0.11, 0.22, "triangle", 0.18]),
};
for (const [name, tones] of Object.entries(SOUNDS)) {
  const len = Math.ceil(Math.max(...tones.map(([, s, d]) => s + d + 0.05)) * RATE);
  const mix = new Float64Array(len);
  for (const [freq, start, dur, type, vol] of tones)
    for (let i = 0; i < dur * RATE; i++) {
      const t = i / RATE;
      // Same shape as the web: up in 20 ms, then fade out.
      const gain = t < 0.02 ? 0.0001 * (vol / 0.0001) ** (t / 0.02) : vol * (0.0001 / vol) ** ((t - 0.02) / (dur - 0.02));
      mix[Math.floor(start * RATE) + i] += gain * WAVE[type](2 * Math.PI * freq * t);
    }
  const wav = Buffer.alloc(44 + len * 2);
  wav.write("RIFF", 0); wav.writeUInt32LE(36 + len * 2, 4); wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(RATE, 24); wav.writeUInt32LE(RATE * 2, 28); wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34);
  wav.write("data", 36); wav.writeUInt32LE(len * 2, 40);
  mix.forEach((v, i) => wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v * 2)) * 32767), 44 + i * 2));
  writeFileSync(path.join(SFX, `${name}.wav`), wav);
}
