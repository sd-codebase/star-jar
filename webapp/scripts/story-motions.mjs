/**
 * The story pictures' CSS moves, read into data the phone app can play (it has no CSS).
 * A new story's own moves reach the app with no release, so this reads any such stylesheet.
 */

/** Text between the brace at `open` and its partner. */
function block(css, open) {
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}" && --depth === 0) return [css.slice(open + 1, i), i + 1];
  }
  return [css.slice(open + 1), css.length];
}

/** Top level "selector { body }" pairs. @media blocks (reduced motion) are left out. */
function rules(css) {
  const out = [];
  let at = 0;
  for (;;) {
    const open = css.indexOf("{", at);
    if (open < 0) return out;
    const selector = css.slice(at, open).trim();
    const [body, end] = block(css, open);
    at = end;
    if (!selector.startsWith("@media")) out.push([selector, body]);
  }
}

const decls = (body) =>
  Object.fromEntries(
    body.split(";").map((d) => d.split(":")).filter((d) => d.length === 2).map(([k, v]) => [k.trim(), v.trim()]),
  );

const num = (v) => parseFloat(v) || 0;
const seconds = (v) => (v.endsWith("ms") ? num(v) / 1000 : num(v));

function transform(text) {
  const t = { x: 0, y: 0, r: 0, sx: 1, sy: 1, skx: 0 };
  for (const [, fn, args] of text.matchAll(/(\w+)\(([^)]*)\)/g)) {
    const a = args.split(",").map((s) => num(s.trim()));
    if (fn === "translate") [t.x, t.y] = [a[0], a[1] ?? 0];
    else if (fn === "translateX") t.x = a[0];
    else if (fn === "translateY") t.y = a[0];
    else if (fn === "rotate") t.r = a[0];
    else if (fn === "scale") [t.sx, t.sy] = [a[0], a[1] ?? a[0]];
    else if (fn === "scaleX") t.sx = a[0];
    else if (fn === "scaleY") t.sy = a[0];
    else if (fn === "skewX") t.skx = a[0];
  }
  return t;
}

const PLAIN = { x: 0, y: 0, r: 0, sx: 1, sy: 1, skx: 0, o: 1 };

/**
 * Key frames with every value written out. CSS runs each property on its own stops; a frame here
 * holds them all, so a value missing at a stop is taken from the stops around it.
 */
function frames(body) {
  const stops = new Map(); // at -> { t?, o? }
  for (const [key, inner] of rules(body)) {
    const d = decls(inner);
    for (const k of key.split(",").map((s) => s.trim())) {
      const at = k === "from" ? 0 : k === "to" ? 1 : num(k) / 100;
      const stop = stops.get(at) ?? {};
      if (d.transform !== undefined) stop.t = transform(d.transform);
      if (d.opacity !== undefined) stop.o = num(d.opacity);
      stops.set(at, stop);
    }
  }
  for (const at of [0, 1]) if (!stops.has(at)) stops.set(at, {});
  const list = [...stops].sort((a, b) => a[0] - b[0]).map(([at, s]) => ({ at, ...s }));

  const fill = (prop, plain, mix) => {
    for (const end of [list[0], list.at(-1)]) end[prop] ??= plain;
    for (let i = 1; i < list.length - 1; i++) {
      if (list[i][prop] !== undefined) continue;
      const a = list[i - 1];
      const b = list.slice(i + 1).find((s) => s[prop] !== undefined);
      list[i][prop] = mix(a[prop], b[prop], (list[i].at - a.at) / (b.at - a.at));
    }
  };
  fill("t", transform(""), (a, b, q) => Object.fromEntries(Object.keys(a).map((k) => [k, a[k] + (b[k] - a[k]) * q])));
  fill("o", 1, (a, b, q) => a + (b - a) * q);

  return list.map(({ at, t, o }) => {
    const out = { at };
    for (const [k, v] of Object.entries({ ...t, o })) if (Math.abs(v - PLAIN[k]) > 1e-3) out[k] = Math.round(v * 1000) / 1000;
    return out;
  });
}

const EASE = { linear: "linear", "ease-in": "in", "ease-out": "out" };

/** class name -> { d, origin, ease, alternate, frames } */
export function parseMotions(css) {
  const all = rules(css.replace(/\/\*[\s\S]*?\*\//g, ""));
  const keyframes = new Map(all.filter(([s]) => s.startsWith("@keyframes")).map(([s, body]) => [s.split(/\s+/)[1], body]));
  const out = {};
  for (const [selector, body] of all) {
    const d = decls(body);
    if (!d["animation-name"] && !d.animation) continue;
    const name = d["animation-name"];
    if (!name || !keyframes.has(name)) continue;
    for (const one of selector.split(",")) {
      // The last class of the selector names the moving part.
      const last = /\.([\w-]+)$/.exec(one.trim());
      if (!last || !one.includes(".st-art")) continue;
      const origin = d["transform-origin"]?.split(/\s+/).map((v) => (v === "center" ? 0.5 : num(v) / 100));
      const timing = d["animation-timing-function"] ?? "";
      out[last[1]] = {
        d: seconds(d["animation-duration"] ?? "2.4s"),
        ...(origin ? { origin } : {}),
        ...(EASE[timing] ? { ease: EASE[timing] } : timing.startsWith("cubic-bezier(.5,0") ? { ease: "in" } : {}),
        ...(d["animation-direction"] === "alternate" ? { alternate: true } : {}),
        frames: frames(keyframes.get(name)),
      };
    }
  }
  return out;
}
