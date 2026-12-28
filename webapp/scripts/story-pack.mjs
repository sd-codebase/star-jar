/**
 * Builds the stories as the phone app shows them: each picture cut into small images (the still parts,
 * and one for each moving part), the clips for "Read to me" and tapped words, and the moves.
 * The same pack is packed into the app (mobile/scripts/build-story-pack.mjs) and, for stories that
 * come later, stored in the database (publish-stories.mjs).
 *
 * The app moves images, which is smooth; redrawing SVG on every frame is not. Cutting needs Chrome
 * (set CHROME to its path if it is not found).
 */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseMotions } from "./story-motions.mjs";

const WEBAPP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAC_CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const CHROME = process.env.CHROME ?? (existsSync(MAC_CHROME) ? MAC_CHROME : "google-chrome");
const PIXELS = 1.35; // Image pixels for each drawing unit: 1080 across.

const sha = (data) => createHash("sha256").update(data).digest("hex");

/** Runs in the page. */
async function cut(markup, scale, flat) {
  document.body.innerHTML = markup;
  const svg = document.querySelector("svg");
  const view = svg.viewBox.baseVal;
  const W = view?.width || 800, H = view?.height || 400;
  svg.setAttribute("width", W);
  svg.setAttribute("height", H);
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const moving = (el) => el.classList?.contains("anim");
  const hasMoving = (el) => moving(el) || !!el.querySelector?.(".anim");
  const shapes = "path,circle,ellipse,rect,line,polygon,polyline,text,use,image";

  // The parts in paint order: runs of still shapes, and moving groups (which may hold more).
  function split(el) {
    const out = [];
    let still = [];
    const flush = () => still.length && (out.push({ els: still }), (still = []));
    for (const child of el.children) {
      if (child.tagName === "defs") continue;
      if (!hasMoving(child)) still.push(child);
      else {
        flush();
        if (!moving(child)) out.push(...split(child));
        else out.push({ mover: child, layers: split(child) });
      }
    }
    flush();
    return out;
  }

  async function shoot(els) {
    const marked = els.flatMap((e) => [e, ...e.querySelectorAll(shapes)]).filter((e) => e.matches(shapes));
    marked.forEach((e) => e.setAttribute("data-on", ""));
    const copy = svg.cloneNode(true);
    marked.forEach((e) => e.removeAttribute("data-on"));
    for (const e of copy.querySelectorAll(shapes)) if (!e.hasAttribute("data-on") && !e.closest("defs")) e.remove();
    const pw = Math.round(W * scale), ph = Math.round(H * scale);
    copy.setAttribute("width", pw);
    copy.setAttribute("height", ph);
    // The web page gives the drawing its font; an image on its own has none.
    copy.setAttribute("font-family", "Arial, Helvetica, sans-serif");
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(copy));
    await img.decode();
    const c = new OffscreenCanvas(pw, ph);
    const g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(img, 0, 0);
    const { data, width, height } = g.getImageData(0, 0, c.width, c.height);
    let x0 = width, y0 = height, x1 = -1, y1 = -1;
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++)
        if (data[(y * width + x) * 4 + 3]) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
    if (x1 < 0) return null;
    const w = x1 - x0 + 1, h = y1 - y0 + 1;
    const part = new OffscreenCanvas(w, h);
    part.getContext("2d").drawImage(c, x0, y0, w, h, 0, 0, w, h);
    const blob = await part.convertToBlob({ type: "image/webp", quality: 0.88 });
    const data64 = await new Promise((done) => {
      const r = new FileReader();
      r.onload = () => done(r.result.split(",")[1]);
      r.readAsDataURL(blob);
    });
    return { data64, x: x0 / scale, y: y0 / scale, w: w / scale, h: h / scale };
  }

  const root = svg.getScreenCTM();
  async function walk(layers) {
    const out = [];
    for (const l of layers) {
      if (l.els) {
        const shot = await shoot(l.els);
        if (shot) out.push(shot);
        continue;
      }
      const el = l.mover;
      // Where the part's own box sits, and how the groups around it scale its moves.
      const b = el.getBBox();
      const m = root.inverse().multiply(el.getScreenCTM());
      const corners = [[b.x, b.y], [b.x + b.width, b.y + b.height]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
      out.push({
        move: [...el.classList].filter((c) => c !== "anim"),
        delay: parseFloat(el.style.animationDelay || "0"),
        box: [Math.min(corners[0].x, corners[1].x), Math.min(corners[0].y, corners[1].y), Math.abs(corners[1].x - corners[0].x), Math.abs(corners[1].y - corners[0].y)],
        sx: m.a,
        sy: m.d,
        layers: await walk(l.layers),
      });
    }
    return out;
  }
  // A cover never moves, so it is one picture: a shelf of many layers would take much memory.
  return { w: W, h: H, layers: flat ? [await shoot([svg])] : await walk(split(svg)) };
}

/** A headless Chrome, driven over its debugging port. */
async function browser() {
  const profile = mkdtempSync(path.join(tmpdir(), "story-pack-"));
  const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, ...(process.env.CI ? ["--no-sandbox"] : []), "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const close = async () => {
    chrome.kill();
    if (chrome.exitCode === null) await new Promise((done) => chrome.once("exit", done));
    // Chrome's helper processes can still be writing here. A leftover temp folder must not fail the publish.
    try {
      rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    } catch (e) {
      console.warn(`Could not remove ${profile}: ${e.message}`);
    }
  };
  try {
    const port = await new Promise((done, fail) => {
      let log = "";
      chrome.stderr.on("data", (d) => {
        log += d;
        const m = /ws:\/\/127\.0\.0\.1:(\d+)\//.exec(log);
        if (m) done(m[1]);
      });
      chrome.on("error", fail);
      chrome.on("exit", () => fail(new Error("Chrome did not start")));
    });
    const [page] = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).filter((t) => t.type === "page");
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((done) => (ws.onopen = done));
    let n = 0;
    const waiting = new Map();
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      waiting.get(m.id)?.(m);
    };
    const run = (expression) =>
      new Promise((done, fail) => {
        const id = ++n;
        waiting.set(id, (m) => (m.result?.exceptionDetails ? fail(new Error(m.result.exceptionDetails.exception?.description)) : done(m.result.result.value)));
        ws.send(JSON.stringify({ id, method: "Runtime.evaluate", params: { expression, awaitPromise: true, returnByValue: true } }));
      });
    return { run, close };
  } catch (e) {
    await close();
    throw e;
  }
}

/**
 * `src` holds src/stories and public/audio: the games repo, or webapp/learn.
 * Returns { pack, images, clips }, the last two as Map(hash -> bytes).
 */
export async function buildStoryPack(src) {
  const at = (...p) => path.join(src, ...p);
  // Vite (from webapp/learn) reads the TypeScript and drawings.
  const vitePath = createRequire(path.join(WEBAPP, "learn/package.json")).resolve("vite");
  const { createServer } = await import(pathToFileURL(vitePath).href);
  const vite = await createServer({
    root: src, configFile: false, logLevel: "error", appType: "custom",
    define: { __BUNDLED_CLIPS__: "{}", __APP_VERSION__: '""', __MOBILE__: "true" },
    optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false },
  });

  const clips = new Map();
  const images = new Map();
  const clip = (file) => {
    const data = readFileSync(file);
    const hash = sha(data);
    clips.set(hash, data);
    return hash;
  };

  let page;
  try {
    const load = (f) => vite.ssrLoadModule(f);
    const { STORIES } = await load("/src/stories/data.ts");
    const { STORY_ART } = await load("/src/stories/art/index.ts");
    const { STORY_COVERS } = await load("/src/stories/covers/index.ts");
    const { sentencesOf } = await load("/src/stories/narrate.ts");
    // React is loaded the Node way (it is CommonJS), from the same repo as the drawings.
    const need = createRequire(at("package.json"));
    const { createElement } = need("react");
    const { renderToStaticMarkup } = need("react-dom/server");
    const draw = (el, prefix) => renderToStaticMarkup(el, { identifierPrefix: prefix });
    const narration = JSON.parse(readFileSync(at("src/stories/narration.json"), "utf8"));
    const css = [at("src/stories/stories.css"), ...["art", "covers"].flatMap((d) => readdirSync(at("src/stories", d)).filter((f) => f.endsWith(".css")).sort().map((f) => at("src/stories", d, f)))]
      .map((f) => readFileSync(f, "utf8"))
      .join("\n");

    page = await browser();
    const layered = async (Art, prefix, flat = false) => {
      const scene = await page.run(`(${cut})(${JSON.stringify(draw(createElement(Art), prefix))}, ${PIXELS}, ${flat})`);
      const save = (layers) =>
        layers.map((l) => {
          if (l.move) return { ...l, layers: save(l.layers) };
          const { data64, ...where } = l;
          const data = Buffer.from(data64, "base64");
          const hash = sha(data);
          images.set(hash, data);
          return { img: hash, ...where };
        });
      return { w: scene.w, h: scene.h, layers: save(scene.layers) };
    };

    const words = {};
    const stories = [];
    for (const s of STORIES) {
      const counts = narration[s.id];
      // The narration may end with one more entry: the moral, read after the last part. The app does not show it yet.
      const texts = [...s.parts.map((p) => p.text), ...(s.moral ? [s.moral] : [])];
      const matches = counts?.length === texts.length && texts.every((t, i) => sentencesOf(t).length === counts[i]);
      if (counts && !matches) console.warn(`! ${s.id}: text and narration differ, so no "Read to me". Run make-story-audio.`);
      for (const text of [s.title, ...s.parts.map((p) => p.text)])
        for (const w of text.split(/\s+/)) {
          const key = w.replace(/[^\p{L}\p{N}'-]/gu, "").replace(/^['-]+|['-]+$/g, "").toLowerCase();
          const file = at("public/audio/words", `${key}.mp3`);
          if (key && !words[key] && existsSync(file)) words[key] = clip(file);
        }
      const parts = [];
      for (const p of s.parts) {
        const Art = p.art ? STORY_ART[p.art] : null;
        if (p.art && !Art) throw new Error(`${s.id}: no drawing called "${p.art}"`);
        parts.push({ text: p.text, place: p.scene.place, actors: p.scene.actors, art: Art ? await layered(Art, p.art) : null });
      }
      const Cover = STORY_COVERS[s.id];
      stories.push({
        id: s.id,
        title: s.title,
        pic: s.pic,
        color: s.color,
        shelf: s.shelf,
        cover: Cover ? await layered(Cover, `cover-${s.id}`, true) : null,
        parts,
        clips: matches ? counts.slice(0, s.parts.length).map((n, p) => Array.from({ length: n }, (_, i) => clip(at("public/audio/stories", s.id, `${p + 1}-${i + 1}.mp3`)))) : null,
      });
    }

    // Only the moves some picture uses.
    const all = parseMotions(css);
    const used = new Set();
    const walk = (layers) => layers.forEach((l) => l.move && (l.move.forEach((m) => used.add(m)), walk(l.layers)));
    for (const s of stories) for (const scene of [s.cover, ...s.parts.map((p) => p.art)]) if (scene) walk(scene.layers);
    const motions = Object.fromEntries(Object.entries(all).filter(([name]) => used.has(name)));

    return { pack: { stories, words, motions }, images, clips };
  } finally {
    await page?.close();
    await vite.close();
  }
}
