/**
 * Fails if a colour emoji is written into screen code: the app draws its own pictures (src/art).
 *
 *   node scripts/check-no-emoji.mjs
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
// Emojis that are data keys (saved in the family, or a child's face), turned into drawings on screen.
const KEYS = /emoji: |badge: |_PICTURES|FACES|GUEST|\? "🌙" : "⏳"|"❓"|"🎁"|"✉️"/;
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{26FF}⏳⏸️⬆⬇⭐✅❌✨✉✏]/u;

let bad = 0;
for (const file of readdirSync(SRC, { recursive: true })) {
  if (!/\.tsx?$/.test(file) || file.includes("generated")) continue;
  readFileSync(path.join(SRC, file), "utf8")
    .split("\n")
    .forEach((line, i) => {
      const code = line.replace(/^\s*(\/\/|\*|\/\*\*).*$|\{?\/\*.*?\*\/\}?/g, "");
      if (EMOJI.test(code) && !KEYS.test(code)) {
        console.log(`src/${file}:${i + 1}: ${line.trim()}`);
        bad++;
      }
    });
}
console.log(bad ? `${bad} lines with an emoji` : "No emojis on screen.");
process.exit(bad ? 1 : 0);
