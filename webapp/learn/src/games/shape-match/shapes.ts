/**
 * Shapes from the quiet book "Shapes" page. Each draws in a 100 by 100 box.
 * `face` is where the smiley face sits.
 */
export type Shape = { id: string; name: string; d: string; color: string; face: [number, number] };

const poly = (n: number, r: number, cx = 50, cy = 52, start = -90) =>
  "M" + Array.from({ length: n }, (_, i) => {
    const a = ((start + (360 / n) * i) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join("L") + "Z";

const star = () =>
  "M" + Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 18 : 44;
    const a = ((-90 + 36 * i) * Math.PI) / 180;
    return `${(50 + r * Math.cos(a)).toFixed(1)} ${(54 + r * Math.sin(a)).toFixed(1)}`;
  }).join("L") + "Z";

export const SHAPES: Shape[] = [
  { id: "circle", name: "circle", d: "M12 50a38 38 0 1 0 76 0a38 38 0 1 0 -76 0Z", color: "#f472b6", face: [50, 50] },
  { id: "square", name: "square", d: "M14 14H86V86H14Z", color: "#60a5fa", face: [50, 50] },
  { id: "triangle", name: "triangle", d: "M50 10L92 86H8Z", color: "#facc15", face: [50, 62] },
  { id: "star", name: "star", d: star(), color: "#fb923c", face: [50, 56] },
  { id: "heart", name: "heart", d: "M50 86C20 66 6 46 12 30C18 13 42 12 50 30C58 12 82 13 88 30C94 46 80 66 50 86Z", color: "#ef4444", face: [50, 46] },
  { id: "rectangle", name: "rectangle", d: "M6 28H94V72H6Z", color: "#4ade80", face: [50, 50] },
  { id: "oval", name: "oval", d: "M8 50a42 28 0 1 0 84 0a42 28 0 1 0 -84 0Z", color: "#a78bfa", face: [50, 50] },
  { id: "semicircle", name: "semicircle", d: "M8 70A42 42 0 0 1 92 70Z", color: "#2dd4bf", face: [50, 54] },
  { id: "diamond", name: "diamond", d: "M50 6L84 50L50 94L16 50Z", color: "#38bdf8", face: [50, 50] },
  { id: "pentagon", name: "pentagon", d: poly(5, 44, 50, 54), color: "#f97316", face: [50, 54] },
  { id: "hexagon", name: "hexagon", d: poly(6, 42, 50, 50, 0), color: "#c084fc", face: [50, 50] },
  // From the Placemats shapes page (p17).
  { id: "cross", name: "cross", d: "M38 8H62V38H92V62H62V92H38V62H8V38H38Z", color: "#22d3ee", face: [50, 50] },
  { id: "arrow", name: "arrow", d: "M8 38H54V14L94 50L54 86V62H8Z", color: "#fb7185", face: [40, 50] },
];

/** Shapes a young child learns first. */
export const EASY_SHAPES = ["circle", "square", "triangle", "star"];
/** The next group. */
export const MIDDLE_SHAPES = [...EASY_SHAPES, "heart", "rectangle", "oval"];
