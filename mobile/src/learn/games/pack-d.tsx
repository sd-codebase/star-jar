/**
 * Clocks, the maze, dot to dot, spot the changes and Colour by Letter: the native twins of the web's
 * games/<id>/Play.tsx. Same puzzles. The tracing and word search ones are in pack-d2.tsx.
 */
import { aThing } from "@learn/shared/words";
import { createElement, useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Pressable, View, useWindowDimensions } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming, ZoomIn } from "react-native-reanimated";
import Svg, { Circle, Ellipse, G, Line, Path, Polygon, Polyline, Rect, SvgXml, Text as SvgText } from "react-native-svg";
import { T } from "@/components/ui";
import { generate as matchPuzzle, type MatchRound } from "@learn/games/clock-match/generator";
import { fmt, hourAngle, minuteAngle, same, words, type ClockLevel, type Time } from "@learn/games/clock-match/time";
import { DIRS, E, N, S, W, generate as mazePuzzle, step, type Maze } from "@learn/games/find-the-way/generator";
import { generate as setPuzzle, moveMinute } from "@learn/games/set-clock/generator";
import { SCENE_H, SCENE_W, generate as spotPuzzle, hitRadius, type ItemInfo, type SceneItem, type SpotPuzzle } from "@learn/games/spot-changes/generator";
import type { PlayProps } from "@learn/games/types";
import { Shake } from "../anim";
import { Card, Choice, useChoice } from "../choice";
import { notify } from "../notify";
import { useRounds } from "../rounds";
import { sounds } from "../sounds";
import { Colouring } from "../parts/pack-c-colouring";
import { C, Pic, PICS, RoundDots } from "../ui";
import { PLAYS as MORE } from "./pack-d2";

/** The room left for an activity, measured, so it fits small phones and large ones. */
function useArea() {
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const area = {
    style: { flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center" } as const,
    onLayout: (e: { nativeEvent: { layout: { width: number; height: number } } }) => {
      const { width: w, height: h } = e.nativeEvent.layout;
      setBox((b) => (b && b.w === w && b.h === h ? b : { w, h }));
    },
  };
  return [box, area] as const;
}

const shadow = "0 6px 0 rgba(58,46,87,0.14)";

// ---------- clocks ----------

const at = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: 100 + r * Math.cos(a), y: 100 + r * Math.sin(a) };
};

/** A clock drawn like a wristwatch (web: games/clock-match/Clock.tsx). `height` is the whole drawing's. */
function clockBox(ring: "on" | "faint" | "off", strap: boolean) {
  const pad = ring === "off" ? 4 : 22;
  const top = strap ? 40 : 0;
  return { pad, top, w: 200 + pad * 2, h: 200 + pad * 2 + top * 2 };
}

function AnalogClock({ time, ring = "off", strap = false, height, solved }: { time: Time; ring?: "on" | "faint" | "off"; strap?: boolean; height: number; solved?: boolean }) {
  const { pad, top, w, h } = clockBox(ring, strap);
  const hEnd = at(hourAngle(time), 46);
  const mEnd = at(minuteAngle(time), 72);
  const num = (p: { x: number; y: number }, size: number, fill: string, text: number, opacity = 1) => (
    <SvgText key={`${size}-${text}`} x={p.x} y={p.y + size * 0.35} fontSize={size} fontWeight="800" fill={fill} opacity={opacity} textAnchor="middle">
      {text}
    </SvgText>
  );
  return (
    <Svg width={(height * w) / h} height={height} viewBox={`${-pad} ${-pad - top} ${w} ${h}`}>
      {strap && (
        <G fill="#a78bfa" stroke={C.ink} strokeWidth={4}>
          <Rect x={62} y={-pad - top} width={76} height={top + pad + 20} rx={10} />
          <Rect x={62} y={180} width={76} height={top + pad + 20} rx={10} />
        </G>
      )}
      <Circle cx={100} cy={100} r={96} fill={solved ? "#bbf7d0" : "#fde68a"} stroke={C.ink} strokeWidth={5} />
      <Circle cx={100} cy={100} r={88} fill="#fff" />
      {Array.from({ length: 60 }, (_, i) => {
        const big = i % 5 === 0;
        const a = at(i * 6, big ? 78 : 82);
        const b = at(i * 6, 86);
        return <Line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={big ? C.ink : "#a8a29e"} strokeWidth={big ? 3 : 1.5} />;
      })}
      {Array.from({ length: 12 }, (_, i) => num(at((i + 1) * 30, 64), 22, C.ink, i + 1))}
      {ring !== "off" && Array.from({ length: 12 }, (_, i) => num(at(i * 30, 108), 13, "#2563eb", i * 5, ring === "faint" ? 0.35 : 1))}
      <Line x1={100} y1={100} x2={hEnd.x} y2={hEnd.y} stroke="#dc2626" strokeWidth={10} strokeLinecap="round" />
      <Line x1={100} y1={100} x2={mEnd.x} y2={mEnd.y} stroke="#2563eb" strokeWidth={5.5} strokeLinecap="round" />
      <Circle cx={100} cy={100} r={7} fill={C.ink} />
    </Svg>
  );
}

/** A digital watch screen. Hour digits are red like the hour hand, minutes blue like the minute hand. */
function DigitalClock({ time, showWords, font }: { time: Time; showWords?: boolean; font: number }) {
  const [h, m] = fmt(time).split(":");
  const small = font <= 32;
  const digit = (text: string, color: string) => (
    <T w={700} style={{ fontSize: font, lineHeight: font * 1.2, color, fontVariant: ["tabular-nums"] }}>{text}</T>
  );
  return (
    <View style={{ alignItems: "center", gap: 4 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 2, backgroundColor: "#1f2937", borderColor: "#a78bfa", borderWidth: small ? 3 : 5, borderRadius: small ? 12 : 18, paddingHorizontal: small ? 12 : 18, paddingVertical: small ? 2 : 4 }}>
        {digit(h, "#f87171")}
        {digit(":", "#fff")}
        {digit(m, "#60a5fa")}
      </View>
      {showWords && <T w={700} style={{ fontSize: small ? 16 : 20, color: C.muted, textAlign: "center" }}>{words(time)}</T>}
    </View>
  );
}

function ClockMatch({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => matchPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <MatchTask key={round} r={puzzle.rounds[round]} lv={puzzle.level} onMiss={miss} onSolved={() => void next(1500)} />
    </>
  );
}

function MatchTask({ r, lv, onMiss, onSolved }: { r: MatchRound; lv: ClockLevel; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<string>();
  const [box, area] = useArea();
  const pick = (t: Time) => {
    if (choice.locked) return;
    if (same(t, r.time)) {
      choice.markRight(fmt(t));
      notify(`${fmt(r.time)} is ${words(r.time)}.`, true, 1800);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(fmt(t));
    }
  };
  const toDigital = r.ask === "toDigital";
  const content = () => {
    const { w, h } = box!;
    const tall = h >= 500;
    const strap = lv.ring === "off";
    const bigRing = clockBox(lv.ring, strap);
    const big = Math.min(tall ? 320 : 250, h - 156 - 12 - 20, ((w - 24) * bigRing.h) / bigRing.w);
    const cols = w >= 700 ? 4 : 2;
    const askH = tall ? 110 : 90;
    const face = Math.floor(Math.min(170, (w - 12 * (cols - 1)) / cols - 20, (h - askH - 12) / Math.ceil(r.choices.length / cols) - 32));
    return (
      <View style={{ alignItems: "center", gap: 12 }}>
        <Card style={{ minWidth: 0, paddingHorizontal: 10, paddingVertical: 8 }}>
          {toDigital ? <AnalogClock time={r.time} ring={lv.ring} strap={strap} height={big} /> : <DigitalClock time={r.time} showWords={lv.words} font={tall ? 56 : 40} />}
        </Card>
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, width: w }}>
          {r.choices.map((t) => (
            <Choice key={fmt(t)} state={choice.stateOf(fmt(t))} onPress={() => pick(t)} label={toDigital ? fmt(t) : `A clock showing ${fmt(t)}`} style={toDigital ? { minWidth: 130, padding: 8 } : { padding: 6 }}>
              {toDigital ? <DigitalClock time={t} font={32} /> : <AnalogClock time={t} ring={lv.ring === "on" ? "faint" : "off"} height={face} />}
            </Choice>
          ))}
        </View>
      </View>
    );
  };
  return <View {...area}>{box && content()}</View>;
}

function SetClock({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => setPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.times.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <SetTask key={round} goal={puzzle.times[round]} lv={puzzle.level} onMiss={miss} onSolved={() => void next(1500)} />
    </>
  );
}

const gap = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));

function SetTask({ goal, lv, onMiss, onSolved }: { goal: Time; lv: ClockLevel; onMiss: () => void; onSolved: () => void }) {
  const [t, setT] = useState<Time>({ h: 12, m: 0 });
  const [solved, setSolved] = useState(false);
  const tRef = useRef(t);
  const grab = useRef<"hour" | "minute" | null>(null);
  const [box, area] = useArea();
  // The clock takes whatever the time, the buttons and the tick leave over, so none of them is pushed off screen.
  const [room, clockArea] = useArea();
  const tall = (box?.h ?? 0) >= 560;
  const face = room ? Math.min(tall ? 320 : 250, room.w, room.h) : 0;
  const { pad, w: units } = clockBox(lv.ring, false);

  const set = (n: Time) => {
    if (n.h !== tRef.current.h || n.m !== tRef.current.m) sounds.pop();
    tRef.current = n;
    setT(n);
  };

  /** Where the finger is: angle from 12 (clockwise) and distance from the middle, in clock units. */
  const where = (e: { x: number; y: number }) => {
    const dx = (e.x * units) / face - pad - 100;
    const dy = (e.y * units) / face - pad - 100;
    return { deg: ((Math.atan2(dy, dx) * 180) / Math.PI + 90 + 360) % 360, r: Math.hypot(dx, dy) };
  };

  const moveTo = (deg: number) => {
    const cur = tRef.current;
    if (grab.current === "minute") {
      const m = (Math.round(deg / 6 / lv.snap) * lv.snap) % 60;
      set(moveMinute(cur, m));
    } else if (grab.current === "hour") {
      // The hour hand also leans with the minutes. Take that off before rounding to a number.
      const h = Math.round((deg - cur.m * 0.5) / 30);
      set({ h: ((h % 12) + 12) % 12 || 12, m: cur.m });
    }
  };

  const touch = usePanGesture({
    runOnJS: true,
    minDistance: 0,
    shouldCancelWhenOutside: false,
    onBegin: (e) => {
      if (solved) return;
      const w = where(e);
      if (w.r > 100) return;
      const cur = tRef.current;
      const dm = gap(w.deg, minuteAngle(cur)), dh = gap(w.deg, hourAngle(cur));
      // Near the middle, or right on the hour hand: the hour hand. Otherwise the minute hand.
      grab.current = w.r < 50 || (dh < 20 && dh < dm) ? "hour" : "minute";
      moveTo(w.deg);
    },
    onUpdate: (e) => {
      if (grab.current) moveTo(where(e).deg);
    },
    onFinalize: () => {
      grab.current = null;
    },
  });

  const stepBy = (dh: number, dm: number) => {
    if (solved) return;
    const cur = tRef.current;
    if (dm) set(moveMinute(cur, (cur.m + dm + 60) % 60));
    else set({ h: ((cur.h - 1 + dh + 12) % 12) + 1, m: cur.m });
  };

  const check = () => {
    if (solved) return;
    if (same(t, goal)) {
      setSolved(true);
      sounds.good();
      notify(`Yes! ${fmt(goal)} is ${words(goal)}.`, true, 1800);
      onSolved();
      return;
    }
    onMiss();
    sounds.oops();
    if (t.h !== goal.h && t.m !== goal.m) notify("Not yet. Move both hands.", false, 2000);
    else if (t.m !== goal.m) notify(`The long blue hand shows the minutes. For :${String(goal.m).padStart(2, "0")}, point it at ${goal.m === 0 ? 12 : goal.m / 5}.`, false, 2600);
    else notify(`The short red hand shows the hour. Point it at ${goal.h}.`, false, 2400);
  };

  const steps = (name: string, color: string, fill: string, down: string, up: string, dh: number, dm: number) => {
    const button = (sign: string, label: string, dir: number) => (
      <Pressable accessibilityLabel={label} onPress={() => stepBy(dh * dir, dm * dir)} style={({ pressed }) => ({ width: 40, height: 40, borderRadius: 20, backgroundColor: fill, alignItems: "center", justifyContent: "center", transform: [{ scale: pressed ? 0.92 : 1 }] })}>
        <T w={700} style={{ fontSize: 24, lineHeight: 28, color: "#fff" }}>{sign}</T>
      </Pressable>
    );
    return (
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: C.card, borderRadius: 999, padding: 3, boxShadow: shadow }}>
        {button("−", down, -1)}
        <T w={700} style={{ fontSize: 14, color, minWidth: 56, textAlign: "center" }}>{name}</T>
        {button("+", up, 1)}
      </View>
    );
  };

  return (
    <View {...area}>
      {box && (
        <View style={{ flex: 1, alignSelf: "stretch", alignItems: "center", gap: 8 }}>
          <Card style={{ paddingVertical: 6 }}>
            <DigitalClock time={goal} showWords={lv.words} font={tall ? 56 : 32} />
          </Card>
          <View {...clockArea}>
            {face > 0 && (
              <GestureDetector gesture={touch}>
                <View collapsable={false} accessibilityLabel={`Your clock shows ${fmt(t)}. Drag the hands.`} style={{ width: face, height: face }}>
                  <AnalogClock time={t} ring={lv.ring} height={face} solved={solved} />
                </View>
              </GestureDetector>
            )}
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8, width: box.w }}>
            {steps("hour", "#dc2626", "#ef4444", "Hour back", "Hour on", 1, 0)}
            {steps("minutes", "#2563eb", "#3b82f6", "Minutes back", "Minutes on", 0, lv.snap)}
          </View>
          <Pressable
            accessibilityLabel="Check"
            disabled={solved}
            onPress={check}
            style={({ pressed }) => ({ minWidth: 140, height: 52, borderRadius: 26, backgroundColor: C.go, alignItems: "center", justifyContent: "center", opacity: solved ? 0.5 : 1, boxShadow: "0 6px 0 #15803d", marginBottom: 6, transform: [{ translateY: pressed ? 3 : 0 }] })}
          >
            <T w={700} style={{ fontSize: 30, lineHeight: 36, color: "#fff" }}>✔</T>
          </Pressable>
        </View>
      )}
    </View>
  );
}

// ---------- find the way ----------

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

/** Fades a little and back, again and again. */
function Bob({ children }: { children: ReactNode }) {
  const o = useSharedValue(1);
  useEffect(() => {
    o.set(withRepeat(withTiming(0.75, { duration: 600 }), -1, true));
  }, [o]);
  const style = useAnimatedStyle(() => ({ opacity: o.get() }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

function FindTheWay({ seed, difficulty, onDone }: PlayProps) {
  // The maze's pictures are the older drawn ones: the ids that have a category.
  const maze = useMemo(() => mazePuzzle(seed, difficulty, (id) => !!PICS[id]?.category), [seed, difficulty]);
  const walls = useMemo(() => wallPath(maze), [maze]);
  const [trail, setTrail] = useState<number[]>([maze.start]);
  const trailRef = useRef<number[]>([maze.start]);
  const dragging = useRef(false);
  const wallHits = useRef(0);
  const lastBlocked = useRef(-1);
  const done = useRef(false);
  const [box, area] = useArea();

  const cols = maze.cols * CELL, rows = maze.rows * CELL;
  const side = box ? Math.min(box.w - 12, box.h - 76, Math.max(400, maze.cols * 64)) : 0;
  const scale = side / (cols + 4);
  const walker = PICS[maze.walker]?.label;
  const goalName = PICS[maze.goal]?.label;

  const commit = (t: number[]) => {
    trailRef.current = t;
    setTrail(t);
    if (t[t.length - 1] === maze.end && !done.current) {
      done.current = true;
      dragging.current = false;
      sounds.good();
      notify("Yay! You found the way!", true);
      // Bumping walls is normal. Bigger mazes allow more bumps per lost star.
      setTimeout(() => onDone({ mistakes: Math.floor(wallHits.current / Math.max(8, maze.cols * 2)) }), 900);
    }
  };

  const cellAt = (e: { x: number; y: number }): number => {
    const c = Math.floor((e.x / scale - 2) / CELL);
    const r = Math.floor((e.y / scale - 2) / CELL);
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
        const seen = t.indexOf(nxt);
        t = seen >= 0 ? t.slice(0, seen + 1) : [...t, nxt];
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

  const touch = usePanGesture({
    runOnJS: true,
    minDistance: 0,
    shouldCancelWhenOutside: false,
    onBegin: (e) => {
      if (done.current) return;
      const c = cellAt(e);
      if (c < 0) return;
      const t = trailRef.current;
      const seen = t.indexOf(c);
      const head = t[t.length - 1];
      const nextToHead = DIRS.some((d) => step(maze, head, d.bit) === c);
      if (seen < 0 && !nextToHead) {
        notify(`Start from the ${walker ?? "start"}.`);
        return;
      }
      dragging.current = true;
      if (seen >= 0) commit(t.slice(0, seen + 1));
      else walkTo(c);
    },
    onUpdate: (e) => {
      if (!dragging.current || done.current) return;
      const c = cellAt(e);
      if (c >= 0) walkTo(c);
    },
    onFinalize: () => {
      dragging.current = false;
    },
  });

  const head = center(maze, trail[trail.length - 1]);
  const goal = center(maze, maze.end);
  const art = CELL * 0.86;
  const place = (p: { x: number; y: number }) => ({ position: "absolute" as const, left: (p.x - art / 2 + 2) * scale, top: (p.y - art / 2 + 2) * scale });
  const points = trail.map((i) => `${center(maze, i).x},${center(maze, i).y}`).join(" ");

  return (
    <View {...area}>
      {box && (
        <View style={{ alignItems: "center", gap: 10 }}>
          <View style={{ padding: 6, backgroundColor: C.card, borderRadius: 18, boxShadow: shadow }}>
            <GestureDetector gesture={touch}>
              <View collapsable={false} accessibilityLabel={`Maze. Help the ${walker ?? "friend"} reach the ${goalName ?? "goal"}.`} style={{ width: side, height: side }}>
                <Svg width={side} height={side} viewBox={`-2 -2 ${cols + 4} ${rows + 4}`}>
                  <Rect x={0} y={0} width={cols} height={rows} rx={2} fill="#f0fdf4" />
                  <Rect x={goal.x - CELL / 2} y={goal.y - CELL / 2} width={CELL} height={CELL} fill="#fef9c3" />
                  {trail.length > 1 && <Polyline points={points} fill="none" stroke="#60a5fa" strokeWidth={CELL * 0.42} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />}
                  <Path d={walls} stroke="#7c3aed" strokeWidth={1.4} strokeLinecap="round" fill="none" />
                </Svg>
                <View style={place(goal)} pointerEvents="none">
                  <Bob>
                    <Pic id={maze.goal} size={art * scale} />
                  </Bob>
                </View>
                <View style={place(head)} pointerEvents="none">
                  <Pic id={maze.walker} size={art * scale} />
                </View>
              </View>
            </GestureDetector>
          </View>
          <T style={{ fontSize: 18, color: C.ink, textAlign: "center" }}>
            Drag the <T w={700}>{walker}</T> to the <T w={700}>{goalName}</T>!
          </T>
        </View>
      )}
    </View>
  );
}

// ---------- join the dots ----------

type Pt = [number, number];
type El = { type: unknown; props: Record<string, unknown> & { children?: unknown } };
type Shape = { name: string; outline: Pt[]; fill: string; Details?: (p: object) => unknown };
// The shapes file holds web drawing code (its Details), so the generator is required, not imported.
/* eslint-disable @typescript-eslint/no-require-imports */
const dotsPuzzle: (seed: number, level: number, max?: number) => { shape: Shape; dots: Pt[] } = require("@learn/games/join-dots/generator").generate;

const SVG_TAGS: Record<string, ComponentType<any>> = { g: G, circle: Circle, path: Path, rect: Rect, ellipse: Ellipse };

/** The web's little SVG extras (eyes, windows) as react-native-svg, so they are drawn in one place only. */
function native(node: unknown, key: string | number): ReactNode {
  if (Array.isArray(node)) return node.map((n, i) => native(n, i));
  if (!node || typeof node !== "object") return null;
  const { type, props } = node as El;
  if (typeof type === "function") return native(type(props), key);
  const { children, ...rest } = props;
  const Tag = typeof type === "string" ? SVG_TAGS[type] : undefined;
  if (!Tag) return native(children, key); // a fragment
  return createElement(Tag, { ...rest, key }, native(children, 0));
}

const NEXT_HIT = 9; // how close a tap must be to the next dot (in picture units)
const WRONG_HIT = 4.5;

/** Which way to push a number label so it sits outside the corner, away from its neighbours. */
function labelDir(dots: Pt[], i: number, centroid: Pt): Pt {
  const p = dots[i];
  const prev = dots[(i - 1 + dots.length) % dots.length];
  const next = dots[(i + 1) % dots.length];
  let vx = p[0] - (prev[0] + next[0]) / 2;
  let vy = p[1] - (prev[1] + next[1]) / 2;
  if (Math.hypot(vx, vy) < 1) {
    // A straight side. Use the side's normal, pointing away from the middle.
    vx = -(next[1] - prev[1]);
    vy = next[0] - prev[0];
    if (vx * (p[0] - centroid[0]) + vy * (p[1] - centroid[1]) < 0) {
      vx = -vx;
      vy = -vy;
    }
  }
  const len = Math.hypot(vx, vy) || 1;
  return [vx / len, vy / len];
}

/** What each dot shows. "big" is A, B, C. "small" is a, b, c. */
type DotLabels = "numbers" | "big" | "small";
const labelFor = (kind: DotLabels, i: number) => (kind === "numbers" ? String(i + 1) : String.fromCharCode((kind === "big" ? 65 : 97) + i));

const JoinDots = (p: PlayProps) => <Dots {...p} labels="numbers" />;
/** ABC Dots: big letters up to level 5, small letters from level 6. */
const AbcDots = (p: PlayProps) => <Dots {...p} labels={p.difficulty >= 6 ? "small" : "big"} />;

/** The soft orange glow that grows and shrinks round the next dot. */
function Glow({ x, y, r }: { x: number; y: number; r: number }) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.set(withRepeat(withTiming(1, { duration: 500 }), -1, true));
  }, [v]);
  const style = useAnimatedStyle(() => ({ opacity: 0.6 - 0.35 * v.get(), transform: [{ scale: 1 + 0.5 * v.get() }] }));
  return <Animated.View pointerEvents="none" style={[{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, backgroundColor: "#fdba74" }, style]} />;
}

/** The finished picture grows into place. */
function Reveal({ children }: { children: ReactNode }) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.set(withTiming(1, { duration: 800 }));
  }, [v]);
  const style = useAnimatedStyle(() => ({ opacity: v.get(), transform: [{ scale: 0.85 + 0.15 * v.get() }] }));
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0 }, style]}>
      {children}
    </Animated.View>
  );
}

function Dots({ seed, difficulty, onDone, labels }: PlayProps & { labels: DotLabels }) {
  const { shape, dots } = useMemo(() => dotsPuzzle(seed, difficulty, labels === "numbers" ? 99 : 26), [seed, difficulty, labels]);
  const [joined, setJoined] = useState(0); // how many dots are joined so far
  const [wobble, setWobble] = useState<number | null>(null);
  const joinedRef = useRef(0);
  const mistakes = useRef(0);
  const finished = joined >= dots.length;
  const [box, area] = useArea();
  const side = box ? Math.min(box.w, box.h - 8, 560) : 0;
  const scale = side / 116;

  const centroid: Pt = [dots.reduce((a, p) => a + p[0], 0) / dots.length, dots.reduce((a, p) => a + p[1], 0) / dots.length];

  const join = () => {
    const n = joinedRef.current + 1;
    joinedRef.current = n;
    setJoined(n);
    if (n >= dots.length) {
      sounds.good();
      setTimeout(() => notify(`It is ${aThing(shape.name)}!`, true), 300);
      setTimeout(() => onDone({ mistakes: mistakes.current }), 2000);
    } else sounds.pop();
  };

  const tryAt = (e: { x: number; y: number }, isTap: boolean) => {
    const p: Pt = [e.x / scale - 8, e.y / scale - 8];
    const k = joinedRef.current;
    if (k >= dots.length) return;
    if (Math.hypot(dots[k][0] - p[0], dots[k][1] - p[1]) <= (isTap ? NEXT_HIT : NEXT_HIT * 0.7)) return join();
    if (!isTap) return;
    // A wrong dot only counts if the tap is right on it and it is not joined yet.
    let wrong = -1;
    let best = WRONG_HIT;
    for (let i = k + 1; i < dots.length; i++) {
      const d = Math.hypot(dots[i][0] - p[0], dots[i][1] - p[1]);
      if (d < best) {
        best = d;
        wrong = i;
      }
    }
    if (wrong >= 0) {
      mistakes.current += 1;
      sounds.oops();
      notify(labels === "numbers" ? `Find number ${k + 1}.` : `Find ${labelFor(labels, k)}.`);
      setWobble(wrong);
      setTimeout(() => setWobble(null), 450);
    }
  };

  const touch = usePanGesture({
    runOnJS: true,
    minDistance: 0,
    shouldCancelWhenOutside: false,
    onBegin: (e) => {
      tryAt(e, true);
    },
    onUpdate: (e) => {
      tryAt(e, false);
    },
  });

  const lineTo = dots.slice(0, joined);
  const fontSize = dots.length > 20 ? 4 : dots.length > 12 ? 4.6 : 5.4;

  const dot = (i: number) => {
    const p = dots[i];
    const isNext = i === joined;
    const [vx, vy] = labelDir(dots, i, centroid);
    const size = isNext ? fontSize * 1.25 : fontSize;
    return (
      <G key={i}>
        <Circle cx={p[0]} cy={p[1]} r={isNext ? 2.6 : 2} fill={i < joined ? "#22c55e" : isNext ? "#f97316" : C.ink} />
        <SvgText x={p[0] + vx * 6} y={p[1] + vy * 6 + size * 0.35} fontSize={size} fontWeight="800" fill={isNext ? "#ea580c" : C.muted} textAnchor="middle">
          {labelFor(labels, i)}
        </SvgText>
      </G>
    );
  };
  const layer = (children: ReactNode) => (
    <Svg width={side} height={side} viewBox="-8 -8 116 116">
      {children}
    </Svg>
  );

  return (
    <View {...area}>
      {box && (
        <GestureDetector gesture={touch}>
          <View collapsable={false} accessibilityLabel={`Join the dots from ${labelFor(labels, 0)} to ${labelFor(labels, dots.length - 1)}`} style={{ width: side, height: side, backgroundColor: C.card, borderRadius: 22, boxShadow: shadow }}>
            {!finished && <Glow x={(dots[joined][0] + 8) * scale} y={(dots[joined][1] + 8) * scale} r={4.5 * scale} />}
            {!finished &&
              layer(
                <>
                  {lineTo.length > 1 && <Polyline points={lineTo.map((p) => p.join(",")).join(" ")} fill="none" stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />}
                  {dots.map((_, i) => (i === wobble ? null : dot(i)))}
                </>,
              )}
            {!finished && wobble !== null && (
              <Shake key={wobble} on style={{ position: "absolute", left: 0, top: 0 }}>
                {layer(dot(wobble))}
              </Shake>
            )}
            {finished && (
              <Reveal>
                {layer(
                  <>
                    <Polygon points={shape.outline.map((p) => p.join(",")).join(" ")} fill={shape.fill} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
                    {shape.Details ? native(shape.Details({}), "details") : null}
                  </>,
                )}
              </Reveal>
            )}
          </View>
        </GestureDetector>
      )}
    </View>
  );
}

// ---------- spot the changes ----------

// Pictures that clearly face one way. Flipping a round thing (like a ball) shows no change.
const FACES_ONE_WAY = new Set(["fish", "car", "duck", "bee", "banana", "carrot", "bird", "horse", "elephant", "snail", "whale", "dolphin", "shark", "turtle", "bus", "truck", "train", "plane", "boat", "rocket", "giraffe", "crocodile", "squirrel", "mouse", "rabbit", "dog", "pig", "cow", "sheep", "goat", "chick", "hen"]);
/**
 * Pictures whose main colour is white, grey, black or brown: a new colour would hardly show.
 * Copied from `color` in webapp/learn/src/art/items (the built picture list does not carry it).
 */
const PLAIN_COLOUR = new Set(["bear", "box", "cloud", "dog", "egg", "elephant", "hen", "horse", "milk", "monkey", "mouse", "owl", "potato", "rabbit", "shark", "sheep", "spider", "van"]);
/** Themed scenes. Every fifth puzzle mixes all pictures. */
const SCENE_THEMES: string[][] = [["animal"], ["bug", "nature", "fruit"], ["vehicle", "thing"], ["food", "fruit", "veg"]];

function poolFromArt(seed: number): ItemInfo[] {
  const theme = SCENE_THEMES[seed % 5] ?? null;
  // The drawn pictures (those with a category), in the same order as the web's allItems().
  return Object.entries(PICS)
    .filter(([id, p]) => p.category && id !== "sun" && (!theme || theme.includes(p.category)))
    .map(([id, p]) => ({ id, canFlip: FACES_ONE_WAY.has(id) || p.category === "vehicle", canRecolor: !PLAIN_COLOUR.has(id) }));
}

/** An SVG hue-rotate filter, done on the drawing's own colours: React Native has none on iOS. */
function hueTurn(svg: string, deg: number): string {
  const cos = Math.cos((deg * Math.PI) / 180);
  const sin = Math.sin((deg * Math.PI) / 180);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return svg.replace(/"#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})"/g, (_, hex: string) => {
    const full = hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex;
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
    const R = r * (0.213 + cos * 0.787 - sin * 0.213) + g * (0.715 - cos * 0.715 - sin * 0.715) + b * (0.072 - cos * 0.072 + sin * 0.928);
    const G1 = r * (0.213 - cos * 0.213 + sin * 0.143) + g * (0.715 + cos * 0.285 + sin * 0.14) + b * (0.072 - cos * 0.072 - sin * 0.283);
    const B = r * (0.213 - cos * 0.213 - sin * 0.787) + g * (0.715 - cos * 0.715 + sin * 0.715) + b * (0.072 + cos * 0.928 + sin * 0.072);
    return `"#${clamp(R)}${clamp(G1)}${clamp(B)}"`;
  });
}

function Pulse({ children }: { children: ReactNode }) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.set(withRepeat(withTiming(1, { duration: 350 }), -1, true));
  }, [v]);
  const style = useAnimatedStyle(() => ({ opacity: 1 - 0.5 * v.get(), transform: [{ scale: 1 + 0.15 * v.get() }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

function Scene({ p, items, found, hint, width, onTap }: { p: SpotPuzzle; items: SceneItem[]; found: number[]; hint: number | null; width: number; onTap: (x: number, y: number) => void }) {
  const k = (width - 8) / SCENE_W; // inside the white border
  const sized = (x: number, y: number, s: number) => ({ position: "absolute" as const, left: (x - s / 2) * k, top: (y - s / 2) * k });
  const ring = (i: number) => hitRadius(p.a[i], p.b[i]);
  return (
    <View style={{ width, height: (SCENE_H * k) + 8, borderRadius: 18, borderWidth: 4, borderColor: "#fff", backgroundColor: p.sky, boxShadow: shadow, overflow: "hidden" }}>
      <Svg width={SCENE_W * k} height={SCENE_H * k} viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}>
        <Rect width={SCENE_W} height={SCENE_H} fill={p.sky} />
        <Path d="M0 58 Q40 50 80 58 T160 56 V100 H0z" fill={p.ground} />
        {p.clouds.map((c, i) => (
          <G key={i} fill="#fff" opacity={0.95}>
            <Ellipse cx={c.x} cy={c.y} rx={c.s} ry={c.s * 0.55} />
            <Ellipse cx={c.x - c.s * 0.8} cy={c.y + 2} rx={c.s * 0.7} ry={c.s * 0.45} />
            <Ellipse cx={c.x + c.s * 0.8} cy={c.y + 2} rx={c.s * 0.7} ry={c.s * 0.45} />
          </G>
        ))}
      </Svg>
      <View style={{ position: "absolute", left: (p.sunLeft ? 4 : SCENE_W - 26) * k, top: 3 * k }}>
        <Pic id="sun" size={22 * k} />
      </View>
      {items.map((it, i) => {
        if (it.hidden) return null;
        const s = it.size * it.scale;
        const svg = PICS[it.id]?.svg;
        return (
          <View key={i} style={[sized(it.x, it.y, s), it.flip && { transform: [{ scaleX: -1 }] }]}>
            {it.hue && svg ? <SvgXml xml={hueTurn(svg, it.hue)} width={s * k} height={s * k} /> : <Pic id={it.id} size={s * k} />}
          </View>
        );
      })}
      {found.map((i) => {
        const r = ring(i) - 3;
        return (
          <Animated.View key={`f${i}`} entering={ZoomIn.duration(400)} style={[sized(items[i].x, items[i].y, r * 2), { width: r * 2 * k, height: r * 2 * k, borderRadius: r * k, borderWidth: 2.2 * k, borderColor: "#ef4444" }]} />
        );
      })}
      {hint !== null && (
        <View style={sized(items[hint].x, items[hint].y, ring(hint) * 2)}>
          <Pulse>
            <View style={{ width: ring(hint) * 2 * k, height: ring(hint) * 2 * k, borderRadius: ring(hint) * k, borderWidth: 1.5 * k, borderColor: "#f59e0b", backgroundColor: "rgba(250,204,21,0.35)" }} />
          </Pulse>
        </View>
      )}
      <Pressable
        accessibilityLabel="Picture"
        onPressIn={(e) => onTap(e.nativeEvent.locationX / k, e.nativeEvent.locationY / k)}
        style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0 }}
      />
    </View>
  );
}

function SpotChanges({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => spotPuzzle(seed, difficulty, poolFromArt(seed)), [seed, difficulty]);
  const [found, setFound] = useState<number[]>([]);
  const [hint, setHint] = useState<number | null>(null);
  const foundRef = useRef<number[]>([]);
  const wrong = useRef(0);
  const wrongInARow = useRef(0);
  const finished = useRef(false);
  const total = puzzle.changes.length;
  const window = useWindowDimensions();
  const [box, area] = useArea();
  const side = !!box && box.w >= 788 && window.width > window.height;
  const width = !box ? 0 : side ? Math.min(560, (box.w - 10) / 2) : Math.min(560, box.w, ((box.h - 60) / 2 - 8) * (SCENE_W / SCENE_H) + 8);

  const tap = (x: number, y: number) => {
    if (finished.current) return;
    let best = -1;
    let bestD = Infinity;
    for (const c of puzzle.changes) {
      const it = puzzle.a[c.index];
      const d = Math.hypot(it.x - x, it.y - y);
      if (d <= hitRadius(it, puzzle.b[c.index]) && d < bestD) {
        best = c.index;
        bestD = d;
      }
    }
    if (best >= 0) {
      if (foundRef.current.includes(best)) return;
      const next = [...foundRef.current, best];
      foundRef.current = next;
      setFound(next);
      setHint(null);
      wrongInARow.current = 0;
      sounds.good();
      if (next.length >= total) {
        finished.current = true;
        notify("You found them all!", true);
        setTimeout(() => onDone({ mistakes: Math.floor(wrong.current / 2) }), 1200);
      } else notify(`Yes! ${total - next.length} more.`, true);
      return;
    }
    // A tap on nothing that changed. Be gentle.
    wrong.current += 1;
    wrongInARow.current += 1;
    sounds.oops();
    if (wrongInARow.current >= 4) {
      wrongInARow.current = 0;
      const left = puzzle.changes.find((c) => !foundRef.current.includes(c.index));
      if (left) {
        setHint(left.index);
        notify("Look here!", "info");
        setTimeout(() => setHint(null), 2200);
      }
    }
  };

  return (
    <>
      <RoundDots total={total} done={found.length} />
      <View {...area}>
        {box && (
          <View style={{ alignItems: "center", gap: 10 }}>
            <View style={{ flexDirection: side ? "row" : "column", gap: 10 }}>
              <Scene p={puzzle} items={puzzle.a} found={found} hint={null} width={width} onTap={tap} />
              <Scene p={puzzle} items={puzzle.b} found={found} hint={hint} width={width} onTap={tap} />
            </View>
            <T style={{ fontSize: 18, color: C.ink, textAlign: "center" }}>
              Find <T w={700}>{total}</T> things that are different!
            </T>
          </View>
        )}
      </View>
    </>
  );
}

// Colour by Letter is Colour by Number's board (pack-c) with letters on the parts.
const ColourByLetter = (p: PlayProps) => <Colouring {...p} letters />;

export const PLAYS: Record<string, ComponentType<PlayProps>> = {
  "clock-match": ClockMatch,
  "set-clock": SetClock,
  "find-the-way": FindTheWay,
  "join-dots": JoinDots,
  "abc-dots": AbcDots,
  "spot-changes": SpotChanges,
  "colour-by-letter": ColourByLetter,
  ...MORE,
};
