/**
 * Packs the stories of today into the app, so they need no download. Later ones arrive with
 * "Get more stories". The same builder publishes those (webapp/scripts/story-pack.mjs).
 *
 *   node scripts/build-story-pack.mjs
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildStoryPack } from "../../webapp/scripts/story-pack.mjs";

const MOBILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(MOBILE, "assets/learn/stories");
const GEN = path.join(MOBILE, "src/learn/generated");

const { pack, images, clips } = await buildStoryPack(path.resolve(MOBILE, "../webapp/learn"));
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const lines = [];
let bytes = 0;
for (const [ext, files] of [["webp", images], ["mp3", clips]])
  for (const [hash, data] of files) {
    writeFileSync(path.join(OUT, `${hash}.${ext}`), data);
    lines.push(`  "${hash}": require("../../../assets/learn/stories/${hash}.${ext}"),`);
    bytes += data.length;
  }
writeFileSync(path.join(GEN, "stories.json"), JSON.stringify(pack));
writeFileSync(path.join(GEN, "story-files.ts"), `// Made by scripts/build-story-pack.mjs. Do not edit.
/** hash -> the file packed into the app. */
export const FILES: Record<string, number> = {
${lines.join("\n")}
};
`);
console.log(`${pack.stories.length} stories, ${images.size} images, ${clips.size} clips, ${(bytes / 1e6).toFixed(1)} MB, ${Object.keys(pack.motions).length} moves`);
