import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { SIGHT_WORD_PICS } from "../../data/sight-words";
import { Pic, picLabel } from "../../art/Pic";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const [up, setUp] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [shake, setShake] = useState<number[]>([]);
  const misses = useRef(0);
  const busy = useRef(false);
  const done = useRef(false);

  const flip = (id: number) => {
    if (busy.current || done.current || up.includes(id)) return;
    const card = puzzle.cards[id];
    if (matched.has(card.word)) return;
    sounds.tap();
    const now = [...up, id];
    setUp(now);
    if (now.length < 2) return;
    const [a, b] = now.map((i) => puzzle.cards[i]);
    busy.current = true;
    if (a.word === b.word) {
      setTimeout(() => {
        sounds.good();
        const m = new Set(matched).add(a.word);
        setMatched(m);
        setUp([]);
        busy.current = false;
        if (m.size === puzzle.pairs) {
          done.current = true;
          notify("You found all the pairs!", "success", 1500);
          // Some misses are normal in a memory game. Only misses past one per pair count.
          setTimeout(() => onDone({ mistakes: Math.floor(Math.max(0, misses.current - puzzle.pairs) / 2) }), 1200);
        }
      }, 350);
    } else {
      misses.current += 1;
      setTimeout(() => {
        sounds.oops();
        setShake(now);
      }, 500);
      setTimeout(() => {
        setShake([]);
        setUp([]);
        busy.current = false;
      }, 1100);
    }
  };

  return (
    <div className="wp-grid" style={{ gridTemplateColumns: `repeat(${puzzle.cols}, minmax(0, 1fr))`, ["--wide-cols" as string]: Math.ceil(puzzle.cards.length / 2) }}>
      {puzzle.cards.map((c) => {
        const open = up.includes(c.id) || matched.has(c.word);
        return (
          <button
            key={c.id}
            type="button"
            className={`wp-card ${open ? "open" : ""} ${matched.has(c.word) ? "matched" : ""} ${shake.includes(c.id) ? "wp-shake" : ""}`}
            onClick={() => flip(c.id)}
            aria-label={open ? (c.face === "pic" || c.face === "same" ? `Picture of ${c.face === "same" ? picLabel(c.word) : c.word}` : c.word) : "Card, face down"}
          >
            <motion.span
              key={open ? "front" : "back"}
              className={open ? "wp-face wp-front" : "wp-face wp-back"}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.18 }}
              aria-hidden="true"
            >
              {!open ? <Pic id="star" size="60%" decorative /> : c.face === "same" ? <Pic id={c.word} size="75%" decorative /> : c.face === "pic" ? <Pic id={SIGHT_WORD_PICS[c.word]} size="75%" decorative /> : <span className="wp-word">{c.word}</span>}
            </motion.span>
          </button>
        );
      })}
    </div>
  );
}
