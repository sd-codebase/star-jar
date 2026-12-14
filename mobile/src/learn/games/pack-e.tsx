/** Play-together board games, plus the list for everything in pack E (the rest is in pack-e2.tsx). */
import Art from "@/art";
import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { Pressable, ScrollView, TextInput, View } from "react-native";
import Animated, { FadeInUp, FadeOut, cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withSpring, withTiming, Easing, ZoomIn } from "react-native-reanimated";
import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from "react-native-svg";
import { T } from "@/components/ui";
import { font } from "@/theme";
import { generate as raceBoard, place as racePlace, type Board as RaceBoard } from "@learn/games/board-race/generator";
import { generate as housie, prizesDone, PRIZES, PRIZE_NAMES, MAX_NUMBER, type Prize, type Ticket } from "@learn/games/full-house/generator";
import { centre, generate as snakeBoard, move, nextPlayer, place, SIZE, type Board, type Link } from "@learn/games/snakes-ladders/generator";
import type { PlayProps } from "@learn/games/types";
import { makeRng } from "@learn/shared/random";
import { Shake } from "../anim";
import { notify } from "../notify";
import { useRoom } from "../parts/pack-e-room";
import { sounds } from "../sounds";
import { C, Pic, PICS } from "../ui";
import { PLAYS as MORE } from "./pack-e2";

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
const shadow = "0 4px 0 rgba(58,46,87,0.14)";
const d6 = () => 1 + Math.floor(Math.random() * 6);
const nameOf = (id: string) => {
  const l = PICS[id]?.label ?? id;
  return l.charAt(0).toUpperCase() + l.slice(1);
};
/** Only animals that have their own picture, as on the web. */
const havePics = (ids: string[]) => ids.filter((id) => PICS[id]?.category);

/** False once the screen is gone, so a long turn stops. */
function useAlive() {
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  return alive;
}

const PIPS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[25, 25], [50, 50], [75, 75]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]],
  6: [[28, 22], [28, 50], [28, 78], [72, 22], [72, 50], [72, 78]],
};

/** A dice that turns round while it rolls. */
function Dice({ face, size, rolling, pip }: { face: number; size: number; rolling: boolean; pip: string }) {
  const turn = useSharedValue(0);
  useEffect(() => {
    if (rolling) turn.set(withRepeat(withTiming(360, { duration: 450, easing: Easing.linear }), -1));
    else {
      cancelAnimation(turn);
      turn.set(0);
    }
  }, [rolling, turn]);
  const spin = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.get()}deg` }] }));
  return (
    <Animated.View style={spin}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Rect x="6" y="6" width="88" height="88" rx="18" fill="#fff" stroke={C.ink} strokeWidth="5" />
        {PIPS[face].map(([x, y], k) => (
          <Circle key={k} cx={x} cy={y} r="9" fill={pip} />
        ))}
      </Svg>
    </Animated.View>
  );
}

/** A player's piece, moved with its middle at (x, y). */
function Token({ x, y, size, big, spring, z, ring, id }: { x: number; y: number; size: number; big: boolean; spring?: boolean; z: number; ring?: string; id: string }) {
  const px = useSharedValue(x);
  const py = useSharedValue(y);
  const s = useSharedValue(1);
  useEffect(() => {
    const go = (v: number) => (spring ? withSpring(v, { stiffness: 260, damping: 18, mass: 1 }) : withTiming(v, { duration: 220 }));
    px.set(go(x));
    py.set(go(y));
    s.set(withTiming(big ? (spring ? 1.12 : 1.18) : 1, { duration: 200 }));
  }, [x, y, big, spring, px, py, s]);
  const at = useAnimatedStyle(() => ({ transform: [{ translateX: px.get() - size / 2 }, { translateY: py.get() - size / 2 }, { scale: s.get() }] }));
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, width: size, height: size, zIndex: z, alignItems: "center", justifyContent: "center" }, ring ? { borderRadius: size / 2, borderWidth: 2, borderColor: ring, backgroundColor: "#fff" } : null, at]}>
      <Pic id={id} size={ring ? size - 5 : size} />
    </Animated.View>
  );
}

/* ---------- Board Race ---------- */

const NAMES = ["You", "Grown-up"];

/** A square's number on a pale patch, readable even where a ladder or snake crosses it. */
function BoardNumber({ n, x, y, fill }: { n: number; x: number; y: number; fill: string }) {
  const w = String(n).length * 16 + 10;
  return (
    <G>
      <Rect x={x} y={y} width={w} height="30" rx="9" fill="rgba(255,255,255,0.8)" />
      <SvgText x={x + w / 2} y={y + 25} fontSize="27" fontFamily={font[700]} fill={fill} textAnchor="middle">
        {String(n)}
      </SvgText>
    </G>
  );
}

function BoardRace({ seed, difficulty, onDone }: PlayProps) {
  const board = useMemo(() => raceBoard(seed, difficulty), [seed, difficulty]);
  const animals = useMemo(() => {
    // The spider is always one of the faces. The other 3 change each game.
    const rng = makeRng(seed);
    const ids = Object.keys(PICS).filter((id) => ["animal", "bug", "sea"].includes(PICS[id].category ?? "") && id !== "spider");
    return rng.shuffle([...rng.sample(ids, 3), "spider"]);
  }, [seed]);
  const [tokens, setTokens] = useState<string[]>([]);
  const room = useRoom("board-race");

  useEffect(() => {
    const t = setTimeout(() => notify("Who are you? Pick an animal.", "info"), 400);
    return () => clearTimeout(t);
  }, []);

  if (tokens.length < 2) {
    const tile = Math.floor(Math.min(200, (Math.min(room.w, 420) - 14) / 2, (room.h - 70) / 2));
    return (
      <>
        <T w={700} style={{ fontSize: 26, color: C.ink }}>{tokens.length === 0 ? "Who are you?" : "Grown-up, pick one!"}</T>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 14, width: tile * 2 + 14 }}>
          {animals.map((id) => {
            const taken = tokens.indexOf(id);
            return (
              <Pressable
                key={id}
                accessibilityLabel={nameOf(id)}
                disabled={taken >= 0}
                onPress={() => {
                  sounds.good();
                  const next = [...tokens, id];
                  setTokens(next);
                  notify(next.length === 1 ? "Grown-up, now you pick one!" : "Let's play! You go first. Tap the dice.", "info");
                }}
                style={{ width: tile, height: tile, borderRadius: 24, borderWidth: 4, borderColor: taken >= 0 ? C.go : C.line, backgroundColor: taken >= 0 ? "#f0fdf4" : C.card, alignItems: "center", justifyContent: "center", boxShadow: shadow }}
              >
                <Pic id={id} size={tile - 36} />
                {taken >= 0 && (
                  <View style={{ position: "absolute", bottom: 6, borderRadius: 12, backgroundColor: C.go, paddingHorizontal: 10 }}>
                    <T w={700} style={{ fontSize: 15, color: "#fff" }}>{NAMES[taken]}</T>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      </>
    );
  }
  return <Race board={board} tokens={tokens} onDone={onDone} />;
}

function Race({ board, tokens, onDone }: { board: RaceBoard; tokens: string[]; onDone: PlayProps["onDone"] }) {
  const [pos, setPos] = useState([1, 1]);
  const [turn, setTurn] = useState(0);
  const [face, setFace] = useState(1);
  const [busy, setBusy] = useState(false);
  const [rolling, setRolling] = useState(false);
  const [winner, setWinner] = useState<number | null>(null);
  const alive = useAlive();
  const room = useRoom("board-race");
  const { rows, cols } = board;
  const width = Math.min(520, room.w, ((room.h - 46 - 76 - 24 - 8) * cols) / rows + 8);
  const cell = (width - 8) / cols;

  const roll = async () => {
    if (busy || winner !== null) return;
    setBusy(true);
    setRolling(true);
    for (let i = 0; i < 8; i++) {
      setFace(d6());
      sounds.pop();
      await wait(80);
    }
    const n = d6();
    setFace(n);
    setRolling(false);
    await wait(800);
    if (!alive.current) return;

    let p = pos[turn];
    for (let k = 0; k < n && p < board.size; k++) {
      p += 1;
      const now = p;
      setPos((old) => old.map((v, i) => (i === turn ? now : v)));
      sounds.pop();
      await wait(560);
      if (!alive.current) return;
    }

    const link = board.links.find((l) => l.from === p);
    if (link) {
      await wait(250);
      if (link.kind === "ladder") {
        sounds.win();
        notify("Up the ladder!", true);
      } else {
        sounds.oops();
        notify("Whee! Down the slide!", "info");
      }
      p = link.to;
      const now = p;
      setPos((old) => old.map((v, i) => (i === turn ? now : v)));
      await wait(1100);
      if (!alive.current) return;
    }

    if (p >= board.size) {
      setWinner(turn);
      notify(turn === 0 ? "You won! Hooray!" : "Grown-up won! Well played!", true);
      await wait(2200);
      if (alive.current) onDone({ mistakes: 0 });
      return;
    }
    const nextTurn = 1 - turn;
    setTurn(nextTurn);
    notify(nextTurn === 0 ? "Your turn!" : "Grown-up's turn!", "info");
    setBusy(false);
  };

  const mid = (n: number) => {
    const { row, col } = racePlace(n, rows, cols);
    return { x: col * 100 + 50, y: row * 100 + 50 };
  };
  const end = racePlace(board.size, rows, cols);

  return (
    <>
      <View style={{ flexDirection: "row", gap: 10 }}>
        {tokens.map((id, i) => (
          <View key={id} style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 2, paddingLeft: 6, paddingRight: 12, borderRadius: 999, borderWidth: 3, borderColor: winner === i ? C.go : turn === i && winner === null ? "#f59e0b" : C.line, backgroundColor: winner === i ? "#dcfce7" : turn === i && winner === null ? "#fffbeb" : C.card }}>
            <Pic id={id} size={36} />
            <T w={700} style={{ fontSize: 16, color: C.ink }}>{winner === i ? `${NAMES[i]} wins` : NAMES[i]}</T>
          </View>
        ))}
      </View>

      <View style={{ width, height: cell * rows + 8, borderWidth: 4, borderColor: C.ink, borderRadius: 18, backgroundColor: C.ink }}>
        <Svg width={cell * cols} height={cell * rows} viewBox={`0 0 ${cols * 100} ${rows * 100}`}>
          {Array.from({ length: board.size }, (_, k) => k + 1).map((n) => {
            const { row, col } = racePlace(n, rows, cols);
            return (
              <G key={n}>
                <Rect x={col * 100 + 2} y={row * 100 + 2} width="96" height="96" rx="6" fill={n === 1 ? "#bbf7d0" : n === board.size ? "#fbcfe8" : (row + col) % 2 ? "#dbeafe" : "#fef3c7"} />
                {n === 1 && (
                  <SvgText x={col * 100 + 50} y={row * 100 + 91} fontSize="21" fontFamily={font[700]} fill="#15803d" textAnchor="middle">
                    Start
                  </SvgText>
                )}
              </G>
            );
          })}
          {board.links.map((l) => (l.kind === "ladder" ? <RaceLadder key={`l${l.from}`} a={mid(l.from)} b={mid(l.to)} /> : <Slide key={`s${l.from}`} a={mid(l.from)} b={mid(l.to)} />))}
          {/* The numbers go on last, so no ladder or slide hides one. */}
          {Array.from({ length: board.size - 1 }, (_, k) => k + 1).map((n) => {
            const { row, col } = racePlace(n, rows, cols);
            return <BoardNumber key={n} n={n} x={col * 100 + 4} y={row * 100 + 6} fill="#6b5a69" />;
          })}
        </Svg>
        <View style={{ position: "absolute", left: end.col * cell + cell * 0.2, top: end.row * cell + cell * 0.1 }}>
            <Art name="flag" size={cell * 0.6} />
          </View>
        {tokens.map((id, i) => {
          const { row, col } = racePlace(pos[i], rows, cols);
          return <Token key={id} id={id} x={(col + (i === 0 ? 0.3 : 0.7)) * cell} y={(row + (i === 0 ? 0.36 : 0.64)) * cell} size={cell * 0.62} big={turn === i} spring z={turn === i ? 5 : 2} />;
        })}
      </View>

      <Pressable accessibilityLabel="Roll the dice" onPress={roll} disabled={busy || winner !== null} style={{ flexDirection: "row", alignItems: "center", gap: 12, height: 76, paddingLeft: 10, paddingRight: 24, borderRadius: 999, backgroundColor: "#ef4444", boxShadow: "0 6px 0 #b91c1c", opacity: busy ? 0.75 : 1 }}>
        <Dice face={face} size={60} rolling={rolling} pip="#ef4444" />
        <T w={700} style={{ fontSize: 22, color: "#fff" }}>{busy ? "…" : turn === 0 ? "Your roll!" : "Grown-up roll"}</T>
      </Pressable>
    </>
  );
}

type P = { x: number; y: number };

function RaceLadder({ a, b }: { a: P; b: P }) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const nx = (-dy / len) * 16;
  const ny = (dx / len) * 16;
  const rungs = Math.max(2, Math.floor(len / 32));
  return (
    <G stroke="#a16207" strokeWidth="7" strokeLinecap="round" opacity="0.92">
      <Line x1={a.x + nx} y1={a.y + ny} x2={b.x + nx} y2={b.y + ny} />
      <Line x1={a.x - nx} y1={a.y - ny} x2={b.x - nx} y2={b.y - ny} />
      {Array.from({ length: rungs }, (_, i) => {
        const t = (i + 0.5) / rungs;
        const x = a.x + dx * t;
        const y = a.y + dy * t;
        return <Line key={i} x1={x + nx} y1={y + ny} x2={x - nx} y2={y - ny} strokeWidth="5" />;
      })}
    </G>
  );
}

function Slide({ a, b }: { a: P; b: P }) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const cx = (a.x + b.x) / 2 + (-dy / len) * 35;
  const cy = (a.y + b.y) / 2 + (dx / len) * 35;
  const d = `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`;
  return (
    <G fill="none" strokeLinecap="round" opacity="0.9">
      <Path d={d} stroke="#7e22ce" strokeWidth="26" />
      <Path d={d} stroke="#c084fc" strokeWidth="16" />
      <Path d={d} stroke="#f3e8ff" strokeWidth="4" strokeDasharray="10 12" />
      <Circle cx={a.x} cy={a.y} r="14" fill="#7e22ce" />
      <Circle cx={b.x} cy={b.y} r="10" fill="#c084fc" stroke="#7e22ce" strokeWidth="4" />
    </G>
  );
}

/* ---------- Snakes and Ladders ---------- */

const SL_ANIMALS = ["lion", "tiger", "cat", "dog", "frog", "rabbit", "bear", "fox", "monkey", "pig", "owl", "elephant", "spider"];
const PLAYER_COLORS = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b"];
/** Small fixed nudge per player so tokens on one square do not hide each other. */
const NUDGE = [
  [-1.8, -1.8],
  [1.8, -1.8],
  [-1.8, 1.8],
  [1.8, 1.8],
];
/** Keeps a token fully on the board. */
const inside = (v: number) => Math.min(95.5, Math.max(4.5, v));

type Player = { animal: string; name: string; color: string };

function CheckRow({ on, onPress, label }: { on: boolean; onPress: () => void; label: string }) {
  return (
    <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: on }} accessibilityLabel={label} onPress={onPress} style={{ flexDirection: "row", alignItems: "center", gap: 10, minHeight: 48 }}>
      <View style={{ width: 30, height: 30, borderRadius: 8, borderWidth: 3, borderColor: on ? C.go : C.muted, backgroundColor: on ? C.go : C.card, alignItems: "center", justifyContent: "center" }}>
        {on && <T w={700} style={{ fontSize: 18, lineHeight: 22, color: "#fff" }}>✓</T>}
      </View>
      <T w={600} style={{ flexShrink: 1, fontSize: 16, color: C.muted }}>{label}</T>
    </Pressable>
  );
}

function SnakesLadders({ seed, difficulty, onDone }: PlayProps) {
  const board = useMemo(() => snakeBoard(seed, difficulty), [seed, difficulty]);
  const [count, setCount] = useState<number | null>(null);
  const [picks, setPicks] = useState<string[]>([]);
  const [exact, setExact] = useState(true);
  const animals = useMemo(() => havePics(SL_ANIMALS), []);
  const room = useRoom("snakes-ladders");

  if (count === null) {
    const size = Math.min(140, (room.w - 32) / 3);
    return (
      <>
        <T w={700} style={{ fontSize: 26, color: C.ink }}>How many players?</T>
        <View style={{ flexDirection: "row", gap: 16 }}>
          {[2, 3, 4].map((n) => (
            <Pressable
              key={n}
              accessibilityLabel={`${n} players`}
              onPress={() => {
                sounds.good();
                setCount(n);
                notify("Player 1, pick your animal!", "info");
              }}
              style={{ width: size, height: size, borderRadius: 24, borderWidth: 4, borderColor: "#e9d5ff", backgroundColor: C.card, alignItems: "center", justifyContent: "center", gap: 8, boxShadow: shadow }}
            >
              <T w={700} style={{ fontSize: 46, lineHeight: 52, color: C.ink }}>{n}</T>
              <View style={{ flexDirection: "row", gap: 4 }}>
                {Array.from({ length: n }, (_, i) => (
                  <View key={i} style={{ width: 13, height: 13, borderRadius: 7, backgroundColor: PLAYER_COLORS[i] }} />
                ))}
              </View>
            </Pressable>
          ))}
        </View>
        <CheckRow on={exact} onPress={() => setExact(!exact)} label="Must land on 100 exactly" />
      </>
    );
  }

  if (picks.length < count) {
    const who = picks.length;
    const cols = room.w > 500 ? 5 : 4;
    const rows = Math.ceil(animals.length / cols);
    const tile = Math.floor(Math.min(110, (room.w - 10 * (cols - 1)) / cols, (room.h - 60 - 52 - 10 * (rows - 1)) / rows));
    return (
      <>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: PLAYER_COLORS[who] }} />
          <T w={700} style={{ fontSize: 20, color: C.ink }}>{`Player ${who + 1}, pick your animal!`}</T>
        </View>
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10, width: tile * cols + 10 * (cols - 1) + 1 }}>
          {animals.map((id) => {
            const taken = picks.indexOf(id);
            return (
              <Pressable
                key={id}
                accessibilityLabel={nameOf(id)}
                disabled={taken >= 0}
                onPress={() => {
                  sounds.good();
                  const next = [...picks, id];
                  setPicks(next);
                  notify(next.length < count ? `Player ${next.length + 1}, pick your animal!` : `Let's play! ${nameOf(next[0])} goes first.`, "info");
                }}
                style={{ width: tile, height: tile, borderRadius: 18, borderWidth: 4, borderColor: taken >= 0 ? PLAYER_COLORS[taken] : C.line, backgroundColor: C.card, alignItems: "center", justifyContent: "center", boxShadow: shadow }}
              >
                <View style={{ opacity: taken >= 0 ? 0.55 : 1 }}>
                  <Pic id={id} size={tile - 20} />
                </View>
                {taken >= 0 && (
                  <View style={{ position: "absolute", top: -8, right: -8, borderRadius: 12, paddingHorizontal: 7, backgroundColor: PLAYER_COLORS[taken] }}>
                    <T w={700} style={{ fontSize: 13, color: "#fff" }}>{`P${taken + 1}`}</T>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
        {picks.length > 0 && (
          <Pressable accessibilityLabel="Undo" onPress={() => setPicks(picks.slice(0, -1))} style={{ paddingHorizontal: 18, paddingVertical: 8, borderRadius: 999, backgroundColor: C.card, boxShadow: shadow }}>
            <T w={700} style={{ fontSize: 17, color: C.ink }}>↩︎ Undo</T>
          </Pressable>
        )}
      </>
    );
  }

  const players: Player[] = picks.map((animal, i) => ({ animal, name: nameOf(animal), color: PLAYER_COLORS[i] }));
  return <SnakeGame board={board} players={players} exact={exact} onDone={onDone} />;
}

const SNAKE_COLORS = [
  { body: "#4ade80", dark: "#15803d" },
  { body: "#a855f7", dark: "#6b21a8" },
  { body: "#fb923c", dark: "#c2410c" },
  { body: "#f472b6", dark: "#be185d" },
  { body: "#38bdf8", dark: "#0369a1" },
  { body: "#facc15", dark: "#a16207" },
];

/* The curves below are the web's games/snakes-ladders/draw.tsx, on the same 0-100 board. */
function snakeCurve(l: Link): [P, P, P, P] {
  const h = centre(l.from);
  const t = centre(l.to);
  const dx = t.x - h.x;
  const dy = t.y - h.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const k = Math.min(9, 3 + len * 0.18);
  return [h, { x: h.x + dx * 0.33 + nx * k, y: h.y + dy * 0.33 + ny * k }, { x: h.x + dx * 0.66 - nx * k, y: h.y + dy * 0.66 - ny * k }, t];
}

function bez([a, b, c, d]: [P, P, P, P], t: number): P {
  const u = 1 - t;
  return {
    x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
    y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
  };
}

/** Points along a snake or ladder. Tokens follow them when they slide or climb. */
function linkPath(l: Link, count = 12): P[] {
  if (l.kind === "ladder") {
    const a = centre(l.from);
    const b = centre(l.to);
    return Array.from({ length: count + 1 }, (_, i) => ({ x: a.x + ((b.x - a.x) * i) / count, y: a.y + ((b.y - a.y) * i) / count }));
  }
  const c = snakeCurve(l);
  return Array.from({ length: count + 1 }, (_, i) => bez(c, i / count));
}

function SnakeLadder({ l }: { l: Link }) {
  const a = centre(l.from);
  const b = centre(l.to);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const nx = (-dy / len) * 2.2;
  const ny = (dx / len) * 2.2;
  const rungs = Math.max(2, Math.floor(len / 3.4));
  return (
    <G>
      {Array.from({ length: rungs }, (_, i) => {
        const t = (i + 0.5) / rungs;
        const x = a.x + dx * t;
        const y = a.y + dy * t;
        return <Line key={i} x1={x + nx} y1={y + ny} x2={x - nx} y2={y - ny} stroke="#92400e" strokeWidth="0.9" strokeLinecap="round" />;
      })}
      <Line x1={a.x + nx} y1={a.y + ny} x2={b.x + nx} y2={b.y + ny} stroke="#b45309" strokeWidth="1.2" strokeLinecap="round" />
      <Line x1={a.x - nx} y1={a.y - ny} x2={b.x - nx} y2={b.y - ny} stroke="#b45309" strokeWidth="1.2" strokeLinecap="round" />
    </G>
  );
}

function Snake({ l, index }: { l: Link; index: number }) {
  const col = SNAKE_COLORS[index % SNAKE_COLORS.length];
  const [h, c1, c2, t] = snakeCurve(l);
  const d = `M${h.x} ${h.y} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${t.x} ${t.y}`;
  // Head points back along the body.
  const near = bez([h, c1, c2, t], 0.06);
  const ang = (Math.atan2(h.y - near.y, h.x - near.x) * 180) / Math.PI;
  return (
    <G>
      <Path d={d} fill="none" stroke={col.dark} strokeWidth="3.4" strokeLinecap="round" />
      <Path d={d} fill="none" stroke={col.body} strokeWidth="2.4" strokeLinecap="round" />
      <Path d={d} fill="none" stroke={col.dark} strokeWidth="1" strokeDasharray="0.1 2.4" strokeLinecap="round" opacity="0.6" />
      <G transform={`translate(${h.x} ${h.y}) rotate(${ang})`}>
        <Path d="M2.6 0 l1.6 -0.5 M2.6 0 l1.6 0.5" stroke="#ef4444" strokeWidth="0.35" strokeLinecap="round" />
        <Ellipse cx="0.4" cy="0" rx="2.6" ry="2.1" fill={col.body} stroke={col.dark} strokeWidth="0.5" />
        <Circle cx="1.1" cy="-0.9" r="0.6" fill="#fff" />
        <Circle cx="1.1" cy="0.9" r="0.6" fill="#fff" />
        <Circle cx="1.3" cy="-0.9" r="0.3" fill="#27272a" />
        <Circle cx="1.3" cy="0.9" r="0.3" fill="#27272a" />
      </G>
    </G>
  );
}

/** The 100 squares and their ladders and snakes. It never changes during a game. */
function SnakeDrawing({ board, size }: { board: Board; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 1000 1000">
      {Array.from({ length: SIZE }, (_, i) => {
        const n = i + 1;
        const { row, col } = place(n);
        return (
          <G key={n}>
            <Rect x={col * 100} y={row * 100} width="100" height="100" fill={n === SIZE ? "#fde047" : n === 1 ? "#bbf7d0" : (row + col) % 2 === 0 ? "#fff7d6" : "#ffe4b5"} />
          </G>
        );
      })}
      <G transform="scale(10)">
        {board.links.filter((l) => l.kind === "ladder").map((l) => <SnakeLadder key={`l${l.from}`} l={l} />)}
        {board.links.filter((l) => l.kind === "snake").map((l, i) => <Snake key={`s${l.from}`} l={l} index={i} />)}
      </G>
      {Array.from({ length: SIZE }, (_, i) => {
        const { row, col } = place(i + 1);
        return <BoardNumber key={i} n={i + 1} x={col * 100 + 3} y={row * 100 + 5} fill="#7a5c3e" />;
      })}
    </Svg>
  );
}

function SnakeGame({ board, players, exact, onDone }: { board: Board; players: Player[]; exact: boolean; onDone: PlayProps["onDone"] }) {
  const [squares, setSquares] = useState<number[]>(() => players.map(() => 1));
  const [xy, setXy] = useState<P[]>(() => players.map(() => centre(1)));
  const [turn, setTurn] = useState(0);
  const [face, setFace] = useState(1);
  const [rolling, setRolling] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [winner, setWinner] = useState<number | null>(null);
  const alive = useAlive();
  const room = useRoom("snakes-ladders");
  const size = Math.min(640, room.w, room.h - 84 - 58 - 20);
  const drawing = useMemo(() => <SnakeDrawing board={board} size={size} />, [board, size]);
  const current = players[turn];
  const setOne = <V,>(list: V[], i: number, v: V) => list.map((x, k) => (k === i ? v : x));

  // The player's face bounces beside the rolling dice.
  const hop = useSharedValue(0);
  useEffect(() => {
    if (rolling) hop.set(withRepeat(withSequence(withTiming(-10, { duration: 175 }), withTiming(0, { duration: 175 })), -1));
    else {
      cancelAnimation(hop);
      hop.set(withTiming(0, { duration: 200 }));
    }
  }, [rolling, hop]);
  const bounce = useAnimatedStyle(() => ({ transform: [{ translateY: hop.get() }] }));

  const roll = async () => {
    if (busy || winner !== null) return;
    setBusy(true);
    setRolling(true);
    setNote("");
    sounds.pop();
    // The dice tumbles for a moment.
    for (let i = 0; i < 9; i++) {
      setFace(d6());
      await wait(70);
    }
    const value = d6();
    setFace(value);
    setRolling(false);
    if (!alive.current) return;
    await wait(500);

    const who = turn;
    const from = squares[who];
    const r = move(board, from, value, exact);

    if (r.blocked) {
      setNote(`${current.name} needs a ${SIZE - from} to win!`);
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
        notify(`${current.name} wins! Hooray!`, true, 2800);
        await wait(2800);
        if (alive.current) onDone({ mistakes: 0 });
        return;
      }
    }

    const next = nextPlayer(who, value, players.length);
    if (value === 6) setNote("Six! Roll again!");
    setTurn(next);
    setBusy(false);
  };

  return (
    <>
      <View accessibilityLabel="Snakes and ladders board" style={{ width: size, height: size }}>
        <View style={{ borderRadius: 10, overflow: "hidden" }}>{drawing}</View>
        <View style={{ position: "absolute", left: size * 0.02, top: size * 0.02 }}>
            <Art name="flag" size={size * 0.065} />
          </View>
        {players.map((p, i) => (
          <Token key={p.animal} id={p.animal} ring={p.color} x={(inside(xy[i].x + NUDGE[i][0]) / 100) * size} y={(inside(xy[i].y + NUDGE[i][1]) / 100) * size} size={size * 0.085} big={i === turn} z={i === turn ? 5 : 2} />
        ))}
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, alignSelf: "stretch", maxWidth: 640, height: 84, paddingHorizontal: 10, borderRadius: 22, borderWidth: 4, borderColor: current.color, backgroundColor: C.card }}>
        <Animated.View style={[{ width: 56, height: 56, borderRadius: 28, borderWidth: 3, borderColor: current.color, backgroundColor: C.bg, alignItems: "center", justifyContent: "center" }, bounce]}>
          <Pic id={current.animal} size={42} />
        </Animated.View>
        <View style={{ flex: 1 }}>
          <T w={700} style={{ fontSize: 19, color: current.color }}>{winner !== null ? `${players[winner].name} wins!` : `${current.name}'s turn`}</T>
          <T w={600} style={{ fontSize: 15, color: C.muted }}>{note || (winner === null ? "Tap the dice!" : "Well done!")}</T>
        </View>
        <Pressable accessibilityLabel={`Roll the dice for ${current.name}`} onPress={roll} disabled={busy || winner !== null} style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.9 : 1 }] })}>
          <Dice face={face} size={68} rolling={rolling} pip={face === 6 ? "#ef4444" : C.ink} />
        </Pressable>
      </View>

      <View style={{ flexDirection: "row", gap: 6, alignSelf: "stretch", justifyContent: "center" }}>
        {players.map((p, i) => (
          <View key={p.animal} style={{ flex: 1, maxWidth: 160, height: 58, alignItems: "center", justifyContent: "center", borderRadius: 14, borderWidth: 3, borderColor: p.color, backgroundColor: C.card, opacity: i === turn ? 1 : 0.7 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <Pic id={p.animal} size={28} />
              <View style={{ minWidth: 32, borderRadius: 12, paddingHorizontal: 5, backgroundColor: p.color }}>
                <T w={700} style={{ fontSize: 15, textAlign: "center", color: "#fff" }}>{squares[i]}</T>
              </View>
            </View>
            <T w={700} numberOfLines={1} style={{ fontSize: 12, color: C.ink }}>{p.name}</T>
          </View>
        ))}
      </View>
    </>
  );
}

/* ---------- Full House ---------- */

const MAX_PLAYERS = 12;
const FH_ANIMALS = ["lion", "tiger", "cat", "dog", "frog", "rabbit", "bear", "fox", "monkey", "pig", "owl", "elephant", "spider", "cow", "sheep", "goat", "horse", "hen", "duck", "mouse", "zebra", "giraffe"];
const FH_COLORS = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7", "#ec4899", "#14b8a6", "#f97316", "#6366f1", "#84cc16", "#0ea5e9", "#d946ef"];

function Button({ label, onPress, disabled, big, color }: { label: string; onPress: () => void; disabled?: boolean; big?: boolean; color?: string }) {
  return (
    <Pressable accessibilityLabel={label} onPress={onPress} disabled={disabled} style={({ pressed }) => ({ paddingHorizontal: big ? 22 : 12, minHeight: big ? 52 : 40, borderRadius: 999, justifyContent: "center", alignItems: "center", backgroundColor: color ?? C.card, boxShadow: shadow, opacity: disabled ? 0.45 : 1, transform: [{ scale: pressed ? 0.95 : 1 }] })}>
      <T w={700} style={{ fontSize: big ? 19 : 14, color: color ? "#fff" : C.ink }}>{label}</T>
    </Pressable>
  );
}

function FullHouse({ seed, difficulty, onDone }: PlayProps) {
  const animals = useMemo(() => havePics(FH_ANIMALS), []);
  const [players, setPlayers] = useState<Player[]>(() => [0, 1].map((i) => ({ animal: animals[i], name: nameOf(animals[i]), color: FH_COLORS[i] })));
  const [autoMark, setAutoMark] = useState(difficulty <= 5);
  const [started, setStarted] = useState(false);
  const room = useRoom("full-house");

  const setCount = (n: number) => {
    const count = Math.max(1, Math.min(MAX_PLAYERS, n));
    setPlayers((ps) => {
      const next = ps.slice(0, count);
      while (next.length < count) {
        const free = animals.find((a) => !next.some((p) => p.animal === a)) ?? animals[0];
        next.push({ animal: free, name: nameOf(free), color: FH_COLORS[next.length] });
      }
      return next;
    });
    sounds.pop();
  };

  /** Tap a face to change the animal. Keeps every animal different. */
  const nextAnimal = (i: number) => {
    setPlayers((ps) => {
      const used = new Set(ps.map((p) => p.animal));
      const start = animals.indexOf(ps[i].animal);
      for (let k = 1; k <= animals.length; k++) {
        const a = animals[(start + k) % animals.length];
        if (!used.has(a)) {
          const keepName = ps[i].name !== nameOf(ps[i].animal);
          return ps.map((p, j) => (j === i ? { ...p, animal: a, name: keepName ? p.name : nameOf(a) } : p));
        }
      }
      return ps;
    });
    sounds.pop();
  };

  if (started) return <HousieGame seed={seed} players={players} autoMark={autoMark} onDone={onDone} />;

  const cols = room.w >= 500 ? 2 : 1;
  const rowW = Math.floor((Math.min(room.w, 640) - 10 * (cols - 1)) / cols);
  const step = (label: string, to: number, off: boolean, say: string) => (
    <Pressable accessibilityLabel={say} onPress={() => setCount(to)} disabled={off} style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.card, alignItems: "center", justifyContent: "center", boxShadow: shadow, opacity: off ? 0.4 : 1 }}>
      <T w={700} style={{ fontSize: 32, lineHeight: 38, color: C.ink }}>{label}</T>
    </Pressable>
  );
  return (
    <View style={{ height: room.h, width: Math.min(room.w, 640), alignItems: "center", gap: 8 }}>
      <T w={700} style={{ fontSize: 22, color: C.ink }}>How many players?</T>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 18 }}>
        {step("−", players.length - 1, players.length <= 1, "Fewer players")}
        <T w={700} style={{ fontSize: 48, lineHeight: 56, minWidth: 70, textAlign: "center", color: C.ink }}>{players.length}</T>
        {step("+", players.length + 1, players.length >= MAX_PLAYERS, "More players")}
      </View>
      <T w={600} style={{ fontSize: 14, textAlign: "center", color: C.muted }}>Tap a face to change the animal. Type a name if you like.</T>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, alignSelf: "stretch" }} contentContainerStyle={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
        {players.map((p, i) => (
          <View key={i} style={{ width: rowW, flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 18, borderWidth: 3, borderColor: p.color, backgroundColor: C.card, paddingHorizontal: 10, paddingVertical: 4 }}>
            <Pressable accessibilityLabel={`Change animal for player ${i + 1}`} onPress={() => nextAnimal(i)} style={{ width: 52, height: 52, borderRadius: 26, borderWidth: 2, borderStyle: "dashed", borderColor: "#e2e3ee", backgroundColor: C.bg, alignItems: "center", justifyContent: "center" }}>
              <Pic id={p.animal} size={40} />
            </Pressable>
            <TextInput
              value={p.name}
              maxLength={14}
              allowFontScaling={false}
              accessibilityLabel={`Name for player ${i + 1}`}
              onChangeText={(name) => setPlayers((ps) => ps.map((q, j) => (j === i ? { ...q, name } : q)))}
              style={{ flex: 1, minHeight: 46, borderRadius: 12, borderWidth: 2, borderColor: C.line, paddingHorizontal: 10, paddingVertical: 4, fontSize: 17, fontFamily: font[700], color: C.ink }}
            />
          </View>
        ))}
      </ScrollView>
      <CheckRow on={autoMark} onPress={() => setAutoMark(!autoMark)} label="Auto mark tickets (best for little ones)" />
      <Button
        big
        color="#16a34a"
        label="Start ▶︎"
        onPress={() => {
          setPlayers((ps) => ps.map((p) => ({ ...p, name: p.name.trim() || nameOf(p.animal) })));
          setStarted(true);
          sounds.good();
          notify(autoMark ? "Let's play! Tap the green button to call a number." : "Let's play! When your number shows, tap it on your ticket.", "info", 3500);
        }}
      />
    </View>
  );
}

type Win = { prize: Prize; players: number[] };

function HousieGame({ seed, players, autoMark, onDone }: { seed: number; players: Player[]; autoMark: boolean; onDone: PlayProps["onDone"] }) {
  const game = useMemo(() => housie(seed, players.length), [seed, players.length]);
  const [callCount, setCallCount] = useState(0);
  const [marked, setMarked] = useState<Set<number>[]>(() => players.map(() => new Set()));
  const [wins, setWins] = useState<Win[]>([]);
  const [banner, setBanner] = useState<string | null>(null);
  const [shake, setShake] = useState<string | null>(null);
  const [autoCall, setAutoCall] = useState(false);
  const room = useRoom("full-house");
  // Phones show tickets first. The 1-90 board can be opened with a button.
  const [showBoard, setShowBoard] = useState(() => room.w > 668);
  const finished = useRef(false);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });

  const called = new Set(game.calls.slice(0, callCount));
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
    setTimeout(() => setBanner(null), 3500);
    sounds.win();
  };

  const callNext = () => {
    if (over) return;
    const n = game.calls[callCount];
    setCallCount(callCount + 1);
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
      setTimeout(() => setShake(null), 450);
      notify(`${n} is not called yet.`);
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
    const t = setTimeout(callNext, 7000);
    return () => clearTimeout(t);
  });

  // The game ends at the first Full House, or when all 90 numbers are called.
  useEffect(() => {
    if (!over || finished.current) return;
    finished.current = true;
    if (!fullWon) notify("All the numbers are called! Well played!", "info", 4000);
    const t = setTimeout(() => done.current({ mistakes: 0 }), 5000);
    return () => {
      clearTimeout(t);
      finished.current = false;
    };
  }, [over, fullWon]);

  const width = Math.min(room.w, 720);
  const cols = players.length === 1 ? 1 : Math.max(1, Math.floor((width + 12) / 342));
  const ticketW = Math.floor(Math.min(620, (width - 12 * (cols - 1)) / cols));
  const boardCell = Math.min(34, (width - 27) / 10);

  return (
    <View style={{ height: room.h, width, gap: 8 }}>
      <View style={{ flexDirection: "row", gap: 10, padding: 8, borderRadius: 22, backgroundColor: C.card }}>
        {/* A new key gives each number a fresh ball that rolls in. */}
        <Animated.View key={current ?? "none"} entering={ZoomIn.springify()} accessibilityLabel={current ? `Number ${current}` : "No number yet"} style={{ width: 88, height: 88, borderRadius: 44, backgroundColor: "#fde047", borderWidth: 7, borderColor: "#f59e0b", alignItems: "center", justifyContent: "center" }}>
          <T w={700} style={{ fontSize: 40, lineHeight: 48, color: C.ink }}>{current ?? "?"}</T>
        </Animated.View>
        <View style={{ flex: 1, gap: 6 }}>
          <View style={{ flexDirection: "row" }}>
            <Button color="#16a34a" label={callCount === 0 ? "Call first number" : "Call next"} onPress={callNext} disabled={over || autoCall} big />
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
            <Button label={autoCall && !over ? "❚❚ Stop auto" : "▶︎ Auto call"} onPress={() => setAutoCall((a) => !a)} disabled={over} />
            <Button label={showBoard ? "Hide board" : "Show board"} onPress={() => setShowBoard((s) => !s)} />
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 4 }}>
            <T w={700} style={{ fontSize: 13, color: C.muted }}>{`${callCount} / ${MAX_NUMBER} called`}</T>
            {recent.map((n) => (
              <View key={n} style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: "#fef3c7", alignItems: "center", justifyContent: "center" }}>
                <T w={700} style={{ fontSize: 12, color: C.ink }}>{n}</T>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={{ flexDirection: "row", gap: 4 }}>
        {PRIZES.map((p) => {
          const w = wins.find((x) => x.prize === p);
          return (
            <View key={p} style={{ flex: 1, alignItems: "center", gap: 2, paddingVertical: 3, borderRadius: 12, borderWidth: 2, borderColor: w ? C.go : C.line, backgroundColor: w ? "#f0fdf4" : C.card }}>
              <T w={700} numberOfLines={1} adjustsFontSizeToFit style={{ fontSize: 11, color: C.ink, paddingHorizontal: 2 }}>{PRIZE_NAMES[p]}</T>
              <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", minHeight: 22 }}>
                {w ? w.players.map((i) => <Pic key={i} id={players[i].animal} size={w.players.length > 2 ? 16 : 22} />) : <T style={{ color: C.muted }}>—</T>}
              </View>
            </View>
          );
        })}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ gap: 10, paddingBottom: 8 }}>
        {showBoard && (
          <View accessibilityLabel="Numbers called so far" style={{ flexDirection: "row", flexWrap: "wrap", gap: 3, width: boardCell * 10 + 27.5, alignSelf: "center" }}>
            {Array.from({ length: MAX_NUMBER }, (_, i) => i + 1).map((n) => (
              <View key={n} style={{ width: boardCell, height: 22, borderRadius: 6, alignItems: "center", justifyContent: "center", backgroundColor: n === current ? "#f59e0b" : called.has(n) ? "#fde68a" : "#ececf4" }}>
                <T w={700} style={{ fontSize: 12, color: n === current ? "#fff" : called.has(n) ? C.ink : "#b5a993" }}>{n}</T>
              </View>
            ))}
          </View>
        )}
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
          {players.map((p, i) => (
            <TicketCard key={i} width={ticketW} ticket={game.tickets[i]} player={p} marked={marked[i]} called={called} prizes={wins.filter((w) => w.players.includes(i)).map((w) => w.prize)} canTap={!autoMark && !over} shake={shake} index={i} onTap={(n) => tapCell(i, n)} />
          ))}
        </View>
      </ScrollView>

      {banner && (
        <Animated.View entering={FadeInUp} exiting={FadeOut} pointerEvents="none" style={{ position: "absolute", top: 0, alignSelf: "center", maxWidth: "100%", borderRadius: 24, paddingHorizontal: 18, paddingVertical: 10, backgroundColor: "#22c55e", boxShadow: "0 6px 0 #15803d" }}>
          <T w={700} style={{ fontSize: 18, textAlign: "center", color: "#fff" }}>{banner}</T>
        </Animated.View>
      )}
    </View>
  );
}

function TicketCard({ width, ticket, player, marked, called, prizes, canTap, shake, index, onTap }: { width: number; ticket: Ticket; player: Player; marked: Set<number>; called: Set<number>; prizes: Prize[]; canTap: boolean; shake: string | null; index: number; onTap: (n: number) => void }) {
  // Card border 4 + grid padding 5 on each side, and 8 gaps of 3.
  const cell = Math.floor((width - 8 - 10 - 24) / 9);
  return (
    <View style={{ width, borderRadius: 18, borderWidth: 4, borderColor: player.color, backgroundColor: C.card, overflow: "hidden", boxShadow: prizes.includes("full") ? "0 0 0 5px #facc15" : shadow }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 8, paddingVertical: 2, backgroundColor: player.color }}>
        <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}>
          <Pic id={player.animal} size={27} />
        </View>
        <T w={700} numberOfLines={1} style={{ flex: 1, fontSize: 17, color: "#fff" }}>{player.name}</T>
        <T w={700} style={{ fontSize: 13, color: "#fff" }}>{`${marked.size}/15`}</T>
      </View>
      {prizes.length > 0 && (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 4, paddingHorizontal: 8, paddingTop: 4 }}>
          {prizes.map((p) => (
            <View key={p} style={{ borderRadius: 10, backgroundColor: "#fef9c3", paddingHorizontal: 8 }}>
              <T w={700} style={{ fontSize: 12, color: C.ink }}>{PRIZE_NAMES[p]}</T>
            </View>
          ))}
        </View>
      )}
      <View accessibilityLabel={`${player.name}'s ticket`} style={{ gap: 3, padding: 5 }}>
        {ticket.cells.map((row, r) => (
          <View key={r} style={{ flexDirection: "row", justifyContent: "center", gap: 3 }}>
            {row.map((n, c) => {
              if (n === null) return <View key={c} style={{ width: cell, height: cell, borderRadius: 8, backgroundColor: "#ececf4" }} />;
              const on = marked.has(n);
              return (
                <Shake key={c} on={shake === `${index}-${n}`}>
                  <Pressable accessibilityLabel={`${n}${on ? ", marked" : called.has(n) ? ", called" : ""}`} onPress={() => onTap(n)} disabled={!canTap} style={{ width: cell, height: cell, borderRadius: 8, borderWidth: 2, borderColor: on ? player.color : C.line, backgroundColor: on ? player.color : "#f5f6fc", alignItems: "center", justifyContent: "center" }}>
                    <T w={700} style={{ fontSize: Math.min(18, cell * 0.5), color: on ? "#fff" : C.ink }}>{n}</T>
                  </Pressable>
                </Shake>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

export const PLAYS: Record<string, ComponentType<PlayProps>> = {
  "board-race": BoardRace,
  "snakes-ladders": SnakesLadders,
  "full-house": FullHouse,
  ...MORE,
};
