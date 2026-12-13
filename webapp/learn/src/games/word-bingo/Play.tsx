import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";
import { Pic } from "../../art/Pic";

/** Each player has an animal picture. */
const FACES = ["dog", "cat", "rabbit", "bear"];

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const [players, setPlayers] = useState<number | null>(null);
  if (players === null) {
    return (
      <div className="wb-setup">
        <h2>How many players?</h2>
        <div className="wb-counts">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              className="wb-count"
              onClick={() => {
                sounds.good();
                setPlayers(n);
                notify("Tap “Call a word”. Find it on your card!", "info", 3000);
              }}
              aria-label={`${n} ${n === 1 ? "player" : "players"}`}
            >
              <span className="wb-count-n">{n}</span>
              <span className="wb-count-faces">
                {FACES.slice(0, n).map((id) => (
                  <Pic key={id} id={id} size="1.3em" decorative />
                ))}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }
  return <Bingo seed={seed} difficulty={difficulty} players={players} onDone={onDone} />;
}

function Bingo({ seed, difficulty, players, onDone }: PlayProps & { players: number }) {
  const game = useMemo(() => generate(seed, difficulty, players), [seed, difficulty, players]);
  const [called, setCalled] = useState(0);
  const [marked, setMarked] = useState<Set<string>[]>(() => game.cards.map(() => new Set()));
  const [shake, setShake] = useState<string | null>(null);
  const [winner, setWinner] = useState<number | null>(null);
  const wrong = useRef(0);
  const calledWords = new Set(game.calls.slice(0, called));
  const current = called > 0 ? game.calls[called - 1] : null;

  useEffect(() => {
    if (winner === null) return;
    const t = window.setTimeout(() => onDone({ mistakes: Math.floor(wrong.current / 2) }), 2600);
    return () => window.clearTimeout(t);
  }, [winner, onDone]);

  const call = () => {
    if (called >= game.calls.length || winner !== null) return;
    sounds.pop();
    setCalled(called + 1);
  };

  const tap = (p: number, word: string) => {
    if (winner !== null || marked[p].has(word)) return;
    if (!calledWords.has(word)) {
      wrong.current += 1;
      sounds.oops();
      notify(`“${word}” is not called yet.`, "warning");
      setShake(`${p}:${word}`);
      window.setTimeout(() => setShake(null), 450);
      return;
    }
    sounds.good();
    const next = marked.map((m, i) => (i === p ? new Set(m).add(word) : m));
    setMarked(next);
    if (next[p].size === game.cards[p].length) {
      setWinner(p);
      sounds.win();
      notify(players === 1 ? "Bingo! Your card is full!" : `Bingo! Player ${p + 1} wins!`, "success", 2600);
    }
  };

  return (
    <div className="wb-wrap">
      <div className="wb-caller">
        <motion.div key={current ?? "none"} className="wb-word" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} aria-live="polite" aria-label={current ? `Called: ${current}` : "No word yet"}>
          {current ?? "?"}
        </motion.div>
        <button type="button" className="big-btn go wb-call" onClick={call} disabled={called >= game.calls.length || winner !== null}>
          {called === 0 ? "Call a word" : "Call next"}
        </button>
        <span className="wb-left">
          {called} / {game.calls.length}
        </span>
      </div>
      <div className={`wb-cards n${players}`}>
        {game.cards.map((card, p) => (
          <div key={p} className={`wb-card ${winner === p ? "win" : ""}`}>
            {players > 1 && (
              <div className="wb-who">
                <Pic id={FACES[p]} size="1.4em" decorative /> Player {p + 1}
              </div>
            )}
            <div className="wb-grid">
              {card.map((w) => (
                <motion.button
                  key={w}
                  type="button"
                  className={`wb-cell ${marked[p].has(w) ? "on" : ""}`}
                  onClick={() => tap(p, w)}
                  animate={shake === `${p}:${w}` ? { x: [0, -6, 6, -3, 3, 0] } : marked[p].has(w) ? { scale: [1, 1.12, 1] } : {}}
                  transition={{ duration: 0.35 }}
                  aria-label={`${w}${marked[p].has(w) ? ", marked" : ""}`}
                >
                  {w}
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
