/** Tracing and word search: the native twins of the web's games/<id>/Play.tsx. Same puzzles. */
import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { View, useWindowDimensions } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import Svg, { Circle, G, Line, Path, Text as SvgText } from "react-native-svg";
import { T } from "@/components/ui";
import { numberWord } from "@learn/data/numbers";
import { THEMES, type Theme } from "@learn/data/themes";
import { cleanWords, type Word } from "@learn/data/words";
import { numberStrokes } from "@learn/games/trace-number/digits";
import { generate as numberPuzzle } from "@learn/games/trace-number/generator";
import { BASE, MID, TOP, type Pt, type Stroke } from "@learn/games/trace-letter/strokes";
import { advance, canStart, isDot, resample, slipped, strokeDone } from "@learn/games/trace-letter/trace";
import { generate as pathPuzzle, type PathRound } from "@learn/games/trace-path/generator";
import { SHAPES } from "@learn/games/trace-path/paths";
import { cellsOf, generate as searchPuzzle, matchSelection, sizeFor } from "@learn/games/word-search/generator";
import type { PlayProps } from "@learn/games/types";
import { Shake } from "../anim";
import { notify } from "../notify";
import { useRounds } from "../rounds";
import { sounds } from "../sounds";
import { C, Pic, PICS, RoundDots } from "../ui";

const shadow = "0 6px 0 rgba(58,46,87,0.14)";
const toD = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");
const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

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

/** A dot that grows and shrinks: where the finger should be. */
function PulseDot({ x, y, r, color, ring }: { x: number; y: number; r: number; color: string; ring: number }) {
  const v = useSharedValue(1);
  useEffect(() => {
    v.set(withRepeat(withTiming(1.25, { duration: 550 }), -1, true));
  }, [v]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: v.get() }] }));
  return <Animated.View pointerEvents="none" style={[{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, borderWidth: ring, borderColor: "#fff", backgroundColor: color }, style]} />;
}

/** The arrow that shows which way to go. */
function Arrow({ pts, from, to }: { pts: Pt[]; from: number; to: number }) {
  const a = pts[Math.min(from, pts.length - 1)];
  const b = pts[Math.min(to, pts.length - 1)];
  const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  return (
    <G transform={`translate(${b.x} ${b.y}) rotate(${ang})`}>
      <Path d="M-7 0H0M-3.5 -3.5L0 0L-3.5 3.5" {...line} stroke="#f97316" strokeWidth={2.2} />
    </G>
  );
}

// ---------- trace a number ----------

function TraceNumber({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => numberPuzzle(seed, difficulty), [seed, difficulty]);
  // Slips are normal when tracing. Two slips count as one mistake.
  const slips = useRef(0);
  const { round, total, next } = useRounds(puzzle.numbers.length, (r) => onDone({ mistakes: Math.floor((r.mistakes + slips.current) / 2) }));
  const n = puzzle.numbers[round];
  const { strokes, width } = useMemo(() => numberStrokes(n), [n]);
  const [box, area] = useArea();

  return (
    <>
      <RoundDots total={total} done={round} />
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 12 }}>
        <T w={700} style={{ fontSize: 48, lineHeight: 54, color: "#15803d" }}>{n}</T>
        {/* Up to 10 pictures show how many. Bigger numbers show the word. */}
        {n >= 1 && n <= 10 ? (
          <View accessibilityLabel={`${n} ${n === 1 ? "picture" : "pictures"}`} style={{ flexDirection: "row", flexWrap: "wrap", gap: 2, width: Math.min(n, 5) * 28 }}>
            {Array.from({ length: n }, (_, i) => (
              <Pic key={i} id={puzzle.pic} size={26} />
            ))}
          </View>
        ) : (
          <T w={700} style={{ fontSize: 26, color: "#7c3aed" }}>{numberWord(n)}</T>
        )}
      </View>
      <View {...area}>
        {box && (
          <TraceBoard
            key={round}
            strokes={strokes}
            width={width}
            height={Math.min(560, box.h - 8, (box.w * 100) / width)}
            faint={puzzle.faint}
            tol={puzzle.tol}
            label={`Trace the number ${n}.`}
            onSlip={() => (slips.current += 1)}
            onFinish={() => {
              notify(`You wrote ${n}!`, true, 1400);
              void next(1300);
            }}
          />
        )}
      </View>
    </>
  );
}

/** A box with writing lines and dotted strokes to trace (web: games/trace-letter/TraceBoard.tsx). */
function TraceBoard({ strokes, width, height, faint, tol, label, onSlip, onFinish }: { strokes: Stroke[]; width: number; height: number; faint: boolean; tol: number; label: string; onSlip: () => void; onFinish: () => void }) {
  const paths = useMemo(() => strokes.map((s) => resample(s)), [strokes]);
  const [cur, setCur] = useState(0);
  const [at, setAt] = useState(0);
  const atRef = useRef(0);
  const curRef = useRef(0);
  const dragging = useRef(false);
  const finished = useRef(false);
  const scale = height / 100;

  const endStroke = () => {
    dragging.current = false;
    const n = curRef.current + 1;
    curRef.current = n;
    atRef.current = 0;
    setCur(n);
    setAt(0);
    if (n >= strokes.length) {
      finished.current = true;
      sounds.good();
      onFinish();
    } else sounds.pop();
  };

  const move = (p: Pt) => {
    if (!dragging.current || finished.current) return;
    const pts = paths[curRef.current];
    if (slipped(pts, atRef.current, p, tol)) {
      dragging.current = false;
      onSlip();
      sounds.oops();
      notify(atRef.current === 0 ? "Oops! Start at the green dot." : "Oops! Go on from the orange dot.");
      return;
    }
    const n = advance(pts, atRef.current, p, tol);
    if (n !== atRef.current) {
      atRef.current = n;
      setAt(n);
      if (strokeDone(pts, n)) endStroke();
    }
  };

  const down = (p: Pt) => {
    if (finished.current) return;
    const pts = paths[curRef.current];
    if (isDot(strokes[curRef.current])) {
      if (canStart(pts, 0, p, tol)) endStroke();
      else notify("Tap the green dot.");
      return;
    }
    if (!canStart(pts, atRef.current, p, tol)) return notify(atRef.current === 0 ? "Start at the green dot." : "Go on from the orange dot.");
    dragging.current = true;
    move(p);
  };

  const box = (e: { x: number; y: number }) => ({ x: e.x / scale, y: e.y / scale });
  const touch = usePanGesture({
    runOnJS: true,
    minDistance: 0,
    shouldCancelWhenOutside: false,
    onBegin: (e) => {
      down(box(e));
    },
    onUpdate: (e) => {
      move(box(e));
    },
    onFinalize: () => {
      dragging.current = false;
    },
  });

  const roadW = faint ? 11 : 14;
  const rule = (y: number, color: string, dash?: string, w = 0.7) => <Line x1={2} x2={width - 2} y1={y} y2={y} stroke={color} strokeWidth={w} strokeDasharray={dash} />;
  const num = (p: Pt, text: number, color: string, size: number) => (
    <SvgText x={p.x} y={p.y + size * 0.35} fill={color} fontSize={size} fontWeight="800" textAnchor="middle">{text}</SvgText>
  );
  const active = cur < paths.length ? paths[cur] : null;

  return (
    <GestureDetector gesture={touch}>
      <View collapsable={false} accessibilityLabel={`${label} ${strokes.length} ${strokes.length === 1 ? "line" : "lines"}.`} style={{ width: width * scale, height, backgroundColor: C.card, borderRadius: 24, boxShadow: shadow }}>
        <Svg width={width * scale} height={height} viewBox={`0 0 ${width} 100`}>
          {rule(TOP, "#bae6fd")}
          {rule(MID, "#bae6fd", "3 2.5")}
          {rule(BASE, "#93c5fd", undefined, 1)}
          {paths.map((pts, i) => {
            const s = pts[0];
            if (isDot(strokes[i]))
              return (
                <G key={i}>
                  <Circle cx={s.x} cy={s.y} r={roadW / 2} fill="#e4e5f0" />
                  {i < cur && <Circle cx={s.x} cy={s.y} r={4.5} fill={C.go} />}
                </G>
              );
            const d = toD(pts);
            return (
              <G key={i}>
                <Path d={d} {...line} stroke={faint ? "#f1f1f8" : "#e4e5f0"} strokeWidth={roadW} />
                {!faint && i >= cur && <Path d={d} {...line} stroke="#a8a29e" strokeWidth={2.6} strokeDasharray="0.1 4.4" />}
                {i < cur && <Path d={d} {...line} stroke={C.go} strokeWidth={9} />}
                {i === cur && at > 0 && <Path d={toD(pts.slice(0, at + 1))} {...line} stroke={C.go} strokeWidth={9} />}
                {i > cur && !faint && (
                  <G>
                    {/* A white patch, or the grey number is lost among the grey dots. */}
                    <Circle cx={s.x} cy={s.y} r={5} fill="#fff" stroke="#a8a29e" strokeWidth={0.8} />
                    {num(s, i + 1, "#78716c", 6)}
                  </G>
                )}
              </G>
            );
          })}
          {active && !isDot(strokes[cur]) && (
            <G>
              {at === 0 && <Arrow pts={active} from={5} to={13} />}
              <Circle cx={active[0].x} cy={active[0].y} r={5.5} fill={C.go} stroke="#fff" strokeWidth={1.2} />
              {num(active[0], cur + 1, "#fff", 6.5)}
            </G>
          )}
        </Svg>
        {active && isDot(strokes[cur]) && <PulseDot x={active[0].x * scale} y={active[0].y * scale} r={5 * scale} color={C.go} ring={1.2 * scale} />}
        {active && !isDot(strokes[cur]) && at > 0 && <PulseDot x={active[at].x * scale} y={active[at].y * scale} r={5.5 * scale} color={C.orange} ring={1.5 * scale} />}
      </View>
    </GestureDetector>
  );
}

// ---------- trace the path ----------

function TracePath({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => pathPuzzle(seed, difficulty), [seed, difficulty]);
  const slips = useRef(0);
  const { round, total, next } = useRounds(puzzle.rounds.length, (r) => onDone({ mistakes: Math.floor((r.mistakes + slips.current) / 2) }));
  const r = puzzle.rounds[round];
  const [box, area] = useArea();
  return (
    <>
      <RoundDots total={total} done={round} />
      <View {...area}>
        {box && (
          <PathBoard
            key={round}
            r={r}
            side={Math.min(520, box.w, box.h - 8)}
            tol={puzzle.tol}
            onSlip={() => (slips.current += 1)}
            onFinish={() => {
              notify(r.who ? "Home at last!" : `You drew a ${SHAPES[r.shape].name}!`, true, 1300);
              void next(1300);
            }}
          />
        )}
      </View>
    </>
  );
}

function PathBoard({ r, side, tol, onSlip, onFinish }: { r: PathRound; side: number; tol: number; onSlip: () => void; onFinish: () => void }) {
  const pts = useMemo(() => resample(SHAPES[r.shape].pts), [r.shape]);
  const [at, setAt] = useState(0);
  const atRef = useRef(0);
  const dragging = useRef(false);
  const done = useRef(false);
  const scale = side / 100;

  const move = (p: Pt) => {
    if (!dragging.current || done.current) return;
    if (slipped(pts, atRef.current, p, tol)) {
      dragging.current = false;
      onSlip();
      sounds.oops();
      notify(atRef.current === 0 ? "Oops! Start at the green dot." : "Oops! Go on from the orange dot.");
      return;
    }
    const n = advance(pts, atRef.current, p, tol);
    if (n !== atRef.current) {
      atRef.current = n;
      setAt(n);
      if (strokeDone(pts, n)) {
        done.current = true;
        dragging.current = false;
        sounds.good();
        onFinish();
      }
    }
  };

  const box = (e: { x: number; y: number }) => ({ x: e.x / scale, y: e.y / scale });
  const touch = usePanGesture({
    runOnJS: true,
    minDistance: 0,
    shouldCancelWhenOutside: false,
    onBegin: (e) => {
      if (done.current) return;
      const p = box(e);
      if (!canStart(pts, atRef.current, p, tol)) return notify(atRef.current === 0 ? "Start at the green dot." : "Go on from the orange dot.");
      dragging.current = true;
      move(p);
    },
    onUpdate: (e) => {
      move(box(e));
    },
    onFinalize: () => {
      dragging.current = false;
    },
  });

  const d = toD(pts);
  const start = pts[0];
  const end = pts[pts.length - 1];
  const head = pts[at];
  const pic = (id: string, p: Pt, size: number) => (
    <View pointerEvents="none" style={{ position: "absolute", left: (p.x - size / 2) * scale, top: (p.y - size / 2) * scale }}>
      <Pic id={id} size={size * scale} />
    </View>
  );

  return (
    <GestureDetector gesture={touch}>
      <View collapsable={false} accessibilityLabel={r.who ? `Help the ${r.who} go home` : `Trace the ${SHAPES[r.shape].name}`} style={{ width: side, height: side, backgroundColor: C.card, borderRadius: 24, boxShadow: shadow }}>
        <Svg width={side} height={side} viewBox="0 0 100 100">
          <Path d={d} {...line} stroke="#e4e5f0" strokeWidth={14} />
          <Path d={d} {...line} stroke="#a8a29e" strokeWidth={2.6} strokeDasharray="0.1 4.4" />
          {at > 0 && <Path d={toD(pts.slice(0, at + 1))} {...line} stroke={C.go} strokeWidth={9} />}
        </Svg>
        {r.home && pic(r.home, end, 18)}
        <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0 }}>
          <Svg width={side} height={side} viewBox="0 0 100 100">
            {at === 0 && <Arrow pts={pts} from={4} to={10} />}
            <Circle cx={start.x} cy={start.y} r={5.5} fill={C.go} stroke="#fff" strokeWidth={1.2} />
          </Svg>
        </View>
        {r.who ? pic(r.who, head, 16) : at > 0 && <PulseDot x={head.x * scale} y={head.y * scale} r={5.5 * scale} color={C.orange} ring={1.5 * scale} />}
      </View>
    </GestureDetector>
  );
}

// ---------- word search ----------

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

/** The web's pictureWords(): the drawn pictures (those with a category) that have a one-word name. */
const pictureWords = () =>
  cleanWords(
    Object.entries(PICS)
      .filter(([, p]) => p.category)
      .map(([id, p]) => ({ word: p.label, itemId: id })),
  );

// themeWords and themesFor are the web's (games/word-search/Play.tsx).
const themeWords = (t: Theme): Word[] => {
  const all = t.words.map((id) => ({ word: (PICS[id]?.label ?? id).toLowerCase(), itemId: id })).filter((w) => /^[a-z]+$/.test(w.word));
  // Drop a word that hides inside a longer one ("sun" in "sunflower"). The child could find the wrong one.
  return all.filter((w) => !all.some((o) => o !== w && o.word.includes(w.word)));
};
const themesFor = (difficulty: number) => THEMES.filter((t) => themeWords(t).filter((w) => w.word.length <= sizeFor(difficulty)).length >= 3);

const WordSearch = (p: PlayProps) => <Search {...p} />;

/** All the words come from one theme, like Fruits or Space. */
function ThemeSearch(p: PlayProps) {
  const list = themesFor(p.difficulty);
  const theme = list[p.seed % list.length];
  return <Search {...p} theme={theme} />;
}

function Search({ seed, difficulty, onDone, theme }: PlayProps & { theme?: Theme }) {
  const puzzle = useMemo(() => searchPuzzle(seed, difficulty, theme ? themeWords(theme) : pictureWords()), [seed, difficulty, theme]);
  const [found, setFound] = useState<number[]>([]);
  const [sel, setSelState] = useState<Cell[]>([]);
  // A ref too, so lifting the finger always sees the newest selection.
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

  const screen = useWindowDimensions();
  const [box, area] = useArea();
  const [listH, setListH] = useState(100);
  const [themeH, setThemeH] = useState(0);
  const small = screen.height < 700;
  const side = box ? Math.max(200, Math.min(560, box.w, box.h - listH - (theme ? themeH + 8 : 0) - 14)) : 0;
  const n = puzzle.size;
  const GAP = n > 7 ? 2 : 3;
  const PAD = 6;
  const cell = (side - PAD * 2 - GAP * (n - 1)) / n;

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
        setTimeout(() => onDone({ mistakes: mistakes.current }), 900);
      }
    } else if (i < 0 && cells.length >= 2) {
      mistakes.current += 1;
      sounds.oops();
      setMiss(true);
      setTimeout(() => setMiss(false), 450);
    }
  };

  const cellAt = (e: { x: number; y: number }): Cell | null => {
    if (e.x < 0 || e.y < 0 || e.x > side || e.y > side) return null;
    const i = (v: number) => Math.max(0, Math.min(n - 1, Math.floor((v - PAD + GAP / 2) / (cell + GAP))));
    return [i(e.y), i(e.x)];
  };

  const touch = usePanGesture({
    runOnJS: true,
    minDistance: 0,
    shouldCancelWhenOutside: false,
    onBegin: (e) => {
      const c = cellAt(e);
      if (!c) return;
      start.current = c;
      moved.current = false;
      setSel([c]);
    },
    onUpdate: (e) => {
      if (!start.current) return;
      const c = cellAt(e);
      if (!c) return;
      if (c[0] !== start.current[0] || c[1] !== start.current[1]) moved.current = true;
      setSel(lineBetween(start.current, c));
    },
    onFinalize: () => {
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
      sounds.pop();
      if (anchor && (anchor[0] !== s[0] || anchor[1] !== s[1]) && (anchor[0] === s[0] || anchor[1] === s[1])) {
        check(lineBetween(anchor, s));
        setAnchor(null);
        setSel([]);
      } else {
        setAnchor(s);
        setSel([s]);
      }
    },
  });

  return (
    <View {...area}>
      {box && (
        <View style={{ alignItems: "center", gap: 8 }}>
          {theme && (
            <View onLayout={(e) => setThemeH(e.nativeEvent.layout.height)} style={{ flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#ccfbf1", borderRadius: 999, paddingVertical: 2, paddingLeft: 10, paddingRight: 20 }}>
              <Pic id={theme.icon} size={small ? 30 : 40} />
              <T w={700} style={{ fontSize: small ? 22 : 30, color: C.ink }}>{theme.name}</T>
            </View>
          )}
          <Shake on={miss}>
            <GestureDetector gesture={touch}>
              <View collapsable={false} accessibilityLabel="Letter grid" style={{ width: side, height: side, padding: PAD, gap: GAP, borderRadius: 20, backgroundColor: "#ccfbf1", boxShadow: shadow }}>
                {puzzle.grid.map((row, r) => (
                  <View key={r} style={{ flexDirection: "row", gap: GAP }}>
                    {row.map((ch, c) => {
                      const k = `${r},${c}`;
                      const on = selKeys.has(k);
                      return (
                        <View key={k} style={{ width: cell, height: cell, borderRadius: 7, alignItems: "center", justifyContent: "center", backgroundColor: on ? C.orange : (colorAt.get(k) ?? "#fff"), transform: [{ scale: on ? 1.06 : 1 }] }}>
                          <T w={700} allowFontScaling={false} style={{ fontSize: cell * 0.55, lineHeight: cell * 0.75, color: on ? "#fff" : C.ink }}>{ch}</T>
                        </View>
                      );
                    })}
                  </View>
                ))}
              </View>
            </GestureDetector>
          </Shake>
          <View onLayout={(e) => setListH(e.nativeEvent.layout.height)} accessibilityLabel="Words to find" style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: small ? 4 : 8, width: Math.min(box.w, 560) }}>
            {puzzle.words.map((w, i) => {
              const got = found.includes(i);
              return (
                <View key={w.word + i} style={{ flexDirection: "row", alignItems: "center", gap: 4, minHeight: small ? 32 : 52, paddingLeft: 3, paddingRight: 8, borderRadius: small ? 12 : 16, borderWidth: small ? 2 : 3, borderColor: got ? C.go : "#e2e3ee", backgroundColor: got ? "#dcfce7" : C.card }}>
                  <Pic id={w.itemId} size={small ? 26 : 44} />
                  <T w={700} style={{ fontSize: small ? 14 : 20, letterSpacing: 1, color: got ? "#15803d" : C.ink, textDecorationLine: got ? "line-through" : "none" }}>{w.word}</T>
                </View>
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
}

export const PLAYS: Record<string, ComponentType<PlayProps>> = {
  "trace-number": TraceNumber,
  "trace-path": TracePath,
  "word-search": WordSearch,
  "theme-search": ThemeSearch,
};
