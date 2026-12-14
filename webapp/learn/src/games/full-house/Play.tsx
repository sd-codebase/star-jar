import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate, prizesDone, PRIZES, PRIZE_NAMES, MAX_NUMBER, type Prize, type Ticket } from "./generator";
import { ITEMS } from "../../art/registry";
import { Art } from "../../art/Art";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "./style.css";
import { UiIcon } from "../../art/soft3d/UiIcon";

const MAX_PLAYERS = 12;
const ANIMALS = ["lion", "tiger", "cat", "dog", "frog", "rabbit", "bear", "fox", "monkey", "pig", "owl", "elephant", "spider", "cow", "sheep", "goat", "horse", "hen", "duck", "mouse", "zebra", "giraffe"];
const COLORS = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7", "#ec4899", "#14b8a6", "#f97316", "#6366f1", "#84cc16", "#0ea5e9", "#d946ef"];

type Player = { animal: string; name: string; color: string };

const animalName = (id: string) => {
  const l = ITEMS[id]?.label ?? id;
  return l.charAt(0).toUpperCase() + l.slice(1);
};

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const animals = useMemo(() => ANIMALS.filter((id) => ITEMS[id]), []);
  const [players, setPlayers] = useState<Player[]>(() => [0, 1].map((i) => ({ animal: animals[i], name: animalName(animals[i]), color: COLORS[i] })));
  const [autoMark, setAutoMark] = useState(difficulty <= 5);
  const [started, setStarted] = useState(false);

  const setCount = (n: number) => {
    const count = Math.max(1, Math.min(MAX_PLAYERS, n));
    setPlayers((ps) => {
      const next = ps.slice(0, count);
      while (next.length < count) {
        const free = animals.find((a) => !next.some((p) => p.animal === a)) ?? animals[0];
        next.push({ animal: free, name: animalName(free), color: COLORS[next.length] });
      }
      return next;
    });
    sounds.tap();
  };

  /** Tap a face to change the animal. Keeps every animal different. */
  const nextAnimal = (i: number) => {
    setPlayers((ps) => {
      const used = new Set(ps.map((p) => p.animal));
      const start = animals.indexOf(ps[i].animal);
      for (let k = 1; k <= animals.length; k++) {
        const a = animals[(start + k) % animals.length];
        if (!used.has(a)) {
          const keepName = ps[i].name !== animalName(ps[i].animal);
          return ps.map((p, j) => (j === i ? { ...p, animal: a, name: keepName ? p.name : animalName(a) } : p));
        }
      }
      return ps;
    });
    sounds.pop();
  };

  if (!started) {
    return (
      <div className="fh-setup">
        <h2>How many players?</h2>
        <div className="fh-stepper">
          <button type="button" onClick={() => setCount(players.length - 1)} disabled={players.length <= 1} aria-label="Fewer players">−</button>
          <span className="fh-count">{players.length}</span>
          <button type="button" onClick={() => setCount(players.length + 1)} disabled={players.length >= MAX_PLAYERS} aria-label="More players">+</button>
        </div>
        <p className="fh-hint">Tap a face to change the animal. Type a name if you like.</p>
        <ul className="fh-player-list">
          {players.map((p, i) => (
            <li key={i} style={{ borderColor: p.color }}>
              <button type="button" className="fh-face-btn" onClick={() => nextAnimal(i)} aria-label={`Change animal for player ${i + 1}`}>
                <Art id={p.animal} size="100%" decorative />
              </button>
              <input
                value={p.name}
                maxLength={14}
                aria-label={`Name for player ${i + 1}`}
                onChange={(e) => setPlayers((ps) => ps.map((q, j) => (j === i ? { ...q, name: e.target.value } : q)))}
              />
            </li>
          ))}
        </ul>
        <label className="fh-toggle">
          <input type="checkbox" checked={autoMark} onChange={(e) => setAutoMark(e.target.checked)} />
          Auto mark tickets (best for little ones)
        </label>
        <button
          type="button"
          className="big-btn go"
          onClick={() => {
            setPlayers((ps) => ps.map((p) => ({ ...p, name: p.name.trim() || animalName(p.animal) })));
            setStarted(true);
            sounds.good();
            notify(autoMark ? "Let's play! Tap the green button to call a number." : "Let's play! When your number shows, tap it on your ticket.", "info", 3500);
          }}
        >
          Start ▶
        </button>
      </div>
    );
  }
  return <HousieGame seed={seed} players={players} autoMark={autoMark} onDone={onDone} />;
}

type Win = { prize: Prize; players: number[] };

function HousieGame({ seed, players, autoMark, onDone }: { seed: number; players: Player[]; autoMark: boolean; onDone: PlayProps["onDone"] }) {
  const game = useMemo(() => generate(seed, players.length), [seed, players.length]);
  const [callCount, setCallCount] = useState(0);
  const [marked, setMarked] = useState<Set<number>[]>(() => players.map(() => new Set()));
  const [wins, setWins] = useState<Win[]>([]);
  const [banner, setBanner] = useState<string | null>(null);
  const [shake, setShake] = useState<string | null>(null);
  const [autoCall, setAutoCall] = useState(false);
  // Phones show tickets first. The 1-90 board can be opened with a button.
  const [showBoard, setShowBoard] = useState(() => window.innerWidth > 700);
  const finished = useRef(false);

  const called = useMemo(() => new Set(game.calls.slice(0, callCount)), [game.calls, callCount]);
  const current = callCount > 0 ? game.calls[callCount - 1] : null;
  const recent = game.calls.slice(Math.max(0, callCount - 6), Math.max(0, callCount - 1)).reverse();
  const fullWon = wins.some((w) => w.prize === "full");
  const over = fullWon || callCount >= MAX_NUMBER;

  // Give out any prize a ticket has just finished. Players who finish at the same moment share it.
  const award = (marks: Set<number>[]) => {
    const taken = new Set(wins.map((w) => w.prize));
    const newWins: Win[] = [];
    for (const prize of PRIZES) {
      if (taken.has(prize)) continue;
      const who = players.map((_, i) => i).filter((i) => prizesDone(game.tickets[i], marks[i]).includes(prize));
      if (who.length) newWins.push({ prize, players: who });
    }
    if (!newWins.length) return;
    setWins((w) => [...w, ...newWins]);
    const text = newWins.map((w) => `${w.players.map((i) => players[i].name).join(" and ")} ${w.players.length > 1 ? "win" : "wins"} ${PRIZE_NAMES[w.prize]}!`).join(" ");
    setBanner(text);
    window.setTimeout(() => setBanner(null), 3500);
    sounds.win();
  };

  const callNext = () => {
    if (over) return;
    const n = game.calls[callCount];
    const count = callCount + 1;
    setCallCount(count);
    sounds.pop();
    if (autoMark) {
      const next = marked.map((m, i) => (game.tickets[i].cells.flat().includes(n) ? new Set(m).add(n) : m));
      setMarked(next);
      award(next);
    }
  };

  const tapCell = (p: number, n: number) => {
    if (autoMark || over || marked[p].has(n)) return;
    if (!called.has(n)) {
      sounds.oops();
      setShake(`${p}-${n}`);
      window.setTimeout(() => setShake(null), 450);
      notify(`${n} is not called yet.`, "warning");
      return;
    }
    sounds.good();
    const next = marked.map((m, i) => (i === p ? new Set(m).add(n) : m));
    setMarked(next);
    award(next);
  };

  // Auto call: a new number every 7 seconds. Stops at the end.
  useEffect(() => {
    if (!autoCall || over) return;
    const t = window.setTimeout(callNext, 7000);
    return () => window.clearTimeout(t);
  });

  // The game ends at the first Full House, or when all 90 numbers are called.
  useEffect(() => {
    if (!over || finished.current) return;
    finished.current = true;
    setAutoCall(false);
    if (!fullWon) notify("All the numbers are called! Well played!", "info", 4000);
    const t = window.setTimeout(() => onDone({ mistakes: 0 }), 5000);
    return () => window.clearTimeout(t);
  }, [over, fullWon, onDone]);

  const prizesOf = (i: number) => wins.filter((w) => w.players.includes(i)).map((w) => w.prize);

  return (
    <div className="fh-game">
      <section className="fh-caller play-card">
        <div className="fh-call-row">
          {/* A new key gives each number a fresh ball that rolls in. Only one ball is ever on screen. */}
          <motion.div
            key={current ?? "none"}
            className="fh-ball"
            initial={{ scale: 0.4, rotate: -120 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", bounce: 0.45, duration: 0.5 }}
            aria-live="polite"
            aria-label={current ? `Number ${current}` : "No number yet"}
          >
            {current ?? "?"}
          </motion.div>
          <div className="fh-call-info">
            <button type="button" className="big-btn go fh-call-btn" onClick={callNext} disabled={over || autoCall}>
              {callCount === 0 ? "Call first number" : "Call next"}
            </button>
            <div className="fh-call-tools">
              <span className="fh-called">{callCount} / {MAX_NUMBER} called</span>
              <button type="button" className="small-btn" onClick={() => setAutoCall((a) => !a)} disabled={over} aria-pressed={autoCall}>
                {autoCall ? "⏸ Stop auto" : "▶ Auto call"}
              </button>
              <button type="button" className="small-btn" onClick={() => setShowBoard((s) => !s)} aria-pressed={showBoard}>
                {showBoard ? "Hide board" : "Show board"}
              </button>
            </div>
            {recent.length > 0 && (
              <div className="fh-recent" aria-label="Last numbers">
                {recent.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </div>
            )}
          </div>
        </div>
        {showBoard && (
          <div className="fh-board" aria-label="Numbers called so far">
            {Array.from({ length: MAX_NUMBER }, (_, i) => i + 1).map((n) => (
              <span key={n} className={n === current ? "now" : called.has(n) ? "on" : ""}>
                {n}
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="fh-prizes" aria-label="Prizes">
        {PRIZES.map((p) => {
          const w = wins.find((x) => x.prize === p);
          return (
            <div key={p} className={`fh-prize ${w ? "won" : ""}`}>
              <span className="fh-prize-name">{PRIZE_NAMES[p]}</span>
              <span className="fh-prize-who">
                {w ? w.players.map((i) => <Art key={i} id={players[i].animal} size={28} />) : "—"}
              </span>
            </div>
          );
        })}
      </section>

      <AnimatePresence>
        {banner && (
          <motion.div className="fh-banner" initial={{ y: -30, opacity: 0, scale: 0.8 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ opacity: 0 }} role="status">
            <UiIcon name="party" size="1.3em" /> {banner}
          </motion.div>
        )}
      </AnimatePresence>

      <section className={`fh-tickets ${players.length === 1 ? "one" : ""}`}>
        {players.map((p, i) => (
          <TicketCard
            key={i}
            ticket={game.tickets[i]}
            player={p}
            marked={marked[i]}
            called={called}
            prizes={prizesOf(i)}
            canTap={!autoMark && !over}
            shake={shake}
            index={i}
            onTap={(n) => tapCell(i, n)}
          />
        ))}
      </section>
    </div>
  );
}

function TicketCard({
  ticket,
  player,
  marked,
  called,
  prizes,
  canTap,
  shake,
  index,
  onTap,
}: {
  ticket: Ticket;
  player: Player;
  marked: Set<number>;
  called: Set<number>;
  prizes: Prize[];
  canTap: boolean;
  shake: string | null;
  index: number;
  onTap: (n: number) => void;
}) {
  return (
    <div className={`fh-ticket ${prizes.includes("full") ? "winner" : ""}`} style={{ borderColor: player.color }}>
      <div className="fh-ticket-head" style={{ background: player.color }}>
        <span className="fh-ticket-face">
          <Art id={player.animal} size="100%" decorative />
        </span>
        <span className="fh-ticket-name">{player.name}</span>
        <span className="fh-ticket-score">{marked.size}/15</span>
      </div>
      {prizes.length > 0 && (
        <div className="fh-ticket-prizes">
          {prizes.map((p) => (
            <span key={p}><UiIcon name="medal" size="1.3em" /> {PRIZE_NAMES[p]}</span>
          ))}
        </div>
      )}
      <div className="fh-grid" role="grid" aria-label={`${player.name}'s ticket`}>
        {ticket.cells.flatMap((row, r) =>
          row.map((n, c) =>
            n === null ? (
              <span key={`${r}-${c}`} className="fh-cell empty" aria-hidden />
            ) : (
              <button
                key={`${r}-${c}`}
                type="button"
                className={`fh-cell ${marked.has(n) ? "marked" : ""} ${shake === `${index}-${n}` ? "fh-shake" : ""}`}
                style={marked.has(n) ? { ["--dab" as string]: player.color } : undefined}
                onClick={() => onTap(n)}
                disabled={!canTap && !marked.has(n)}
                aria-label={`${n}${marked.has(n) ? ", marked" : called.has(n) ? ", called" : ""}`}
              >
                {n}
              </button>
            ),
          ),
        )}
      </div>
    </div>
  );
}
