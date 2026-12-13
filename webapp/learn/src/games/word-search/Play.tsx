import { useMemo, useRef, useState, type PointerEvent } from "react";
import type { PlayProps } from "../types";
import { cellsOf, generate, matchSelection, sizeFor } from "./generator";
import { pictureWords } from "../../data/picture-words";
import type { Word } from "../../data/words";
import { THEMES, type Theme } from "../../data/themes";
import { Pic, picLabel } from "../../art/Pic";
import { sounds } from "../../shared/sounds";
import "./style.css";

type Cell = [number, number];
const COLORS = ["#fde047", "#86efac", "#93c5fd", "#f9a8d4", "#fdba74", "#c4b5fd", "#5eead4", "#fca5a5"];

/** Cells in a straight line from a to b. Snaps to the row or the column. */
function lineBetween(a: Cell, b: Cell): Cell[] {
  const dr = b[0] - a[0];
  const dc = b[1] - a[1];
  if (Math.abs(dc) >= Math.abs(dr)) {
    const step = Math.sign(dc) || 1;
    return Array.from({ length: Math.abs(dc) + 1 }, (_, i) => [a[0], a[1] + i * step] as Cell);
  }
  const step = Math.sign(dr);
  return Array.from({ length: Math.abs(dr) + 1 }, (_, i) => [a[0] + i * step, a[1]] as Cell);
}

function cellFromPoint(x: number, y: number): Cell | null {
  const el = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-r]");
  if (!el) return null;
  return [Number(el.dataset.r), Number(el.dataset.c)];
}

/**
 * Drag across a word to find it. Or tap the first letter, then the last letter.
 */
export const Play = (p: PlayProps) => <Search {...p} />;

/** Theme words as plain a-z words with their picture. */
export const themeWords = (t: Theme): Word[] => {
  const all = t.words.map((id) => ({ word: picLabel(id).toLowerCase(), itemId: id })).filter((w) => /^[a-z]+$/.test(w.word));
  // Drop a word that hides inside a longer one ("sun" in "sunflower"). The child could find the wrong one.
  return all.filter((w) => !all.some((o) => o !== w && o.word.includes(w.word)));
};

/** Themes with at least 3 words that fit the grid for this level. */
export const themesFor = (difficulty: number) => THEMES.filter((t) => themeWords(t).filter((w) => w.word.length <= sizeFor(difficulty)).length >= 3);

/** Theme Word Search: all the words come from one theme, like Fruits or Space. */
export function PlayThemes(p: PlayProps) {
  const list = themesFor(p.difficulty);
  const theme = list[p.seed % list.length];
  return <Search {...p} theme={theme} />;
}

function Search({ seed, difficulty, onDone, theme }: PlayProps & { theme?: Theme }) {
  const puzzle = useMemo(() => generate(seed, difficulty, theme ? themeWords(theme) : pictureWords()), [seed, difficulty, theme]);
  const [found, setFound] = useState<number[]>([]);
  const [sel, setSelState] = useState<Cell[]>([]);
  // A ref too, so pointer-up always sees the newest selection.
  const selRef = useRef<Cell[]>([]);
  const setSel = (cells: Cell[]) => {
    selRef.current = cells;
    setSelState(cells);
  };
  const [anchor, setAnchor] = useState<Cell | null>(null);
  const [miss, setMiss] = useState(false);
  const start = useRef<Cell | null>(null);
  const moved = useRef(false);
  const mistakes = useRef(0);
  const finished = useRef(false);

  const colorAt = new Map<string, string>();
  found.forEach((wi) => {
    for (const [r, c] of cellsOf(puzzle.words[wi])) colorAt.set(`${r},${c}`, COLORS[wi % COLORS.length]);
  });
  const selKeys = new Set(sel.map(([r, c]) => `${r},${c}`));

  const check = (cells: Cell[]) => {
    const i = matchSelection(puzzle.words, cells);
    if (i >= 0 && !found.includes(i)) {
      const now = [...found, i];
      setFound(now);
      sounds.good();
      if (now.length === puzzle.words.length && !finished.current) {
        finished.current = true;
        window.setTimeout(() => onDone({ mistakes: mistakes.current }), 900);
      }
    } else if (i < 0 && cells.length >= 2) {
      mistakes.current += 1;
      sounds.oops();
      setMiss(true);
      window.setTimeout(() => setMiss(false), 450);
    }
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    const cell = cellFromPoint(e.clientX, e.clientY);
    if (!cell) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* Some old browsers refuse. Dragging still works inside the grid. */
    }
    start.current = cell;
    moved.current = false;
    setSel([cell]);
  };

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    const cell = cellFromPoint(e.clientX, e.clientY);
    if (!cell) return;
    if (cell[0] !== start.current[0] || cell[1] !== start.current[1]) moved.current = true;
    setSel(lineBetween(start.current, cell));
  };

  const up = () => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    if (moved.current) {
      setAnchor(null);
      check(selRef.current);
      setSel([]);
      return;
    }
    // A tap. First tap sets the start. The second tap sets the end.
    sounds.tap();
    if (anchor && (anchor[0] !== s[0] || anchor[1] !== s[1]) && (anchor[0] === s[0] || anchor[1] === s[1])) {
      check(lineBetween(anchor, s));
      setAnchor(null);
      setSel([]);
    } else {
      setAnchor(s);
      setSel([s]);
    }
  };

  return (
    <div className="ws-wrap">
      {theme && (
        <div className="ws-theme">
          <Pic id={theme.icon} preferArt size={40} decorative /> {theme.name}
        </div>
      )}
      <div
        className={`play-card ws-grid ${miss ? "miss" : ""}`}
        style={{ ["--n" as string]: puzzle.size }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => {
          start.current = null;
          setSel([]);
        }}
        role="grid"
        aria-label="Letter grid"
      >
        {puzzle.grid.map((row, r) =>
          row.map((ch, c) => {
            const k = `${r},${c}`;
            const bg = colorAt.get(k);
            return (
              <div key={k} data-r={r} data-c={c} className={`ws-cell ${selKeys.has(k) ? "sel" : ""}`} style={bg ? { background: bg } : undefined} role="gridcell">
                {ch}
              </div>
            );
          }),
        )}
      </div>
      <ul className="ws-list" aria-label="Words to find">
        {puzzle.words.map((w, i) => (
          <li key={w.word + i}>
            <div className={`ws-word ${found.includes(i) ? "found" : ""}`}>
              <Pic id={w.itemId} preferArt size={48} decorative />
              <span>{w.word}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
