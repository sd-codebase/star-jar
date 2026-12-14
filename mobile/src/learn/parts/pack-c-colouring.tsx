/** Colouring and dot activities: Colour by Number, Colour the Letter, Domino Dots. */
import { aThing } from "@learn/shared/words";
import { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming, ZoomIn } from "react-native-reanimated";
import Svg, { Circle, ClipPath, Defs, G, Line, Path, Rect, Text as SvgText } from "react-native-svg";
import { T } from "@/components/ui";
import { COLORS, type ColorName } from "@learn/data/colors";
import { generate as numberPuzzle } from "@learn/games/colour-by-number/generator";
import { generate as letterPuzzle, type ColourPart, type ColourRound } from "@learn/games/colour-letter/generator";
import { generate as dominoPuzzle, PIPS, type DominoRound } from "@learn/games/domino-dots/generator";
import type { PlayProps } from "@learn/games/types";
import { Shake } from "../anim";
import { notify } from "../notify";
import { useRounds } from "../rounds";
import { sounds } from "../sounds";
import { C, RoundDots } from "../ui";
import { clamp, useRoom } from "./pack-c-room";

const INK = C.ink;
const CARD = { backgroundColor: C.card, borderRadius: 26, padding: 8, boxShadow: "0 6px 0 rgba(58,46,87,0.14)" } as const;

/** A big green button. */
export function GoButton({ label, disabled, onPress }: { label: string; disabled?: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={{ minHeight: 52, paddingHorizontal: 34, borderRadius: 26, alignItems: "center", justifyContent: "center", backgroundColor: disabled ? "#9ca3af" : C.go, opacity: disabled ? 0.35 : 1, boxShadow: "0 6px 0 rgba(58,46,57,0.18)" }}
    >
      <T w={700} style={{ fontSize: 24, color: "#fff" }}>{label}</T>
    </Pressable>
  );
}

/** A round paint pot. */
function Paint({ color, size, on, used, label, onPress, name }: { color: ColorName; size: number; on: boolean; used?: boolean; label?: string; onPress: () => void; name: string }) {
  const y = useSharedValue(0);
  const grow = useSharedValue(1);
  useEffect(() => {
    y.set(withTiming(on && label ? -8 : 0, { duration: 180 }));
    grow.set(withTiming(on && !label ? 1.1 : 1, { duration: 180 }));
  }, [on, label, y, grow]);
  const move = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() }, { scale: grow.get() }] }));
  return (
    <Animated.View style={move}>
      <Pressable
        accessibilityRole="radio"
        accessibilityState={{ checked: on }}
        accessibilityLabel={name}
        onPress={onPress}
        style={{ width: size, height: size, borderRadius: size / 2, borderWidth: 3, borderColor: "#fff", backgroundColor: COLORS[color], alignItems: "center", justifyContent: "center", opacity: used ? 0.45 : 1, boxShadow: `0 0 0 ${on ? 5 : 2}px ${INK}` }}
      >
        {label ? (
          <View style={{ width: size * 0.54, height: size * 0.54, borderRadius: size * 0.27, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}>
            <T w={700} style={{ fontSize: size * 0.36, lineHeight: size * 0.46 }}>{label}</T>
          </View>
        ) : null}
      </Pressable>
    </Animated.View>
  );
}

/** A copy of one part of a drawing that wobbles on top of it. Views move, the drawing does not. */
function Wobble({ kind, origin, unit, children }: { kind: "turn" | "slide"; origin?: [number, number]; unit: number; children: React.ReactNode }) {
  const v = useSharedValue(0);
  useEffect(() => {
    const to = (x: number) => withTiming(x, { duration: 112 });
    v.set(withSequence(to(-1), to(1), to(-0.6), to(0)));
  }, [v]);
  const move = useAnimatedStyle(() => ({ transform: kind === "turn" ? [{ rotate: `${v.get() * 6}deg` }] : [{ translateX: v.get() * 3 * unit }] }));
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0 }, origin ? { transformOrigin: `${origin[0] * unit}px ${origin[1] * unit}px` } : null, move]}>
      {children}
    </Animated.View>
  );
}

export function ColourByNumber(p: PlayProps) {
  return <Colouring {...p} letters={false} />;
}

/** Also the native twin of the web's PlayLetters (colour-by-letter). */
export function Colouring({ seed, difficulty, onDone, letters }: PlayProps & { letters: boolean }) {
  const puzzle = useMemo(() => numberPuzzle(seed, difficulty), [seed, difficulty]);
  // Letters start somewhere in the alphabet and go in order. Up to 5 colours, so start at most at V.
  const start = seed % 22;
  const label = (n: number) => (letters ? String.fromCharCode(64 + start + n) : String(n));
  const { picture, key, numbers } = puzzle;
  const [paint, setPaint] = useState<number | null>(null);
  const [filled, setFilled] = useState<boolean[]>(() => picture.regions.map(() => false));
  const [wobble, setWobble] = useState<number | null>(null);
  const mistakes = useRef(0);
  const done = useRef(false);
  const { w, h } = useRoom();
  const pot = Math.floor(Math.min(72, (w - 8 - 8 * (key.length - 1)) / key.length));
  const size = Math.min(w - 16, h - pot - 60, 520);
  const unit = size / 100;

  const tapRegion = (i: number) => {
    if (filled[i]) return;
    if (paint === null) return notify("First pick a colour at the bottom.", "info");
    if (numbers[i] !== paint) {
      mistakes.current += 1;
      sounds.oops();
      notify(letters ? `This one is ${label(numbers[i])}.` : `This one is number ${numbers[i]}.`);
      setWobble(i);
      setTimeout(() => setWobble(null), 450);
      return;
    }
    sounds.pop();
    const next = filled.slice();
    next[i] = true;
    setFilled(next);
    if (next.every(Boolean) && !done.current) {
      done.current = true;
      notify(`${aThing(picture.name, true)}!`, true);
      setTimeout(() => onDone({ mistakes: mistakes.current }), 900);
    }
  };

  const left = (n: number) => numbers.some((num, i) => num === n && !filled[i]);
  const line = { stroke: INK, strokeWidth: 1.1, strokeLinejoin: "round" as const };
  return (
    <>
      <View style={CARD}>
        <View style={{ width: size, height: size }} accessibilityLabel={`Colour the ${picture.name}`}>
          <Svg width={size} height={size} viewBox="0 0 100 100">
            {picture.regions.map((r, i) => (
              <Path key={i} d={r.d} fill={filled[i] ? COLORS[key[numbers[i] - 1]] : "#fff"} {...line} onPress={() => tapRegion(i)} />
            ))}
            {picture.decor?.map((d, i) => <Path key={`d${i}`} d={d} fill="none" {...line} strokeLinecap="round" />)}
            {picture.dots?.map(([x, y, r], i) => <Circle key={`o${i}`} cx={x} cy={y} r={r} fill={INK} />)}
            {picture.regions.map((r, i) => (filled[i] ? null : <Badge key={`n${i}`} at={r.label} text={label(numbers[i])} onPress={() => tapRegion(i)} />))}
          </Svg>
          {wobble !== null && (
            <Wobble key={wobble} kind="turn" origin={picture.regions[wobble].label} unit={unit}>
              <Svg width={size} height={size} viewBox="0 0 100 100">
                <Path d={picture.regions[wobble].d} fill="#fff" {...line} />
                <Badge at={picture.regions[wobble].label} text={label(numbers[wobble])} />
              </Svg>
            </Wobble>
          )}
        </View>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 8, marginTop: 10 }}>
        {key.map((c, i) => {
          const n = i + 1;
          return (
            <Paint
              key={c}
              color={c}
              size={pot}
              on={paint === n}
              used={!left(n)}
              label={label(n)}
              name={`${label(n)}, ${c}`}
              onPress={() => {
                sounds.pop();
                setPaint(n);
              }}
            />
          );
        })}
      </View>
    </>
  );
}

/** The number on a part of the picture. */
function Badge({ at: [x, y], text, onPress }: { at: [number, number]; text: string; onPress?: () => void }) {
  return (
    <G onPress={onPress}>
      <Circle cx={x} cy={y} r={4.6} fill="#fff" opacity={0.9} />
      <SvgText x={x} y={y + 6.5 * 0.35} fill={INK} fontSize={6.5} fontFamily="Fredoka_700Bold" textAnchor="middle">
        {text}
      </SvgText>
    </G>
  );
}

// The picture box is 200 wide and 160 tall.
const BASE = 136;
const BIG = { x: 62, size: 132, left: 0, right: 124 };
const SMALL = { x: 154, size: 100, left: 124, right: 200 };
const DECO = [
  { x: 108, y: 18, d: "M0 -11 L3 -3.5 L11 -3.5 L4.5 1.5 L7 9.5 L0 4.5 L-7 9.5 L-4.5 1.5 L-11 -3.5 L-3 -3.5 Z" },
  { x: 182, y: 22, d: "M0 9 C-14 -1 -9 -12 0 -5 C9 -12 14 -1 0 9 Z" },
  { x: 184, y: 64, d: "M-9 0 A9 9 0 1 0 9 0 A9 9 0 1 0 -9 0 Z" },
];

/** Where the ink of a letter starts and stops in the app's font (Fredoka), so each part gets a fair share. */
function inkSpan(kind: "big" | "small", letter: string) {
  if (kind === "big") return { top: 45, bottom: letter === "Q" ? 139 : 137 };
  const l = letter.toLowerCase();
  const top = "bdfhijkl".includes(l) ? 63 : l === "t" ? 69 : 86;
  return { top, bottom: "gjpqy".includes(l) ? 158 : 137 };
}

/** The top and bottom of one band of a letter. */
function band(kind: "big" | "small", letter: string, index: number, count: number) {
  const { top, bottom } = inkSpan(kind, letter);
  const h = (bottom - top) / count;
  const { left, right } = kind === "big" ? BIG : SMALL;
  return { y: top + h * index, h, left, right };
}

export function ColourLetter({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => letterPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const [paint, setPaint] = useState<ColorName | null>(null);
  const { w, h } = useRoom();
  const n = puzzle.paints.length;
  // All paints in one row if they stay finger sized, else two rows.
  const oneRow = (w - 10 * (n - 1)) / n >= 44;
  const pot = oneRow ? Math.floor(Math.min(60, (w - 10 * (n - 1)) / n)) : 46;
  const width = Math.min(w - 16, 604, ((h - (oneRow ? pot : 2 * pot + 12) - (puzzle.free ? 66 : 0) - 70) * 200) / 160);
  return (
    <>
      <RoundDots total={total} done={round} />
      <LetterPicture key={round} r={puzzle.rounds[round]} free={puzzle.free} paint={paint} width={width} miss={miss} onFinish={() => void next(1300)} />
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, width: oneRow ? w : 4 * pot + 37 }}>
        {puzzle.paints.map((c) => (
          <Paint
            key={c}
            color={c}
            size={pot}
            on={paint === c}
            name={c}
            onPress={() => {
              sounds.pop();
              setPaint(c);
            }}
          />
        ))}
      </View>
    </>
  );
}

function LetterPicture({ r, free, paint, width, miss, onFinish }: { r: ColourRound; free: boolean; paint: ColorName | null; width: number; miss: () => void; onFinish: () => void }) {
  const [fill, setFill] = useState<Record<number, ColorName>>({});
  const [wobble, setWobble] = useState<ColourPart | null>(null);
  const [finished, setFinished] = useState(false);
  const counts = { big: r.bigBands, small: r.smallBands };
  const unit = width / 200;
  const height = 160 * unit;
  const clip = (p: ColourPart) => `cl-clip-${r.letter}-${p.id}`;

  const win = () => {
    setFinished(true);
    notify(`What a colourful ${r.letter}!`, true, 1500);
    onFinish();
  };

  const tap = (p: ColourPart) => {
    if (finished) return;
    if (!paint) return notify("First pick a paint at the bottom.", "info");
    if (!free && fill[p.id]) return;
    if (!free && p.color !== paint) {
      miss();
      sounds.oops();
      notify("Look at the dot. Use that colour.");
      setWobble(p);
      setTimeout(() => setWobble(null), 450);
      return;
    }
    sounds.pop();
    const n = { ...fill, [p.id]: paint };
    setFill(n);
    if (!free && r.parts.every((x) => n[x.id])) win();
  };

  const letterOf = (k: "big" | "small") => (k === "big" ? r.letter : r.letter.toLowerCase());
  const glyph = (k: "big" | "small") => {
    const L = k === "big" ? BIG : SMALL;
    // W and M are wider than their half of the card in this font, so they are drawn narrower.
    const wide = r.letter === "W" || r.letter === "M";
    const x = wide && k === "small" ? L.x + 5 : L.x;
    const squeeze = k === "big" ? 0.82 : 0.74;
    return { x, y: BASE, fontSize: L.size, fontFamily: "Fredoka_700Bold", textAnchor: "middle" as const, transform: wide ? `translate(${x} 0) scale(${squeeze} 1) translate(${-x} 0)` : undefined };
  };
  const shape = (p: ColourPart) => {
    const color = fill[p.id] ? COLORS[fill[p.id]] : "#fff";
    if (p.kind === "deco") {
      const d = DECO[p.index];
      return (
        <G transform={`translate(${d.x} ${d.y}) scale(1.15)`}>
          <Path d={d.d} fill={color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          {!free && !fill[p.id] && p.color && <Circle r={3} fill={COLORS[p.color]} stroke={INK} strokeWidth={0.8} />}
        </G>
      );
    }
    return (
      <SvgText {...glyph(p.kind)} fill={color} clipPath={`url(#${clip(p)})`}>
        {letterOf(p.kind)}
      </SvgText>
    );
  };
  const defs = (
    <Defs>
      {r.parts.map((p) => {
        if (p.kind === "deco") return null;
        const b = band(p.kind, r.letter, p.index, counts[p.kind]);
        return (
          <ClipPath key={p.id} id={clip(p)}>
            <Rect x={b.left} y={b.y} width={b.right - b.left} height={b.h + 0.3} />
          </ClipPath>
        );
      })}
    </Defs>
  );
  const allFilled = r.parts.every((x) => fill[x.id]);

  return (
    <>
      <View style={CARD}>
        <View style={{ width, height }} accessibilityLabel={`Colour the letters ${r.letter} and ${r.letter.toLowerCase()}`}>
          <Svg width={width} height={height} viewBox="0 0 200 160">
            {defs}
            {/* One thick ink copy of each letter sits under the colours. Only its outer edge shows. */}
            {(["big", "small"] as const).map((k) => (
              <SvgText key={k} {...glyph(k)} fill={INK} stroke={INK} strokeWidth={7} strokeLinejoin="round">
                {letterOf(k)}
              </SvgText>
            ))}
            {r.parts.map((p) => {
              if (p.kind === "deco") return <G key={p.id}>{shape(p)}</G>;
              const b = band(p.kind, r.letter, p.index, counts[p.kind]);
              return (
                <G key={p.id}>
                  {shape(p)}
                  {!free && p.color && <Circle cx={p.kind === "big" ? 7 : 193} cy={b.y + b.h / 2} r={4.2} fill={COLORS[p.color]} stroke={INK} strokeWidth={0.8} opacity={fill[p.id] ? 0.35 : 1} />}
                </G>
              );
            })}
            {/* Thin lines show where the letter parts meet. */}
            {(["big", "small"] as const).map((k) =>
              Array.from({ length: counts[k] - 1 }, (_, i) => {
                const b = band(k, r.letter, i + 1, counts[k]);
                return <Line key={`${k}${i}`} x1={b.left + 4} x2={b.right - 4} y1={b.y} y2={b.y} stroke={INK} strokeWidth={0.6} strokeDasharray="2 2" opacity={0.35} />;
              }),
            )}
            {/* Unseen tap areas, on top: easier for small fingers than the letter's own ink. */}
            {r.parts.map((p) => {
              if (p.kind === "deco") return <Circle key={`t${p.id}`} cx={DECO[p.index].x} cy={DECO[p.index].y} r={16} fill="transparent" onPress={() => tap(p)} />;
              const b = band(p.kind, r.letter, p.index, counts[p.kind]);
              const L = p.kind === "big" ? BIG : SMALL;
              // The top and bottom parts also take taps just outside the letter.
              const y0 = p.index === 0 ? b.y - 12 : b.y;
              const y1 = p.index === counts[p.kind] - 1 ? b.y + b.h + 12 : b.y + b.h;
              return <Rect key={`t${p.id}`} x={L.x - L.size * 0.42} y={y0} width={L.size * 0.84} height={y1 - y0} fill="transparent" onPress={() => tap(p)} />;
            })}
          </Svg>
          {wobble && (
            <Wobble key={wobble.id} kind="slide" unit={unit}>
              <Svg width={width} height={height} viewBox="0 0 200 160">
                {defs}
                {shape(wobble)}
              </Svg>
            </Wobble>
          )}
        </View>
      </View>
      {free && allFilled && !finished ? (
        <GoButton
          label="Done ✓"
          onPress={() => {
            sounds.good();
            win();
          }}
        />
      ) : free ? (
        <View style={{ height: 52 }} />
      ) : null}
    </>
  );
}

export function DominoDots({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => dominoPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <DominoTask key={round} r={puzzle.rounds[round]} onMiss={miss} onSolved={() => void next(1100)} />
    </>
  );
}

function DominoTask({ r, onMiss, onSolved }: { r: DominoRound; onMiss: () => void; onSolved: () => void }) {
  const [added, setAdded] = useState(0);
  const [state, setState] = useState<"idle" | "right" | "wrong">("idle");
  const { w, h } = useRoom();
  const k = clamp(0.75, h / 440, 1.3);
  const width = Math.min(w, 520, 380 * k);
  const unit = width / 220;
  const scale = useSharedValue(1);
  const bob = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  const add = () => {
    if (state === "right" || added >= 6) return;
    sounds.pop();
    setAdded(added + 1);
  };
  const remove = () => {
    if (state === "right" || added <= 0) return;
    sounds.pop();
    setAdded(added - 1);
  };
  const check = () => {
    if (state === "right") return;
    if (added === r.need) {
      setState("right");
      scale.set(withSequence(withTiming(1.08, { duration: 200 }), withTiming(1, { duration: 200 })));
      sounds.good();
      notify(`Yes! ${r.left} and ${r.need} make ${r.target}.`, true);
      onSolved();
    } else {
      onMiss();
      sounds.oops();
      setState("wrong");
      notify(added < r.need ? `We need ${r.target}. Add more dots.` : `Too many. We need ${r.target}.`);
      setTimeout(() => setState("idle"), 600);
    }
  };

  const pips = (n: number, x: number) =>
    PIPS[n].map(([cx, cy], i) => (
      <Animated.View
        key={`${x}-${n}-${i}`}
        entering={ZoomIn}
        pointerEvents="none"
        style={{ position: "absolute", left: (x + cx - 9) * unit, top: (5 + cy - 9) * unit, width: 18 * unit, height: 18 * unit, borderRadius: 9 * unit, backgroundColor: INK }}
      />
    ));
  const button = (label: string, name: string, color: string, onPress: () => void, disabled?: boolean) => {
    const d = 84 * Math.min(1, k);
    return (
      <Pressable accessibilityLabel={name} onPress={onPress} disabled={disabled} style={{ width: d, height: d, borderRadius: d / 2, backgroundColor: color, alignItems: "center", justifyContent: "center", opacity: disabled ? 0.4 : 1, boxShadow: "0 6px 0 rgba(58,46,57,0.18)" }}>
        <T w={700} style={{ fontSize: d * 0.55, lineHeight: d * 0.7, color: "#fff" }}>{label}</T>
      </Pressable>
    );
  };

  return (
    <View style={{ alignItems: "center", gap: 16 * k }}>
      <View accessibilityLabel={`Make ${r.target}`} style={{ width: 96 * k, height: 96 * k, borderTopLeftRadius: 24, borderTopRightRadius: 24, borderBottomLeftRadius: 8, borderBottomRightRadius: 8, backgroundColor: C.orange, alignItems: "center", justifyContent: "center", boxShadow: "0 6px 0 rgba(58,46,87,0.14)" }}>
        <T w={700} style={{ fontSize: 60 * k, lineHeight: 74 * k, color: "#fff" }}>{r.target}</T>
      </View>
      <Shake on={state === "wrong"}>
        <Animated.View style={[{ width, height: width / 2 }, bob]}>
          <View style={{ position: "absolute", left: 3 * unit, top: 9 * unit, width: 214 * unit, height: 104 * unit, borderRadius: 16 * unit, backgroundColor: "rgba(58,46,57,0.15)" }} />
          <Svg width={width} height={width / 2} viewBox="0 0 220 110">
            <Rect x={3} y={3} width={214} height={104} rx={16} fill={state === "right" ? "#bbf7d0" : "#f5d0a9"} stroke={INK} strokeWidth={4} />
            <Line x1={110} y1={12} x2={110} y2={98} stroke={INK} strokeWidth={3} />
          </Svg>
          {pips(r.left, 5)}
          {pips(added, 115)}
          <Pressable accessibilityLabel="Add a dot" onPress={add} style={{ position: "absolute", top: "4%", right: "2%", width: "47%", height: "92%", borderRadius: 14, alignItems: "center", justifyContent: "center" }}>
            {added === 0 && <Bob>tap</Bob>}
          </Pressable>
        </Animated.View>
      </Shake>
      <View style={{ flexDirection: "row", gap: 16 }}>
        {button("−", "Take away a dot", "#f472b6", remove, added === 0)}
        {button("+", "Add a dot", "#60a5fa", add, added >= 6)}
        {button("✓", "Check", C.go, check)}
      </View>
    </View>
  );
}

/** A word that floats up and down. */
function Bob({ children }: { children: string }) {
  const y = useSharedValue(0);
  useEffect(() => {
    const step = () => y.set(withSequence(withTiming(-6, { duration: 700 }), withTiming(0, { duration: 700 })));
    step();
    const t = setInterval(step, 1400);
    return () => clearInterval(t);
  }, [y]);
  const move = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() }] }));
  return (
    <Animated.View style={move}>
      <T w={700} style={{ fontSize: 26, color: "#a16207", opacity: 0.7 }}>{children}</T>
    </Animated.View>
  );
}
