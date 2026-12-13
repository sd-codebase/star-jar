import { useMemo, useRef, useState, type PointerEvent } from "react";
import type { PlayProps } from "../types";
import { DIRS, E, N, S, W, generate, step, type Maze } from "./generator";
import { ITEMS } from "../../art/registry";
import { Art } from "../../art/Art";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

const CELL = 10;

function wallPath(m: Maze): string {
  let d = "";
  for (let i = 0; i < m.open.length; i++) {
    const c = i % m.cols, r = Math.floor(i / m.cols);
    const x = c * CELL, y = r * CELL;
    if (!(m.open[i] & N)) d += `M${x} ${y}h${CELL}`;
    if (!(m.open[i] & W)) d += `M${x} ${y}v${CELL}`;
    if (c === m.cols - 1 && !(m.open[i] & E)) d += `M${x + CELL} ${y}v${CELL}`;
    if (r === m.rows - 1 && !(m.open[i] & S)) d += `M${x} ${y + CELL}h${CELL}`;
  }
  return d;
}

const center = (m: Maze, i: number) => ({ x: (i % m.cols) * CELL + CELL / 2, y: Math.floor(i / m.cols) * CELL + CELL / 2 });

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const maze = useMemo(() => generate(seed, difficulty, (id) => id in ITEMS), [seed, difficulty]);
  const walls = useMemo(() => wallPath(maze), [maze]);

  const [trail, setTrail] = useState<number[]>([maze.start]);
  const trailRef = useRef<number[]>([maze.start]);
  const dragging = useRef(false);
  const wallHits = useRef(0);
  const lastBlocked = useRef(-1);
  const done = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const commit = (t: number[]) => {
    trailRef.current = t;
    setTrail(t);
    if (t[t.length - 1] === maze.end && !done.current) {
      done.current = true;
      dragging.current = false;
      sounds.good();
      notify("Yay! You found the way!", "success");
      // Bumping walls is normal. Bigger mazes allow more bumps per lost star.
      window.setTimeout(() => onDone({ mistakes: Math.floor(wallHits.current / Math.max(8, maze.cols * 2)) }), 900);
    }
  };

  const cellAt = (e: PointerEvent<SVGSVGElement>): number => {
    const m = svgRef.current?.getScreenCTM();
    if (!m) return -1;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const c = Math.floor(p.x / CELL);
    const r = Math.floor(p.y / CELL);
    if (c < 0 || r < 0 || c >= maze.cols || r >= maze.rows) return -1;
    return r * maze.cols + c;
  };

  /** Walk the trail head toward a cell, one open step at a time. Walls stop it. */
  const walkTo = (target: number) => {
    let t = trailRef.current.slice();
    for (let guard = 0; guard < 40; guard++) {
      const cur = t[t.length - 1];
      if (cur === target) break;
      const dc = (target % maze.cols) - (cur % maze.cols);
      const dr = Math.floor(target / maze.cols) - Math.floor(cur / maze.cols);
      const tries: number[] = [];
      const h = dc > 0 ? E : W, v = dr > 0 ? S : N;
      if (Math.abs(dc) >= Math.abs(dr)) {
        if (dc) tries.push(h);
        if (dr) tries.push(v);
      } else {
        if (dr) tries.push(v);
        if (dc) tries.push(h);
      }
      let moved = false;
      for (const bit of tries) {
        const nxt = step(maze, cur, bit);
        if (nxt < 0) continue;
        const at = t.indexOf(nxt);
        t = at >= 0 ? t.slice(0, at + 1) : [...t, nxt];
        moved = true;
        break;
      }
      if (!moved) {
        if (lastBlocked.current !== target) {
          lastBlocked.current = target;
          wallHits.current += 1;
        }
        break;
      }
    }
    if (t.length !== trailRef.current.length || t[t.length - 1] !== trailRef.current[trailRef.current.length - 1]) {
      if (t.length > trailRef.current.length) sounds.pop();
      commit(t);
    }
  };

  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    if (done.current) return;
    const c = cellAt(e);
    if (c < 0) return;
    const t = trailRef.current;
    const at = t.indexOf(c);
    const head = t[t.length - 1];
    const nextToHead = DIRS.some((d) => step(maze, head, d.bit) === c);
    if (at < 0 && !nextToHead) {
      notify(`Start from the ${ITEMS[maze.walker]?.label ?? "start"}.`, "warning");
      return;
    }
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* some browsers refuse capture. Dragging still works inside the picture. */
    }
    dragging.current = true;
    if (at >= 0) commit(t.slice(0, at + 1));
    else walkTo(c);
  };

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!dragging.current || done.current) return;
    const c = cellAt(e);
    if (c >= 0) walkTo(c);
  };

  const onUp = () => {
    dragging.current = false;
  };

  const head = center(maze, trail[trail.length - 1]);
  const goal = center(maze, maze.end);
  const points = trail.map((i) => {
    const p = center(maze, i);
    return `${p.x},${p.y}`;
  });
  const W_ = maze.cols * CELL, H_ = maze.rows * CELL;
  const art = CELL * 0.86;

  return (
    <div className="ftw-wrap">
      <svg
        ref={svgRef}
        className="ftw-maze"
        viewBox={`-2 -2 ${W_ + 4} ${H_ + 4}`}
        style={{ maxWidth: `min(100%, ${Math.max(400, maze.cols * 64)}px, 70dvh)` }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        role="application"
        aria-label={`Maze. Help the ${ITEMS[maze.walker]?.label ?? "friend"} reach the ${ITEMS[maze.goal]?.label ?? "goal"}.`}
      >
        <rect x={0} y={0} width={W_} height={H_} rx={2} fill="#f0fdf4" />
        <rect x={goal.x - CELL / 2} y={goal.y - CELL / 2} width={CELL} height={CELL} fill="#fef9c3" />
        {points.length > 1 && (
          <polyline points={points.join(" ")} fill="none" stroke="#60a5fa" strokeWidth={CELL * 0.42} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
        )}
        <path d={walls} stroke="#7c3aed" strokeWidth={1.4} strokeLinecap="round" fill="none" />
        <g transform={`translate(${goal.x - art / 2} ${goal.y - art / 2})`} className="ftw-goal">
          <Art id={maze.goal} size={art} decorative inSvg />
        </g>
        <g transform={`translate(${head.x - art / 2} ${head.y - art / 2})`}>
          <Art id={maze.walker} size={art} decorative inSvg />
        </g>
      </svg>
      <p className="ftw-hint">
        Drag the <b>{ITEMS[maze.walker]?.label}</b> to the <b>{ITEMS[maze.goal]?.label}</b>!
      </p>
    </div>
  );
}
