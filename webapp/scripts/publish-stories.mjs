/**
 * Puts the stories from the games repo into the database. The app shows them with no new release.
 *
 *   npm run publish-stories                      reads ../../kids-interactive-games
 *   npm run publish-stories -- <path to repo>
 *   npm run publish-stories -- --dry-run         builds everything, writes nothing
 *
 * The database is MONGODB_URI (and MONGODB_DB), from the environment or .env.local.
 * The repo is the source of truth: a story removed there is removed from the database.
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { Binary, MongoClient } from "mongodb";
import { buildStoryPack } from "./story-pack.mjs";

const WEBAPP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const SRC = path.resolve(args.find((a) => !a.startsWith("--")) ?? path.join(WEBAPP, "../../kids-interactive-games"));
const at = (...p) => path.join(SRC, ...p);
const fail = (msg) => {
  console.error(msg);
  process.exit(1);
};
if (!existsSync(at("src/stories/data.ts"))) fail(`No stories found in ${SRC}`);

// Vite (from ./learn) reads the repo's TypeScript and drawings.
const vitePath = createRequire(path.join(WEBAPP, "learn/package.json")).resolve("vite");
const { createServer } = await import(pathToFileURL(vitePath).href);
// First, the stories as the phone app shows them (this takes a minute).
const native = await buildStoryPack(SRC);
const vite = await createServer({ root: SRC, configFile: false, logLevel: "error", optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false }, appType: "custom" });

const audio = new Map(); // hash -> bytes
const clip = (file) => {
  const data = readFileSync(file);
  const hash = createHash("sha256").update(data).digest("hex");
  audio.set(hash, data);
  return hash;
};

let docs, meta;
try {
  const load = (f) => vite.ssrLoadModule(f);
  const { STORIES } = await load("/src/stories/data.ts");
  const { STORY_ART } = await load("/src/stories/art/index.ts");
  const { STORY_COVERS } = await load("/src/stories/covers/index.ts");
  const { sentencesOf } = await load("/src/stories/narrate.ts");
  const { cleanWord } = await load("/src/shared/speak.ts");
  const { Pic, hasPic } = await load("/src/art/Pic.tsx");
  // React is loaded the Node way (it is CommonJS), from the same repo as the drawings.
  const need = createRequire(at("package.json"));
  const { createElement } = need("react");
  const { renderToStaticMarkup } = need("react-dom/server");
  // The prefix keeps gradient and clip ids apart when many drawings share a page.
  const draw = (el, prefix) => renderToStaticMarkup(el, { identifierPrefix: prefix });

  const narration = JSON.parse(readFileSync(at("src/stories/narration.json"), "utf8"));
  const picIds = new Set();
  const words = {};

  docs = STORIES.map((s, order) => {
    const counts = narration[s.id];
    // The narration ends with one more entry when the story has a moral: Mary reads it after the last part.
    const texts = [...s.parts.map((p) => p.text), ...(s.moral ? [s.moral] : [])];
    const matches = counts?.length === texts.length && texts.every((t, i) => sentencesOf(t).length === counts[i]);
    if (counts && !matches) console.warn(`! ${s.id}: text and narration differ, so no "Read to me". Run make-story-audio.`);

    for (const text of [s.title, ...s.parts.map((p) => p.text)])
      for (const w of text.split(/\s+/)) {
        const key = cleanWord(w).toLowerCase();
        const file = at("public/audio/words", `${key}.mp3`);
        if (key && !words[key] && existsSync(file)) words[key] = clip(file);
      }

    picIds.add(s.pic);
    for (const p of s.parts) for (const a of p.scene.actors) picIds.add(a.pic);

    const Cover = STORY_COVERS[s.id];
    const parts = s.parts.map((p) => {
      if (!p.art) return p;
      const Art = STORY_ART[p.art];
      if (!Art) fail(`${s.id}: no drawing called "${p.art}"`);
      return { ...p, svg: draw(createElement(Art), p.art) };
    });
    const story = {
      ...s,
      parts,
      cover: Cover ? draw(createElement(Cover), `cover-${s.id}`) : null,
      clips: matches ? counts.map((n, p) => Array.from({ length: n }, (_, i) => clip(at("public/audio/stories", s.id, `${p + 1}-${i + 1}.mp3`)))) : null,
    };
    return { _id: s.id, order, story, native: native.pack.stories.find((n) => n.id === s.id) };
  });
  if (!docs.length) fail("The repo has no stories. Nothing changed.");

  const pics = {};
  for (const id of picIds) {
    if (!hasPic(id)) fail(`No picture called "${id}"`);
    pics[id] = draw(createElement(Pic, { id, size: "100%", decorative: true }), `pic-${id}`);
  }
  const css = ["art", "covers"]
    .flatMap((dir) => readdirSync(at("src/stories", dir)).filter((f) => f.endsWith(".css")).sort().map((f) => readFileSync(at("src/stories", dir, f), "utf8")))
    .join("\n");
  meta = { _id: "library", css, pics, words, motions: native.pack.motions, nativeWords: native.pack.words };
  for (const [hash, data] of native.clips) audio.set(hash, data);
} finally {
  await vite.close();
}

const size = [...audio.values()].reduce((n, b) => n + b.length, 0);
console.log(`${docs.length} stories, ${audio.size} clips (${(size / 1e6).toFixed(1)} MB), ${native.images.size} picture parts from ${SRC}`);
if (dryRun) process.exit(0);

const uri = process.env.MONGODB_URI || fail("Set MONGODB_URI (or put it in .env.local).");
const client = new MongoClient(uri, { appName: "star-jar-publish" });
try {
  await client.connect();
  const db = client.db(process.env.MONGODB_DB || "starjar");
  // The server name is left out in CI, where logs of a public repo can be read by anyone.
  console.log(`Writing to database "${db.databaseName}"${process.env.CI ? "" : ` on ${client.options.hosts?.[0] ?? client.options.srvHost}`}`);

  // Clips and shared things go first, so a story never appears before its sound.
  const clips = db.collection("story_audio");
  const have = new Set((await clips.find({}, { projection: { _id: 1 } }).toArray()).map((d) => d._id));
  const fresh = [...audio].filter(([hash]) => !have.has(hash)).map(([hash, data]) => ({ _id: hash, data: new Binary(data) }));
  if (fresh.length) await clips.insertMany(fresh, { ordered: false });
  const images = db.collection("story_images");
  const drawn = new Set((await images.find({}, { projection: { _id: 1 } }).toArray()).map((d) => d._id));
  const newImages = [...native.images].filter(([hash]) => !drawn.has(hash)).map(([hash, data]) => ({ _id: hash, data: new Binary(data) }));
  if (newImages.length) await images.insertMany(newImages, { ordered: false });
  await db.collection("story_meta").replaceOne({ _id: "library" }, meta, { upsert: true });

  const stories = db.collection("stories");
  await stories.bulkWrite(docs.map((d) => ({ replaceOne: { filter: { _id: d._id }, replacement: d, upsert: true } })));
  const gone = await stories.deleteMany({ _id: { $nin: docs.map((d) => d._id) } });
  console.log(`Published. ${fresh.length} new clips, ${gone.deletedCount} stories removed.`);
} finally {
  await client.close();
}
