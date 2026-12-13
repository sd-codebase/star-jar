import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { centre, generate, move, nextPlayer, place, SIZE, type Board } from "./generator";
import { DiceFace, Ladder, linkPath, Snake } from "./draw";
import { ITEMS } from "../../art/registry";
import { Art } from "../../art/Art";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import { wait } from "../../shared/ui";
import "./style.css";
import { UiDrawing, UiIcon } from "../../art/soft3d/UiIcon";

/** Animals players can pick. Only ones that have a picture are shown. */
const ANIMALS = ["lion", "tiger", "cat", "dog", "frog", "rabbit", "bear", "fox", "monkey", "pig", "owl", "elephant", "spider"];
const PLAYER_COLORS = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b"];
/** Small fixed nudge per player so tokens on one square do not hide each other. */
const NUDGE = [
  [-1.8, -1.8],
  [1.8, -1.8],
  [-1.8, 1.8],
  [1.8, 1.8],
];

/** Keeps a token (8.5% wide) fully on the board. */
const inside = (v: number) => Math.min(95.5, Math.max(4.5, v));

type Player = { animal: string; name: string; color: string };

const nameOf = (id: string) => {
  const label = ITEMS[id]?.label ?? id;
  return label.charAt(0).toUpperCase() + label.slice(1);
};

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const board = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const [count, setCount] = useState<number | null>(null);
  const [picks, setPicks] = useState<string[]>([]);
  const [exact, setExact] = useState(true);
  const animals = useMemo(() => ANIMALS.filter((id) => ITEMS[id]), []);

  if (count === null) {
    return (
      <div className="sl-setup">
        <h2>How many players?</h2>
        <div className="sl-count">
          {[2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              className="sl-count-btn"
              onClick={() => {
                sounds.good();
                setCount(n);
                notify("Player 1, pick your animal!", "info");
              }}
            >
              <span className="sl-count-num">{n}</span>
              <span className="sl-count-faces" aria-hidden>
                {Array.from({ length: n }, (_, i) => (
                  <span key={i} style={{ background: PLAYER_COLORS[i] }} />
                ))}
              </span>
            </button>
          ))}
        </div>
        <label className="sl-exact">
          <input type="checkbox" checked={exact} onChange={(e) => setExact(e.target.checked)} />
          Must land on 100 exactly
        </label>
      </div>
    );
  }

  if (picks.length < count) {
    const who = picks.length;
    return (
      <div className="sl-setup">
        <h2>
          <span className="sl-dot" style={{ background: PLAYER_COLORS[who] }} /> Player {who + 1}, pick your animal!
        </h2>
        <div className="sl-pick-grid">
          {animals.map((id) => {
            const taken = picks.indexOf(id);
            return (
              <button
                key={id}
                type="button"
                className={`sl-pick ${taken >= 0 ? "taken" : ""}`}
                style={taken >= 0 ? { borderColor: PLAYER_COLORS[taken] } : undefined}
                disabled={taken >= 0}
                aria-label={nameOf(id)}
                onClick={() => {
                  sounds.good();
                  const next = [...picks, id];
                  setPicks(next);
                  notify(next.length < count ? `Player ${next.length + 1}, pick your animal!` : `Let's play! ${nameOf(next[0])} goes first.`, "info");
                }}
              >
                <Art id={id} size="100%" />
                {taken >= 0 && (
                  <span className="sl-pick-tag" style={{ background: PLAYER_COLORS[taken] }}>
                    P{taken + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {picks.length > 0 && (
          <button type="button" className="small-btn" onClick={() => setPicks(picks.slice(0, -1))}>
            ↩ Undo
          </button>
        )}
      </div>
    );
  }

  const players: Player[] = picks.map((animal, i) => ({ animal, name: nameOf(animal), color: PLAYER_COLORS[i] }));
  return <Game board={board} players={players} exact={exact} onDone={onDone} />;
}

type XY = { x: number; y: number };

function Game({ board, players, exact, onDone }: { board: Board; players: Player[]; exact: boolean; onDone: PlayProps["onDone"] }) {
  const [squares, setSquares] = useState<number[]>(() => players.map(() => 1));
  const [xy, setXy] = useState<XY[]>(() => players.map(() => centre(1)));
  const [turn, setTurn] = useState(0);
  const [face, setFace] = useState(1);
  const [rolling, setRolling] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [winner, setWinner] = useState<number | null>(null);
  const alive = useRef(true);
  const squaresRef = useRef(squares);
  squaresRef.current = squares;

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const current = players[turn];

  const setOne = <T,>(list: T[], i: number, v: T) => list.map((x, k) => (k === i ? v : x));

  const roll = async () => {
    if (busy || winner !== null) return;
    setBusy(true);
    setRolling(true);
    setNote("");
    sounds.tap();
    // The dice tumbles for a moment. The player's face bounces beside it.
    for (let i = 0; i < 9; i++) {
      setFace(1 + Math.floor(Math.random() * 6));
      await wait(70);
    }
    const value = 1 + Math.floor(Math.random() * 6);
    setFace(value);
    setRolling(false);
    if (!alive.current) return;
    await wait(500);

    const who = turn;
    const from = squaresRef.current[who];
    const r = move(board, from, value, exact);

    if (r.blocked) {
      const need = SIZE - from;
      setNote(`${current.name} needs a ${need} to win!`);
      await wait(1400);
    } else {
      // Hop one square at a time.
      for (const n of r.steps) {
        if (!alive.current) return;
        setXy((p) => setOne(p, who, centre(n)));
        sounds.pop();
        await wait(260);
      }
      if (r.link) {
        const up = r.link.kind === "ladder";
        setNote(up ? "Up the ladder!" : "Oh no! A snake!");
        if (up) sounds.good();
        else sounds.oops();
        await wait(500);
        for (const p of linkPath(r.link, up ? 10 : 16)) {
          if (!alive.current) return;
          setXy((list) => setOne(list, who, p));
          await wait(up ? 70 : 60);
        }
      }
      setSquares((s) => setOne(s, who, r.final));
      setXy((p) => setOne(p, who, centre(r.final)));
      await wait(250);

      if (r.final === SIZE) {
        setWinner(who);
        sounds.win();
        notify(`${current.name} wins! Hooray!`, "success", 2800);
        await wait(2800);
        if (alive.current) onDone({ mistakes: 0 });
        return;
      }
    }

    const next = nextPlayer(who, value, players.length);
    if (value === 6) {
      setNote("Six! Roll again!");
    }
    setTurn(next);
    setBusy(false);
  };

  return (
    <div className="sl-game">
      <div className="play-card sl-board-card">
        <div className="sl-board">
          <svg viewBox="0 0 100 100" className="sl-svg" role="img" aria-label="Snakes and ladders board">
            {Array.from({ length: SIZE }, (_, i) => {
              const n = i + 1;
              const { row, col } = place(n);
              const tint = (row + col) % 2 === 0 ? "#fff7d6" : "#ffe4b5";
              return (
                <g key={n}>
                  <rect x={col * 10} y={row * 10} width="10" height="10" fill={n === SIZE ? "#fde047" : n === 1 ? "#bbf7d0" : tint} />
                  <text x={col * 10 + 1} y={row * 10 + 3.2} className="sl-num">
                    {n}
                  </text>
                </g>
              );
            })}
            <g transform="translate(1.5 3.6) scale(0.07)" aria-hidden="true">
              <UiDrawing name="finish-flag" />
            </g>
            {board.links.filter((l) => l.kind === "ladder").map((l) => <Ladder key={`l${l.from}`} l={l} />)}
            {board.links.filter((l) => l.kind === "snake").map((l, i) => <Snake key={`s${l.from}`} l={l} index={i} />)}
          </svg>
          {players.map((p, i) => (
            <div
              key={p.animal}
              className={`sl-token ${i === turn ? "now" : ""}`}
              style={{
                left: `${inside(xy[i].x + NUDGE[i][0])}%`,
                top: `${inside(xy[i].y + NUDGE[i][1])}%`,
                borderColor: p.color,
                zIndex: i === turn ? 5 : 2,
              }}
            >
              <Art id={p.animal} size="100%" decorative />
            </div>
          ))}
        </div>
      </div>

      <div className="sl-side">
        <div className="sl-turn" style={{ borderColor: current.color }}>
          <motion.div
            className="sl-face"
            style={{ borderColor: current.color }}
            animate={rolling ? { y: [0, -14, 0], rotate: [0, -8, 8, 0] } : { y: 0, rotate: 0 }}
            transition={rolling ? { duration: 0.35, repeat: Infinity } : { duration: 0.2 }}
            key={current.animal}
          >
            <Art id={current.animal} size="100%" decorative />
          </motion.div>
          <div className="sl-turn-text">
            <b style={{ color: current.color }}>{winner !== null ? `${players[winner].name} wins!` : `${current.name}'s turn`}</b>
            <span>{note || (winner === null ? "Tap the dice!" : <UiIcon name="trophy" size="1.6em" />)}</span>
          </div>
          <motion.button
            type="button"
            className="sl-dice"
            onClick={roll}
            disabled={busy || winner !== null}
            aria-label={`Roll the dice for ${current.name}`}
            animate={rolling ? { rotate: [0, 90, 180, 270, 360] } : { rotate: 0 }}
            transition={rolling ? { duration: 0.5, repeat: Infinity, ease: "linear" } : { duration: 0.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <DiceFace value={face} />
          </motion.button>
        </div>

        <ul className="sl-players">
          {players.map((p, i) => (
            <li key={p.animal} className={i === turn ? "now" : ""} style={{ borderColor: p.color }}>
              <Art id={p.animal} size={40} decorative />
              <span className="sl-pname">{p.name}</span>
              <span className="sl-psq" style={{ background: p.color }}>
                {squares[i]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
