/** Drag and drop activities: the native twins of the web's games/<id>/Play.tsx. Same puzzles. */
import { aThing } from "@learn/shared/words";
import { useEffect, useMemo, useRef, useState, type ComponentRef, type ComponentType, type ReactNode } from "react";
import { Pressable, View } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withSpring, withTiming } from "react-native-reanimated";
import Svg, { Circle, Ellipse, Path, Polygon, Rect } from "react-native-svg";
import { T } from "@/components/ui";
import { COLORS, SHADE, type ColorName } from "@learn/data/colors";
import { CLOTHES, COLOUR_THINGS, type Slot } from "@learn/data/quiet-book";
import { generate as abcPuzzle } from "@learn/games/abc-gaps/generator";
import { generate as bigSmallPuzzle, type BigSmallRound } from "@learn/games/big-small/generator";
import { generate as colourPuzzle } from "@learn/games/colour-match/generator";
import { generate as dressPuzzle, MIN_WORN } from "@learn/games/dress-up/generator";
import { generate as letterRounds, type PuzzleRound as LetterRound } from "@learn/games/letter-puzzle/generator";
import { generate as numberTracks, type Track } from "@learn/games/missing-numbers/generator";
import { generate as picturePuzzle, type PuzzleRound as PictureRound } from "@learn/games/picture-puzzle/generator";
import { MODELS, type Part } from "@learn/games/shape-builder/models";
import { generate as shapePuzzle } from "@learn/games/shape-match/generator";
import { SHAPES, type Shape } from "@learn/games/shape-match/shapes";
import type { PlayProps } from "@learn/games/types";
import type { FamilyRound } from "@learn/games/word-families/generator";
import { makeRng } from "@learn/shared/random";
import { Shake } from "../anim";
import { DragArea, Draggable, DropZone } from "../dnd";
import { notify } from "../notify";
import { DRAWN_THINGS } from "../parts/pack-c-colours";
import { ColourByNumber, ColourLetter, DominoDots, GoButton } from "../parts/pack-c-colouring";
import { picLabel } from "../parts/pic-label";
import { clamp, useRoom } from "../parts/pack-c-room";
import { toNative } from "../parts/pack-c-svg";
import { useRounds } from "../rounds";
import { sounds } from "../sounds";
import { C, Pic, RoundDots } from "../ui";

/* eslint-disable @typescript-eslint/no-require-imports */
// These files hold web drawing code (or import it), so they are required, to keep TypeScript out of it.
type BodyPart = { word: string; at: [number, number]; spot: [number, number] };
type BodyPicture = { id: string; name: string; parts: BodyPart[]; Svg: (p: object) => unknown };
const bodyPuzzle: (seed: number, level: number) => { picture: BodyPicture; parts: BodyPart[]; labels: string[] } = require("@learn/games/body-parts/generator").generate;
const Kid: (p: { kind: "boy" | "girl" }) => unknown = require("@learn/games/dress-up/Kid").Kid;
const familyRounds: (seed: number, level: number) => { rounds: FamilyRound[] } = require("@learn/games/word-families/generator").generate;

const INK = C.ink;
const SHADOW = "0 5px 0 rgba(58,46,87,0.14)";
const CARD = { backgroundColor: C.card, borderRadius: 26, boxShadow: "0 6px 0 rgba(58,46,87,0.14)" } as const;
/** Trays sit above the drop places, so a dragged piece is never drawn under them. */
const TRAY = { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", zIndex: 10 } as const;

/** Which place is wobbling after a wrong drop. */
function useWobble<K>(ms = 450) {
  const [wrong, setWrong] = useState<K | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const wobble = (k: K) => {
    setWrong(k);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setWrong(null), ms);
  };
  return [wrong, wobble] as const;
}

/** A short grow and back, when something lands. */
function Pop({ children }: { children: ReactNode }) {
  const s = useSharedValue(1);
  useEffect(() => s.set(withSequence(withTiming(1.15, { duration: 200 }), withTiming(1, { duration: 200 }))), [s]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: s.get() }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

/** Big text that sits in the middle of its box. */
function Glyph({ size, color = INK, children }: { size: number; color?: string; children: ReactNode }) {
  return <T w={700} style={{ fontSize: size, lineHeight: size * 1.2, color, textAlign: "center" }}>{children}</T>;
}

// ---------- ABC gaps ----------

/** Drag a letter tile to its gap. Small children can also tap a tile, then tap a gap. */
function AbcGaps({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => abcPuzzle(seed, difficulty), [seed, difficulty]);
  const [placed, setPlaced] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [shake, wobble] = useWobble<string>(500);
  const mistakes = useRef(0);
  const finished = useRef(false);
  const { w, h } = useRoom();

  const tryPlace = (tile: string, gap: string) => {
    if (placed.includes(tile)) return;
    if (tile === gap) {
      sounds.good();
      const now = [...placed, tile];
      setPlaced(now);
      setSelected(null);
      if (now.length === puzzle.gaps.length && !finished.current) {
        finished.current = true;
        setTimeout(() => onDone({ mistakes: mistakes.current }), 700);
      }
    } else {
      mistakes.current += 1;
      sounds.oops();
      wobble(tile);
    }
  };

  const cols = puzzle.letters.length > 16 ? 6 : 5;
  const rows = Math.ceil(puzzle.letters.length / cols);
  const tile = puzzle.tiles.length > 8 ? 56 : clamp(64, w * 0.18, 84);
  const perRow = Math.floor((w + 8) / (tile + 8));
  const trayH = Math.ceil(puzzle.tiles.length / perRow) * (tile + 10);
  const cardW = Math.min(w, 500);
  const cell = Math.floor(Math.min((cardW - 20 - 6 * (cols - 1)) / cols, (h - trayH - 50) / rows - 6, 76));

  return (
    <DragArea onDrop={(drag, drop) => tryPlace(drag.slice(5), drop.slice(4))}>
      <View style={{ ...CARD, backgroundColor: "#fbcfe8", padding: 10, flexDirection: "row", flexWrap: "wrap", gap: 6, width: cols * cell + 6 * (cols - 1) + 21 }}>
        {puzzle.letters.map((l) => {
          const isGap = puzzle.gaps.includes(l);
          const box = { width: cell, height: cell, borderRadius: 12, borderWidth: 3, alignItems: "center", justifyContent: "center" } as const;
          if (!isGap || placed.includes(l)) {
            return (
              <View key={l} style={{ ...box, borderColor: "#f9a8d4", backgroundColor: isGap ? "#dcfce7" : "#fff" }}>
                <Glyph size={cell * 0.55} color={isGap ? "#16a34a" : INK}>{l}</Glyph>
              </View>
            );
          }
          return (
            <DropZone key={l} id={`gap-${l}`}>
              <Pressable accessibilityLabel="Empty box" onPress={() => selected && tryPlace(selected, l)} style={{ ...box, borderStyle: "dashed", borderColor: "#fb923c", backgroundColor: "#fff7ed" }}>
                {selected ? <Pulse /> : null}
              </Pressable>
            </DropZone>
          );
        })}
      </View>
      <View accessibilityLabel="Letters to place" style={{ ...TRAY, gap: 8, width: w, height: trayH, alignContent: "flex-start" }}>
        {puzzle.tiles
          .filter((t) => !placed.includes(t))
          .map((t) => (
            <Draggable key={t} id={`tile-${t}`}>
              <Shake on={shake === t}>
                <Pressable
                  accessibilityLabel={t}
                  onPress={() => {
                    sounds.pop();
                    setSelected((s) => (s === t ? null : t));
                  }}
                  style={{ width: tile, height: tile, borderRadius: 18, borderWidth: 4, borderColor: "#fb923c", backgroundColor: selected === t ? "#fde68a" : "#fff", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 0 rgba(58,46,87,0.14)", transform: [{ translateY: selected === t ? -4 : 0 }] }}
                >
                  <Glyph size={tile * 0.55}>{t}</Glyph>
                </Pressable>
              </Shake>
            </Draggable>
          ))}
      </View>
    </DragArea>
  );
}

/** The soft blink of an empty box while a letter or number is picked. */
function Pulse() {
  const o = useSharedValue(0);
  useEffect(() => o.set(withRepeat(withTiming(1, { duration: 500 }), -1, true)), [o]);
  const style = useAnimatedStyle(() => ({ opacity: o.get() }));
  return <Animated.View style={[{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0, borderRadius: 9, backgroundColor: "#fed7aa" }, style]} />;
}

// ---------- Big and small ----------

function BigSmall({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => bigSmallPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <BigSmallBoard key={round} r={puzzle.rounds[round]} miss={miss} onFinish={() => void next(900)} />
    </>
  );
}

function BigSmallBoard({ r, miss, onFinish }: { r: BigSmallRound; miss: () => void; onFinish: () => void }) {
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [shake, wobble] = useWobble<string>();
  const finished = useRef(false);
  const { w, h } = useRoom();
  const size = Math.floor(Math.min(96, (h - 30) / r.letters.length - 12));
  const box = { width: Math.min(140, Math.floor(w * 0.36)), height: size, borderRadius: 20, alignItems: "center", justifyContent: "center" } as const;

  const onDrop = (dragId: string, dropId: string) => {
    const big = dragId.slice(2);
    const small = dropId.slice(2);
    if (matched.has(big)) return;
    if (big === small) {
      sounds.good();
      const n = new Set(matched).add(big);
      setMatched(n);
      if (n.size === r.letters.length && !finished.current) {
        finished.current = true;
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      wobble(small);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <View style={{ flexDirection: "row", gap: clamp(32, w * 0.16, 140), justifyContent: "center" }}>
        <View style={{ gap: 12, zIndex: 10 }}>
          {r.letters.map((l) =>
            matched.has(l) ? (
              <View key={l} style={box} />
            ) : (
              <Draggable key={l} id={`b:${l}`}>
                <View accessibilityLabel={`Big ${l}`} style={{ ...box, backgroundColor: "#fb923c", boxShadow: "0 5px 0 #c2410c" }}>
                  <Glyph size={size * 0.66} color="#fff">{l}</Glyph>
                </View>
              </Draggable>
            ),
          )}
        </View>
        <View style={{ gap: 12 }}>
          {r.smallOrder.map((l) => (
            <DropZone key={l} id={`s:${l}`}>
              <Shake on={shake === l}>
                {matched.has(l) ? (
                  <Pop>
                    <View style={{ ...box, borderWidth: 4, borderColor: C.go, backgroundColor: "#dcfce7" }}>
                      <Glyph size={size * 0.48}>{l + l.toLowerCase()}</Glyph>
                    </View>
                  </Pop>
                ) : (
                  <View accessibilityLabel={`Small ${l}`} style={{ ...box, borderWidth: 4, borderStyle: "dashed", borderColor: "#fdba74", backgroundColor: "#fff" }}>
                    <Glyph size={size * 0.62}>{l.toLowerCase()}</Glyph>
                  </View>
                )}
              </Shake>
            </DropZone>
          ))}
        </View>
      </View>
    </DragArea>
  );
}

// ---------- Body parts ----------

function BodyParts({ seed, difficulty, onDone }: PlayProps) {
  const { picture, parts, labels } = useMemo(() => bodyPuzzle(seed, difficulty), [seed, difficulty]);
  const drawing = useMemo(() => toNative(picture.Svg({})), [picture]);
  const [placed, setPlaced] = useState<Set<string>>(new Set());
  const [shake, wobble] = useWobble<string>();
  const mistakes = useRef(0);
  const done = useRef(false);
  const { w, h } = useRoom();
  const board = Math.min(w - 16, h - 190, 520);
  const spot = board * 0.19;

  const onDrop = (dragId: string, dropId: string) => {
    const word = dragId.slice(4);
    const target = dropId.slice(5);
    if (placed.has(word)) return;
    if (word === target) {
      sounds.good();
      const next = new Set(placed).add(word);
      setPlaced(next);
      if (next.size === parts.length && !done.current) {
        done.current = true;
        setTimeout(() => onDone({ mistakes: mistakes.current }), 700);
      }
    } else {
      mistakes.current += 1;
      sounds.oops();
      wobble(target);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <View style={{ ...CARD, padding: 8 }}>
        <View accessibilityLabel={`A ${picture.name}`} style={{ width: board, height: board }}>
          <Svg width={board} height={board} viewBox="0 0 100 100">
            {drawing}
            {parts.map((p) => (
              <Path key={p.word} d={`M${p.at[0]} ${p.at[1]}L${p.spot[0]} ${p.spot[1]}`} stroke={INK} strokeWidth={0.7} strokeDasharray="1.6 1.2" />
            ))}
            {parts.map((p) => (
              <Circle key={p.word} cx={p.at[0]} cy={p.at[1]} r={1.4} fill={INK} />
            ))}
          </Svg>
          {parts.map((p) => {
            const filled = placed.has(p.word);
            return (
              <DropZone key={p.word} id={`spot:${p.word}`} style={{ position: "absolute", left: (p.spot[0] / 100) * board - spot / 2, top: (p.spot[1] / 100) * board - spot / 2 }}>
                <Shake on={shake === p.word}>
                  <View style={{ width: spot, height: spot, borderRadius: spot / 2, borderWidth: 3, borderStyle: filled ? "solid" : "dashed", borderColor: filled ? "#22c55e" : "#b6b9cc", backgroundColor: filled ? "#dcfce7" : "#f5f6fc", alignItems: "center", justifyContent: "center" }}>
                    {filled ? (
                      <T w={700} numberOfLines={1} adjustsFontSizeToFit style={{ fontSize: clamp(10, board * 0.035, 16), textAlign: "center", width: spot - 6 }}>{p.word}</T>
                    ) : (
                      <Glyph size={spot * 0.42} color="#c9b994">?</Glyph>
                    )}
                  </View>
                </Shake>
              </DropZone>
            );
          })}
        </View>
      </View>
      <View style={{ ...TRAY, gap: 8, width: w, minHeight: 150, alignContent: "flex-start" }}>
        {labels
          .filter((word) => !placed.has(word))
          .map((word) => (
            <Draggable key={word} id={`lbl:${word}`}>
              <View style={{ minHeight: 44, minWidth: 64, paddingHorizontal: 14, borderRadius: 999, backgroundColor: "#fff", borderWidth: 3, borderColor: "#fb923c", boxShadow: SHADOW, alignItems: "center", justifyContent: "center" }}>
                <T w={700} style={{ fontSize: 19 }}>{word}</T>
              </View>
            </Draggable>
          ))}
      </View>
    </DragArea>
  );
}

// ---------- Colour match ----------

function Pot({ color, width }: { color: ColorName; width: number }) {
  const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };
  return (
    <Svg viewBox="0 0 100 80" width={width} height={width * 0.8}>
      <Path d="M14 30h72l-6 42c-1 5-4 7-9 7H29c-5 0-8-2-9-7z" fill={COLORS[color]} {...line} />
      <Path d="M18 30c6-10 14-4 20-10s14 6 22 0 16 4 22 10" fill={COLORS[color]} {...line} />
      <Ellipse cx={50} cy={30} rx={36} ry={6} fill={SHADE[color]} {...line} />
      <Ellipse cx={32} cy={50} rx={5} ry={10} fill="#fff" opacity={0.35} />
    </Svg>
  );
}

/** The smiley colour disc from the quiet book, or a picture. */
function Thing({ id, size }: { id: string; size: number }) {
  if (!id.startsWith("disc-")) return <Pic id={id} size={size} />;
  const color = id.slice(5) as ColorName;
  const ink = color === "black" ? "#fff" : INK;
  return (
    <Svg viewBox="0 0 100 100" width={size} height={size}>
      <Circle cx={50} cy={50} r={42} fill={COLORS[color]} stroke={INK} strokeWidth={4} />
      <Circle cx={37} cy={42} r={5} fill={ink} />
      <Circle cx={63} cy={42} r={5} fill={ink} />
      <Path d="M32 60q18 16 36 0" fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" />
    </Svg>
  );
}

function ColourMatch({ seed, difficulty, onDone }: PlayProps) {
  // Odd seeds use the drawn pictures (8 colours). Even seeds use the quiet book things (10 colours).
  const puzzle = useMemo(() => colourPuzzle(seed, difficulty, seed % 2 === 0 ? COLOUR_THINGS : DRAWN_THINGS), [seed, difficulty]);
  const [placed, setPlaced] = useState<Record<number, ColorName>>({});
  const [shake, wobble] = useWobble<ColorName>();
  const mistakes = useRef(0);
  const done = useRef(false);
  const { w, h } = useRoom();
  const item = h < 470 ? 64 : clamp(72, w * 0.22, 100);
  const cols = Math.min(puzzle.colors.length, w < 440 ? 3 : 6);
  const zone = Math.floor((w - 10 * (cols - 1)) / cols);
  const perRow = Math.floor((w - 6) / (item + 10));
  const trayH = Math.ceil(puzzle.items.length / perRow) * (item + 10) + 10;

  const onDrop = (dragId: string, dropId: string) => {
    const idx = Number(dragId.slice(2));
    const color = dropId.slice(2) as ColorName;
    const it = puzzle.items[idx];
    if (!it || placed[idx]) return;
    if (it.color === color) {
      sounds.good();
      const next = { ...placed, [idx]: color };
      setPlaced(next);
      if (Object.keys(next).length === puzzle.items.length && !done.current) {
        done.current = true;
        setTimeout(() => onDone({ mistakes: mistakes.current }), 600);
      }
    } else {
      mistakes.current += 1;
      sounds.oops();
      notify("Try another colour.");
      wobble(color);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <View style={{ ...TRAY, ...CARD, gap: 10, width: w, minHeight: trayH, paddingVertical: 8, alignContent: "center" }}>
        {puzzle.items.map((it, i) =>
          placed[i] ? (
            <View key={i} style={{ width: item, height: item }} />
          ) : (
            <Draggable key={i} id={`i:${i}`}>
              <Thing id={it.id} size={item} />
            </Draggable>
          ),
        )}
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10, width: w }}>
        {puzzle.colors.map((c) => (
          <DropZone key={c} id={`c:${c}`}>
            <Shake on={shake === c}>
              <View accessibilityLabel={c} style={{ ...CARD, borderRadius: 20, width: zone, minHeight: 112, padding: 4, alignItems: "center" }}>
                <Pot color={c} width={64} />
                <T w={700} style={{ fontSize: 18, lineHeight: 22, textTransform: "capitalize", color: c === "white" ? "#71717a" : SHADE[c] }}>{c}</T>
                <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", minHeight: 32 }}>
                  {puzzle.items.map((it, i) => (placed[i] === c ? <Thing key={i} id={it.id} size={30} /> : null))}
                </View>
              </View>
            </Shake>
          </DropZone>
        ))}
      </View>
    </DragArea>
  );
}

// ---------- Dress up ----------

type Worn = Record<Slot, string | undefined>;
const bare = (): Worn => ({ head: undefined, eyes: undefined, body: undefined, legs: undefined, feet: undefined });
/** Where each piece sits on the child: [top, width] as parts of the box, from games/dress-up/style.css. */
const PLACE: Record<Slot, [number, number]> = { head: [0.09, 0.42], eyes: [0.22, 0.34], body: [0.46, 0.6], legs: [0.72, 0.44], feet: [0.92, 0.4] };

function DressUp({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => dressPuzzle(seed, difficulty), [seed, difficulty]);
  const [worn, setWorn] = useState<Worn[]>(() => puzzle.kids.map(bare));
  const [finished, setFinished] = useState(false);
  const { w, h } = useRoom();
  const slotOf = Object.fromEntries(CLOTHES.map((c) => [c.id, c.slot])) as Record<string, Slot>;
  const onKid = new Set(worn.flatMap((x) => Object.values(x).filter(Boolean) as string[]));
  const ready = worn.every((x) => Object.values(x).filter(Boolean).length >= MIN_WORN);
  const n = puzzle.clothes.length;
  const item = n > 9 ? 48 : n > 5 ? 52 : 56;
  const perRow = Math.floor((w + 6) / (item + 6));
  const trayH = Math.ceil(n / perRow) * (item + 8);
  const kidH = Math.floor(Math.min(400, h - trayH - 52 - 68, puzzle.kids.length > 1 ? w - 16 : 2 * w));
  const kidW = kidH / 2;

  const onDrop = (dragId: string, dropId: string) => {
    const id = dragId.slice(2);
    const k = Number(dropId.slice(2));
    sounds.pop();
    // Putting on a new hat takes the old hat off. It goes back to the tray.
    setWorn((all) => all.map((x, i) => (i === k ? { ...x, [slotOf[id]]: id } : x)));
  };

  const takeOff = (k: number, slot: Slot) => {
    sounds.pop();
    setWorn((all) => all.map((x, i) => (i === k ? { ...x, [slot]: undefined } : x)));
  };

  return (
    <DragArea onDrop={onDrop}>
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 16 }}>
        {puzzle.kids.map((kind, k) => (
          <DropZone key={k} id={`k:${k}`} style={{ width: kidW, height: kidH, backgroundColor: "#e0f2fe", borderRadius: 24, borderWidth: 4, borderStyle: "dashed", borderColor: "#93c5fd" }}>
            {/* The places are measured inside the border, like the web's CSS. */}
            <View style={{ position: "absolute", left: 4, top: 4, width: kidW - 16, height: kidH - 16 }}>{toNative(Kid({ kind }))}</View>
            {(Object.keys(worn[k]) as Slot[]).map((slot) => {
              const id = worn[k][slot];
              if (!id) return null;
              const size = PLACE[slot][1] * (kidW - 8);
              return (
                <Pressable key={slot} accessibilityLabel={`Take off the ${picLabel(id)}`} onPress={() => takeOff(k, slot)} style={{ position: "absolute", left: (kidW - 8) / 2 - size / 2, top: PLACE[slot][0] * (kidH - 8) - size / 2 }}>
                  <Pic id={id} size={size} />
                </Pressable>
              );
            })}
          </DropZone>
        ))}
      </View>
      {/* Always shown, so the tray never jumps. It wakes up when every child wears 3 things. */}
      <GoButton
        label="Done ✓"
        disabled={!ready || finished}
        onPress={() => {
          setFinished(true);
          sounds.good();
          notify(puzzle.kids.length > 1 ? "They look great!" : "Looking great!", true, 1400);
          setTimeout(() => onDone({ mistakes: 0 }), 1200);
        }}
      />
      <View style={{ ...TRAY, gap: 6, width: w, height: trayH, alignContent: "flex-start" }}>
        {puzzle.clothes.map((c) =>
          onKid.has(c.id) ? null : (
            <Draggable key={c.id} id={`c:${c.id}`}>
              <View accessibilityLabel={picLabel(c.id)} style={{ width: item, height: item, backgroundColor: "#fff", borderRadius: 14, boxShadow: SHADOW, alignItems: "center", justifyContent: "center" }}>
                <Pic id={c.id} size={item - 8} />
              </View>
            </Draggable>
          ),
        )}
      </View>
    </DragArea>
  );
}

// ---------- Letter puzzle ----------

function LetterPuzzle({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => letterRounds(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <LetterBoard key={round} r={puzzle.rounds[round]} pics={puzzle.pics} picOnPiece={puzzle.picOnPiece} miss={miss} onFinish={() => void next(1000)} />
    </>
  );
}

function LetterBoard({ r, pics, picOnPiece, miss, onFinish }: { r: LetterRound; pics: Record<string, string>; picOnPiece: boolean; miss: () => void; onFinish: () => void }) {
  const [joined, setJoined] = useState<Set<string>>(new Set());
  const [shake, wobble] = useWobble<string>();
  const finished = useRef(false);
  const { w } = useRoom();
  const cardW = Math.floor((Math.min(w, 520) - 16) / 2);
  const cardH = w < 348 ? 84 : 96;
  const font = w < 348 ? 38 : 46;
  const piece = Math.min(84, Math.floor((w - 12 * (r.letters.length - 1)) / r.letters.length));

  const onDrop = (dragId: string, dropId: string) => {
    const p = dragId.slice(2);
    const card = dropId.slice(2);
    if (joined.has(card)) return;
    if (p === card) {
      sounds.good();
      const n = new Set(joined).add(card);
      setJoined(n);
      if (n.size === r.letters.length && !finished.current) {
        finished.current = true;
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      wobble(card);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 14, width: 2 * cardW + 14 }}>
        {r.letters.map((l) => {
          const on = joined.has(l);
          const left = on ? "#22c55e" : "#fb923c";
          return (
            <Shake key={l} on={shake === l}>
              <View style={{ flexDirection: "row", width: cardW, height: cardH, borderRadius: 20, backgroundColor: "#fff", boxShadow: SHADOW }}>
                <View style={{ flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 2, backgroundColor: left, borderTopLeftRadius: 20, borderBottomLeftRadius: 20, zIndex: 1 }}>
                  <Glyph size={font - 4} color="#fff">{l}</Glyph>
                  <Pic id={pics[l]} size={34} />
                  {/* The puzzle tab that sticks out to the right. */}
                  <View style={{ position: "absolute", right: -11, top: cardH / 2 - 11, width: 22, height: 22, borderRadius: 11, backgroundColor: left }} />
                </View>
                <DropZone id={`c:${l}`} style={{ flex: 1 }}>
                  <View style={[{ flex: 1, alignItems: "center", justifyContent: "center", borderTopRightRadius: 20, borderBottomRightRadius: 20 }, on ? { backgroundColor: "#fde68a" } : { borderWidth: 3, borderStyle: "dashed", borderColor: "#fdba74" }]}>
                    {on ? (
                      <Pop>
                        <Glyph size={font}>{l.toLowerCase()}</Glyph>
                      </Pop>
                    ) : (
                      <View accessibilityLabel={`Empty half for big ${l}`} style={{ width: 30, height: 30 }} />
                    )}
                  </View>
                </DropZone>
              </View>
            </Shake>
          );
        })}
      </View>
      <View style={{ ...TRAY, gap: 12, marginTop: 12 }}>
        {r.pieceOrder.map((l) =>
          joined.has(l) ? (
            <View key={l} style={{ width: piece, height: piece }} />
          ) : (
            <Draggable key={l} id={`p:${l}`}>
              <View accessibilityLabel={`Small ${l.toLowerCase()}`} style={{ width: piece, height: piece, borderRadius: 18, backgroundColor: "#fde68a", boxShadow: "0 5px 0 #f59e0b", alignItems: "center", justifyContent: "center" }}>
                <Glyph size={picOnPiece ? 34 : font}>{l.toLowerCase()}</Glyph>
                {picOnPiece && <Pic id={pics[l]} size={28} />}
                {/* The socket where the tab fits. */}
                <View style={{ position: "absolute", left: -9, top: piece / 2 - 9, width: 18, height: 18, borderRadius: 9, backgroundColor: C.bg }} />
              </View>
            </Draggable>
          ),
        )}
      </View>
    </DragArea>
  );
}

// ---------- Missing numbers ----------

function MissingNumbers({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => numberTracks(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.tracks.length, onDone);
  return (
    <>
      {total > 1 && <RoundDots total={total} done={round} />}
      <TrackBoard key={round} track={puzzle.tracks[round]} seed={seed + round} onMiss={miss} onSolved={() => void next(900)} />
    </>
  );
}

function TrackBoard({ track, seed, onMiss, onSolved }: { track: Track; seed: number; onMiss: () => void; onSolved: () => void }) {
  const tiles = useMemo(() => makeRng(seed).shuffle(track.gaps), [track, seed]);
  const [placed, setPlaced] = useState<Set<number>>(new Set());
  const [selected, setSelected] = useState<number | null>(null);
  const [wrong, wobble] = useWobble<number>(500);
  const { w, h } = useRoom();
  const gapSet = new Set(track.gaps);
  // On phones a 10 wide grid is too small for fingers. Show 5 wide instead.
  const cols = w < 520 && track.cols === 10 ? 5 : track.cols;
  const rows = Math.ceil(track.count / cols);
  const tile = track.gaps.length > 6 ? 48 : track.gaps.length > 4 ? 56 : clamp(64, w * 0.18, 84);
  const perRow = Math.floor((w + 8) / (tile + 8));
  const trayH = Math.ceil(track.gaps.length / perRow) * (tile + 10);
  const cell = Math.floor(Math.min((Math.min(w, 488) - 20 - 6 * (cols - 1)) / cols, (h - trayH - 112) / rows - 6, 84));

  const tryPlace = (t: number, gap: number) => {
    setSelected(null);
    if (placed.has(gap)) return;
    if (t === gap) {
      const next = new Set(placed).add(gap);
      setPlaced(next);
      sounds.good();
      if (next.size === track.gaps.length) onSolved();
    } else {
      onMiss();
      sounds.oops();
      wobble(gap);
    }
  };

  const box = { width: cell, height: cell, borderRadius: 12, borderWidth: 3, alignItems: "center", justifyContent: "center" } as const;

  return (
    <DragArea onDrop={(drag, drop) => tryPlace(Number(drag.slice(5)), Number(drop.slice(4)))}>
      <View style={{ ...CARD, padding: 10, flexDirection: "row", flexWrap: "wrap", gap: 6, width: cols * cell + 6 * (cols - 1) + 21 }}>
        {Array.from({ length: track.count }, (_, i) => {
          const n = track.start + i;
          if (!gapSet.has(n) || placed.has(n)) {
            const filled = gapSet.has(n);
            const view = (
              <View style={{ ...box, backgroundColor: filled ? "#fef9c3" : "#d1fae5", borderColor: filled ? "#facc15" : "#6ee7b7" }}>
                <Glyph size={cell * 0.45}>{n}</Glyph>
              </View>
            );
            return filled ? <Pop key={n}>{view}</Pop> : <View key={n}>{view}</View>;
          }
          return (
            <DropZone key={n} id={`gap-${n}`}>
              <Shake on={wrong === n}>
                <Pressable accessibilityLabel={`Empty box after ${n - 1}`} onPress={() => selected !== null && tryPlace(selected, n)} style={{ ...box, borderStyle: "dashed", borderColor: selected !== null ? "#f59e0b" : "#a8a29e", backgroundColor: selected !== null ? "#fffbeb" : "#fff" }}>
                  <Glyph size={cell * 0.45} color="#d6d3d1">?</Glyph>
                </Pressable>
              </Shake>
            </DropZone>
          );
        })}
      </View>
      <T w={600} style={{ fontSize: 15, color: C.muted, textAlign: "center" }}>Drag a number to its box. Or tap a number, then tap a box.</T>
      <View style={{ ...TRAY, gap: 8, width: w, height: trayH, alignContent: "flex-start" }}>
        {tiles
          .filter((t) => !placed.has(t))
          .map((t) => (
            <Draggable key={t} id={`tile-${t}`}>
              <Pressable
                accessibilityLabel={String(t)}
                onPress={() => {
                  sounds.pop();
                  setSelected(selected === t ? null : t);
                }}
                style={{ width: tile, height: tile, borderRadius: 18, borderWidth: 4, borderColor: "#fb923c", backgroundColor: selected === t ? "#fb923c" : "#ffedd5", alignItems: "center", justifyContent: "center", boxShadow: SHADOW, transform: [{ scale: selected === t ? 1.08 : 1 }] }}
              >
                <Glyph size={tile * 0.45} color={selected === t ? "#fff" : INK}>{t}</Glyph>
              </Pressable>
            </Draggable>
          ))}
      </View>
    </DragArea>
  );
}

// ---------- Picture puzzle ----------

/** One piece: a window onto the big picture, `pp` wide and high. */
function Piece({ pic, i, cols, rows, pp }: { pic: string; i: number; cols: number; rows: number; pp: number }) {
  const c = i % cols;
  const r = Math.floor(i / cols);
  return (
    <View style={{ width: pp / cols, height: pp / rows, overflow: "hidden" }}>
      <View style={{ position: "absolute", left: (-pp * c) / cols, top: (-pp * r) / rows }}>
        <Pic id={pic} size={pp} />
      </View>
    </View>
  );
}

function PictureBoard({ r, seed, miss, onDone, h }: { r: PictureRound; seed: number; miss: () => void; onDone: () => void; h: number }) {
  const n = r.cols * r.rows;
  const order = useMemo(() => {
    const m = makeRng(seed).shuffle(Array.from({ length: n }, (_, i) => i));
    return m.every((x, i) => x === i) ? [...m.slice(1), m[0]] : m;
  }, [n, seed]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [shake, wobble] = useWobble<number>();
  const done = useRef(false);
  const { w } = useRoom();
  // The biggest picture that leaves room for the tray under it, in the height that is really there.
  let pp = Math.floor(Math.min(290, w - 8));
  for (; pp > 120; pp -= 3) {
    const trayRows = Math.ceil(n / Math.floor((w + 8) / (pp / r.cols + 8)));
    if (pp + trayRows * (pp / r.rows + 8) + 32 <= h) break;
  }

  const onDrop = (drag: string, drop: string) => {
    const piece = Number(drag.slice(2));
    const slot = Number(drop.slice(2));
    if (placed.includes(piece)) return;
    if (piece === slot) {
      sounds.good();
      const p = [...placed, piece];
      setPlaced(p);
      if (p.length === n && !done.current) {
        done.current = true;
        onDone();
      }
    } else {
      miss();
      sounds.oops();
      wobble(slot);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <View accessibilityLabel={`Puzzle of a ${picLabel(r.pic)}`} style={{ width: pp + 8, height: pp + 8, borderWidth: 4, borderColor: "#a16207", borderRadius: 10, backgroundColor: "#fff" }}>
        {r.ghost && (
          <View style={{ position: "absolute", left: 0, top: 0, opacity: 0.22 }}>
            <Pic id={r.pic} size={pp} />
          </View>
        )}
        <View style={{ flexDirection: "row", flexWrap: "wrap", width: pp + 0.5 }}>
          {Array.from({ length: n }, (_, i) => (
            <DropZone key={i} id={`s:${i}`} style={{ width: pp / r.cols, height: pp / r.rows }}>
              <Shake on={shake === i}>
                <View style={{ width: pp / r.cols, height: pp / r.rows }}>
                  {placed.includes(i) && <Piece pic={r.pic} i={i} cols={r.cols} rows={r.rows} pp={pp} />}
                  <View style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0, borderWidth: 0.5, borderStyle: "dashed", borderColor: "#d6cfc2" }} />
                </View>
              </Shake>
            </DropZone>
          ))}
        </View>
      </View>
      <View style={{ ...TRAY, gap: 8, width: w, marginTop: 12 }}>
        {order.map((i) =>
          placed.includes(i) ? (
            <View key={i} style={{ width: pp / r.cols, height: pp / r.rows }} />
          ) : (
            <Draggable key={i} id={`p:${i}`}>
              <View style={{ backgroundColor: "#fff", borderRadius: 6, boxShadow: `0 0 0 2px #e4e5f0, ${SHADOW}` }}>
                <Piece pic={r.pic} i={i} cols={r.cols} rows={r.rows} pp={pp} />
              </View>
            </Draggable>
          ),
        )}
      </View>
    </DragArea>
  );
}

function PicturePuzzle({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => picturePuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const [h, setH] = useState(0);
  return (
    <>
      <RoundDots total={total} done={round} />
      <View style={{ flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center" }} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      {h > 0 && <PictureBoard
        h={h}
        key={round}
        r={rounds[round]}
        seed={seed + round}
        miss={miss}
        onDone={() => {
          notify(`${aThing(picLabel(rounds[round].pic), true)}! Puzzle done!`, true, 1300);
          void next(1500);
        }}
      />}
      </View>
    </>
  );
}

// ---------- Shape builder ----------

/** One shape, drawn to fill a w by h box. */
function Block({ p, w, h, ghost }: { p: Part; w: number; h: number; ghost?: boolean }) {
  const common = { fill: ghost ? "none" : p.color, stroke: ghost ? "#a8a29e" : "#3b2f4a", strokeWidth: 3, strokeDasharray: ghost ? "6 5" : undefined, strokeLinejoin: "round" as const };
  return (
    <Svg width={w} height={h}>
      {(p.shape === "circle" || p.shape === "oval") && <Ellipse cx={w / 2} cy={h / 2} rx={w * (p.shape === "circle" ? 0.47 : 0.48)} ry={h * 0.47} {...common} />}
      {(p.shape === "square" || p.shape === "rect") && <Rect x={w * 0.03} y={h * 0.03} width={w * 0.94} height={h * 0.94} rx={Math.min(w, h) * 0.04} {...common} />}
      {p.shape === "triangle" && <Polygon points={`${w * 0.5},${h * 0.03} ${w * 0.97},${h * 0.97} ${w * 0.03},${h * 0.97}`} {...common} />}
    </Svg>
  );
}

/** Parts with the same shape and size can swap places (like two wheels). */
const keyOf = (p: Part) => `${p.shape}-${p.w}-${p.h}`;

type Box = { x: number; y: number; w: number; h: number };
type ViewRef = ComponentRef<typeof View>;
const measure = (v: ViewRef) => new Promise<Box>((ok) => v.measureInWindow((x, y, w, h) => ok({ x, y, w, h })));

/** A piece to drag. Unlike dnd.tsx it reports where its own middle landed, not where the finger is. */
function Loose({ children, onDrop }: { children: ReactNode; onDrop: (x: number, y: number) => void }) {
  const [home, setHome] = useState<ViewRef | null>(null);
  const [up, setUp] = useState(false);
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const pan = usePanGesture({
    runOnJS: true,
    minDistance: 4,
    onActivate: () => setUp(true),
    onUpdate: (e) => {
      x.set(e.translationX);
      y.set(e.translationY);
    },
    onDeactivate: (e) => {
      if (home) void measure(home).then((b) => onDrop(b.x + b.w / 2 + e.translationX, b.y + b.h / 2 + e.translationY));
    },
    onFinalize: () => {
      setUp(false);
      x.set(withSpring(0));
      y.set(withSpring(0));
    },
  });
  const moving = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }, { translateY: y.get() }] }));
  return (
    <View ref={setHome} collapsable={false} style={{ zIndex: up ? 50 : 0 }}>
      <GestureDetector gesture={pan}>
        <Animated.View style={moving}>{children}</Animated.View>
      </GestureDetector>
    </View>
  );
}

function Builder({ model, ghostColours, seed, miss, onDone }: { model: (typeof MODELS)[number]; ghostColours: boolean; seed: number; miss: () => void; onDone: () => void }) {
  const tray = useMemo(() => makeRng(seed).shuffle(model.parts.map((_, i) => i)), [model, seed]);
  const [slots, setSlots] = useState<Record<number, number>>({});
  const [shake, wobble] = useWobble<number>();
  const done = useRef(false);
  const [slotViews] = useState(() => new Map<number, ViewRef>());
  const { w, h } = useRoom();
  const used = new Set(Object.values(slots));
  const box = model.parts.length > 5 ? Math.floor(Math.min(84, (w - 30) / 4)) : Math.floor(Math.min(92, (w - 20) / 3));
  const perRow = Math.floor((w + 10) / (box + 10));
  const trayH = Math.ceil(model.parts.length / perRow) * (box + 10);
  const side = Math.floor(Math.min(300, w, h - trayH - 40));

  // The board is one drop area. The shape goes to the smallest empty outline under its middle.
  const onDrop = async (part: number, cx: number, cy: number) => {
    if (used.has(part)) return;
    const empty = [...slotViews].filter(([i]) => slots[i] === undefined);
    const boxes = await Promise.all(empty.map(([, v]) => measure(v)));
    let slot = -1;
    let best = Infinity;
    boxes.forEach((b, j) => {
      if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h && b.w * b.h < best) {
        best = b.w * b.h;
        slot = empty[j][0];
      }
    });
    if (slot < 0) return;
    if (keyOf(model.parts[part]) === keyOf(model.parts[slot])) {
      sounds.good();
      const s = { ...slots, [slot]: part };
      setSlots(s);
      if (Object.keys(s).length === model.parts.length && !done.current) {
        done.current = true;
        onDone();
      }
    } else {
      miss();
      sounds.oops();
      notify("That shape does not fit there. Look at the outline.", false, 1400);
      wobble(slot);
    }
  };

  return (
    <>
      <View style={{ ...CARD, borderRadius: 22, width: side, height: side }}>
        {model.parts.map((p, i) => {
          const pw = (p.w / 100) * side;
          const ph = (p.h / 100) * side;
          const filled = slots[i] !== undefined;
          return (
            <Shake key={i} on={shake === i} style={{ position: "absolute", left: (p.x / 100) * side, top: (p.y / 100) * side }}>
              <View
                collapsable={false}
                ref={(v) => {
                  if (v) slotViews.set(i, v);
                  return () => void slotViews.delete(i);
                }}
                style={{ width: pw, height: ph, borderRadius: 6, backgroundColor: ghostColours && !filled ? `${p.color}33` : undefined }}
              >
                <Block p={filled ? model.parts[slots[i]] : p} w={pw} h={ph} ghost={!filled} />
              </View>
            </Shake>
          );
        })}
      </View>
      <View style={{ ...TRAY, alignItems: "center", gap: 10, width: w, height: trayH, alignContent: "flex-start" }}>
        {tray.map((i) => {
          if (used.has(i)) return null;
          const p = model.parts[i];
          return (
            <Loose key={i} onDrop={(x, y) => void onDrop(i, x, y)}>
              <View accessibilityLabel={p.shape} style={{ width: box, height: box, backgroundColor: "#fff", borderRadius: 14, boxShadow: SHADOW, alignItems: "center", justifyContent: "center" }}>
                <Block p={p} w={Math.min(0.92, p.w * 0.016) * box} h={Math.min(0.92, p.h * 0.016) * box} />
              </View>
            </Loose>
          );
        })}
      </View>
    </>
  );
}

function ShapeBuilder({ seed, difficulty, onDone }: PlayProps) {
  const models = useMemo(() => makeRng(seed).sample(MODELS.filter((m) => m.from <= difficulty), 3), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(models.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Builder
        key={round}
        model={models[round]}
        ghostColours={difficulty <= 7}
        seed={seed + round}
        miss={miss}
        onDone={() => {
          notify(`You built a ${models[round].name}!`, true, 1300);
          void next(1500);
        }}
      />
    </>
  );
}

// ---------- Shape match ----------

const byId = Object.fromEntries(SHAPES.map((s) => [s.id, s])) as Record<string, Shape>;

/** A shape with a smiley face, like the stickers in the book. */
function Smiley({ s, size }: { s: Shape; size: number }) {
  const [x, y] = s.face;
  return (
    <Svg viewBox="0 0 100 100" width={size} height={size}>
      <Path d={s.d} fill={s.color} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <Circle cx={x - 9} cy={y - 4} r={3.5} fill={INK} />
      <Circle cx={x + 9} cy={y - 4} r={3.5} fill={INK} />
      <Path d={`M${x - 8} ${y + 5}q8 7 16 0`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </Svg>
  );
}

function ShapeMatch({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => shapePuzzle(seed, difficulty), [seed, difficulty]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [shake, wobble] = useWobble<string>();
  const mistakes = useRef(0);
  const done = useRef(false);
  const { w, h } = useRoom();
  const n = puzzle.shapes.length;
  const gap = 20;
  const size = Math.floor(Math.min(96, (h - 20) / n - gap));
  const cell = { width: Math.min(140, Math.floor(w * 0.36)), height: size, borderRadius: 18, alignItems: "center", justifyContent: "center" } as const;
  const inner = size - 12;

  const onDrop = (dragId: string, dropId: string) => {
    const id = dragId.slice(2);
    const target = dropId.slice(2);
    if (matched.has(id)) return;
    if (id === target) {
      sounds.good();
      const next = new Set(matched).add(id);
      setMatched(next);
      if (next.size === n && !done.current) {
        done.current = true;
        notify("Every shape found its home!", true, 1400);
        setTimeout(() => onDone({ mistakes: mistakes.current }), 900);
      }
    } else {
      mistakes.current += 1;
      sounds.oops();
      notify(`That is ${aThing(byId[id].name)}. Find the ${byId[id].name} outline.`, false, 1800);
      wobble(target);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <View style={{ flexDirection: "row", gap: clamp(24, w * 0.11, 120), justifyContent: "center", paddingBottom: 14 }}>
        <View style={{ gap, zIndex: 10 }}>
          {puzzle.shapes.map((id) =>
            matched.has(id) ? (
              <View key={id} style={cell} />
            ) : (
              <Draggable key={id} id={`i:${id}`}>
                <View accessibilityLabel={byId[id].name} style={{ ...cell, backgroundColor: "#fff", boxShadow: SHADOW }}>
                  <Smiley s={byId[id]} size={inner} />
                </View>
              </Draggable>
            ),
          )}
        </View>
        <View style={{ gap }}>
          {puzzle.outlines.map((id) => (
            <DropZone key={id} id={`s:${id}`}>
              <Shake on={shake === id}>
                <View style={{ ...cell, backgroundColor: "#fff", borderWidth: 3, borderStyle: "dashed", borderColor: "#e2e3ee" }}>
                  {matched.has(id) ? (
                    <Smiley s={byId[id]} size={inner} />
                  ) : (
                    <Svg viewBox="0 0 100 100" width={inner} height={inner}>
                      <Path d={byId[id].d} fill="#fff" stroke="#a8a29e" strokeWidth={3.5} strokeDasharray="7 5" strokeLinejoin="round" transform={`rotate(${puzzle.tilt[id]} 50 50)`} />
                    </Svg>
                  )}
                </View>
                <T w={700} style={{ position: "absolute", left: -20, right: -20, bottom: -18, textAlign: "center", fontSize: 13, color: "#3f3f46" }}>{byId[id].name}</T>
              </Shake>
            </DropZone>
          ))}
        </View>
      </View>
    </DragArea>
  );
}

// ---------- Word families ----------

function WordFamilies({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => familyRounds(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Houses key={round} r={puzzle.rounds[round]} miss={miss} onFinish={() => void next(1200)} />
    </>
  );
}

/** A word with its family ending in colour. */
function Word({ id, ending, size }: { id: string; ending: string; size: number }) {
  const word = picLabel(id);
  return (
    <T w={700} style={{ fontSize: size, lineHeight: size * 1.2 }}>
      {word.slice(0, word.length - ending.length)}
      <T w={700} style={{ fontSize: size, color: "#ea580c" }}>{ending}</T>
    </T>
  );
}

function Houses({ r, miss, onFinish }: { r: FamilyRound; miss: () => void; onFinish: () => void }) {
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [shake, wobble] = useWobble<string>();
  const finished = useRef(false);
  const { w, h } = useRoom();
  const n = r.endings.length;
  const house = Math.floor((Math.min(w, n === 3 ? 620 : 520) - 12 * (n - 1)) / n);
  const roof = 56;
  const room = clamp(108, h - 280, 132);
  const perRow = n === 3 ? 3 : 4;
  const card = Math.min(84, Math.floor((w - 10 * (perRow - 1)) / perRow));
  const trayH = Math.ceil(r.pics.length / Math.floor((w + 10) / (card + 10))) * 94;

  const onDrop = (dragId: string, dropId: string) => {
    const id = dragId.slice(2);
    const target = dropId.slice(2);
    const pic = r.pics.find((p) => p.id === id);
    if (!pic || placed[id]) return;
    if (pic.ending === target) {
      sounds.good();
      const next = { ...placed, [id]: target };
      setPlaced(next);
      if (Object.keys(next).length === r.pics.length && !finished.current) {
        finished.current = true;
        notify("Every word is in its family house!", true, 1400);
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      notify(`${picLabel(id)} does not end with “${target}”.`, false, 1600);
      wobble(target);
    }
  };

  return (
    <DragArea onDrop={onDrop}>
      <View style={{ flexDirection: "row", gap: 12, justifyContent: "center" }}>
        {r.endings.map((e) => (
          <DropZone key={e} id={`h:${e}`}>
            <Shake on={shake === e}>
              <View style={{ width: house, height: roof, alignItems: "center", justifyContent: "flex-end" }}>
                <Svg width={house} height={roof} style={{ position: "absolute" }}>
                  <Polygon points={`${house / 2},0 ${house},${roof} 0,${roof}`} fill="#ef4444" />
                </Svg>
                <T w={700} style={{ fontSize: 24, color: "#fff", paddingBottom: 2 }}>{`_${e}`}</T>
              </View>
              <View style={{ width: house, height: room, backgroundColor: "#eef2ff", borderWidth: 4, borderTopWidth: 0, borderColor: "#d97706", borderBottomLeftRadius: 14, borderBottomRightRadius: 14, flexDirection: "row", flexWrap: "wrap", alignContent: "flex-start", justifyContent: "center", gap: 4, padding: 4 }}>
                {r.pics
                  .filter((p) => placed[p.id] === e)
                  .map((p) => (
                    <View key={p.id} style={{ alignItems: "center" }}>
                      <Pic id={p.id} size={32} />
                      <Word id={p.id} ending={p.ending} size={15} />
                    </View>
                  ))}
              </View>
            </Shake>
          </DropZone>
        ))}
      </View>
      <View style={{ ...TRAY, gap: 10, width: w, height: trayH, marginTop: 4, alignContent: "flex-start" }}>
        {r.pics.map((p) =>
          placed[p.id] ? (
            <View key={p.id} style={{ width: card, height: 84 }} />
          ) : (
            <Draggable key={p.id} id={`p:${p.id}`}>
              <View accessibilityLabel={picLabel(p.id)} style={{ width: card, height: 84, backgroundColor: "#fff", borderRadius: 16, boxShadow: SHADOW, alignItems: "center", justifyContent: "center" }}>
                <Pic id={p.id} size={46} />
                <Word id={p.id} ending={p.ending} size={20} />
              </View>
            </Draggable>
          ),
        )}
      </View>
    </DragArea>
  );
}

export const PLAYS: Record<string, ComponentType<PlayProps>> = {
  "abc-gaps": AbcGaps,
  "big-small": BigSmall,
  "body-parts": BodyParts,
  "colour-match": ColourMatch,
  "dress-up": DressUp,
  "letter-puzzle": LetterPuzzle,
  "missing-numbers": MissingNumbers,
  "picture-puzzle": PicturePuzzle,
  "shape-builder": ShapeBuilder,
  "shape-match": ShapeMatch,
  "word-families": WordFamilies,
  "colour-by-number": ColourByNumber,
  "colour-letter": ColourLetter,
  "domino-dots": DominoDots,
};
