/** Native twins of 14 web activities (games/<id>/Play.tsx). Same puzzles, scoring, messages and timings. */
import { useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Pressable, View, useWindowDimensions } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Path, Polygon, Rect, Line, G, Text as SvgText } from "react-native-svg";
import { T } from "@/components/ui";
import { generate as crocPuzzle, type CrocRound, type Sign } from "@learn/games/crocodile/generator";
import { generate as longPuzzle, type LongRound } from "@learn/games/how-long/generator";
import { SIDED } from "@learn/games/how-many-sides/shapes";
import { generate as numberHunt } from "@learn/games/number-hunt/generator";
import { generate as patternPuzzle, type PatternRound } from "@learn/games/pattern-train/generator";
import { generate as graphPuzzle, type GraphRound } from "@learn/games/picture-graph/generator";
import { generate as countdownPuzzle, type CountdownRound } from "@learn/games/rocket-countdown/generator";
import { generate as orderPuzzle, type SizeRound as OrderRound } from "@learn/games/size-order/generator";
import { generate as wordsPuzzle, type SizeRound as WordRound } from "@learn/games/size-words/generator";
import { generate as tanglePuzzle, type TangleRound } from "@learn/games/tangled-lines/generator";
import type { PlayProps } from "@learn/games/types";
import { generate as vowelHunt } from "@learn/games/vowel-hunt/generator";
import { generate as wherePuzzle, type Place } from "@learn/games/where-is/generator";
import { makeRng } from "@learn/shared/random";
import { Shake } from "../anim";
import { Big, Card, Choice, Choices, useChoice } from "../choice";
import { notify } from "../notify";
import { useRounds } from "../rounds";
import { sounds } from "../sounds";
import { C, Pic, PICS, RoundDots } from "../ui";

/* eslint-disable @typescript-eslint/no-require-imports */
// These two puzzle files take a type from the web's PathBoard.tsx, so they are required,
// to keep TypeScript out of the web drawing code.
type PathStep = { answer: string; choices: string[] };
const abcPuzzle: (seed: number, level: number) => { start: string; steps: PathStep[]; small: boolean } = require("@learn/games/abc-path/generator").generate;
const numberPathPuzzle: (seed: number, level: number) => { start: number; steps: PathStep[] } = require("@learn/games/number-path/generator").generate;

const label = (id: string) => PICS[id]?.label ?? id;
const SHADOW = "0 6px 0 rgba(58,46,87,0.14)";

/** The play area: `room` wide, about `tall` high. `fit(n, max, gap)` gives n things one row. */
function useArea() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const room = Math.min(width, 500) - 32;
  const tall = height - insets.top - insets.bottom - 230;
  return { width, room, tall, k: Math.min(1, Math.max(0.7, tall / 500)), fit: (n: number, max: number, gap = 12) => Math.min(max, Math.floor((room - gap * (n - 1)) / n)) };
}

/** Grows and shrinks once when `on` turns true. */
function Pop({ on, children }: { on: boolean; children: ReactNode }) {
  const scale = useSharedValue(1);
  useEffect(() => {
    if (on) scale.set(withSequence(withTiming(1.25, { duration: 180 }), withTiming(1, { duration: 220 })));
  }, [on, scale]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

/** A thing that wobbles for a moment after a wrong tap. */
function useWrong<K>() {
  const [wrong, setWrong] = useState<K | null>(null);
  return {
    wrong,
    shake: (k: K) => {
      setWrong(k);
      setTimeout(() => setWrong(null), 450);
    },
  };
}

/* ---------- Hungry Crocodile ---------- */

const SAY: Record<Sign, string> = { "<": "is less than", ">": "is more than", "=": "is the same as" };

/** The sign as a crocodile mouth, open towards the bigger number. */
function Mouth({ sign, size }: { sign: Sign; size: number }) {
  if (sign === "=")
    return (
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Rect x={14} y={30} width={72} height={14} rx={7} fill="#16a34a" />
        <Rect x={14} y={58} width={72} height={14} rx={7} fill="#16a34a" />
      </Svg>
    );
  // Drawn as ">". "<" is the same drawing flipped.
  return (
    <View style={sign === "<" ? { transform: [{ scaleX: -1 }] } : undefined}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Path d="M14 14 L84 50 L14 86" fill="none" stroke="#16a34a" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M26 26 l6 9 l4 -6 M42 34 l6 9 l4 -6 M58 42 l5 6" fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
        <Path d="M26 74 l6 -9 l4 6 M42 66 l6 -9 l4 6 M58 58 l5 -6" fill="none" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
        <Circle cx={70} cy={34} r={7} fill="#fff" stroke="#14532d" strokeWidth={2} />
        <Circle cx={71} cy={34} r={3} fill="#14532d" />
      </Svg>
    </View>
  );
}

function Side({ n, pics }: { n: number; pics: boolean }) {
  if (!pics)
    return (
      <View style={{ minWidth: 84, alignItems: "center" }}>
        <Big size={64}>{n}</Big>
      </View>
    );
  return (
    <View accessibilityLabel={String(n)} style={{ width: 84, flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 4 }}>
      {Array.from({ length: n }, (_, i) => (
        <View key={i} style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: "#f97316", borderBottomWidth: 3, borderColor: "rgba(0,0,0,0.15)" }} />
      ))}
    </View>
  );
}

function CrocTask({ r, signs, onMiss, onSolved }: { r: CrocRound; signs: Sign[]; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<Sign>();
  const [done, setDone] = useState(false);
  const { fit, k } = useArea();
  const pick = (s: Sign) => {
    if (choice.locked) return;
    if (s === r.sign) {
      choice.markRight(s);
      setDone(true);
      notify(`${r.a} ${SAY[s]} ${r.b}.`, true, 1800);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(s);
      notify(r.sign === "=" ? "Look again. Are they the same?" : "The crocodile eats the bigger number.", false, 1800);
    }
  };
  const slot = 100 * k;
  return (
    <>
      <Card style={{ flexDirection: "row", gap: 12, paddingHorizontal: 12 }}>
        <Side n={r.a} pics={r.pics} />
        <View style={{ width: slot, height: slot, borderRadius: 20, borderWidth: 4, borderStyle: "dashed", borderColor: done ? "transparent" : "#a8a29e", alignItems: "center", justifyContent: "center" }}>
          {done ? <Mouth sign={r.sign} size={slot - 8} /> : <Big size={44} color="#d6d3d1">?</Big>}
        </View>
        <Side n={r.b} pics={r.pics} />
      </Card>
      <Choices>
        {signs.map((s) => (
          <Choice key={s} state={choice.stateOf(s)} onPress={() => pick(s)} label={s === "<" ? "less than" : s === ">" ? "more than" : "equal"} style={{ width: fit(3, 100), minWidth: 0, padding: 6 }}>
            <Mouth sign={s} size={68 * k} />
            <Big size={24}>{s}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

function Crocodile({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => crocPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <CrocTask key={round} r={puzzle.rounds[round]} signs={puzzle.signs} onMiss={miss} onSolved={() => void next(1700)} />
    </>
  );
}

/* ---------- How Long? ---------- */

const THING_COLOR = { pencil: "#facc15", crayon: "#ef4444", worm: "#f9a8d4", ribbon: "#a855f7" };

/** The thing and a ruler under it. Each unit is 30 wide. */
function Ruler({ r, width }: { r: LongRound; width: number }) {
  const u = 30, x0 = 15, w = r.max * u + 30;
  const x = x0 + r.start * u, len = r.length * u;
  const c = THING_COLOR[r.kind];
  return (
    <Svg width={width} height={(width * 110) / w} viewBox={`0 0 ${w} 110`}>
      {r.kind === "pencil" && (
        <G>
          <Rect x={x} y={18} width={len - 14} height={22} fill={c} stroke="#a16207" strokeWidth={2} rx={3} />
          <Polygon points={`${x + len - 14},18 ${x + len},29 ${x + len - 14},40`} fill="#fde68a" stroke="#a16207" strokeWidth={2} />
          <Polygon points={`${x + len - 5},26 ${x + len},29 ${x + len - 5},32`} fill="#3f3f46" />
        </G>
      )}
      {r.kind === "crayon" && (
        <G>
          <Rect x={x} y={18} width={len - 10} height={22} fill={c} rx={4} />
          <Polygon points={`${x + len - 10},20 ${x + len},29 ${x + len - 10},38`} fill={c} />
          <Rect x={x + 6} y={22} width={Math.max(8, len - 30)} height={14} fill="#fff" opacity={0.4} rx={3} />
        </G>
      )}
      {r.kind === "worm" && (
        <G>
          <Rect x={x} y={20} width={len} height={18} fill={c} rx={9} stroke="#db2777" strokeWidth={2} />
          <Circle cx={x + len - 8} cy={26} r={2.5} fill="#3f3f46" />
        </G>
      )}
      {r.kind === "ribbon" && <Rect x={x} y={20} width={len} height={18} fill={c} rx={2} />}
      <Line x1={x} y1={44} x2={x} y2={58} stroke="#ea580c" strokeWidth={2} strokeDasharray="3 2" />
      <Line x1={x + len} y1={44} x2={x + len} y2={58} stroke="#ea580c" strokeWidth={2} strokeDasharray="3 2" />
      <Rect x={4} y={58} width={w - 8} height={44} fill="#fef3c7" stroke="#a16207" strokeWidth={2} rx={6} />
      {Array.from({ length: r.max + 1 }, (_, i) => (
        <G key={i}>
          <Line x1={x0 + i * u} y1={58} x2={x0 + i * u} y2={74} stroke="#78350f" strokeWidth={2} />
          <SvgText x={x0 + i * u} y={94} fontSize={16} fontWeight="800" textAnchor="middle" fill="#78350f">{i}</SvgText>
        </G>
      ))}
    </Svg>
  );
}

function HowLong({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => longPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<number>();
  const { room, fit } = useArea();
  const r = rounds[round];
  const pick = (n: number) => {
    if (locked) return;
    if (n === r.length) {
      markRight(n);
      notify(r.start ? `Yes! From ${r.start} to ${r.start + r.length} is ${r.length} long.` : `Yes! It is ${r.length} long.`, true, 1400);
      void next(1500).then(reset);
    } else {
      miss();
      markWrong(n);
      if (r.start) notify(`Count the steps from ${r.start}.`, false, 1500);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <Ruler key={round} r={r} width={room} />
      <Big size={24}>{`How long is the ${r.kind}?`}</Big>
      <Choices>
        {r.choices.map((n) => (
          <Choice key={n} state={stateOf(n)} onPress={() => pick(n)} label={String(n)} style={{ width: fit(r.choices.length, 88), height: 80, minWidth: 0, padding: 2 }}>
            <Big size={40}>{n}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

/* ---------- How Many Sides? ---------- */

/** The same puzzle as the generate() inside games/how-many-sides/Play.tsx. */
function sidesPuzzle(seed: number, level: number) {
  const rng = makeRng(seed);
  const pool = SIDED.filter((s) => s.from <= level);
  const order = rng.shuffle([...pool, ...pool]).slice(0, 5);
  return order.map((s) => {
    const n = s.points.length;
    const near = [n - 1, n + 1, n - 2, n + 2].filter((x) => x >= 3);
    return { shape: s, choices: rng.shuffle([n, ...rng.sample(near, level <= 3 ? 2 : 3)]) };
  });
}

const SHAPE_COLORS = ["#a78bfa", "#60a5fa", "#4ade80", "#fbbf24", "#f472b6"];

function HowManySides({ seed, difficulty, onDone }: PlayProps) {
  const rounds = useMemo(() => sidesPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<number>();
  const [tapped, setTapped] = useState<number[]>([]);
  const { room, tall, fit } = useArea();
  const r = rounds[round];
  const n = r.shape.points.length;
  const size = Math.min(260, room * 0.8, tall - 170);
  const unit = size / 112;
  const tapCorner = (i: number) => {
    if (tapped.includes(i)) return;
    sounds.good();
    setTapped([...tapped, i]);
  };
  const pick = (k: number) => {
    if (locked) return;
    if (k === n) {
      markRight(k);
      notify(`Yes! A ${r.shape.name} has ${n} sides and ${n} corners.`, true, 1400);
      void next(1500).then(() => {
        reset();
        setTapped([]);
      });
    } else {
      miss();
      markWrong(k);
      notify("Tap each corner to count them.", false, 1400);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <View accessibilityLabel={`A ${r.shape.name}`} style={{ width: size, height: size }}>
        <Svg width={size} height={size} viewBox="-6 -6 112 112">
          <Polygon points={r.shape.points.map((p) => p.join(",")).join(" ")} fill={SHAPE_COLORS[round % SHAPE_COLORS.length]} stroke="#3b2f4a" strokeWidth={2.5} strokeLinejoin="round" />
          {r.shape.points.map(([x, y], i) => (
            <G key={i}>
              <Circle cx={x} cy={y} r={tapped.includes(i) ? 6 : 4.5} fill={tapped.includes(i) ? "#16a34a" : "#fff"} stroke="#3b2f4a" strokeWidth={1.5} />
              {tapped.includes(i) && (
                <SvgText x={x} y={y - 9} fontSize={9} fontWeight="800" textAnchor="middle" fill="#16a34a">{tapped.indexOf(i) + 1}</SvgText>
              )}
            </G>
          ))}
        </Svg>
        {r.shape.points.map(([x, y], i) => (
          <Pressable key={i} accessibilityLabel={`corner ${i + 1}`} onPress={() => tapCorner(i)} style={{ position: "absolute", left: (x + 6 - 11) * unit, top: (y + 6 - 11) * unit, width: 22 * unit, height: 22 * unit, borderRadius: 11 * unit }} />
        ))}
      </View>
      <Big size={24}>How many sides?</Big>
      <Choices>
        {[...r.choices].sort((a, b) => a - b).map((k) => (
          <Choice key={k} state={stateOf(k)} onPress={() => pick(k)} label={String(k)} style={{ width: fit(r.choices.length, 80), height: 76, minWidth: 0, padding: 2 }}>
            <Big size={40}>{k}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

/* ---------- Pattern Train ---------- */

const BALL: Record<string, string> = { red: "#ef4444", blue: "#3b82f6", yellow: "#facc15", green: "#22c55e", purple: "#a855f7", orange: "#f97316" };
const SHAPE_FILL: Record<string, string> = { circle: "#3b82f6", square: "#ef4444", triangle: "#22c55e", star: "#facc15", heart: "#ec4899", diamond: "#a855f7" };
const SHAPE_PATH: Record<string, string> = {
  square: "M18 18H82V82H18Z",
  triangle: "M50 14L88 84H12Z",
  star: "M50 8L61 38H93L67 57L77 89L50 70L23 89L33 57L7 38H39Z",
  heart: "M50 86C14 60 8 40 20 26C32 12 46 20 50 30C54 20 68 12 80 26C92 40 86 60 50 86Z",
  diamond: "M50 8L88 50L50 92L12 50Z",
};
const tokenName = (t: string) => {
  const [k, v] = t.split(":");
  return k === "c" ? `${v} ball` : v;
};

/** One thing on a train car: "c:red", "s:star" or "p:apple". */
function Token({ t, size }: { t: string; size: number }) {
  const [k, v] = t.split(":");
  if (k === "p") return <Pic id={v} size={size} />;
  return (
    <Svg viewBox="0 0 100 100" width={size} height={size}>
      {k === "c" ? (
        <>
          <Circle cx={50} cy={50} r={38} fill={BALL[v]} stroke="#3a2e39" strokeWidth={4} />
          <Circle cx={38} cy={36} r={9} fill="#fff" opacity={0.5} />
        </>
      ) : v === "circle" ? (
        <Circle cx={50} cy={50} r={38} fill={SHAPE_FILL[v]} stroke="#3a2e39" strokeWidth={4} />
      ) : (
        <Path d={SHAPE_PATH[v]} fill={SHAPE_FILL[v]} stroke="#3a2e39" strokeWidth={4} strokeLinejoin="round" />
      )}
    </Svg>
  );
}

function TrainTask({ r, onMiss, onSolved }: { r: PatternRound; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<string>();
  const [solved, setSolved] = useState(false);
  const { fit, room } = useArea();
  const go = useSharedValue(0);
  useEffect(() => {
    if (solved) go.set(withDelay(300, withSequence(withTiming(14, { duration: 840, easing: Easing.in(Easing.quad) }), withTiming(0, { duration: 560 }))));
  }, [solved, go]);
  const moving = useAnimatedStyle(() => ({ transform: [{ translateX: go.get() }] }));
  const pick = (t: string) => {
    if (choice.locked) return;
    if (t === r.cars[r.gap]) {
      choice.markRight(t);
      setSolved(true);
      notify("Choo choo! The pattern is right.", true, 1600);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(t);
      notify("Look at the pattern again. What repeats?", false, 1800);
    }
  };
  // One row for the engine and every car, so the train is not cut in two.
  const across = r.cars.length + 1;
  const car = Math.min(58, Math.floor((room - (across - 1) * 4) / across));
  // Small cars get small wheels, or the two merge into one.
  const wheel = Math.min(14, Math.floor(car * 0.3));
  return (
    <>
      <Animated.View
        accessible
        accessibilityLabel={r.cars.map((c, i) => (i === r.gap && !solved ? "empty car" : tokenName(c))).join(", ")}
        style={[{ flexDirection: "row", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "center", columnGap: 4, rowGap: 6, alignSelf: "stretch", marginBottom: 8 }, moving]}
      >
        <View style={{ width: car, height: car + 8, alignItems: "center", justifyContent: "center" }}>
          <Pic id="train" size={car} />
        </View>
        {r.cars.map((c, i) => {
          const empty = i === r.gap && !solved;
          return (
            <View key={i} style={{ width: car, height: car - 2, marginBottom: 10, borderTopLeftRadius: 12, borderTopRightRadius: 12, borderBottomLeftRadius: 6, borderBottomRightRadius: 6, borderWidth: 3, borderColor: i === r.gap ? "#fb923c" : "#b45309", borderStyle: i === r.gap ? "dashed" : "solid", backgroundColor: i === r.gap ? "#fff" : "#fde68a", alignItems: "center", justifyContent: "center" }}>
              {empty ? <Big size={Math.min(28, car * 0.55)} color="#fb923c">?</Big> : <Token t={c} size={car - 12} />}
              <View style={{ position: "absolute", left: car * 0.08, bottom: -12, width: wheel, height: wheel, borderRadius: wheel / 2, backgroundColor: C.ink }} />
              <View style={{ position: "absolute", right: car * 0.08, bottom: -12, width: wheel, height: wheel, borderRadius: wheel / 2, backgroundColor: C.ink }} />
            </View>
          );
        })}
      </Animated.View>
      <Choices>
        {r.choices.map((t) => (
          <Choice key={t} state={choice.stateOf(t)} onPress={() => pick(t)} label={tokenName(t)} style={{ width: fit(3, 90), height: 90, minWidth: 0, padding: 8 }}>
            <Token t={t} size={60} />
          </Choice>
        ))}
      </Choices>
    </>
  );
}

function PatternTrain({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => patternPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <TrainTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1800)} />
    </>
  );
}

/* ---------- Size Words ---------- */

/** A glass with water up to `level` (0 to 1). */
function Glass({ level, size }: { level: number; size: number }) {
  const top = 20 + (1 - level) * 70;
  return (
    <Svg viewBox="0 0 80 100" width={size} height={size}>
      <Path d="M12 8 L68 8 L60 94 L20 94 Z" fill="#f1f5f9" stroke="#64748b" strokeWidth={3} />
      {level > 0.05 && <Path d={`M${12 + (top - 8) * 0.093} ${top} L${68 - (top - 8) * 0.093} ${top} L60 94 L20 94 Z`} fill="#38bdf8" />}
    </Svg>
  );
}

function SizedThing({ r, s, size }: { r: WordRound; s: number; size: number }) {
  if (r.axis === "fill") return <Glass level={s === 1 ? 0.95 : s > 0.6 ? 0.55 : 0.08} size={size} />;
  const sx = r.axis === "length" || r.axis === "width" || r.axis === "size" ? s : 1;
  const sy = r.axis === "height" || r.axis === "size" ? s : 1;
  return (
    <View style={{ width: size, height: size, transformOrigin: "bottom", transform: [{ scaleX: sx }, { scaleY: sy }] }}>
      <Pic id={r.thing} size={size} />
    </View>
  );
}

function SizeWords({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => wordsPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<number>();
  const { width, fit } = useArea();
  const r = rounds[round];
  const name = r.axis === "fill" ? "glass" : label(r.thing);
  const cell = fit(r.sizes.length, Math.min(160, Math.max(130, width * 0.27)));
  const pick = (i: number) => {
    if (locked) return;
    if (i === r.answer) {
      markRight(i);
      notify(`Yes! That one is the ${r.words}.`, true, 1100);
      void next(1200).then(reset);
    } else {
      miss();
      markWrong(i);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <T w={700} style={{ fontSize: 26, textAlign: "center", color: C.ink }}>
        Tap the <T w={700} style={{ fontSize: 26, color: "#ea580c" }}>{r.words}</T> {name}.
      </T>
      <Choices>
        {r.sizes.map((s, i) => (
          <Choice key={`${round}-${i}`} state={stateOf(i)} onPress={() => pick(i)} label={`${name} ${i + 1}`} style={{ width: cell, height: cell, minWidth: 0, padding: 6, justifyContent: "flex-end" }}>
            <SizedThing r={r} s={s} size={cell - 20} />
          </Choice>
        ))}
      </Choices>
    </>
  );
}

/* ---------- Tangled Lines ---------- */

const LINE_COLOURS = ["#ef4444", "#3b82f6", "#22c55e", "#a855f7"];

/** Wavy lines from the top row to the bottom row. 100 wide per column, 260 tall. Same as the web. */
function tanglePaths(r: TangleRound, seed: number) {
  const W = r.starts.length * 100;
  const rng = makeRng(seed);
  return r.to.map((t, i) => {
    const x0 = i * 100 + 50, x1 = t * 100 + 50;
    let d = `M ${x0} 0`;
    const steps = 2 + r.wiggle;
    for (let k = 1; k <= steps; k++) {
      const y = (260 * k) / steps;
      const x = k === steps ? x1 : 30 + rng.next() * (W - 60);
      const cy = y - 260 / steps / 2;
      d += ` S ${x + (rng.next() - 0.5) * 60} ${cy} ${x} ${y}`;
    }
    return d;
  });
}

function TangledLines({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => tanglePuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<number>();
  const { width, room, tall } = useArea();
  const r = rounds[round];
  const who = r.starts[r.ask];
  const spot = Math.min(84, Math.max(62, width * 0.18));
  const height = Math.min(260, Math.max(120, tall - 2 * spot - 110));
  const paths = useMemo(() => tanglePaths(r, seed + round), [r, seed, round]);
  const pick = (g: number) => {
    if (locked) return;
    if (g === r.to[r.ask]) {
      markRight(g);
      notify(`Yes! The ${label(who)} goes to the ${label(r.goals[g])}.`, true, 1300);
      void next(1400).then(reset);
    } else {
      miss();
      markWrong(g);
      notify("Put your finger on the line. Follow it down.", false, 1500);
    }
  };
  const column = { flex: 1, alignItems: "center" } as const;
  return (
    <>
      <RoundDots total={total} done={round} />
      <Big size={24}>{`Where does the ${label(who)} go?`}</Big>
      <View style={{ width: room }}>
        <View style={{ flexDirection: "row" }}>
          {r.starts.map((s, i) => (
            <View key={s} style={column}>
              <View accessibilityLabel={label(s)} style={{ width: spot, height: spot, borderRadius: spot / 2, backgroundColor: "#fff", alignItems: "center", justifyContent: "center", boxShadow: i === r.ask ? "0 0 0 5px #f97316" : SHADOW }}>
                <Pic id={s} size={spot - 14} />
              </View>
            </View>
          ))}
        </View>
        <Svg key={round} width={room} height={height} viewBox={`0 -4 ${r.starts.length * 100} 268`} preserveAspectRatio="none" style={{ marginVertical: 4 }}>
          {paths.map((d, i) => (
            <Path key={i} d={d} fill="none" stroke={i === r.ask ? "#f97316" : r.colours ? LINE_COLOURS[i] : "#a8a29e"} strokeWidth={i === r.ask ? 7 : 5} strokeLinecap="round" opacity={r.colours || i === r.ask ? 1 : 0.8} />
          ))}
        </Svg>
        <View style={{ flexDirection: "row" }}>
          {r.goals.map((g, i) => (
            <View key={g} style={column}>
              <Choice state={stateOf(i)} onPress={() => pick(i)} label={label(g)} style={{ width: spot, height: spot, minWidth: 0, minHeight: 0, padding: 4 }}>
                <Pic id={g} size={spot - 18} />
              </Choice>
            </View>
          ))}
        </View>
      </View>
    </>
  );
}

/* ---------- Where Is It? ---------- */

const PLACE_AT: Record<Place, [number, number]> = { in: [78, 80], behind: [104, 66], "in front of": [76, 120], on: [78, 52], under: [78, 116], "next to": [152, 116], above: [78, 0] };

/** A table or a box, with an animal in the right place. Drawn in a 200 x 170 box. */
function Scene({ place, animal, width }: { place: Place; animal: string; width: number }) {
  const u = width / 200;
  const height = 170 * u;
  const boxed = place === "in" || place === "behind" || place === "in front of";
  const back = place === "in" || place === "behind";
  const [x, y] = PLACE_AT[place];
  const creature = (
    <View style={{ position: "absolute", left: x * u, top: y * u }}>
      <Pic id={animal} size={44 * u} />
    </View>
  );
  const layer = (children: ReactNode) => (
    <Svg width={width} height={height} viewBox="0 0 200 170" style={{ position: "absolute", left: 0, top: 0 }}>{children}</Svg>
  );
  return (
    <View style={{ width, height, backgroundColor: "#e0f2fe", borderRadius: 22, boxShadow: SHADOW }}>
      {layer(<Rect x={0} y={160} width={200} height={10} fill="#d9c7a3" rx={4} />)}
      {back && creature}
      {layer(
        boxed ? (
          <G>
            {place === "in" ? (
              <>
                <Polygon points="62,106 50,88 80,106" fill="#c08a52" />
                <Polygon points="138,106 150,88 120,106" fill="#c08a52" />
              </>
            ) : (
              <Rect x={62} y={100} width={76} height={8} fill="#b07a42" rx={2} />
            )}
            <Rect x={64} y={106} width={72} height={54} fill="#d4a373" stroke="#8b5a2b" strokeWidth={2} />
            <Line x1={64} y1={122} x2={136} y2={122} stroke="#8b5a2b" strokeWidth={1.5} opacity={0.5} />
          </G>
        ) : (
          <G>
            <Rect x={44} y={94} width={112} height={9} fill="#a16207" rx={3} />
            <Rect x={52} y={103} width={7} height={57} fill="#854d0e" />
            <Rect x={141} y={103} width={7} height={57} fill="#854d0e" />
          </G>
        ),
      )}
      {!back && creature}
    </View>
  );
}

function WhereIs({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => wherePuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<string>();
  const { room, tall } = useArea();
  const r = rounds[round];
  const object = r.place === "in" || r.place === "behind" || r.place === "in front of" ? "box" : "table";
  const name = label(r.animal);
  const pick = (p: Place) => {
    if (locked) return;
    if (p === r.place) {
      markRight(p);
      notify(`Yes! The ${name} is ${p} the ${object}.`, true, 1300);
      void next(1400).then(reset);
    } else {
      miss();
      markWrong(p);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <Scene key={round} place={r.place} animal={r.animal} width={Math.min(340, room * 0.9, Math.max(200, ((tall - 230) * 200) / 170))} />
      <T w={700} style={{ fontSize: 23, textAlign: "center", color: C.ink }}>
        The {name} is <T w={700} style={{ fontSize: 23, color: "#ea580c", textDecorationLine: "underline" }}>{"   ?   "}</T> the {object}.
      </T>
      <Choices width={room}>
        {r.choices.map((p) => (
          <Choice key={p} state={stateOf(p)} onPress={() => pick(p)} label={p} style={{ minHeight: 60, minWidth: 110, paddingVertical: 6, paddingHorizontal: 16 }}>
            <Big size={22}>{p}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

/* ---------- ABC Path and Number Path ---------- */

const COLS = 4;

/** Stones go left to right, then right to left, like a snake. */
const stoneAt = (i: number) => {
  const row = Math.floor(i / COLS);
  return { row, col: row % 2 === 0 ? i % COLS : COLS - 1 - (i % COLS) };
};

function Walker({ x, y, id, name, size }: { x: number; y: number; id: string; name: string; size: number }) {
  const left = useSharedValue(x);
  const top = useSharedValue(y);
  useEffect(() => {
    left.set(withSpring(x));
    top.set(withSpring(y));
  }, [x, y, left, top]);
  const move = useAnimatedStyle(() => ({ transform: [{ translateX: left.get() }, { translateY: top.get() }] }));
  return (
    <Animated.View accessible accessibilityLabel={name} pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0 }, move]}>
      <Pic id={id} size={size} />
    </Animated.View>
  );
}

function PathBoard({ start, steps, walker, walkerName, home, homeText, onDone }: { start: string; steps: PathStep[]; walker: string; walkerName: string; home: string; homeText: string; onDone: PlayProps["onDone"] }) {
  const [step, setStep] = useState(0);
  const mistakes = useRef(0);
  const choice = useChoice<string>();
  const { room, fit } = useArea();
  const labels = [start, ...steps.map((s) => s.answer)];
  const stones = labels.length + 1; // the last one is home
  const done = step >= steps.length;
  const cur = steps[step];

  const pick = (l: string) => {
    if (choice.locked || done) return;
    if (l === cur.answer) {
      choice.markRight(l);
      setTimeout(() => {
        choice.reset();
        const n = step + 1;
        setStep(n);
        if (n >= steps.length) {
          sounds.win();
          notify(homeText, true, 1600);
          setTimeout(() => onDone({ mistakes: mistakes.current }), 1400);
        }
      }, 450);
    } else {
      mistakes.current += 1;
      choice.markWrong(l);
    }
  };

  const rows = Math.ceil(stones / COLS);
  const long = labels.some((l) => l.length > 1);
  const gap = 10, rowGap = 14;
  const cell = Math.min(86, Math.floor((Math.min(room, 440) - gap * (COLS - 1)) / COLS));
  const at = stoneAt(done ? stones - 1 : step);
  const bee = 36;

  return (
    <>
      <View style={{ width: COLS * cell + (COLS - 1) * gap, height: rows * cell + (rows - 1) * rowGap, marginTop: 14 }}>
        {Array.from({ length: stones }, (_, i) => {
          const { row, col } = stoneAt(i);
          const isHome = i === stones - 1;
          const known = i <= step;
          const nextUp = i === step + 1 && !isHome;
          return (
            <View
              key={i}
              style={{ position: "absolute", left: col * (cell + gap), top: row * (cell + rowGap), width: cell, height: cell, borderRadius: cell / 2, alignItems: "center", justifyContent: "center", backgroundColor: isHome ? "#dcfce7" : nextUp ? "#fff" : known ? "#fde68a" : "#e2e3ee", boxShadow: `0 5px 0 ${isHome ? "#86efac" : known ? "#f59e0b" : "#d6c7a8"}`, borderWidth: nextUp ? 4 : 0, borderStyle: nextUp ? "dashed" : "solid", borderColor: "#fb923c" }}
            >
              {isHome ? <Pic id={home} size={cell * 0.6} /> : <Big size={long ? 24 : 32} color={nextUp ? "#fb923c" : known ? C.ink : "#a8a29e"}>{known ? labels[i] : nextUp ? "?" : ""}</Big>}
            </View>
          );
        })}
        <Walker x={at.col * (cell + gap) + cell - bee + 10} y={at.row * (cell + rowGap) - 18} id={walker} name={walkerName} size={bee} />
      </View>
      {!done && (
        <Choices>
          {cur.choices.map((l) => (
            <Choice key={`${step}-${l}`} state={choice.stateOf(l)} onPress={() => pick(l)} label={l} style={{ width: fit(cur.choices.length, 92), height: 80, minWidth: 0, padding: 2 }}>
              <Big size={long ? 32 : 42}>{l}</Big>
            </Choice>
          ))}
        </Choices>
      )}
    </>
  );
}

function AbcPath({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => abcPuzzle(seed, difficulty), [seed, difficulty]);
  const show = (l: string) => (puzzle.small ? l.toLowerCase() : l);
  return <PathBoard start={show(puzzle.start)} steps={puzzle.steps.map((s) => ({ answer: show(s.answer), choices: s.choices.map(show) }))} walker="bee" walkerName="The bee" home="flower" homeText="The bee is home!" onDone={onDone} />;
}

function NumberPath({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => numberPathPuzzle(seed, difficulty), [seed, difficulty]);
  return <PathBoard start={String(puzzle.start)} steps={puzzle.steps} walker="t-rex" walkerName="The dinosaur" home="palm-tree" homeText="The dinosaur is home!" onDone={onDone} />;
}

/* ---------- Picture Graph ---------- */

const BAR = ["#f87171", "#60a5fa", "#4ade80", "#facc15"];

function GraphTask({ r, onMiss, onSolved }: { r: GraphRound; onMiss: () => void; onSolved: () => void }) {
  const [heights, setHeights] = useState<number[]>(() => r.kinds.map(() => 0));
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const [phase, setPhase] = useState<"graph" | "most" | "done">("graph");
  const choice = useChoice<number>();
  const { room, tall, fit } = useArea();

  const setBar = (k: number, h: number) => {
    if (phase !== "graph") return;
    sounds.pop();
    // Tap the top box again to take it away.
    setHeights((hs) => hs.map((x, i) => (i === k ? (x === h ? h - 1 : h) : x)));
  };
  const tick = (i: number) => setTicked((t) => (t.has(i) ? new Set([...t].filter((x) => x !== i)) : new Set(t).add(i)));
  const check = () => {
    if (phase !== "graph") return;
    const bad = r.kinds.findIndex((_, k) => heights[k] !== r.counts[k]);
    if (bad < 0) {
      sounds.good();
      if (r.most) {
        setPhase("most");
        notify("Good graph! Now, which has the most?", true, 1800);
      } else {
        setPhase("done");
        notify("Good graph!", true, 1500);
        onSolved();
      }
      return;
    }
    onMiss();
    sounds.oops();
    notify(`Count the ${label(r.kinds[bad])} pictures again.`, false, 2000);
  };
  const most = r.counts.indexOf(Math.max(...r.counts));
  const pickMost = (k: number) => {
    if (choice.locked) return;
    if (k === most) {
      choice.markRight(k);
      setPhase("done");
      notify(`Yes! ${r.counts[k]} is the tallest bar.`, true, 1600);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(k);
    }
  };

  // The pictures and the graph side by side, so the page fits.
  const n = r.kinds.length;
  const cellW = n === 4 ? 37 : n === 3 ? 42 : 48;
  const cellH = Math.min(34, Math.max(20, Math.floor((tall - 190) / r.rows)));
  const axis = 14, gap = 3;
  const graphW = axis + n * cellW + n * gap + 12;
  const sceneW = Math.min(230, room - graphW - 8);
  const sceneH = r.rows * (cellH + gap) + 56;
  // The biggest picture size that still fits every picture in the box.
  let thing = 46;
  while (thing > 24 && Math.ceil(r.scene.length / Math.floor((sceneW - 8) / (thing + 2))) * (thing + 2) > sceneH - 8) thing -= 2;

  return (
    <>
      <View style={{ flexDirection: "row", gap: 8, alignItems: "flex-start" }}>
        <View accessibilityHint="Pictures to count. Tap a picture to tick it." style={{ width: sceneW, flexDirection: "row", flexWrap: "wrap", justifyContent: "center", alignContent: "center", gap: 2, padding: 4, backgroundColor: C.card, borderRadius: 18, boxShadow: SHADOW }}>
          {r.scene.map((s, i) => (
            <Pressable key={i} accessibilityLabel={label(r.kinds[s.kind])} onPress={() => tick(i)} style={{ width: thing, height: thing, borderRadius: 10, borderWidth: 3, borderColor: ticked.has(i) ? C.go : "transparent", backgroundColor: ticked.has(i) ? "#dcfce7" : "transparent", alignItems: "center", justifyContent: "center", transform: [{ rotate: `${s.tilt}deg` }] }}>
              <Pic id={r.kinds[s.kind]} size={thing - 8} />
            </Pressable>
          ))}
        </View>
        <View style={{ padding: 6, gap, backgroundColor: C.card, borderRadius: 18, boxShadow: SHADOW }}>
          {Array.from({ length: r.rows }, (_, row) => {
            const h = r.rows - row;
            return (
              <View key={row} style={{ flexDirection: "row", alignItems: "center", gap }}>
                <T w={700} style={{ width: axis, textAlign: "right", fontSize: 12, color: C.muted }}>{h}</T>
                {r.kinds.map((id, k) => (
                  <Pressable key={id} accessibilityLabel={`${label(id)} bar to ${h}`} onPress={() => setBar(k, h)} style={{ width: cellW, height: cellH, borderRadius: 6, borderWidth: 2, borderColor: "#e2e3ee", backgroundColor: heights[k] >= h ? BAR[k] : "#fff" }} />
                ))}
              </View>
            );
          })}
          <View style={{ flexDirection: "row", gap }}>
            <View style={{ width: axis }} />
            {r.kinds.map((id, k) => (
              <Pressable key={id} accessibilityLabel={`Add one to the ${label(id)} bar`} onPress={() => heights[k] < r.rows && setBar(k, heights[k] + 1)} style={{ width: cellW, height: 44, borderRadius: 10, borderWidth: 2, borderStyle: "dashed", borderColor: "#e2e3ee", alignItems: "center", justifyContent: "center" }}>
                <Pic id={id} size={cellW - 10} />
              </Pressable>
            ))}
          </View>
        </View>
      </View>
      {phase === "graph" && (
        <Pressable accessibilityLabel="Check" onPress={check} style={({ pressed }) => ({ minWidth: 120, height: 56, borderRadius: 20, backgroundColor: C.go, alignItems: "center", justifyContent: "center", boxShadow: "0 6px 0 #15803d", transform: [{ translateY: pressed ? 3 : 0 }] })}>
          <T w={700} style={{ fontSize: 30, color: "#fff" }}>✔</T>
        </Pressable>
      )}
      {phase !== "graph" && r.most && (
        <Choices>
          {r.kinds.map((id, k) => (
            <Choice key={id} state={choice.stateOf(k)} onPress={() => pickMost(k)} label={`${label(id)} has the most`} style={{ width: fit(n, 72), height: 72, minWidth: 0, padding: 4 }}>
              <Pic id={id} size={48} />
            </Choice>
          ))}
        </Choices>
      )}
    </>
  );
}

function PictureGraph({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => graphPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <GraphTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1800)} />
    </>
  );
}

/* ---------- Rocket Countdown ---------- */

function Rocket({ gone, size }: { gone: boolean; size: number }) {
  const up = useSharedValue(0);
  useEffect(() => {
    if (gone) up.set(withTiming(1, { duration: 1400, easing: Easing.in(Easing.quad) }));
  }, [gone, up]);
  const style = useAnimatedStyle(() => ({ opacity: 1 - up.get(), transform: [{ translateY: -260 * up.get() }] }));
  return (
    <Animated.View style={style}>
      <Pic id="rocket" size={size} />
    </Animated.View>
  );
}

function Sky({ r, miss, onFinish }: { r: CountdownRound; miss: () => void; onFinish: () => void }) {
  const [step, setStep] = useState(0);
  const { wrong, shake } = useWrong<number>();
  const finished = useRef(false);
  const done = step >= r.order.length;
  const { room, tall, k } = useArea();
  const tap = (n: number) => {
    if (finished.current) return;
    const at = r.order.indexOf(n);
    // A star already lit does nothing.
    if (at < step) return;
    if (at === step) {
      const s = step + 1;
      setStep(s);
      if (s >= r.order.length) {
        finished.current = true;
        sounds.win();
        notify("Blast off!", true, 1800);
        onFinish();
      } else sounds.pop();
      return;
    }
    miss();
    sounds.oops();
    shake(n);
    notify(`Find ${r.order[step]}.`, false, 1300);
  };
  const rows = Math.ceil(r.spots.length / 5);
  const pad = 72 * k;
  const star = Math.min(60, Math.floor((room - 24 - 32) / 5), Math.max(44, Math.floor((tall - pad - 140) / rows)));
  return (
    <View style={{ width: room, padding: 12, gap: 8, alignItems: "center", boxShadow: SHADOW, borderRadius: 24, experimental_backgroundImage: "linear-gradient(#1e3a8a, #312e81)" }}>
      <View style={{ height: pad, alignItems: "center", justifyContent: "flex-end", zIndex: 1 }}>
        <Rocket gone={done} size={pad - 4} />
        {done && (
          <View style={{ position: "absolute", bottom: 0 }}>
            <Pic id="cloud" size={36} />
          </View>
        )}
      </View>
      <View accessibilityLabel={`Counted ${r.order.slice(0, step).join(", ")}`} style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 3, minHeight: 24 }}>
        {r.order.map((n, i) => (
          <T key={n} w={700} style={{ minWidth: 23, textAlign: "center", fontSize: 18, color: i < step ? "#fde68a" : i === step ? "#fff" : "#94a3b8" }}>
            {i < step ? n : i === step ? "?" : "·"}
          </T>
        ))}
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, width: star * 5 + 32 }}>
        {r.spots.map((n) => {
          const lit = r.order.indexOf(n) < step;
          return (
            <Shake key={n} on={wrong === n}>
              <Pop on={lit}>
                <Pressable accessibilityLabel={lit ? `${n}, done` : String(n)} onPress={() => tap(n)} style={{ width: star, height: star, borderRadius: star / 2, alignItems: "center", justifyContent: "center", backgroundColor: lit ? "#475569" : "#facc15", boxShadow: lit ? undefined : "0 0 12px rgba(250,204,21,0.7)" }}>
                  <T w={700} style={{ fontSize: Math.min(26, star * 0.46), color: lit ? "#cbd5e1" : C.ink }}>{n}</T>
                </Pressable>
              </Pop>
            </Shake>
          );
        })}
      </View>
    </View>
  );
}

function RocketCountdown({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => countdownPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Sky key={round} r={puzzle.rounds[round]} miss={miss} onFinish={() => void next(2000)} />
    </>
  );
}

/* ---------- Small to Big ---------- */

function OrderTask({ r, onMiss, onSolved }: { r: OrderRound; onMiss: () => void; onSolved: () => void }) {
  // The order to tap: index of each picture, smallest first (or biggest first for "biggest").
  const order = useMemo(() => r.sizes.map((s, i) => [s, i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i), [r]);
  const want = r.ask === "biggest" ? [order[order.length - 1]] : r.ask === "smallest" ? [order[0]] : order;
  const [done, setDone] = useState<number[]>([]);
  const { wrong, shake } = useWrong<number>();
  const { fit } = useArea();
  const finished = done.length >= want.length;
  const box = fit(r.sizes.length, 150, 8);
  const tap = (i: number) => {
    if (finished || done.includes(i)) return;
    if (i === want[done.length]) {
      const d = [...done, i];
      setDone(d);
      if (d.length >= want.length) {
        sounds.good();
        notify(r.ask === "order" ? "Small to big. Well done!" : `Yes! That is the ${r.ask} one.`, true, 1500);
        onSolved();
      } else sounds.pop();
    } else {
      onMiss();
      sounds.oops();
      shake(i);
    }
  };
  return (
    <>
      <Big size={26}>{r.ask === "smallest" ? "Tap the smallest one." : r.ask === "biggest" ? "Tap the biggest one." : "Tap them from small to big."}</Big>
      <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "flex-end", gap: 8 }}>
        {r.sizes.map((s, i) => {
          const at = done.indexOf(i);
          return (
            <Shake key={i} on={wrong === i}>
              <Pressable accessibilityLabel={`Picture ${i + 1}`} onPress={() => tap(i)} style={{ width: box, height: box, padding: 4, borderWidth: 4, borderRadius: 20, borderColor: at >= 0 ? C.go : "#e4e5f0", backgroundColor: at >= 0 ? "#f0fdf4" : C.card, alignItems: "center", justifyContent: "flex-end", boxShadow: SHADOW }}>
                <Pic id={r.pic} size={(box - 16) * s} />
                {at >= 0 && r.ask === "order" && (
                  <View style={{ position: "absolute", top: 2, left: 4, width: 26, height: 26, borderRadius: 13, backgroundColor: C.go, alignItems: "center", justifyContent: "center" }}>
                    <T w={700} style={{ color: "#fff", fontSize: 16 }}>{at + 1}</T>
                  </View>
                )}
              </Pressable>
            </Shake>
          );
        })}
      </View>
    </>
  );
}

function SizeOrder({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => orderPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <OrderTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1500)} />
    </>
  );
}

/* ---------- Number Hunt and Vowel Hunt ---------- */

const HUNT_COLORS = ["#ef4444", "#fb923c", "#16a34a", "#3b82f6", "#a855f7", "#db2777"];
type HuntRound = ReturnType<typeof numberHunt>["rounds"][number];

function Field({ r, numbers, miss, onFinish }: { r: HuntRound; numbers: boolean; miss: () => void; onFinish: () => void }) {
  const [found, setFound] = useState<Set<number>>(new Set());
  const { wrong, shake } = useWrong<number>();
  const finished = useRef(false);
  const { width, room, tall } = useArea();
  const ask = numbers ? `Find every ${r.letter}.` : "Find every vowel: a, e, i, o, u.";
  // A line under 6 and 9, so a turned 6 is not read as 9.
  const mark = (c: string) => (numbers && (c === "6" || c === "9") ? ("underline" as const) : ("none" as const));

  const tap = (id: number, target: boolean) => {
    if (found.has(id) || finished.current) return;
    if (target) {
      sounds.good();
      const n = new Set(found).add(id);
      setFound(n);
      if (n.size === r.targets) {
        finished.current = true;
        notify("You found them all!", true, 1500);
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      shake(id);
    }
  };

  const cols = r.tiles.length > 16 || width >= 600 ? 5 : 4;
  const rows = Math.ceil(r.tiles.length / cols);
  const gap = 8;
  const tile = Math.min(84, Math.floor((room - 24 - gap * (cols - 1)) / cols), Math.max(48, Math.floor((tall - 120) / rows) - gap));
  return (
    <View style={{ width: room, padding: 12, gap: 12, alignItems: "center", backgroundColor: C.card, borderRadius: 24, boxShadow: SHADOW }}>
      <View accessible accessibilityLabel={ask} style={{ flexDirection: "row", alignItems: "center", gap: 16, backgroundColor: "#f2f3fb", borderWidth: 3, borderColor: "#fdba74", borderRadius: 999, paddingHorizontal: 22, paddingVertical: 2 }}>
        <T w={700} style={{ fontSize: 36, color: "#ea580c", textDecorationLine: mark(r.letter) }}>{numbers ? r.letter : "a e i o u"}</T>
        <T w={700} style={{ fontSize: 22, color: C.muted }}>{`${found.size} / ${r.targets}`}</T>
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap, width: cols * tile + (cols - 1) * gap + 1 }}>
        {r.tiles.map((t) => {
          const got = found.has(t.id);
          return (
            <Shake key={t.id} on={wrong === t.id}>
              <Pop on={got}>
                <Pressable
                  accessibilityLabel={numbers ? t.char : t.char === t.char.toUpperCase() ? `Big ${t.char}` : `Small ${t.char}`}
                  onPress={() => tap(t.id, t.target)}
                  style={{ width: tile, height: tile, borderRadius: tile / 2, borderWidth: 4, borderColor: got ? C.go : "transparent", backgroundColor: got ? "#dcfce7" : "transparent", alignItems: "center", justifyContent: "center", transform: [{ rotate: `${t.tilt}deg` }] }}
                >
                  <T w={700} style={{ fontSize: tile * 0.58, lineHeight: tile * 0.74, color: got ? "#15803d" : HUNT_COLORS[t.color], textDecorationLine: mark(t.char) }}>{t.char}</T>
                </Pressable>
              </Pop>
            </Shake>
          );
        })}
      </View>
    </View>
  );
}

function Hunt({ seed, difficulty, onDone, numbers }: PlayProps & { numbers: boolean }) {
  const puzzle = useMemo(() => (numbers ? numberHunt : vowelHunt)(seed, difficulty), [seed, difficulty, numbers]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Field key={round} r={puzzle.rounds[round]} numbers={numbers} miss={miss} onFinish={() => void next(1000)} />
    </>
  );
}

const NumberHunt = (p: PlayProps) => <Hunt {...p} numbers />;
const VowelHunt = (p: PlayProps) => <Hunt {...p} numbers={false} />;

export const PLAYS: Record<string, ComponentType<PlayProps>> = {
  "crocodile": Crocodile,
  "how-long": HowLong,
  "how-many-sides": HowManySides,
  "pattern-train": PatternTrain,
  "size-words": SizeWords,
  "tangled-lines": TangledLines,
  "where-is": WhereIs,
  "abc-path": AbcPath,
  "picture-graph": PictureGraph,
  "rocket-countdown": RocketCountdown,
  "size-order": SizeOrder,
  "number-path": NumberPath,
  "number-hunt": NumberHunt,
  "vowel-hunt": VowelHunt,
};
