/** Counting, sums, words and looking activities: the native twins of the web's games/<id>/Play.tsx. Same puzzles. */
import { useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { Pressable, View, useWindowDimensions } from "react-native";
import Animated, { Easing, FadeInDown, ZoomIn, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, LinearGradient, Rect, Stop, SvgXml } from "react-native-svg";
import { T } from "@/components/ui";
import { WEIGHTS } from "@learn/data/looks";
import { cleanWords, type Word } from "@learn/data/words";
import { PAINTS } from "@learn/data/world";
import { generate as sumPuzzle, type SumRound } from "@learn/games/add-take/generator";
import { generate as eachPuzzle, plural as manyOf } from "@learn/games/count-each/generator";
import { generate as enoughPuzzle, PAIRS, type EnoughRound } from "@learn/games/enough/generator";
import { generate as weighPuzzle } from "@learn/games/heavy-light/generator";
import { generate as sidePuzzle } from "@learn/games/left-right/generator";
import { generate as tenPuzzle, type TenRound } from "@learn/games/make-ten/generator";
import { generate as gapPuzzle, type GapRound } from "@learn/games/missing-letter/generator";
import { generate as mixPuzzle, type MixRound } from "@learn/games/mix-colours/generator";
import { generate as spellPuzzle, type MixRound as SpellRound } from "@learn/games/mixed-up-words/generator";
import { generate as comparePuzzle, type CompareRound } from "@learn/games/more-less/generator";
import { generate as neighPuzzle, question, type NeighRound } from "@learn/games/neighbours/generator";
import { generate as tubPuzzle } from "@learn/games/sink-float/generator";
import { generate as takePuzzle, type TakeRound } from "@learn/games/take-tap/generator";
import { generate as framePuzzle, type FrameRound } from "@learn/games/ten-frames/generator";
import { generate as seePuzzle, type SeeRound } from "@learn/games/what-did-you-see/generator";
import type { PlayProps } from "@learn/games/types";
import { makeRng } from "@learn/shared/random";
import { Shake } from "../anim";
import { Big, Card, Choice, Choices, useChoice } from "../choice";
import ICONS from "../generated/icons.json";
import LISTS from "../generated/lists.json";
import { notify } from "../notify";
import { filled, TenFrame } from "../parts/TenFrame";
import { useRounds } from "../rounds";
import { sounds } from "../sounds";
import { C, Pic, PICS, RoundDots } from "../ui";

const label = (id: string) => PICS[id]?.label ?? id;
const SHADOW = "0 6px 0 rgba(58,46,87,0.14)";

/** Sizes for this screen: `w` x `h` is the play area, `k` shrinks things on short phones. */
function useSize() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return { w: Math.min(width, 500) - 32, h: height - insets.top - insets.bottom - 170, k: Math.min(1, Math.max(0.65, (height - 250) / 520)) };
}

/** The web's pictureWords(): every drawn picture whose label is one plain word. */
const pictureWords = (): Word[] => cleanWords(Object.entries(PICS).filter(([, d]) => d.category).map(([itemId, d]) => ({ word: d.label, itemId })));

// The web's UNSCRAMBLE and spellWords() (data/picture-words.ts, which also loads the web drawings).
const UNSCRAMBLE = [
  "dinosaur", "rabbit", "penguin", "bee", "ball", "panda", "cat", "dolphin", "parrot", "apple", "pig", "frog", "bread",
  "grapes", "orange", "car", "burger", "pizza", "lion", "teapot", "turtle", "fish", "cow", "octopus", "whale", "bird",
  "candle", "candy", "rainbow", "umbrella", "kite", "corn", "donkey", "sheep", "ladybug", "snail", "train", "plane",
  "globe", "tiger", "pencil", "heart", "honey", "donut", "soccer", "zebra", "baby", "cake",
];
const spellWords = (): Word[] => cleanWords([...LISTS.moreWords, ...UNSCRAMBLE.map((id) => ({ word: label(id), itemId: id }))]);

/** A row of big number (or letter) buttons that always fits one line. */
function Keys<K extends string | number>({ values, stateOf, onPick, max = 96, font = 40, prefix = "" }: { values: K[]; stateOf: (k: K) => "idle" | "right" | "wrong"; onPick: (k: K) => void; max?: number; font?: number; prefix?: string }) {
  const { w, k } = useSize();
  const s = Math.min(max * k, Math.floor((w - 12 * (values.length - 1)) / values.length));
  return (
    <Choices>
      {values.map((v) => (
        <Choice key={`${prefix}-${v}`} state={stateOf(v)} onPress={() => onPick(v)} label={String(v)} style={{ width: s, height: s, minWidth: 0, minHeight: 0, padding: 0 }}>
          <Big size={Math.min(font, s * 0.55)}>{v}</Big>
        </Choice>
      ))}
    </Choices>
  );
}

const Ask = ({ children, size = 22 }: { children: ReactNode; size?: number }) => <T w={700} style={{ fontSize: size, color: C.ink, textAlign: "center" }}>{children}</T>;

/* ---------- add-take ---------- */

const SIGN = { "+": "#3b82f6", "-": "#ef4444", "=": "#16a34a" };

function Sign({ s, size }: { s: "+" | "-" | "="; size: number }) {
  return <T w={700} style={{ fontSize: size, lineHeight: size * 1.2, color: SIGN[s] }}>{s === "-" ? "−" : s}</T>;
}

function SumDot({ size, color, pic, leaving, faded, delay }: { size: number; color: string; pic?: string; leaving: boolean; faded: boolean; delay: number }) {
  const gone = useSharedValue(0);
  const off = useSharedValue(0);
  useEffect(() => {
    if (leaving) gone.set(withDelay(delay, withTiming(1, { duration: 500 })));
    if (faded) off.set(withTiming(1, { duration: 500 }));
  }, [leaving, faded, delay, gone, off]);
  const move = useAnimatedStyle(() => ({
    opacity: 1 - 0.8 * gone.get() - 0.65 * off.get(),
    transform: [{ translateX: 16 * off.get() }, { translateY: 12 * gone.get() }, { scale: 1 - 0.4 * gone.get() }],
  }));
  return (
    <Animated.View style={[{ width: size, height: size, borderRadius: size / 2 }, pic ? null : { backgroundColor: color, boxShadow: "inset 0 -3px 0 rgba(0,0,0,0.15)" }, leaving && { borderWidth: 2, borderStyle: "dashed", borderColor: "#a8a29e" }, move]}>
      {pic ? <Pic id={pic} size={leaving ? size - 4 : size} /> : null}
    </Animated.View>
  );
}

/** A box of n dots or pictures, `width` wide at most. */
function useDotBox(n: number, width: number, pic?: string) {
  const { k } = useSize();
  const cols = pic && n <= 6 ? 3 : 5;
  const max = (pic ? (n > 6 ? 40 : 52) : 30) * k;
  const dot = Math.floor(Math.min(max, (width - 16 - 4 * (cols - 1)) / cols));
  return { dot, boxW: dot * cols + 4 * (cols - 1) + 16, grid: dot * cols + 4 * (cols - 1), minH: dot * 2 + 4 + 16 };
}

const boxStyle = { borderWidth: 3, borderColor: "#e2e3ee", borderRadius: 16, paddingVertical: 5, alignItems: "center", justifyContent: "center", backgroundColor: "#f5f6fc" } as const;

function DotBox({ n, width, color, pic, gone = 0, faded = false }: { n: number; width: number; color: string; pic?: string; gone?: number; faded?: boolean }) {
  const { dot, boxW, grid, minH } = useDotBox(n, width, pic);
  return (
    <View style={[boxStyle, { width: boxW, minHeight: minH }]}>
      <View style={{ width: grid, flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
        {Array.from({ length: n }, (_, i) => (
          <SumDot key={i} size={dot} color={color} pic={pic} leaving={i >= n - gone} faded={faded} delay={(n - i) * 80} />
        ))}
      </View>
    </View>
  );
}

function AnswerBox({ r, width, solved }: { r: SumRound; width: number; solved: boolean }) {
  const { dot, boxW, grid, minH } = useDotBox(r.answer, width, r.pic);
  return (
    <View style={[boxStyle, { width: boxW, minHeight: minH + 6, borderStyle: solved ? "solid" : "dashed", borderColor: solved ? C.go : "#a8a29e" }, solved && { backgroundColor: "#f0fdf4" }]}>
      {solved ? (
        <View style={{ width: grid, flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
          {Array.from({ length: r.answer }, (_, i) => (
            <Animated.View key={i} entering={ZoomIn.delay(100 + i * 80).springify()} style={[{ width: dot, height: dot, borderRadius: dot / 2 }, r.pic ? null : { backgroundColor: r.color }]}>
              {r.pic ? <Pic id={r.pic} size={dot} /> : null}
            </Animated.View>
          ))}
        </View>
      ) : (
        <Big size={34} color="#d6d3d1">?</Big>
      )}
    </View>
  );
}

function SumTask({ r, onMiss, onSolved }: { r: SumRound; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<number>();
  const [solved, setSolved] = useState(false);
  const { w, k } = useSize();
  const word = r.op === "+" ? "plus" : "take away";
  const half = Math.floor((w - 24 - 30 - 16) / 2);
  const bare = Math.round(60 * k);
  const pick = (n: number) => {
    if (choice.locked) return;
    if (n === r.answer) {
      choice.markRight(n);
      setSolved(true);
      notify(`${r.a} ${word} ${r.b} is ${r.answer}!`, true);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(n);
    }
  };
  return (
    <>
      <View accessible={!!r.bare} accessibilityLabel={`${r.a} ${word} ${r.b}`} style={{ width: w, alignItems: "center", gap: 10, padding: 12, backgroundColor: C.card, borderRadius: 26, boxShadow: SHADOW }}>
        {r.bare ? (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Big size={bare}>{r.a}</Big>
            <Sign s={r.op} size={bare} />
            <Big size={bare}>{r.b}</Big>
            <Sign s="=" size={bare} />
            <View style={{ minWidth: bare * 1.2, borderBottomWidth: 4, borderStyle: "dashed", borderColor: solved ? "transparent" : "#d6d3d1" }}>
              <Big size={bare} color={solved ? "#16a34a" : "#d6d3d1"}>{solved ? r.answer : "?"}</Big>
            </View>
          </View>
        ) : (
          <>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              {/* In take away, the last b dots of the first box leave. */}
              <DotBox n={r.a} width={half} color={r.color} pic={r.pic} gone={solved && r.op === "-" ? r.b : 0} />
              <View style={{ width: 30, alignItems: "center" }}><Sign s={r.op} size={40} /></View>
              <DotBox n={r.b} width={half} color={r.color} pic={r.pic} faded={solved && r.op === "+"} />
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <Sign s="=" size={40} />
              <AnswerBox r={r} width={w - 80} solved={solved} />
            </View>
          </>
        )}
      </View>
      <Keys values={r.choices} stateOf={choice.stateOf} onPick={pick} />
    </>
  );
}

function AddTake({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => sumPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <SumTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1800)} />
    </>
  );
}

/* ---------- count-each ---------- */

// The web's ISPY_THEMES (games/count-each/Play.tsx).
const ISPY_THEMES = [
  { name: "I spy on the farm", ids: ["cow", "pig", "sheep", "horse", "chicken", "tractor"] },
  { name: "I spy in the sea", ids: ["fish", "octopus", "crab", "whale", "turtle", "dolphin"] },
  { name: "I spy birds", ids: ["owl", "parrot", "penguin", "eagle", "flamingo", "duck"] },
  { name: "I spy balls", ids: ["football", "basketball", "baseball", "volleyball", "rugby-ball", "tennis"] },
  { name: "I spy flowers", ids: ["flower", "sunflower", "tulip", "rose", "daisy", "hibiscus"] },
  { name: "I spy bugs", ids: ["ladybug", "bee", "butterfly", "ant", "snail", "spider"] },
];
const MIX_CATEGORIES = ["fruit", "veg", "animal", "bug", "sea", "thing", "vehicle", "nature"];

function CountEach({ seed, difficulty, onDone }: PlayProps) {
  const { puzzle, theme } = useMemo(() => {
    // Most puzzles are an I Spy theme page. Some keep the old mix of everything.
    const rng = makeRng(seed ^ 0x51ab);
    const theme = rng.chance(0.7) ? rng.pick(ISPY_THEMES) : null;
    const ids = theme ? theme.ids : Object.keys(PICS).filter((id) => MIX_CATEGORIES.includes(PICS[id].category ?? ""));
    return { puzzle: eachPuzzle(seed, difficulty, ids), theme };
  }, [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.kinds.length, onDone);
  const choice = useChoice<number>();
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const { w, h } = useSize();
  const kind = puzzle.kinds[round];

  const boxH = Math.floor(Math.max(150, Math.min(w * 0.75, h - 200)));
  const boxW = Math.floor(Math.min(w, (boxH * 4) / 3));
  const cell = Math.min((boxW * 0.86) / puzzle.cols, (boxH * 0.84) / puzzle.rows);
  const size = Math.max((boxW * Math.min(14, 70 / puzzle.cols)) / 100, Math.min(44, cell));

  const toggle = (i: number) => {
    sounds.pop();
    setTicked((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  };

  const pick = (n: number) => {
    if (choice.locked) return;
    if (n === kind.count) {
      choice.markRight(n);
      void next(1100).then(choice.reset);
    } else {
      miss();
      choice.markWrong(n);
    }
  };

  return (
    <View style={{ alignItems: "center", gap: 8 }}>
      <RoundDots total={total} done={round} />
      {theme && <T w={700} style={{ fontSize: 18, color: C.ink, backgroundColor: "#e0e7ff", borderRadius: 999, overflow: "hidden", paddingHorizontal: 18, paddingVertical: 2 }}>{theme.name}</T>}
      <View style={{ width: boxW, height: boxH, backgroundColor: C.card, borderRadius: 26, boxShadow: SHADOW }}>
        {puzzle.spots.map((s, i) => {
          const id = puzzle.kinds[s.kind].itemId;
          const on = ticked.has(i);
          return (
            <Pressable key={i} onPress={() => toggle(i)} accessibilityLabel={`${label(id)}${on ? ", counted" : ""}`} style={{ position: "absolute", left: (boxW * (7 + s.x * 0.86)) / 100 - size / 2, top: (boxH * (8 + s.y * 0.84)) / 100 - size / 2, width: size, height: size }}>
              <View style={{ transform: [{ rotate: `${s.rot}deg` }], opacity: on ? 0.45 : 1 }}>
                <Pic id={id} size={size} />
              </View>
              {on && (
                <View style={{ position: "absolute", right: -size * 0.04, top: -size * 0.04, width: size / 2, height: size / 2, borderRadius: size / 4, backgroundColor: C.go, alignItems: "center", justifyContent: "center" }}>
                  <T w={700} style={{ color: "#fff", fontSize: size * 0.3, lineHeight: size * 0.4 }}>✓</T>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, width: w, justifyContent: "center" }}>
        <Pic id={kind.itemId} size={48} />
        <T w={700} style={{ flexShrink: 1, fontSize: 22, color: C.ink, textAlign: "center" }}>{`How many ${manyOf(label(kind.itemId))}?`}</T>
        <Pressable onPress={() => setTicked(new Set())} accessibilityLabel="Clear ticks" style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: C.line, backgroundColor: C.card, alignItems: "center", justifyContent: "center" }}>
          <T w={700} style={{ fontSize: 24, lineHeight: 30, color: C.ink }}>↺</T>
        </Pressable>
      </View>
      <Keys values={kind.choices} stateOf={choice.stateOf} onPick={pick} prefix={String(round)} />
    </View>
  );
}

/* ---------- enough ---------- */

const manyWho = (word: string, n: number) => (n === 1 ? word : word === "fish" ? "fish" : word.endsWith("y") ? word : `${word}s`);
const PAIR_COLORS = ["#fde68a", "#bfdbfe", "#bbf7d0", "#fbcfe8", "#ddd6fe", "#fed7aa", "#a5f3fc", "#fecaca", "#d9f99d", "#e9d5ff"];

function EnoughTask({ r, onMiss, onSolved }: { r: EnoughRound; onMiss: () => void; onSolved: () => void }) {
  const p = PAIRS[r.pair];
  const choice = useChoice<string>();
  const [show, setShow] = useState(false);
  const { w, k } = useSize();
  const size = Math.round(50 * k);
  const pick = (yes: boolean) => {
    if (choice.locked) return;
    if (yes === r.enough) {
      choice.markRight(yes ? "yes" : "no");
      setShow(true);
      notify(r.enough ? `Yes! Every ${p.whoName} gets a ${p.whatName}.` : `No. ${r.many - r.each} ${manyWho(p.whoName, r.many - r.each)} ${r.many - r.each === 1 ? "has" : "have"} no ${p.whatName}.`, true, 2200);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(yes ? "yes" : "no");
    }
  };
  // After the answer, each pair gets the same colour. Anyone left over has no colour.
  const row = (id: string, n: number, indent: number) => (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 4, paddingLeft: indent, maxWidth: w - 24 }}>
      {Array.from({ length: n }, (_, i) => {
        const paired = i < Math.min(r.many, r.each);
        return (
          <View key={i} style={{ borderRadius: 14, padding: 1, borderWidth: 3, borderStyle: show && !paired ? "dashed" : "solid", borderColor: show && !paired ? "#ef4444" : "transparent", backgroundColor: show && paired ? PAIR_COLORS[i % PAIR_COLORS.length] : "transparent", marginTop: r.spread && i % 2 === 0 ? 14 * k : 0 }}>
            <Pic id={id} size={size} />
          </View>
        );
      })}
    </View>
  );
  return (
    <>
      <Ask size={20}>{`Is there a ${p.whatName} for every ${p.whoName}?`}</Ask>
      <View accessibilityLabel={`${r.many} ${manyWho(p.whoName, r.many)} and ${r.each} ${manyWho(p.whatName, r.each)}`} style={{ padding: 12, gap: 12 * k, alignItems: "flex-start", backgroundColor: C.card, borderRadius: 26, boxShadow: SHADOW }}>
        {row(p.who, r.many, 0)}
        {row(p.what, r.each, 16 * k)}
      </View>
      <Choices>
        {(["yes", "no"] as const).map((a) => (
          <Choice key={a} state={choice.stateOf(a)} onPress={() => pick(a === "yes")} label={a === "yes" ? "Yes" : "No"} style={{ minWidth: 130, minHeight: 60, padding: 6, flexDirection: "row", gap: 8 }}>
            <SvgXml xml={ICONS.ui[a === "yes" ? "thumb-up" : "thumb-down"]} width={32} height={32} />
            <Big size={26}>{a === "yes" ? "Yes" : "No"}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

function Enough({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => enoughPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <EnoughTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(2300)} />
    </>
  );
}

/* ---------- heavy-light ---------- */

/** A see-saw with two things. It tips to the heavy side after the answer. */
function SeeSaw({ a, b, tipped }: { a: string; b: string; tipped: boolean }) {
  const { w, k } = useSize();
  const width = Math.min(w, 420 * k);
  const height = Math.max(96, 120 * k);
  const tilt = useSharedValue(0);
  const to = tipped ? (WEIGHTS[a] > WEIGHTS[b] ? -12 : 12) : 0;
  useEffect(() => {
    tilt.set(withSpring(to, { stiffness: 80, damping: 9 }));
  }, [to, tilt]);
  const turn = useAnimatedStyle(() => ({ transform: [{ rotate: `${tilt.get()}deg` }] }));
  return (
    <View style={{ width, height, marginTop: 16 }}>
      <Animated.View style={[{ position: "absolute", left: 0, right: 0, top: height * 0.46, height: 10, borderRadius: 6, backgroundColor: "#a16207" }, turn]}>
        <View style={{ position: "absolute", bottom: 8, left: "4%" }}><Pic id={a} size={60} /></View>
        <View style={{ position: "absolute", bottom: 8, right: "4%" }}><Pic id={b} size={60} /></View>
      </Animated.View>
      <View style={{ position: "absolute", left: width / 2 - 26, top: height * 0.52, width: 0, height: 0, borderLeftWidth: 26, borderRightWidth: 26, borderBottomWidth: 46, borderLeftColor: "transparent", borderRightColor: "transparent", borderBottomColor: "#57534e" }} />
    </View>
  );
}

function HeavyLight({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => weighPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<string>();
  const [tipped, setTipped] = useState(false);
  const { w, k } = useSize();
  const r = rounds[round];
  const n = r.things.length;
  const side = Math.min((n === 2 ? 72 : 96) * k + 28, Math.floor((w - 12 * (n - 1)) / n));
  const pick = (t: string) => {
    if (locked) return;
    if (t === r.answer) {
      markRight(t);
      setTipped(true);
      notify(`Yes! The ${label(t)} is ${r.ask}.`, true, 1300);
      void next(1600).then(() => {
        reset();
        setTipped(false);
      });
    } else {
      miss();
      markWrong(t);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      {n === 2 && <SeeSaw key={round} a={r.things[0]} b={r.things[1]} tipped={tipped} />}
      <Ask size={26}>
        Which is <T w={700} style={{ fontSize: 26, color: "#ea580c" }}>{r.ask}</T>?
      </Ask>
      <Choices>
        {r.things.map((t) => (
          <Choice key={t} state={stateOf(t)} onPress={() => pick(t)} label={label(t)} style={{ width: side, height: side, minWidth: 0, minHeight: 0, padding: 4 }}>
            <Pic id={t} size={side - 28} />
          </Choice>
        ))}
      </Choices>
    </>
  );
}

/* ---------- left-right ---------- */

function LeftRight({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => sidePuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<number>();
  const { w, k } = useSize();
  const r = rounds[round];
  const n = r.things.length;
  const side = Math.min(150 * k, Math.floor((w - 12 * (n - 1)) / n));
  const pick = (i: number) => {
    if (locked) return;
    if (i === r.answer) {
      markRight(i);
      notify(`Yes! The ${label(r.things[i])} is on the ${r.ask}.`, true, 1200);
      void next(1300).then(reset);
    } else {
      miss();
      markWrong(i);
      notify(r.ask === "left" ? "Left is the side with the L hand." : "Right is the other side.", false, 1500);
    }
  };
  const help = (text: ReactNode) => <T w={700} style={{ fontSize: 22, color: "#78716c" }}>{text}</T>;
  return (
    <>
      <RoundDots total={total} done={round} />
      <Ask size={26}>
        Tap the one on the <T w={700} style={{ fontSize: 26, color: "#ea580c" }}>{r.ask}</T>.
      </Ask>
      <View style={{ flexDirection: "row", justifyContent: "space-between", width: w }}>
        {r.things.map((t, i) => (
          <Choice key={`${round}-${t}`} state={stateOf(i)} onPress={() => pick(i)} label={label(t)} style={{ width: side, height: side, minWidth: 0, minHeight: 0, padding: 4 }}>
            <Pic id={t} size={side - 20} />
          </Choice>
        ))}
      </View>
      {difficulty <= 7 && (
        <View style={{ flexDirection: "row", justifyContent: "space-between", width: w }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Pic id="hand" size={32} />
            {help(<><T w={700} style={{ fontSize: 22, color: C.ink }}>L</T>eft</>)}
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            {help("Right")}
            <View style={{ transform: [{ scaleX: -1 }] }}><Pic id="hand" size={32} /></View>
          </View>
        </View>
      )}
    </>
  );
}

/* ---------- make-ten ---------- */

const RED = "#ef4444";
const BLUE = "#3b82f6";
/** A ten-frame width whose five boxes come out whole. */
const frameWidth = (max: number) => Math.floor((max - 8) / 5) * 5 + 8;

type TenProps<R> = { r: R; onMiss: () => void; onSolved: () => void };

function MoreTake({ r, onMiss, onSolved }: TenProps<Extract<TenRound, { kind: "more" | "take" }>>) {
  const choice = useChoice<number>();
  const [solved, setSolved] = useState(false);
  const { w, k } = useSize();
  const size = r.kind === "more" ? r.total : 10;
  const pick = (n: number) => {
    if (choice.locked) return;
    if (n === r.answer) {
      choice.markRight(n);
      setSolved(true);
      notify(r.kind === "more" ? `${r.n} and ${r.answer} make ${r.total}!` : `10 take away ${r.k} is ${r.answer}.`, true, 1800);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(n);
    }
  };
  // "more": red dots, and blue dots fill the rest once solved. "take": 10 dots, the last k crossed out.
  const on = Array.from({ length: size }, (_, i) => (r.kind === "more" ? i < r.n || solved : true));
  const colors = Array.from({ length: size }, (_, i) => (r.kind === "more" && i >= r.n ? BLUE : RED));
  const crossed = Array.from({ length: size }, (_, i) => r.kind === "take" && i >= 10 - r.k);
  return (
    <>
      <Ask>{r.kind === "more" ? `How many more make ${r.total}?` : `10 take away ${r.k}. How many are left?`}</Ask>
      <View accessibilityLabel={r.kind === "more" ? `${r.n} dots in a frame of ${r.total}` : `10 dots, ${r.k} crossed out`} style={{ padding: 12, backgroundColor: C.card, borderRadius: 26, boxShadow: SHADOW }}>
        <TenFrame on={on} colors={colors} crossed={crossed} width={frameWidth(Math.min(w - 24, 400 * k))} />
      </View>
      <Keys values={r.choices} stateOf={choice.stateOf} onPick={pick} />
    </>
  );
}

function PairTask({ r, onMiss, onSolved }: TenProps<Extract<TenRound, { kind: "pair" }>>) {
  const [picked, setPicked] = useState<number[]>([]);
  const [wrong, setWrong] = useState(false);
  const [solved, setSolved] = useState(false);
  const { w, k } = useSize();
  const tap = (i: number) => {
    if (solved || wrong) return;
    if (picked.includes(i)) return setPicked(picked.filter((p) => p !== i));
    const now = [...picked, i];
    sounds.pop();
    setPicked(now);
    if (now.length < 2) return;
    const sum = r.cards[now[0]] + r.cards[now[1]];
    if (sum === 10) {
      setSolved(true);
      sounds.good();
      notify(`${r.cards[now[0]]} and ${r.cards[now[1]]} make 10!`, true, 1800);
      onSolved();
    } else {
      onMiss();
      sounds.oops();
      setWrong(true);
      notify(`${r.cards[now[0]]} and ${r.cards[now[1]]} make ${sum}. Try again.`, false, 1800);
      setTimeout(() => {
        setPicked([]);
        setWrong(false);
      }, 1000);
    }
  };
  const cw = Math.min(130 * k, (w - 14) / 2);
  return (
    <>
      <Ask>Tap two cards that make 10.</Ask>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 14, width: cw * 2 + 15 }}>
        {r.cards.map((c, i) => {
          const on = picked.includes(i);
          const [border, bg] = !on ? ["#e2e3ee", C.card] : solved ? [C.go, "#dcfce7"] : wrong ? ["#ef4444", "#fef2f2"] : ["#fb923c", "#fff7ed"];
          return (
            <Pressable key={i} onPress={() => tap(i)} accessibilityLabel={String(c)} accessibilityState={{ selected: on }} style={{ width: cw, height: 160 * k, borderRadius: 18, borderWidth: 4, borderColor: border, backgroundColor: bg, alignItems: "center", justifyContent: "center", boxShadow: SHADOW, transform: [{ translateY: on && !solved && !wrong ? -4 : 0 }] }}>
              <Big size={56 * k} color="#7c3aed">{c}</Big>
            </Pressable>
          );
        })}
      </View>
    </>
  );
}

function MakeTen({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => tenPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const r = puzzle.rounds[round];
  const props = { onMiss: miss, onSolved: () => void next(1700) };
  return (
    <>
      <RoundDots total={total} done={round} />
      {r.kind === "pair" ? <PairTask key={round} r={r} {...props} /> : <MoreTake key={round} r={r} {...props} />}
    </>
  );
}

/* ---------- missing-letter ---------- */

function Blink() {
  const v = useSharedValue(0);
  useEffect(() => {
    v.set(withRepeat(withTiming(1, { duration: 600 }), -1, true));
  }, [v]);
  const fade = useAnimatedStyle(() => ({ opacity: v.get() }));
  return <Animated.View style={[{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderTopLeftRadius: 10, borderTopRightRadius: 10, backgroundColor: "#ffedd5" }, fade]} />;
}

function GapTask({ r, onMiss, onSolved }: { r: GapRound; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<string>();
  // How many blanks are filled in this round.
  const [done, setDone] = useState(0);
  const { w, h, k } = useSize();
  const blankAt = r.blanks[done];
  const answer = blankAt === undefined ? "" : r.word[blankAt];
  const n = r.word.length;
  const cw = Math.min(52 * k, Math.floor((w - 32 - 4 * (n - 1)) / n));
  const pick = (l: string) => {
    if (choice.locked || blankAt === undefined) return;
    if (l === answer) {
      choice.markRight(l);
      const now = done + 1;
      if (now >= r.blanks.length) {
        setDone(now);
        onSolved();
      } else {
        setTimeout(() => {
          setDone(now);
          choice.reset();
        }, 600);
      }
    } else {
      onMiss();
      choice.markWrong(l);
    }
  };
  return (
    <>
      <Card style={{ paddingHorizontal: 16, gap: 8 }}>
        <Pic id={r.itemId} size={Math.min(200 * k, w * 0.46, Math.max(110, h - 260))} />
        <View style={{ flexDirection: "row", gap: 4 }}>
          {r.word.split("").map((ch, i) => {
            const b = r.blanks.indexOf(i);
            const open = b !== -1 && b >= done;
            const active = open && b === done;
            return (
              <View key={i} style={{ width: cw, height: 64 * k, alignItems: "center", justifyContent: "center", borderBottomWidth: open ? 5 : 0, borderColor: active ? "#fb923c" : "#e2e3ee" }}>
                {active && <Blink />}
                {!open && <Big size={Math.min(50 * k, cw * 1.15)} color={b === -1 ? C.ink : "#16a34a"}>{ch}</Big>}
              </View>
            );
          })}
        </View>
      </Card>
      <Keys values={r.choices[Math.min(done, r.choices.length - 1)] ?? []} stateOf={choice.stateOf} onPick={pick} max={104} font={52} prefix={String(done)} />
    </>
  );
}

function MissingLetter({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => gapPuzzle(seed, difficulty, pictureWords()), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <GapTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1300)} />
    </>
  );
}

/* ---------- mix-colours ---------- */

function Blob({ c, big }: { c: string | null; big?: boolean }) {
  const { k } = useSize();
  const s = Math.max(big ? 64 : 44, (big ? 96 : 64) * k);
  return (
    <View
      style={[
        { width: s, height: s, alignItems: "center", justifyContent: "center", borderWidth: 4, borderColor: "#3b2f4a22", borderTopLeftRadius: s * 0.54, borderTopRightRadius: s * 0.5, borderBottomRightRadius: s * 0.47, borderBottomLeftRadius: s * 0.48 },
        c ? { backgroundColor: PAINTS[c].hex, boxShadow: "inset -6px -8px 0 #0000001a" } : { backgroundColor: "#fff", borderStyle: "dashed" },
      ]}
    >
      {!c && <Big size={s * 0.4} color="#a8a29e">?</Big>}
    </View>
  );
}

function Sum({ a, b, result }: { a: string | null; b: string | null; result: ReactNode }) {
  const sign = (s: string) => <Big size={34}>{s}</Big>;
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <Blob c={a} />
      {sign("+")}
      <Blob c={b} />
      {sign("=")}
      {result}
    </View>
  );
}

const Paint = ({ c }: { c: string }) => (
  <>
    <Blob c={c} />
    <T w={700} style={{ fontSize: 16, color: C.ink, textAlign: "center" }}>{PAINTS[c].label}</T>
  </>
);

function MixMake({ r, miss, onRight }: { r: Extract<MixRound, { kind: "make" }>; miss: () => void; onRight: () => void }) {
  const { stateOf, markRight, markWrong, locked } = useChoice<string>();
  const [done, setDone] = useState(false);
  const { w } = useSize();
  const scale = useSharedValue(1);
  useEffect(() => {
    if (done) scale.set(withSequence(withTiming(0.6, { duration: 0 }), withTiming(1.15, { duration: 200 }), withTiming(1, { duration: 200 })));
  }, [done, scale]);
  const pop = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
  const pick = (c: string) => {
    if (locked) return;
    if (c === r.makes) {
      markRight(c);
      setDone(true);
      notify(`${PAINTS[r.a].label} and ${PAINTS[r.b].label} make ${PAINTS[r.makes].label}!`, true, 1500);
      onRight();
    } else {
      miss();
      markWrong(c);
    }
  };
  return (
    <>
      <Sum a={r.a} b={r.b} result={<Animated.View style={pop}><Blob c={done ? r.makes : null} big /></Animated.View>} />
      <Choices>
        {r.choices.map((c) => (
          <Choice key={c} state={stateOf(c)} onPress={() => pick(c)} label={PAINTS[c].label} style={{ width: Math.min(120, Math.floor((w - 24) / 3)), minWidth: 0, paddingHorizontal: 2 }}>
            <Paint c={c} />
          </Choice>
        ))}
      </Choices>
    </>
  );
}

function MixWhich({ r, miss, onRight }: { r: Extract<MixRound, { kind: "which" }>; miss: () => void; onRight: () => void }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [shake, setShake] = useState(false);
  const done = picked.length === 2 && picked.includes(r.a) && picked.includes(r.b);
  const tap = (c: string) => {
    if (done || picked.includes(c)) return;
    const n = [...picked, c];
    if (n.length < 2) {
      sounds.good();
      setPicked(n);
      return;
    }
    if (n.includes(r.a) && n.includes(r.b)) {
      sounds.good();
      setPicked(n);
      notify(`Yes! ${PAINTS[r.a].label} and ${PAINTS[r.b].label} make ${PAINTS[r.makes].label}.`, true, 1500);
      onRight();
    } else {
      miss();
      sounds.oops();
      setShake(true);
      notify("Those make a different colour. Try again!", false, 1500);
      setTimeout(() => {
        setShake(false);
        setPicked([]);
      }, 600);
    }
  };
  return (
    <>
      <Sum a={picked[0] ?? null} b={picked[1] ?? null} result={<Blob c={r.makes} big />} />
      <Ask size={20}>{`Which two make ${PAINTS[r.makes].label}?`}</Ask>
      <Shake on={shake}>
        <Choices width={252}>
          {r.drops.map((c) => (
            <Choice key={c} state={picked.includes(c) ? "right" : "idle"} onPress={() => tap(c)} label={PAINTS[c].label} style={{ width: 120, padding: 6 }}>
              <Paint c={c} />
            </Choice>
          ))}
        </Choices>
      </Shake>
    </>
  );
}

function MixColours({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => mixPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const r = rounds[round];
  const onRight = () => void next(1500);
  return (
    <>
      <RoundDots total={total} done={round} />
      {r.kind === "make" ? <MixMake key={round} r={r} miss={miss} onRight={onRight} /> : <MixWhich key={round} r={r} miss={miss} onRight={onRight} />}
    </>
  );
}

/* ---------- mixed-up-words ---------- */

function SpellTask({ r, onMiss, onSolved }: { r: SpellRound; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<number>();
  /** Tile indexes used so far, in order. */
  const [used, setUsed] = useState<number[]>([]);
  const { w, h, k } = useSize();
  const done = used.length === r.word.length;
  const n = r.word.length;
  const slot = Math.min(60 * k, Math.floor((w - 24 - 6 * (n - 1)) / n));
  const tile = Math.min(92 * k, Math.floor((w - 36) / 4));
  const tap = (i: number) => {
    if (done || used.includes(i)) return;
    if (r.tiles[i] === r.word[used.length]) {
      sounds.pop();
      const nextUsed = [...used, i];
      setUsed(nextUsed);
      if (nextUsed.length === r.word.length) {
        sounds.good();
        onSolved();
      }
    } else {
      onMiss();
      choice.markWrong(i);
    }
  };
  return (
    <>
      <Card style={{ paddingHorizontal: 12, paddingVertical: 10, gap: 10 }}>
        <Pic id={r.itemId} size={Math.min(190 * k, w * 0.44, Math.max(90, h - 300))} />
        <View style={{ flexDirection: "row", gap: 6 }}>
          {r.word.split("").map((_, i) => {
            const active = i === used.length && !done;
            return (
              <View key={i} style={{ width: slot, height: 62 * k, borderRadius: 12, borderWidth: 3, borderStyle: done ? "solid" : "dashed", borderColor: done ? C.go : active ? "#fb923c" : "#e2e3ee", backgroundColor: done ? "#dcfce7" : active ? "#fff7ed" : "transparent", alignItems: "center", justifyContent: "center" }}>
                <Big size={Math.min(46 * k, slot * 0.8)}>{i < used.length ? r.tiles[used[i]] : ""}</Big>
              </View>
            );
          })}
        </View>
      </Card>
      <Choices width={tile * 4 + 37}>
        {r.tiles.map((l, i) => (
          <View key={i} style={{ opacity: used.includes(i) ? 0.25 : 1 }} pointerEvents={used.includes(i) ? "none" : "auto"}>
            <Choice state={used.includes(i) ? "right" : choice.stateOf(i)} onPress={() => tap(i)} label={l} style={{ width: tile, height: tile, minWidth: 0, minHeight: 0, padding: 0 }}>
              <Big size={Math.min(50, tile * 0.6)}>{l}</Big>
            </Choice>
          </View>
        ))}
      </Choices>
    </>
  );
}

function MixedUpWords({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => spellPuzzle(seed, difficulty, spellWords()), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <SpellTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1500)} />
    </>
  );
}

/* ---------- more-less ---------- */

function CompareTask({ r, allowSame, onMiss, onSolved }: { r: CompareRound; allowSame: boolean; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<string>();
  const { w, k } = useSize();
  const side = Math.floor((w - 14) / 2);
  const size = Math.min(Math.round(44 * k), Math.floor((side - 8 - 8 - 8) / 3));
  const rows = Math.ceil(Math.max(r.left, r.rightAsNumber ? 0 : r.right) / 3);
  const height = Math.max(170 * k, rows * (size + 4) + 24);
  const pick = (c: "left" | "right" | "same") => {
    if (choice.locked) return;
    if (c === r.answer) {
      choice.markRight(c);
      const msg = r.answer === "same" ? `Both have ${r.left}. They are the same!` : `${Math.max(r.left, r.right)} is more than ${Math.min(r.left, r.right)}.`;
      notify(msg, true, 1700);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(c);
      if (c === "same") notify("Count again. Are they really the same?", false, 1800);
    }
  };
  const group = (n: number) => (
    <View style={{ width: Math.min(n, 3) * (size + 4) - 4, flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
      {Array.from({ length: n }, (_, i) => (
        <Pic key={i} id={r.pic} size={size} />
      ))}
    </View>
  );
  return (
    <>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <Ask>{r.ask === "more" ? "Which has more?" : "Which has fewer?"}</Ask>
        <Pic id="finger" size={28} />
      </View>
      <View style={{ flexDirection: "row", gap: 14 }}>
        <Choice state={choice.stateOf("left")} onPress={() => pick("left")} label={`${r.left}`} style={{ width: side, height, minWidth: 0, padding: 4 }}>
          {group(r.left)}
        </Choice>
        <Choice state={choice.stateOf("right")} onPress={() => pick("right")} label={`${r.right}`} style={{ width: side, height, minWidth: 0, padding: 4 }}>
          {r.rightAsNumber ? <Big size={76 * k} color="#7c3aed">{r.right}</Big> : group(r.right)}
        </Choice>
      </View>
      {allowSame && (
        <Choice state={choice.stateOf("same")} onPress={() => pick("same")} label="The same" style={{ minWidth: 160, minHeight: 56, padding: 4 }}>
          <Big size={26}>= Same</Big>
        </Choice>
      )}
    </>
  );
}

function MoreLess({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => comparePuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <CompareTask key={round} r={puzzle.rounds[round]} allowSame={puzzle.allowSame} onMiss={miss} onSolved={() => void next(1500)} />
    </>
  );
}

/* ---------- neighbours ---------- */

function NeighTask({ r, onMiss, onSolved }: { r: NeighRound; onMiss: () => void; onSolved: () => void }) {
  const [step, setStep] = useState(0);
  const choice = useChoice<number>();
  const { w } = useSize();
  const done = step >= r.gaps.length;
  const gap = r.gaps[Math.min(step, r.gaps.length - 1)];
  const known = (i: number) => !r.gaps.includes(i) || r.gaps.indexOf(i) < step;
  // One gap: say before, between or after. Two gaps: the stones show it.
  const ask = r.gaps.length === 1 ? question(r.nums, gap) : "Fill the gaps, left to right.";
  const s = Math.min(90, Math.floor((w - 12 * (r.nums.length - 1)) / r.nums.length));
  const pick = (n: number) => {
    if (choice.locked || done) return;
    if (n === r.nums[gap]) {
      choice.markRight(n);
      setTimeout(() => {
        choice.reset();
        setStep(step + 1);
        if (step + 1 >= r.gaps.length) {
          notify(r.nums.join(", "), true, 1300);
          onSolved();
        }
      }, 450);
    } else {
      onMiss();
      choice.markWrong(n);
    }
  };
  return (
    <>
      <Ask>{ask}</Ask>
      <View accessible accessibilityLabel={r.nums.map((n, i) => (known(i) ? n : "gap")).join(", ")} style={{ flexDirection: "row", gap: 12 }}>
        {r.nums.map((n, i) => {
          const now = !done && i === gap;
          return (
            <View
              key={i}
              style={[
                { width: s, height: s, borderRadius: s / 2, alignItems: "center", justifyContent: "center" },
                now ? { backgroundColor: "#fff", borderWidth: 4, borderStyle: "dashed", borderColor: "#fb923c" } : known(i) ? { backgroundColor: "#fde68a", boxShadow: "0 5px 0 #f59e0b" } : { backgroundColor: "#e2e3ee", boxShadow: "0 5px 0 #d6c7a8" },
              ]}
            >
              <Big size={Math.min(34, s * 0.42)} color={now ? "#fb923c" : known(i) ? C.ink : "#a8a29e"}>{known(i) ? n : "?"}</Big>
            </View>
          );
        })}
      </View>
      {!done && <Keys values={r.choices[step]} stateOf={choice.stateOf} onPick={pick} prefix={String(step)} />}
    </>
  );
}

function Neighbours({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => neighPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <NeighTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1300)} />
    </>
  );
}

/* ---------- sink-float ---------- */

/** A thing dropping into the tub: a floater bobs, a sinker goes to the bottom. */
function Dropped({ id, floats }: { id: string; floats: boolean }) {
  const y = useSharedValue(floats ? -90 : -170);
  useEffect(() => {
    y.set(floats ? withSequence(withTiming(6, { duration: 600 }), withTiming(0, { duration: 200 })) : withTiming(0, { duration: 1000, easing: Easing.out(Easing.quad) }));
  }, [floats, y]);
  const move = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() }] }));
  return (
    <Animated.View style={move}>
      <Pic id={id} size={44} />
    </Animated.View>
  );
}

function SinkFloat({ seed, difficulty, onDone }: PlayProps) {
  const { things } = useMemo(() => tubPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(things.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<"float" | "sink">();
  const [inTub, setInTub] = useState<{ id: string; floats: boolean }[]>([]);
  const { w, k } = useSize();
  const t = things[round];
  const name = label(t.id);
  const width = Math.min(w, 460 * k);
  const height = Math.max(150, 190 * k);
  const hold = Math.max(72, 100 * k);

  const answer = (a: "float" | "sink") => {
    if (locked) return;
    if ((a === "float") === t.floats) {
      markRight(a);
      setInTub((l) => [...l, { id: t.id, floats: t.floats }]);
      notify(t.floats ? `The ${name} floats!` : `The ${name} sinks!`, true, 1200);
      void next(1300).then(reset);
    } else {
      miss();
      markWrong(a);
      notify(t.surprise ? `Try again! The ${name} may fool you.` : `Look again. Is the ${name} light or heavy?`, false, 1600);
    }
  };

  const row = (floats: boolean) => (
    <View style={[{ position: "absolute", left: 0, right: 0, flexDirection: "row", justifyContent: "center", flexWrap: "wrap", gap: 4 }, floats ? { top: height * 0.04 } : { bottom: 6 }]}>
      {inTub.filter((x) => x.floats === floats).map((x) => (
        <Dropped key={x.id} id={x.id} floats={floats} />
      ))}
    </View>
  );

  const shown = inTub.some((x) => x.id === t.id);
  return (
    <>
      <RoundDots total={total} done={round} />
      <View style={{ height: hold, alignItems: "center", justifyContent: "center" }}>
        {!shown && (
          <Animated.View key={t.id} entering={FadeInDown}>
            <Pic id={t.id} size={hold - 4} />
          </Animated.View>
        )}
      </View>
      <View accessibilityLabel="Tub of water" style={{ width, height, borderWidth: 6, borderTopWidth: 0, borderColor: "#a1887f", borderBottomLeftRadius: 40, borderBottomRightRadius: 40, backgroundColor: "#fff", overflow: "hidden" }}>
        <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, top: "22%" }}>
          <Svg width="100%" height="100%">
            <Defs>
              <LinearGradient id="sf-water" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="#7dd3fc" />
                <Stop offset="1" stopColor="#0284c7" />
              </LinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#sf-water)" />
          </Svg>
        </View>
        {row(true)}
        {row(false)}
      </View>
      <Choices>
        {(["float", "sink"] as const).map((a) => (
          <Choice key={a} state={stateOf(a)} onPress={() => answer(a)} label={a === "float" ? "Floats" : "Sinks"} style={{ minWidth: 140, minHeight: 64 }}>
            <Big size={24}>{a === "float" ? "Floats" : "Sinks"}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

/* ---------- take-tap ---------- */

function TakeTask({ r, onMiss, onSolved }: { r: TakeRound; onMiss: () => void; onSolved: () => void }) {
  const [out, setOut] = useState<Set<number>>(new Set());
  const choice = useChoice<number>();
  const { w, k } = useSize();
  const ready = out.size === r.k;
  const gap = r.framed ? 0 : 6;
  const cell = Math.floor(Math.min(Math.max(48, 84 * k), (w - 24 - 4 * gap - 8) / 5));
  const tap = (i: number) => {
    if (choice.locked) return;
    const s = new Set(out);
    if (s.has(i)) s.delete(i);
    else if (s.size < r.k) s.add(i);
    else {
      notify(`You crossed out ${r.k}. Now count what is left.`, "info", 1600);
      return;
    }
    sounds.pop();
    setOut(s);
  };
  const pick = (n: number) => {
    if (choice.locked || !ready) return;
    if (n === r.n - r.k) {
      choice.markRight(n);
      notify(`${r.n} take away ${r.k} is ${n}.`, true, 1800);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(n);
    }
  };
  const count = r.framed ? 10 : r.n;
  const across = Math.min(5, count);
  return (
    <>
      <T w={700} style={{ fontSize: 21, color: C.ink, textAlign: "center" }}>
        <T w={700} style={{ fontSize: 26, color: "#7c3aed" }}>{r.n}</T> take away <T w={700} style={{ fontSize: 26, color: "#7c3aed" }}>{r.k}</T>. {ready ? "How many are left?" : `Tap ${r.k} to cross ${r.k === 1 ? "it" : "them"} out.`}
      </T>
      <View style={{ padding: r.framed ? 0 : 12, backgroundColor: C.card, borderRadius: r.framed ? 14 : 26, borderWidth: r.framed ? 4 : 0, borderColor: C.ink, overflow: "hidden" }}>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap, width: across * cell + (across - 1) * gap }}>
          {Array.from({ length: count }, (_, i) => {
            const frame = r.framed ? { borderRightWidth: i % 5 === 4 ? 0 : 3, borderBottomWidth: i < 5 ? 3 : 0, borderColor: C.ink } : null;
            const gone = out.has(i);
            if (i >= r.n) return <View key={i} style={[{ width: cell, height: cell }, frame]} />;
            return (
              <Pressable key={i} onPress={() => tap(i)} accessibilityLabel={gone ? "Crossed out" : "Picture"} accessibilityState={{ selected: gone }} style={[{ width: cell, height: cell, alignItems: "center", justifyContent: "center" }, frame]}>
                <View style={{ opacity: gone ? 0.4 : 1 }}>
                  <Pic id={r.pic} size={cell - 8} />
                </View>
                {gone && (
                  <View pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, alignItems: "center", justifyContent: "center" }}>
                    <T w={700} style={{ fontSize: cell * 0.6, lineHeight: cell * 0.75, color: "#ef4444" }}>✖</T>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
      <View style={{ opacity: ready ? 1 : 0.35 }} pointerEvents={ready ? "auto" : "none"}>
        <Keys values={r.choices} stateOf={choice.stateOf} onPick={pick} />
      </View>
    </>
  );
}

function TakeTap({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => takePuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <TakeTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1700)} />
    </>
  );
}

/* ---------- what-did-you-see ---------- */

function TimerBar({ seconds, width }: { seconds: number; width: number }) {
  const v = useSharedValue(width);
  useEffect(() => {
    v.set(withTiming(0, { duration: seconds * 1000, easing: Easing.linear }));
  }, [seconds, v]);
  const fill = useAnimatedStyle(() => ({ width: v.get() }));
  return (
    <View style={{ width, height: 12, borderRadius: 6, backgroundColor: "#e7e5e4", overflow: "hidden" }}>
      <Animated.View style={[{ height: 12, backgroundColor: C.sun }, fill]} />
    </View>
  );
}

function SeeTask({ r, miss, onRight }: { r: SeeRound; miss: () => void; onRight: () => void }) {
  const [phase, setPhase] = useState<"ready" | "look" | "ask">("ready");
  const { stateOf, markRight, markWrong, locked } = useChoice<string>();
  const { w, k } = useSize();
  useEffect(() => {
    if (phase !== "look") return;
    const t = setTimeout(() => setPhase("ask"), r.seconds * 1000);
    return () => clearTimeout(t);
  }, [phase, r.seconds]);
  const pick = (c: string) => {
    if (locked) return;
    if (c === r.answer) {
      markRight(c);
      notify(r.ask === "was" ? `Yes! You saw the ${label(c)}.` : `Yes! The ${label(c)} was not there.`, true, 1300);
      onRight();
    } else {
      miss();
      markWrong(c);
    }
  };
  if (phase === "ready")
    return (
      <Pressable accessibilityLabel="Ready? Look!" onPress={() => setPhase("look")} style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: 10, minHeight: 72, paddingHorizontal: 28, borderRadius: 999, backgroundColor: C.go, boxShadow: SHADOW, transform: [{ scale: pressed ? 0.95 : 1 }] })}>
        <Pic id="eye" size={34} />
        <Big size={26} color="#fff">Ready? Look!</Big>
      </Pressable>
    );
  if (phase === "look") {
    const cell = Math.floor(Math.min(120 * k, (w - 20) / 3));
    return (
      <>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, width: cell * 3 + 20 }}>
          {r.shown.map((id) => (
            <View key={id} accessibilityLabel={label(id)} style={{ width: cell, height: cell, borderRadius: 18, backgroundColor: C.card, boxShadow: SHADOW, alignItems: "center", justifyContent: "center" }}>
              <Pic id={id} size={cell - 16} />
            </View>
          ))}
        </View>
        <TimerBar seconds={r.seconds} width={Math.min(w, 380)} />
      </>
    );
  }
  const side = Math.min(104, Math.floor((w - 24) / 3));
  return (
    <>
      <Ask size={26}>{r.ask === "was" ? "Which one did you see?" : "Which one was NOT there?"}</Ask>
      <Choices width={r.choices.length === 4 ? side * 2 + 13 : undefined}>
        {r.choices.map((c) => (
          <Choice key={c} state={stateOf(c)} onPress={() => pick(c)} label={label(c)} style={{ width: side, height: side, minWidth: 0, minHeight: 0, padding: 4 }}>
            <Pic id={c} size={side - 20} />
          </Choice>
        ))}
      </Choices>
    </>
  );
}

function WhatDidYouSee({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => seePuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <SeeTask key={round} r={rounds[round]} miss={miss} onRight={() => void next(1400)} />
    </>
  );
}

/* ---------- ten-frames ---------- */

type FrameProps = { r: FrameRound; frames: 1 | 2; onMiss: () => void; onSolved: () => void };

/** The second frame starts after 10. */
const split = (n: number, frames: number) => (frames === 1 ? [filled(n)] : [filled(Math.min(n, 10)), filled(Math.max(0, n - 10))]);

/** Two frames must still leave room for the number and the buttons on a short phone. */
function useFrameWidth(frames: number) {
  const { w, h, k } = useSize();
  return frameWidth(Math.min(w - 24, 400 * k, (h - 210) / (frames * 0.4)));
}

const frameCard = { alignItems: "center", gap: 10, padding: 12, backgroundColor: C.card, borderRadius: 26, boxShadow: SHADOW } as const;

function CountTask({ r, frames, onMiss, onSolved }: FrameProps) {
  const choice = useChoice<number>();
  const width = useFrameWidth(frames);
  const pick = (k: number) => {
    if (choice.locked) return;
    if (k === r.n) {
      choice.markRight(k);
      notify(frames === 2 ? `10 and ${r.n - 10} make ${r.n}!` : `${r.n}!`, true, 1300);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(k);
    }
  };
  return (
    <>
      <View accessibilityLabel="How many dots?" style={frameCard}>
        {split(r.n, frames).map((on, i) => (
          <TenFrame key={i} on={on} color={r.color} pic={r.pic} width={width} />
        ))}
      </View>
      <Keys values={r.choices} stateOf={choice.stateOf} onPick={pick} />
    </>
  );
}

function FillTask({ r, frames, onMiss, onSolved }: FrameProps) {
  const [on, setOn] = useState<boolean[]>(() => Array(frames * 10).fill(false));
  const [solved, setSolved] = useState(false);
  const width = useFrameWidth(frames);
  const count = on.filter(Boolean).length;
  const off = count === 0 || solved;
  const tap = (i: number) => {
    if (solved) return;
    sounds.pop();
    setOn((o) => o.map((v, j) => (j === i ? !v : v)));
  };
  const check = () => {
    if (solved) return;
    if (count === r.n) {
      setSolved(true);
      sounds.good();
      notify(`Yes! ${r.n} dots.`, true, 1300);
      onSolved();
    } else {
      onMiss();
      sounds.oops();
      notify(count < r.n ? "Not yet. Put in more dots." : "Too many dots. Tap a dot to take it out.", false, 1800);
    }
  };
  return (
    <>
      <View accessibilityLabel={`Put ${r.n} dots in the boxes`} style={frameCard}>
        <View style={{ flexDirection: "row", alignItems: "baseline", gap: 14 }}>
          <Big size={52} color="#15803d">{r.n}</Big>
          <T w={700} style={{ fontSize: 20, color: C.muted }}>{`${count} / ${r.n}`}</T>
        </View>
        {Array.from({ length: frames }, (_, f) => (
          <TenFrame key={f} on={on.slice(f * 10, f * 10 + 10)} color={r.color} width={width} onTap={(i) => tap(f * 10 + i)} />
        ))}
      </View>
      <Pressable accessibilityLabel="Check" disabled={off} onPress={check} style={({ pressed }) => ({ minWidth: 120, height: 60, borderRadius: 999, backgroundColor: C.go, alignItems: "center", justifyContent: "center", opacity: off ? 0.5 : 1, boxShadow: "0 6px 0 #15803d", transform: [{ scale: pressed ? 0.95 : 1 }] })}>
        <Big size={30} color="#fff">✔</Big>
      </Pressable>
    </>
  );
}

function TenFrames({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => framePuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const r = puzzle.rounds[round];
  const props = { r, frames: puzzle.frames, onMiss: miss, onSolved: () => void next(1300) };
  return (
    <>
      <RoundDots total={total} done={round} />
      {r.mode === "count" ? <CountTask key={round} {...props} /> : <FillTask key={round} {...props} />}
    </>
  );
}

export const PLAYS: Record<string, ComponentType<PlayProps>> = {
  "add-take": AddTake,
  "count-each": CountEach,
  "enough": Enough,
  "heavy-light": HeavyLight,
  "left-right": LeftRight,
  "make-ten": MakeTen,
  "missing-letter": MissingLetter,
  "mix-colours": MixColours,
  "mixed-up-words": MixedUpWords,
  "more-less": MoreLess,
  "neighbours": Neighbours,
  "sink-float": SinkFloat,
  "take-tap": TakeTap,
  "what-did-you-see": WhatDidYouSee,
  "ten-frames": TenFrames,
};
