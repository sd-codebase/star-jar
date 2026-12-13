import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { cellsOf, generate, type Entry } from "./generator";
import { pictureWords } from "../../data/picture-words";
import { Art } from "../../art/Art";
import { sounds } from "../../shared/sounds";
import "./style.css";

const key = (r: number, c: number) => `${r},${c}`;

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty, pictureWords()), [seed, difficulty]);
  const { entries } = puzzle;

  // The answer letter for every cell, and the clue number shown in it.
  const { answer, numAt } = useMemo(() => {
    const answer = new Map<string, string>();
    const numAt = new Map<string, number>();
    for (const e of entries) {
      cellsOf(e).forEach(([r, c], i) => answer.set(key(r, c), e.word[i]));
      numAt.set(key(e.row, e.col), e.num);
    }
    return { answer, numAt };
  }, [entries]);

  const [filled, setFilled] = useState<Set<string>>(new Set());
  const [active, setActive] = useState(0);
  const [cursor, setCursor] = useState<string>(key(entries[0].row, entries[0].col));
  const [badKey, setBadKey] = useState<string | null>(null);
  const mistakes = useRef(0);
  const finished = useRef(false);

  const cellKeys = (e: Entry) => cellsOf(e).map(([r, c]) => key(r, c));
  const isDone = (e: Entry, f: Set<string>) => cellKeys(e).every((k) => f.has(k));
  const firstEmpty = (e: Entry, f: Set<string>) => cellKeys(e).find((k) => !f.has(k)) ?? cellKeys(e)[0];

  const choose = (i: number) => {
    sounds.tap();
    setActive(i);
    setCursor(firstEmpty(entries[i], filled));
  };

  const tapCell = (k: string) => {
    const mine = entries.map((e, i) => (cellKeys(e).includes(k) ? i : -1)).filter((i) => i >= 0);
    if (mine.length === 0) return;
    sounds.tap();
    let next = mine.includes(active) ? active : mine[0];
    // Tapping the same cell again switches between across and down.
    if (k === cursor && mine.length > 1) next = mine.find((i) => i !== active) ?? next;
    setActive(next);
    setCursor(k);
  };

  const press = (letter: string) => {
    if (finished.current) return;
    if (filled.has(cursor)) {
      setCursor(firstEmpty(entries[active], filled));
      return;
    }
    if (answer.get(cursor) !== letter) {
      mistakes.current += 1;
      sounds.oops();
      setBadKey(letter);
      window.setTimeout(() => setBadKey(null), 450);
      return;
    }
    sounds.pop();
    const f = new Set(filled);
    f.add(cursor);
    setFilled(f);

    const e = entries[active];
    if (isDone(e, f)) {
      sounds.good();
    }
    if (entries.every((x) => isDone(x, f))) {
      finished.current = true;
      window.setTimeout(() => onDone({ mistakes: mistakes.current }), 900);
      return;
    }
    if (!isDone(e, f)) {
      setCursor(firstEmpty(e, f));
      return;
    }
    // This word is done. Go to the next word that is not done.
    const order = entries.map((_, i) => (active + 1 + i) % entries.length);
    const nextI = order.find((i) => !isDone(entries[i], f));
    if (nextI !== undefined) {
      setActive(nextI);
      setCursor(firstEmpty(entries[nextI], f));
    }
  };

  const activeCells = new Set(cellKeys(entries[active]));

  return (
    <div className="cw-wrap">
      <div className="cw-clues" aria-label="Picture clues">
        {entries.map((e, i) => (
          <button
            key={`${e.num}-${e.dir}`}
            type="button"
            className={`cw-clue ${i === active ? "active" : ""} ${isDone(e, filled) ? "done" : ""}`}
            onClick={() => choose(i)}
            aria-label={`${e.num} ${e.dir}: ${e.word}`}
          >
            <span className="cw-num">{e.num}</span>
            <span className="cw-dir">{e.dir === "across" ? "➡" : "⬇"}</span>
            <Art id={e.itemId} size={52} decorative />
          </button>
        ))}
      </div>

      <div className="play-card cw-board" style={{ ["--rows" as string]: puzzle.rows, ["--cols" as string]: puzzle.cols }}>
        {Array.from({ length: puzzle.rows }, (_, r) =>
          Array.from({ length: puzzle.cols }, (_, c) => {
            const k = key(r, c);
            if (!answer.has(k)) return <div key={k} className="cw-empty" />;
            return (
              <button
                key={k}
                type="button"
                className={`cw-cell ${activeCells.has(k) ? "in-word" : ""} ${k === cursor ? "cursor" : ""} ${filled.has(k) ? "ok" : ""}`}
                onClick={() => tapCell(k)}
                aria-label={filled.has(k) ? answer.get(k) : "empty box"}
              >
                {numAt.has(k) && <span className="cw-cellnum">{numAt.get(k)}</span>}
                {filled.has(k) ? answer.get(k)!.toUpperCase() : ""}
              </button>
            );
          }),
        )}
      </div>

      <div className="cw-keys" aria-label="Letter keys">
        {puzzle.keys.map((l) => (
          <motion.button
            key={l}
            type="button"
            className="cw-key"
            onClick={() => press(l)}
            animate={badKey === l ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
            whileTap={{ scale: 0.9 }}
          >
            {l.toUpperCase()}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
