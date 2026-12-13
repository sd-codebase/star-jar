import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, place, type Board, type Link } from "./generator";
import { itemsIn } from "../../art/registry";
import { Art } from "../../art/Art";
import { makeRng } from "../../shared/random";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import { wait } from "../../shared/ui";
import "./style.css";
import { UiIcon } from "../../art/soft3d/UiIcon";

const NAMES = ["You", "Grown-up"];
const PIPS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[25, 25], [50, 50], [75, 75]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]],
  6: [[28, 22], [28, 50], [28, 78], [72, 22], [72, 50], [72, 78]],
};

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const board = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const animals = useMemo(() => {
    // The spider is always one of the faces. The other 3 change each game.
    const rng = makeRng(seed);
    const ids = itemsIn("animal", "bug", "sea").map((i) => i.id).filter((id) => id !== "spider");
    return rng.shuffle([...rng.sample(ids, 3), "spider"]);
  }, [seed]);
  const [tokens, setTokens] = useState<string[]>([]);

  useEffect(() => {
    const t = window.setTimeout(() => notify("Who are you? Pick an animal.", "info"), 400);
    return () => window.clearTimeout(t);
  }, []);

  if (tokens.length < 2) {
    return (
      <div className="br-pick">
        <h2>{tokens.length === 0 ? "Who are you?" : "Grown-up, pick one!"}</h2>
        <div className="br-pick-grid">
          {animals.map((id) => (
            <button
              key={id}
              type="button"
              className={`br-pick-btn ${tokens.includes(id) ? "taken" : ""}`}
              disabled={tokens.includes(id)}
              onClick={() => {
                sounds.good();
                const next = [...tokens, id];
                setTokens(next);
                notify(next.length === 1 ? "Grown-up, now you pick one!" : "Let's play! You go first. Tap the dice.", "info");
              }}
            >
              <Art id={id} size="100%" />
              {tokens.indexOf(id) >= 0 && <span className="br-tag">{NAMES[tokens.indexOf(id)]}</span>}
            </button>
          ))}
        </div>
      </div>
    );
  }
  return <Race board={board} tokens={tokens} onDone={onDone} />;
}

function Race({ board, tokens, onDone }: { board: Board; tokens: string[]; onDone: PlayProps["onDone"] }) {
  const [pos, setPos] = useState([1, 1]);
  const [turn, setTurn] = useState(0);
  const [face, setFace] = useState(1);
  const [busy, setBusy] = useState(false);
  const [rolling, setRolling] = useState(false);
  const [winner, setWinner] = useState<number | null>(null);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const roll = async () => {
    if (busy || winner !== null) return;
    setBusy(true);
    setRolling(true);
    for (let i = 0; i < 8; i++) {
      setFace(1 + Math.floor(Math.random() * 6));
      sounds.tap();
      await wait(80);
    }
    const n = 1 + Math.floor(Math.random() * 6);
    setFace(n);
    setRolling(false);
    await wait(800);

    let p = pos[turn];
    for (let k = 0; k < n && p < board.size; k++) {
      p += 1;
      const now = p;
      setPos((old) => old.map((v, i) => (i === turn ? now : v)));
      sounds.pop();
      await wait(560);
      if (!alive.current) return;
    }

    const link: Link | undefined = board.links.find((l) => l.from === p);
    if (link) {
      await wait(250);
      if (link.kind === "ladder") {
        sounds.win();
        notify("Up the ladder!", "success");
      } else {
        sounds.oops();
        notify("Whee! Down the slide!", "warning");
      }
      p = link.to;
      const now = p;
      setPos((old) => old.map((v, i) => (i === turn ? now : v)));
      await wait(1100);
      if (!alive.current) return;
    }

    if (p >= board.size) {
      setWinner(turn);
      notify(turn === 0 ? "You won! Hooray!" : "Grown-up won! Well played!", "success");
      await wait(2200);
      if (alive.current) onDone({ mistakes: 0 });
      return;
    }
    const nextTurn = 1 - turn;
    setTurn(nextTurn);
    notify(nextTurn === 0 ? "Your turn!" : "Grown-up's turn!", "info");
    setBusy(false);
  };

  const { rows, cols } = board;
  const center = (n: number) => {
    const { row, col } = place(n, rows, cols);
    return { x: col * 100 + 50, y: row * 100 + 50 };
  };

  return (
    <div className="br-wrap">
      <div className="br-players">
        {tokens.map((id, i) => (
          <div key={id} className={`br-player ${turn === i && winner === null ? "now" : ""} ${winner === i ? "won" : ""}`}>
            <Art id={id} size={44} decorative />
            <span>{NAMES[i]}</span>
            {winner === i && <UiIcon name="trophy" size="1.6em" />}
          </div>
        ))}
      </div>

      <div className="br-board" style={{ aspectRatio: `${cols} / ${rows}` }}>
        <div className="br-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}>
          {Array.from({ length: board.size }, (_, k) => k + 1).map((n) => {
            const { row, col } = place(n, rows, cols);
            return (
              <div
                key={n}
                className={`br-sq ${(row + col) % 2 ? "b" : "a"} ${n === 1 ? "start" : ""} ${n === board.size ? "end" : ""}`}
                style={{ gridRow: row + 1, gridColumn: col + 1 }}
              >
                <span className="br-n">{n === board.size ? <UiIcon name="finish-flag" size="1.3em" /> : n}</span>
                {n === 1 && <span className="br-label">Start</span>}
              </div>
            );
          })}
        </div>
        <svg className="br-links" viewBox={`0 0 ${cols * 100} ${rows * 100}`} aria-hidden="true">
          {board.links.map((l) =>
            l.kind === "ladder" ? <Ladder key={`l${l.from}`} a={center(l.from)} b={center(l.to)} /> : <Slide key={`s${l.from}`} a={center(l.from)} b={center(l.to)} />,
          )}
        </svg>
        {tokens.map((id, i) => {
          const { row, col } = place(pos[i], rows, cols);
          return (
            <motion.div
              key={id}
              className="br-token"
              style={{ width: `${(100 / cols) * 0.62}%`, x: "-50%", y: "-50%" }}
              initial={false}
              animate={{
                left: `${((col + (i === 0 ? 0.3 : 0.7)) / cols) * 100}%`,
                top: `${((row + (i === 0 ? 0.36 : 0.64)) / rows) * 100}%`,
                scale: turn === i ? 1.12 : 1,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <Art id={id} size="100%" decorative />
            </motion.div>
          );
        })}
      </div>

      <button type="button" className={`br-dice ${busy ? "busy" : ""}`} onClick={roll} disabled={busy || winner !== null} aria-label="Roll the dice">
        <motion.svg viewBox="0 0 100 100" animate={rolling ? { rotate: [0, 90, 180, 270, 360] } : { rotate: 0 }} transition={rolling ? { duration: 0.4, repeat: Infinity } : {}}>
          <rect x="6" y="6" width="88" height="88" rx="18" fill="#fff" stroke="#3a2e39" strokeWidth="5" />
          {PIPS[face].map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r="9" fill="#ef4444" />
          ))}
        </motion.svg>
        <span>{busy ? "…" : turn === 0 ? "Your roll!" : "Grown-up roll"}</span>
      </button>
    </div>
  );
}

function Ladder({ a, b }: { a: { x: number; y: number }; b: { x: number; y: number } }) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const nx = (-dy / len) * 16;
  const ny = (dx / len) * 16;
  const rungs = Math.max(2, Math.floor(len / 32));
  return (
    <g stroke="#a16207" strokeWidth="7" strokeLinecap="round" opacity="0.92">
      <line x1={a.x + nx} y1={a.y + ny} x2={b.x + nx} y2={b.y + ny} />
      <line x1={a.x - nx} y1={a.y - ny} x2={b.x - nx} y2={b.y - ny} />
      {Array.from({ length: rungs }, (_, i) => {
        const t = (i + 0.5) / rungs;
        const x = a.x + dx * t;
        const y = a.y + dy * t;
        return <line key={i} x1={x + nx} y1={y + ny} x2={x - nx} y2={y - ny} strokeWidth="5" />;
      })}
    </g>
  );
}

function Slide({ a, b }: { a: { x: number; y: number }; b: { x: number; y: number } }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const cx = mx + (-dy / len) * 35;
  const cy = my + (dx / len) * 35;
  const d = `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`;
  return (
    <g fill="none" strokeLinecap="round" opacity="0.9">
      <path d={d} stroke="#7e22ce" strokeWidth="26" />
      <path d={d} stroke="#c084fc" strokeWidth="16" />
      <path d={d} stroke="#f3e8ff" strokeWidth="4" strokeDasharray="10 12" />
      <circle cx={a.x} cy={a.y} r="14" fill="#7e22ce" />
      <circle cx={b.x} cy={b.y} r="10" fill="#c084fc" stroke="#7e22ce" strokeWidth="4" />
    </g>
  );
}
