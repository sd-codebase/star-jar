import { makeRng, type Rng } from "../../shared/random";

export type Link = { from: number; to: number; kind: "ladder" | "slide" };
export type Board = { rows: number; cols: number; size: number; links: Link[] };

export function shape(difficulty: number): { rows: number; cols: number; ladders: number; slides: number } {
  const d = Math.min(10, Math.max(1, difficulty));
  const rows = d <= 3 ? 4 : d <= 7 ? 5 : 6;
  return { rows, cols: 5, ladders: 2 + Math.floor((d - 1) / 5), slides: 2 + Math.floor((d - 1) / 4) };
}

/** Square number (1 = start, bottom left) to grid place. Rows snake left-right, then right-left. */
export function place(n: number, rows: number, cols: number): { row: number; col: number } {
  const i = n - 1;
  const fromBottom = Math.floor(i / cols);
  const col = fromBottom % 2 === 0 ? i % cols : cols - 1 - (i % cols);
  return { row: rows - 1 - fromBottom, col };
}

export function generate(seed: number, difficulty: number): Board {
  const rng = makeRng(seed);
  const { rows, cols, ladders, slides } = shape(difficulty);
  const size = rows * cols;
  const used = new Set<number>([1, size]);
  const links: Link[] = [];
  const rowOf = (n: number) => Math.floor((n - 1) / cols);

  const tryAdd = (kind: Link["kind"], r: Rng) => {
    for (let t = 0; t < 400; t++) {
      const a = r.int(2, size - 1);
      const b = r.int(2, size - 1);
      const [low, high] = a < b ? [a, b] : [b, a];
      const gap = rowOf(high) - rowOf(low);
      // Short links that stay near their column cross less and are easy to follow.
      const colGap = Math.abs(place(low, rows, cols).col - place(high, rows, cols).col);
      if (gap < 1 || gap > 2 || colGap > 2 || used.has(low) || used.has(high)) continue;
      if (links.some((l) => crosses([low, high], [l.from, l.to], rows, cols))) continue;
      used.add(low);
      used.add(high);
      links.push(kind === "ladder" ? { from: low, to: high, kind } : { from: high, to: low, kind });
      return;
    }
  };
  for (let i = 0; i < ladders; i++) tryAdd("ladder", rng);
  for (let i = 0; i < slides; i++) tryAdd("slide", rng);
  return { rows, cols, size, links };
}

type P = { x: number; y: number };
const pt = (n: number, rows: number, cols: number): P => {
  const { row, col } = place(n, rows, cols);
  return { x: col, y: row };
};
const turn = (a: P, b: P, c: P) => Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));

/** Do two links cross on the board? Touching lines in a straight row count as crossing too. */
export function crosses(a: [number, number], b: [number, number], rows: number, cols: number): boolean {
  const [p1, p2] = a.map((n) => pt(n, rows, cols));
  const [p3, p4] = b.map((n) => pt(n, rows, cols));
  const d1 = turn(p3, p4, p1), d2 = turn(p3, p4, p2), d3 = turn(p1, p2, p3), d4 = turn(p1, p2, p4);
  if (d1 !== d2 && d3 !== d4) return true;
  const onSeg = (p: P, q: P, r: P) => Math.min(p.x, q.x) <= r.x && r.x <= Math.max(p.x, q.x) && Math.min(p.y, q.y) <= r.y && r.y <= Math.max(p.y, q.y);
  return (d1 === 0 && onSeg(p3, p4, p1)) || (d2 === 0 && onSeg(p3, p4, p2)) || (d3 === 0 && onSeg(p1, p2, p3)) || (d4 === 0 && onSeg(p1, p2, p4));
}
