// Original outline pictures split into parts. Each sits in a 0 0 100 100 box.
// A region is one tap area. Regions with the same `part` always get the same colour.

export type Region = { d: string; part: string; label: [number, number] };
export type Picture = {
  id: string;
  name: string;
  /** 1 easy, 2 middle, 3 hard */
  tier: 1 | 2 | 3;
  regions: Region[];
  /** Lines and dots drawn on top. They ignore taps. */
  decor?: string[];
  /** Small filled dots drawn on top, like eyes. */
  dots?: [number, number, number][];
};

const circ = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

const ell = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;

const rad = (deg: number) => (deg * Math.PI) / 180;
const r1 = (n: number) => Math.round(n * 10) / 10;

function wedge(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => `${r1(cx + r * Math.sin(rad(a)))} ${r1(cy - r * Math.cos(rad(a)))}`;
  return `M${cx} ${cy}L${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}Z`;
}

/** An ellipse petal pointing out from a centre at angle a (degrees). */
function petal(cx: number, cy: number, dist: number, a: number, rx: number, ry: number) {
  const px = cx + dist * Math.sin(rad(a));
  const py = cy - dist * Math.cos(rad(a));
  // Build the rotated ellipse as 4 cubic curves.
  const k = 0.5523;
  const pt = (x: number, y: number) => {
    const c = Math.cos(rad(a)), s = Math.sin(rad(a));
    return `${r1(px + x * c - y * s)} ${r1(py + x * s + y * c)}`;
  };
  return (
    `M${pt(0, -ry)}C${pt(k * rx, -ry)} ${pt(rx, -k * ry)} ${pt(rx, 0)}` +
    `C${pt(rx, k * ry)} ${pt(k * rx, ry)} ${pt(0, ry)}` +
    `C${pt(-k * rx, ry)} ${pt(-rx, k * ry)} ${pt(-rx, 0)}` +
    `C${pt(-rx, -k * ry)} ${pt(-k * rx, -ry)} ${pt(0, -ry)}Z`
  );
}

const at = (cx: number, cy: number, dist: number, a: number): [number, number] => [
  r1(cx + dist * Math.sin(rad(a))),
  r1(cy - dist * Math.cos(rad(a))),
];

export const PICTURES: Picture[] = [
  {
    id: "ball", name: "ball", tier: 1,
    regions: [
      ...[0, 1, 2, 3, 4, 5].map((i) => ({
        d: wedge(50, 50, 42, i * 60, (i + 1) * 60),
        part: ["a", "b", "c"][i % 3],
        label: at(50, 50, 27, i * 60 + 30),
      })),
      { d: circ(50, 50, 9), part: "cap", label: [50, 50] },
    ],
  },
  {
    id: "kite", name: "kite", tier: 1,
    regions: [
      { d: "M50 4L78 34L50 34Z", part: "a", label: [59, 26] },
      { d: "M78 34L50 70L50 34Z", part: "b", label: [59, 45] },
      { d: "M50 70L22 34L50 34Z", part: "c", label: [41, 45] },
      { d: "M22 34L50 4L50 34Z", part: "d", label: [41, 26] },
      { d: "M50 82L37 75L37 89Z", part: "bow", label: [41, 82] },
      { d: "M50 82L63 75L63 89Z", part: "bow", label: [59, 82] },
    ],
    decor: ["M50 70Q44 76 50 82Q56 88 50 98"],
  },
  {
    id: "house", name: "house", tier: 1,
    regions: [
      { d: "M66 20H74V41L66 33Z", part: "chimney", label: [70, 29] },
      { d: "M20 50H80V92H20Z", part: "wall", label: [31, 83] },
      { d: "M12 52L50 16L88 52Z", part: "roof", label: [50, 40] },
      { d: "M43 64H57V92H43Z", part: "door", label: [50, 78] },
      { d: "M25 58H38V71H25Z", part: "window", label: [31.5, 64.5] },
      { d: "M62 58H75V71H62Z", part: "window", label: [68.5, 64.5] },
    ],
    dots: [[54, 79, 1.5]],
  },
  {
    id: "fish", name: "fish", tier: 1,
    regions: [
      { d: "M70 50L95 30L95 70Z", part: "tail", label: [87, 50] },
      { d: "M32 30Q44 6 62 30Z", part: "fin", label: [48, 22] },
      { d: "M38 70Q48 92 60 70Z", part: "fin", label: [49, 78] },
      { d: ell(44, 50, 32, 24), part: "body", label: [26, 60] },
      { d: "M46 27.5Q55 50 46 72.5L59 71.5Q68 50 59 28.5Z", part: "stripe", label: [57, 50] },
    ],
    dots: [[24, 44, 3.5]],
    decor: ["M17 56q4 3 8 0"],
  },
  {
    id: "car", name: "car", tier: 1,
    regions: [
      { d: "M8 72V58Q8 52 14 52H24L34 32H66L78 52H86Q92 52 92 58V72Z", part: "body", label: [50, 62] },
      { d: "M30 49L37 36H48V49Z", part: "window", label: [41, 43] },
      { d: "M52 36H63L70 49H52Z", part: "window", label: [59, 43] },
      { d: circ(28, 74, 11), part: "wheel", label: [28, 74] },
      { d: circ(72, 74, 11), part: "wheel", label: [72, 74] },
    ],
  },
  {
    id: "butterfly", name: "butterfly", tier: 2,
    regions: [
      { d: "M45 40C30 6 2 10 7 34C10 50 30 54 45 50Z", part: "top", label: [33, 42] },
      { d: "M55 40C70 6 98 10 93 34C90 50 70 54 55 50Z", part: "top", label: [67, 42] },
      { d: "M45 54C28 52 10 64 17 80C24 94 40 86 45 68Z", part: "bottom", label: [37, 62] },
      { d: "M55 54C72 52 90 64 83 80C76 94 60 86 55 68Z", part: "bottom", label: [63, 62] },
      { d: circ(21, 28, 8), part: "spot", label: [21, 28] },
      { d: circ(79, 28, 8), part: "spot", label: [79, 28] },
      { d: circ(26, 78, 6.5), part: "spot", label: [26, 78] },
      { d: circ(74, 78, 6.5), part: "spot", label: [74, 78] },
      { d: "M44 30Q50 18 56 30V78Q50 88 44 78Z", part: "body", label: [50, 56] },
    ],
    decor: ["M47 22Q42 10 36 8", "M53 22Q58 10 64 8"],
  },
  {
    id: "flower", name: "flower", tier: 2,
    regions: [
      { d: "M46 50H54V98H46Z", part: "stem", label: [50, 92] },
      { d: "M46 82Q26 66 20 78Q30 92 46 88Z", part: "leaf", label: [33, 81] },
      { d: "M54 72Q74 56 80 68Q70 82 54 78Z", part: "leaf", label: [67, 71] },
      ...[0, 60, 120, 180, 240, 300].map((a, i) => ({
        d: petal(50, 34, 19, a, 10, 13),
        part: i % 2 ? "petalB" : "petalA",
        label: at(50, 34, 22, a),
      })),
      { d: circ(50, 34, 11), part: "middle", label: [50, 34] },
    ],
  },
  {
    id: "rocket", name: "rocket", tier: 2,
    regions: [
      { d: "M42 74H58L50 97Z", part: "flame", label: [50, 81] },
      { d: "M38 48L19 80L38 74Z", part: "fin", label: [31, 70] },
      { d: "M62 48L81 80L62 74Z", part: "fin", label: [69, 70] },
      { d: "M38 32H62V74H38Z", part: "body", label: [50, 66] },
      { d: "M38 32Q50 0 62 32Z", part: "nose", label: [50, 23] },
      { d: circ(50, 45, 7.5), part: "window", label: [50, 45] },
    ],
  },
  {
    id: "turtle", name: "turtle", tier: 3,
    regions: [
      { d: "M24 62H37V82H24Z", part: "leg", label: [30.5, 75] },
      { d: "M63 62H76V82H63Z", part: "leg", label: [69.5, 75] },
      { d: circ(88, 52, 10), part: "head", label: [89, 56] },
      { d: "M17 64Q20 24 50 22Q80 24 83 64Z", part: "shell", label: [41, 31] },
      { d: circ(34, 46, 7.5), part: "spot", label: [34, 46] },
      { d: circ(55, 36, 7.5), part: "spot", label: [55, 36] },
      { d: circ(66, 54, 6.5), part: "spot", label: [66, 54] },
      { d: "M12 62H88Q90 70 82 71H18Q10 70 12 62Z", part: "rim", label: [50, 66.5] },
    ],
    dots: [[91, 49, 2.2]],
  },
  {
    id: "owl", name: "owl", tier: 3,
    regions: [
      { d: "M27 34L21 8L42 24Z", part: "ear", label: [28, 20] },
      { d: "M73 34L79 8L58 24Z", part: "ear", label: [72, 20] },
      { d: ell(50, 56, 31, 37), part: "body", label: [50, 27] },
      { d: ell(50, 70, 17, 19), part: "belly", label: [50, 76] },
      { d: "M26 46Q8 68 28 88Q36 66 31 46Z", part: "wing", label: [26, 70] },
      { d: "M74 46Q92 68 72 88Q64 66 69 46Z", part: "wing", label: [74, 70] },
      { d: circ(38, 42, 10), part: "eye", label: [38, 46] },
      { d: circ(62, 42, 10), part: "eye", label: [62, 46] },
      { d: "M43 50H57L50 61Z", part: "beak", label: [50, 54] },
    ],
    dots: [[38, 39, 3.5], [62, 39, 3.5]],
  },
];

export const partsOf = (p: Picture) => [...new Set(p.regions.map((r) => r.part))];
