/** Word, puzzle and letter activities of pack E: the native twins of the web's games/<id>/Play.tsx. */
import { aThing } from "@learn/shared/words";
import { useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Platform, Pressable, View } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, { ZoomIn, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";
import Svg, { Circle, Defs, Line, LinearGradient, Path, Rect, Stop, Text as SvgText } from "react-native-svg";
import { T } from "@/components/ui";
import { font } from "@/theme";
import { LETTER_WORDS } from "@learn/data/alphabet";
import { SIGHT_WORD_PICS } from "@learn/data/sight-words";
import { generate as cardLetters } from "@learn/games/abc-cards/generator";
import { generate as spyPuzzle, type SpyRound } from "@learn/games/i-spy/generator";
import { generate as huntPuzzle, type HuntRound } from "@learn/games/letter-hunt/generator";
import { generate as stylesPuzzle, type LetterStyle, type StylesRound } from "@learn/games/letter-styles/generator";
import { generate as numberHunt } from "@learn/games/number-hunt/generator";
import { cellsOf, generate as crossword, type Entry } from "@learn/games/picture-crossword/generator";
import { generate as sudoku, type SudokuRound } from "@learn/games/picture-sudoku/generator";
import { generate as startsPuzzle, type StartsRound } from "@learn/games/starts-with/generator";
import type { PlayProps } from "@learn/games/types";
import { generate as vowelHunt } from "@learn/games/vowel-hunt/generator";
import { generate as bingo } from "@learn/games/word-bingo/generator";
import { generate as pairsPuzzle, type PairCard } from "@learn/games/word-pairs/generator";
import { Shake } from "../anim";
import LISTS from "../generated/lists.json";
import { notify } from "../notify";
import { useRoom } from "../parts/pack-e-room";
import { useRounds } from "../rounds";
import { sounds } from "../sounds";
import { C, Pic, PICS, RoundDots } from "../ui";

const shadow = "0 4px 0 rgba(58,46,87,0.14)";
const picLabel = (id: string) => PICS[id]?.label ?? id;

/** A small jump when something turns right. */
function Pop({ on, to = 1.12, children }: { on: boolean; to?: number; children: ReactNode }) {
  const s = useSharedValue(1);
  useEffect(() => {
    if (on) s.set(withSequence(withTiming(to, { duration: 180 }), withTiming(1, { duration: 220 })));
  }, [on, to, s]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: s.get() }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

/** Rows of equal tiles. */
function Grid({ cols, size, gap, children }: { cols: number; size: number; gap: number; children: ReactNode }) {
  return <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap, width: Math.floor(size) * cols + gap * (cols - 1) }}>{children}</View>;
}

/** The pill that says what to look for, and how many are found. */
function Ask({ text, color, edge, fill, count, underline }: { text: string; color: string; edge: string; fill: string; count: string; underline?: boolean }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 16, borderRadius: 999, borderWidth: 3, borderColor: edge, backgroundColor: fill, paddingHorizontal: 22, height: 62 }}>
      <T w={700} style={{ fontSize: 40, lineHeight: 50, color, textDecorationLine: underline ? "underline" : "none" }}>{text}</T>
      <T w={700} style={{ fontSize: 20, color: C.muted }}>{count}</T>
    </View>
  );
}

/* ---------- Word Bingo ---------- */

/** Each player has an animal picture. */
const FACES = ["dog", "cat", "rabbit", "bear"];

function WordBingo({ seed, difficulty, onDone }: PlayProps) {
  const [players, setPlayers] = useState<number | null>(null);
  const room = useRoom("word-bingo");
  if (players !== null) return <Bingo seed={seed} difficulty={difficulty} players={players} onDone={onDone} />;
  const tile = Math.floor(Math.min(160, (room.w - 14) / 2, (room.h - 70) / 2));
  return (
    <>
      <T w={700} style={{ fontSize: 26, color: C.ink }}>How many players?</T>
      <Grid cols={2} size={tile} gap={14}>
        {[1, 2, 3, 4].map((n) => (
          <Pressable
            key={n}
            accessibilityLabel={`${n} ${n === 1 ? "player" : "players"}`}
            onPress={() => {
              sounds.good();
              setPlayers(n);
              notify("Tap “Call a word”. Find it on your card!", "info", 3000);
            }}
            style={{ width: tile, height: tile, borderRadius: 24, borderWidth: 4, borderColor: C.line, backgroundColor: C.card, alignItems: "center", justifyContent: "center", gap: 4, boxShadow: shadow }}
          >
            <T w={700} style={{ fontSize: 48, lineHeight: 54, color: C.ink }}>{n}</T>
            <View style={{ flexDirection: "row" }}>
              {FACES.slice(0, n).map((id) => (
                <Pic key={id} id={id} size={28} />
              ))}
            </View>
          </Pressable>
        ))}
      </Grid>
    </>
  );
}

function Bingo({ seed, difficulty, players, onDone }: PlayProps & { players: number }) {
  const game = useMemo(() => bingo(seed, difficulty, players), [seed, difficulty, players]);
  const [called, setCalled] = useState(0);
  const [marked, setMarked] = useState<Set<string>[]>(() => game.cards.map(() => new Set()));
  const [shake, setShake] = useState<string | null>(null);
  const [winner, setWinner] = useState<number | null>(null);
  const wrong = useRef(0);
  const done = useRef(onDone);
  const calledWords = new Set(game.calls.slice(0, called));
  const current = called > 0 ? game.calls[called - 1] : null;
  const room = useRoom("word-bingo");

  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    if (winner === null) return;
    const t = setTimeout(() => done.current({ mistakes: Math.floor(wrong.current / 2) }), 2600);
    return () => clearTimeout(t);
  }, [winner]);

  const call = () => {
    if (called >= game.calls.length || winner !== null) return;
    sounds.pop();
    setCalled(called + 1);
  };

  const tap = (p: number, word: string) => {
    if (winner !== null || marked[p].has(word)) return;
    if (!calledWords.has(word)) {
      wrong.current += 1;
      sounds.oops();
      notify(`“${word}” is not called yet.`);
      setShake(`${p}:${word}`);
      setTimeout(() => setShake(null), 450);
      return;
    }
    sounds.good();
    const next = marked.map((m, i) => (i === p ? new Set(m).add(word) : m));
    setMarked(next);
    if (next[p].size === game.cards[p].length) {
      setWinner(p);
      sounds.win();
      notify(players === 1 ? "Bingo! Your card is full!" : `Bingo! Player ${p + 1} wins!`, true, 2600);
    }
  };

  const cols = players === 1 ? 1 : 2;
  const rows = players <= 2 ? 1 : 2;
  // A cell is 1.2 wide for 1 tall. Fit the cards in both directions.
  const byHeight = ((room.h - 84 - (rows - 1) * 8) / rows - 14 - (players > 1 ? 24 : 0) - 8) / 3;
  const cardW = Math.floor(Math.min(players === 1 ? 420 : 360, (Math.min(room.w, 732) - 8 * (cols - 1)) / cols, byHeight * 1.2 * 3 + 22));
  const cellW = Math.floor((cardW - 14 - 8) / 3);
  const cellH = Math.floor(Math.min(cellW / 1.1, Math.max(32, byHeight)));
  const stop = called >= game.calls.length || winner !== null;

  return (
    <>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Animated.View key={current ?? "none"} entering={ZoomIn} accessibilityLabel={current ? `Called: ${current}` : "No word yet"} style={{ minWidth: 128, height: 62, borderRadius: 20, borderWidth: 4, borderColor: "#14b8a6", backgroundColor: C.card, paddingHorizontal: 14, alignItems: "center", justifyContent: "center" }}>
          <T w={700} style={{ fontSize: 34, lineHeight: 42, color: C.ink }}>{current ?? "?"}</T>
        </Animated.View>
        <Pressable accessibilityLabel="Call a word" onPress={call} disabled={stop} style={{ minHeight: 56, paddingHorizontal: 18, borderRadius: 999, justifyContent: "center", backgroundColor: "#16a34a", boxShadow: shadow, opacity: stop ? 0.45 : 1 }}>
          <T w={700} style={{ fontSize: 19, color: "#fff" }}>{called === 0 ? "Call a word" : "Call next"}</T>
        </Pressable>
        <T w={700} style={{ fontSize: 15, color: C.muted }}>{`${called} / ${game.calls.length}`}</T>
      </View>
      <Grid cols={cols} size={cardW} gap={8}>
        {game.cards.map((card, p) => (
          <View key={p} style={{ width: cardW, borderRadius: 18, borderWidth: 3, borderColor: winner === p ? C.go : "transparent", backgroundColor: winner === p ? "#f0fdf4" : C.card, padding: 4, boxShadow: shadow }}>
            {players > 1 && (
              <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 4, height: 24 }}>
                <Pic id={FACES[p]} size={22} />
                <T w={700} style={{ fontSize: 14, color: C.ink }}>{`Player ${p + 1}`}</T>
              </View>
            )}
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
              {card.map((w) => {
                const on = marked[p].has(w);
                return (
                  <Shake key={w} on={shake === `${p}:${w}`}>
                    <Pop on={on}>
                      <Pressable accessibilityLabel={`${w}${on ? ", marked" : ""}`} onPress={() => tap(p, w)} style={{ width: cellW, height: cellH, borderRadius: 10, borderWidth: 2, borderColor: on ? "#ca8a04" : C.line, backgroundColor: on ? "#fde047" : C.card, alignItems: "center", justifyContent: "center", paddingHorizontal: 1 }}>
                        <T w={700} numberOfLines={1} adjustsFontSizeToFit style={{ fontSize: Math.min(30, cellW * 0.3), color: C.ink }}>{w}</T>
                      </Pressable>
                    </Pop>
                  </Shake>
                );
              })}
            </View>
          </View>
        ))}
      </Grid>
    </>
  );
}

/* ---------- Word Pairs ---------- */

/** One face shows at a time. It grows from thin to full width, so it looks like a flip. */
function Flip({ children }: { children: ReactNode }) {
  const s = useSharedValue(0);
  useEffect(() => {
    s.set(withTiming(1, { duration: 180 }));
  }, [s]);
  const style = useAnimatedStyle(() => ({ transform: [{ scaleX: s.get() }] }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

function CardFace({ card, open, matched, shaking, w, h }: { card: PairCard; open: boolean; matched: boolean; shaking: boolean; w: number; h: number }) {
  const base = { width: w, height: h, borderRadius: 16, overflow: "hidden" as const, alignItems: "center" as const, justifyContent: "center" as const, boxShadow: shadow };
  if (!open)
    return (
      <View style={[base, { backgroundColor: "#14b8a6" }]}>
        <Svg width={w} height={h} style={{ position: "absolute" }}>
          {Array.from({ length: Math.ceil((w + h) / 28) }, (_, i) => (
            <Line key={i} x1={i * 28 + 14} y1={-5} x2={i * 28 + 9 - h} y2={h} stroke="#2dd4bf" strokeWidth="10" />
          ))}
        </Svg>
        <Pic id="star" size={w * 0.6} />
      </View>
    );
  return (
    <View style={[base, { backgroundColor: matched ? "#dcfce7" : shaking ? "#fff7ed" : C.card, borderWidth: 4, borderColor: matched ? C.go : shaking ? "#fdba74" : C.line }]}>
      {card.face === "word" ? (
        <T w={700} numberOfLines={1} adjustsFontSizeToFit style={{ fontSize: Math.min(34, w * 0.3), color: C.ink, paddingHorizontal: 3 }}>{card.word}</T>
      ) : (
        <Pic id={card.face === "same" ? card.word : SIGHT_WORD_PICS[card.word]} size={w * 0.7} />
      )}
    </View>
  );
}

function WordPairs({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => pairsPuzzle(seed, difficulty), [seed, difficulty]);
  const [up, setUp] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [shake, setShake] = useState<number[]>([]);
  const misses = useRef(0);
  const busy = useRef(false);
  const done = useRef(false);
  const room = useRoom("word-pairs");

  const flip = (id: number) => {
    if (busy.current || done.current || up.includes(id)) return;
    const card = puzzle.cards[id];
    if (matched.has(card.word)) return;
    sounds.pop();
    const now = [...up, id];
    setUp(now);
    if (now.length < 2) return;
    const [a, b] = now.map((i) => puzzle.cards[i]);
    busy.current = true;
    if (a.word === b.word) {
      setTimeout(() => {
        sounds.good();
        const m = new Set(matched).add(a.word);
        setMatched(m);
        setUp([]);
        busy.current = false;
        if (m.size === puzzle.pairs) {
          done.current = true;
          notify("You found all the pairs!", true, 1500);
          // Some misses are normal in a memory game. Only misses past one per pair count.
          setTimeout(() => onDone({ mistakes: Math.floor(Math.max(0, misses.current - puzzle.pairs) / 2) }), 1200);
        }
      }, 350);
    } else {
      misses.current += 1;
      setTimeout(() => {
        sounds.oops();
        setShake(now);
      }, 500);
      setTimeout(() => {
        setShake([]);
        setUp([]);
        busy.current = false;
      }, 1100);
    }
  };

  const rows = Math.ceil(puzzle.cards.length / puzzle.cols);
  const w = Math.floor(Math.min((Math.min(room.w, 600) - 10 * (puzzle.cols - 1)) / puzzle.cols, ((room.h - 10 * (rows - 1) - 8) / rows) * 0.75, 170));
  return (
    <Grid cols={puzzle.cols} size={w} gap={10}>
      {puzzle.cards.map((c) => {
        const got = matched.has(c.word);
        const open = up.includes(c.id) || got;
        return (
          <Shake key={c.id} on={shake.includes(c.id)}>
            <Pressable accessibilityLabel={open ? (c.face === "word" ? c.word : `Picture of ${c.face === "same" ? picLabel(c.word) : c.word}`) : "Card, face down"} onPress={() => flip(c.id)}>
              <Flip key={open ? "front" : "back"}>
                <CardFace card={c} open={open} matched={got} shaking={shake.includes(c.id)} w={w} h={Math.floor(w / 0.75)} />
              </Flip>
            </Pressable>
          </Shake>
        );
      })}
    </Grid>
  );
}

/* ---------- Picture Crossword ---------- */

const key = (r: number, c: number) => `${r},${c}`;

/** The web's pictureWords(): the drawn pictures' words, which are the front of the shared list. */
const pictureWords = () => LISTS.moreWords.filter((w) => PICS[w.itemId]?.category);

function PictureCrossword({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => crossword(seed, difficulty, pictureWords()), [seed, difficulty]);
  const { entries } = puzzle;

  // The answer letter for every cell, and the clue number shown in it.
  const { answer, numAt } = useMemo(() => {
    const answer = new Map<string, string>();
    const numAt = new Map<string, number>();
    for (const e of entries) {
      cellsOf(e).forEach(([r, c], i) => answer.set(key(r, c), e.word[i]));
      numAt.set(key(e.row, e.col), e.num);
    }
    return { answer, numAt };
  }, [entries]);

  const [filled, setFilled] = useState<Set<string>>(new Set());
  const [active, setActive] = useState(0);
  const [cursor, setCursor] = useState<string>(key(entries[0].row, entries[0].col));
  const [badKey, setBadKey] = useState<string | null>(null);
  const mistakes = useRef(0);
  const finished = useRef(false);
  const room = useRoom("picture-crossword");

  const cellKeys = (e: Entry) => cellsOf(e).map(([r, c]) => key(r, c));
  const isDone = (e: Entry, f: Set<string>) => cellKeys(e).every((k) => f.has(k));
  const firstEmpty = (e: Entry, f: Set<string>) => cellKeys(e).find((k) => !f.has(k)) ?? cellKeys(e)[0];

  const choose = (i: number) => {
    sounds.pop();
    setActive(i);
    setCursor(firstEmpty(entries[i], filled));
  };

  const tapCell = (k: string) => {
    const mine = entries.map((e, i) => (cellKeys(e).includes(k) ? i : -1)).filter((i) => i >= 0);
    if (mine.length === 0) return;
    sounds.pop();
    let next = mine.includes(active) ? active : mine[0];
    // Tapping the same cell again switches between across and down.
    if (k === cursor && mine.length > 1) next = mine.find((i) => i !== active) ?? next;
    setActive(next);
    setCursor(k);
  };

  const press = (letter: string) => {
    if (finished.current) return;
    if (filled.has(cursor)) {
      setCursor(firstEmpty(entries[active], filled));
      return;
    }
    if (answer.get(cursor) !== letter) {
      mistakes.current += 1;
      sounds.oops();
      setBadKey(letter);
      setTimeout(() => setBadKey(null), 450);
      return;
    }
    sounds.pop();
    const f = new Set(filled);
    f.add(cursor);
    setFilled(f);

    const e = entries[active];
    if (isDone(e, f)) sounds.good();
    if (entries.every((x) => isDone(x, f))) {
      finished.current = true;
      setTimeout(() => onDone({ mistakes: mistakes.current }), 900);
      return;
    }
    if (!isDone(e, f)) {
      setCursor(firstEmpty(e, f));
      return;
    }
    // This word is done. Go to the next word that is not done.
    const order = entries.map((_, i) => (active + 1 + i) % entries.length);
    const nextI = order.find((i) => !isDone(entries[i], f));
    if (nextI !== undefined) {
      setActive(nextI);
      setCursor(firstEmpty(entries[nextI], f));
    }
  };

  const activeCells = new Set(cellKeys(entries[active]));
  const width = Math.min(room.w, 640);
  const clueW = Math.floor(Math.min(72, (width - 4 * (entries.length - 1)) / entries.length));
  const roomy = room.h > 540 && width > 340;
  const perRow = Math.min(puzzle.keys.length, Math.floor((width + 5) / (roomy ? 49 : 40)));
  const keyW = Math.floor(Math.min(56, (width - 5 * (perRow - 1)) / perRow));
  const keyH = Math.floor(Math.min(keyW * 1.1, roomy ? 56 : 40));
  const keyRows = Math.ceil(puzzle.keys.length / perRow);
  const gridH = room.h - 64 - keyRows * (keyH + 9) - 24 - 14;
  const cell = Math.floor(Math.min(62, (width - 14 - 2 * (puzzle.cols - 1)) / puzzle.cols, (gridH - 2 * (puzzle.rows - 1)) / puzzle.rows));

  return (
    <>
      <View accessibilityLabel="Picture clues" style={{ flexDirection: "row", gap: 4 }}>
        {entries.map((e, i) => {
          const done = isDone(e, filled);
          return (
            <Pressable key={`${e.num}-${e.dir}`} accessibilityLabel={`${e.num} ${e.dir}: ${e.word}`} onPress={() => choose(i)} style={{ width: clueW, height: 62, alignItems: "center", justifyContent: "center", borderRadius: 14, borderWidth: 3, borderColor: done ? C.go : i === active ? C.orange : "#e2e3ee", backgroundColor: done ? "#dcfce7" : i === active ? "#fff7ed" : C.card }}>
              <T w={700} style={{ fontSize: 13, lineHeight: 17, color: "#1d4ed8" }}>{`${e.num} ${e.dir === "across" ? "→" : "↓"}`}</T>
              <Pic id={e.itemId} size={Math.min(38, clueW - 8)} />
            </Pressable>
          );
        })}
      </View>

      <View style={{ padding: 7, gap: 2, borderRadius: 16, backgroundColor: "#e0f2fe" }}>
        {Array.from({ length: puzzle.rows }, (_, r) => (
          <View key={r} style={{ flexDirection: "row", gap: 2 }}>
            {Array.from({ length: puzzle.cols }, (_, c) => {
              const k = key(r, c);
              if (!answer.has(k)) return <View key={k} style={{ width: cell, height: cell }} />;
              const at = k === cursor;
              const inWord = activeCells.has(k);
              return (
                <Pressable key={k} accessibilityLabel={filled.has(k) ? answer.get(k) : "empty box"} onPress={() => tapCell(k)} style={{ width: cell, height: cell, borderRadius: 6, borderWidth: at ? 3 : 2, borderColor: at ? "#ea580c" : inWord ? "#facc15" : "#93c5fd", backgroundColor: at ? "#fed7aa" : inWord ? "#fef9c3" : C.card, alignItems: "center", justifyContent: "center" }}>
                  <T w={700} style={{ fontSize: cell * 0.55, lineHeight: cell * 0.7, color: "#15803d" }}>{filled.has(k) ? answer.get(k)!.toUpperCase() : ""}</T>
                  {numAt.has(k) && <T w={700} style={{ position: "absolute", top: 0, left: 2, fontSize: Math.max(8, cell * 0.24), lineHeight: Math.max(10, cell * 0.3), color: "#1d4ed8" }}>{numAt.get(k)}</T>}
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      <View accessibilityLabel="Letter keys" style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", columnGap: 5, rowGap: 9, width: perRow * keyW + (perRow - 1) * 5 + 1 }}>
        {puzzle.keys.map((l) => (
          <Shake key={l} on={badKey === l}>
            <Pressable accessibilityLabel={l.toUpperCase()} onPress={() => press(l)} style={({ pressed }) => ({ width: keyW, height: keyH, borderRadius: 10, borderWidth: 2, borderColor: "#e2e3ee", backgroundColor: C.card, alignItems: "center", justifyContent: "center", boxShadow: shadow, transform: [{ scale: pressed ? 0.9 : 1 }] })}>
              <T w={700} style={{ fontSize: keyH * 0.55, lineHeight: keyH * 0.7, color: C.ink }}>{l.toUpperCase()}</T>
            </Pressable>
          </Shake>
        ))}
      </View>
    </>
  );
}

/* ---------- Picture Sudoku ---------- */

function SudokuGrid({ r, miss, onDone }: { r: SudokuRound; miss: () => void; onDone: () => void }) {
  const [filled, setFilled] = useState<Record<number, number>>({});
  const [sel, setSel] = useState<number>(r.blanks[0]);
  const [shake, setShake] = useState(false);
  const left = r.blanks.filter((b) => filled[b] === undefined);
  const room = useRoom("picture-sudoku");
  const put = (v: number) => {
    if (sel === undefined || filled[sel] !== undefined) return;
    if (r.solution[sel] === v) {
      sounds.good();
      const f = { ...filled, [sel]: v };
      setFilled(f);
      const rest = r.blanks.filter((b) => f[b] === undefined);
      if (rest.length) setSel(rest[0]);
      else onDone();
    } else {
      miss();
      sounds.oops();
      setShake(true);
      setTimeout(() => setShake(false), 450);
      notify(`Look at the row and the column. Is there a ${picLabel(r.pics[v])} there already?`, false, 1800);
    }
  };
  const board = Math.min(room.w, 440, room.h - 26 - 80 - 24 - (r.boxes ? 34 : 0));
  // Padding 4 each side, gaps of 4, and 4 more between the boxes.
  const cell = Math.floor((board - 8 - 4 * (r.size - 1) - (r.boxes ? 4 : 0)) / r.size);
  const pick = Math.min(76, (room.w - 10 * (r.size - 1)) / r.size);
  return (
    <>
      <View style={{ gap: 4, padding: 4, borderRadius: 14, backgroundColor: "#3b2f4a" }}>
        {Array.from({ length: r.size }, (_, row) => (
          <View key={row} style={{ flexDirection: "row", gap: 4, marginBottom: r.boxes && row === 1 ? 4 : 0 }}>
            {Array.from({ length: r.size }, (_, col) => {
              const i = row * r.size + col;
              const blank = r.blanks.includes(i);
              const shown = blank ? filled[i] : r.solution[i];
              const on = sel === i && left.includes(i);
              return (
                <Shake key={col} on={sel === i && shake} style={{ marginRight: r.boxes && col === 1 ? 4 : 0 }}>
                  <Pressable accessibilityLabel={shown === undefined ? `empty box ${i + 1}` : picLabel(r.pics[shown])} disabled={!blank || filled[i] !== undefined} onPress={() => setSel(i)} style={{ width: cell, height: cell, borderRadius: 8, borderWidth: on ? 4 : 0, borderColor: "#f97316", backgroundColor: blank ? (filled[i] !== undefined ? "#dcfce7" : "#fef9c3") : C.card, alignItems: "center", justifyContent: "center" }}>
                    {shown !== undefined ? <Pic id={r.pics[shown]} size={cell - 12} /> : <T w={700} style={{ fontSize: 26, color: "#d6a700" }}>?</T>}
                  </Pressable>
                </Shake>
              );
            })}
          </View>
        ))}
      </View>
      {r.boxes && <T w={700} style={{ fontSize: 15, color: C.muted }}>Each box of 4 has one of each too.</T>}
      <View accessibilityLabel="Pictures to put in" style={{ flexDirection: "row", gap: 10 }}>
        {r.pics.map((p, v) => (
          <Pressable key={p} accessibilityLabel={picLabel(p)} onPress={() => put(v)} style={({ pressed }) => ({ width: pick, height: pick, borderRadius: 16, borderWidth: 4, borderColor: "#e4e5f0", backgroundColor: C.card, alignItems: "center", justifyContent: "center", boxShadow: shadow, transform: [{ scale: pressed ? 0.92 : 1 }] })}>
            <Pic id={p} size={pick - 20} />
          </Pressable>
        ))}
      </View>
    </>
  );
}

function PictureSudoku({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => sudoku(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <SudokuGrid
        key={round}
        r={rounds[round]}
        miss={miss}
        onDone={() => {
          notify("Every row and column is right!", true, 1300);
          void next(1400);
        }}
      />
    </>
  );
}

/* ---------- I Spy ---------- */

function Tick({ size = 22 }: { size?: number }) {
  return (
    <View style={{ position: "absolute", top: -6, right: -6, width: size, height: size, borderRadius: size / 2, backgroundColor: C.go, alignItems: "center", justifyContent: "center" }}>
      <T w={700} style={{ fontSize: size * 0.6, lineHeight: size * 0.8, color: "#fff" }}>✓</T>
    </View>
  );
}

function SpyScene({ r, miss, onDone }: { r: SpyRound; miss: () => void; onDone: () => void }) {
  const [found, setFound] = useState<string[]>([]);
  const [shake, setShake] = useState<string | null>(null);
  const done = useRef(false);
  const room = useRoom("i-spy");
  const tap = (id: string, target: boolean) => {
    if (done.current || found.includes(id)) return;
    if (target) {
      sounds.good();
      const n = [...found, id];
      setFound(n);
      if (n.length === r.targets.length) {
        done.current = true;
        onDone();
      }
    } else {
      miss();
      sounds.oops();
      notify(`That is ${aThing(picLabel(id))}. It is not on the list.`, false, 1500);
      setShake(id);
      setTimeout(() => setShake(null), 450);
    }
  };
  const aspect = (r.cols * 1.15) / r.rows;
  const width = Math.floor(Math.min(room.w, 720, (room.h - 26 - 60 - 24) * aspect));
  const height = Math.floor(width / aspect);
  const inW = width - 8;
  const inH = height - 8;
  return (
    <>
      <View accessibilityLabel="Find these" style={{ flexDirection: "row", gap: 8, borderRadius: 18, backgroundColor: C.card, paddingHorizontal: 12, paddingVertical: 6, boxShadow: shadow }}>
        {r.targets.map((id) => {
          const got = found.includes(id);
          return (
            <View key={id} style={{ padding: 2, borderRadius: 12, backgroundColor: got ? "#dcfce7" : "transparent" }}>
              <View style={{ opacity: got ? 0.7 : 1 }}>
                <Pic id={id} size={44} />
              </View>
              {got && <Tick />}
            </View>
          );
        })}
      </View>
      <View style={{ width, height, borderRadius: 24, borderWidth: 4, borderColor: "#e4e5f0" }}>
        <Svg width={inW} height={inH} style={{ position: "absolute" }}>
          <Defs>
            <LinearGradient id="spy-sky" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#e0f2fe" />
              <Stop offset="1" stopColor="#dcfce7" />
            </LinearGradient>
          </Defs>
          <Rect width={inW} height={inH} rx="20" fill="url(#spy-sky)" />
        </Svg>
        {r.spots.map((s) => {
          const size = Math.max(40, (inW / r.cols) * 0.8 * s.size);
          const got = found.includes(s.id);
          return (
            <Shake key={s.id} on={shake === s.id} style={{ position: "absolute", left: (s.x / 100) * inW - size / 2, top: (s.y / 100) * inH - size / 2 }}>
              <Pressable accessibilityLabel={picLabel(s.id)} onPress={() => tap(s.id, s.target)} style={{ width: size, height: size, borderRadius: size / 2, transform: [{ rotate: `${s.turn}deg` }], backgroundColor: got ? "#bbf7d0aa" : "transparent", boxShadow: got ? `0 0 0 4px ${C.go}` : undefined, alignItems: "center", justifyContent: "center" }}>
                <Pic id={s.id} size={size} />
                {got && <Tick />}
              </Pressable>
            </Shake>
          );
        })}
      </View>
    </>
  );
}

function ISpy({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => spyPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <SpyScene
        key={round}
        r={rounds[round]}
        miss={miss}
        onDone={() => {
          notify("You spied them all!", true, 1300);
          void next(1400);
        }}
      />
    </>
  );
}

/* ---------- Letter Hunt (and the web's Vowel and Number Hunt, which share its screen) ---------- */

const HUNT_COLORS = ["#ef4444", "#fb923c", "#16a34a", "#3b82f6", "#a855f7", "#db2777"];
type Kind = "letters" | "vowels" | "numbers";
const MAKE = { letters: huntPuzzle, vowels: vowelHunt, numbers: numberHunt };
const HUNT_ID = { letters: "letter-hunt", vowels: "vowel-hunt", numbers: "number-hunt" };

function Hunt({ seed, difficulty, onDone, kind }: PlayProps & { kind: Kind }) {
  const puzzle = useMemo(() => MAKE[kind](seed, difficulty), [seed, difficulty, kind]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Field key={round} r={puzzle.rounds[round]} both={puzzle.bothCases} kind={kind} miss={miss} onFinish={() => void next(1000)} />
    </>
  );
}

function Field({ r, both, kind, miss, onFinish }: { r: HuntRound; both: boolean; kind: Kind; miss: () => void; onFinish: () => void }) {
  const vowels = kind === "vowels";
  const numbers = kind === "numbers";
  const [found, setFound] = useState<Set<number>>(new Set());
  const [wrong, setWrong] = useState<number | null>(null);
  const finished = useRef(false);
  const room = useRoom(HUNT_ID[kind]);
  const ask = numbers ? `Find every ${r.letter}.` : vowels ? "Find every vowel: a, e, i, o, u." : both ? `Find every big ${r.letter} and small ${r.letter}.` : `Find every ${r.letter}.`;
  // A line under 6 and 9, like on dice and cards, so a turned 6 is not read as 9.
  const mark = (c: string) => numbers && /^[69]$/.test(c);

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
      setWrong(id);
      setTimeout(() => setWrong(null), 450);
    }
  };

  const cols = r.tiles.length > 16 || room.w >= 568 ? 5 : 4;
  const rows = Math.ceil(r.tiles.length / cols);
  const tile = Math.floor(Math.min(100, (Math.min(room.w, 560) - 16 - 8 * (cols - 1)) / cols, (room.h - 26 - 62 - 12 - 24 - 8 * (rows - 1)) / rows));

  return (
    <View style={{ alignItems: "center", gap: 12, padding: 8, borderRadius: 26, backgroundColor: C.card, boxShadow: shadow }}>
      <View accessibilityLabel={ask}>
        <Ask text={vowels ? "a e i o u" : both ? `${r.letter} ${r.letter.toLowerCase()}` : r.letter} color="#ea580c" edge="#fdba74" fill="#fff7ed" count={`${found.size} / ${r.targets}`} underline={mark(r.letter)} />
      </View>
      <Grid cols={cols} size={tile} gap={8}>
        {r.tiles.map((t) => {
          const got = found.has(t.id);
          return (
            <Shake key={t.id} on={wrong === t.id}>
              <Pop on={got} to={1.25}>
                <Pressable accessibilityLabel={numbers ? t.char : t.char === t.char.toUpperCase() ? `Big ${t.char}` : `Small ${t.char}`} onPress={() => tap(t.id, t.target)} style={{ width: tile, height: tile, borderRadius: tile / 2, borderWidth: got ? 4 : 0, borderColor: C.go, backgroundColor: got ? "#dcfce7" : "transparent", alignItems: "center", justifyContent: "center", transform: [{ rotate: `${t.tilt}deg` }] }}>
                  <T w={700} style={{ fontSize: Math.min(54, tile * 0.66), lineHeight: Math.min(68, tile * 0.82), color: got ? "#15803d" : HUNT_COLORS[t.color], textDecorationLine: mark(t.char) ? "underline" : "none" }}>{t.char}</T>
                </Pressable>
              </Pop>
            </Shake>
          );
        })}
      </Grid>
    </View>
  );
}

const LetterHunt = (p: PlayProps) => <Hunt {...p} kind="letters" />;
export const VowelHunt = (p: PlayProps) => <Hunt {...p} kind="vowels" />;
export const NumberHunt = (p: PlayProps) => <Hunt {...p} kind="numbers" />;

/* ---------- Letter Styles ---------- */

const SERIF = Platform.OS === "ios" ? "Georgia" : "serif";
const MONO = Platform.OS === "ios" ? "Courier New" : "monospace";

/** One of the ten looks, drawn on a 100 x 100 tile. */
function Styled({ char, look, size }: { char: string; look: LetterStyle; size: number }) {
  const text = (fontSize: number, props: Record<string, string | number> = {}, dx = 0, dy = 0) => (
    <SvgText x={50 + dx} y={50 + fontSize * 0.35 + dy} fontSize={fontSize} textAnchor="middle" fontFamily={font[700]} {...props}>
      {char}
    </SvgText>
  );
  const draw = () => {
    switch (look) {
      case "plain":
        return text(62, { fill: "#3b82f6" });
      case "outline":
        return text(64, { fill: "none", stroke: "#ef4444", strokeWidth: 2.6 });
      case "bubble":
        return (
          <>
            {text(68, { fill: "#be185d", stroke: "#be185d", strokeWidth: 8, strokeLinejoin: "round" })}
            {text(68, { fill: "#f9a8d4" })}
          </>
        );
      case "balloon":
        return (
          <>
            <Path d="M50 76 q-7 8 0 17" stroke="#78716c" strokeWidth="2" fill="none" />
            <Circle cx="50" cy="43" r="34" fill="#ea580c" />
            <Circle cx="47" cy="40" r="30" fill="#f97316" />
            {text(42, { fill: "#fff" }, 0, -7)}
          </>
        );
      case "box":
        return (
          <>
            <Rect x="18" y="23" width="64" height="64" rx="10" fill="#166534" />
            <Rect x="18" y="17" width="64" height="64" rx="10" fill="#16a34a" />
            {text(46, { fill: "#fff" }, 0, -1)}
          </>
        );
      case "monster":
        return (
          <>
            {text(58, { fill: "#84cc16" }, 0, 10)}
            <Circle cx="40" cy="17" r="10" fill="#fff" stroke="#3f3f46" strokeWidth="2" />
            <Circle cx="61" cy="17" r="10" fill="#fff" stroke="#3f3f46" strokeWidth="2" />
            <Circle cx="42" cy="19" r="4.5" fill="#27272a" />
            <Circle cx="59" cy="19" r="4.5" fill="#27272a" />
          </>
        );
      case "serif":
        return text(64, { fill: "#7c3aed", fontFamily: SERIF, fontWeight: "bold" });
      case "stripes":
        return (
          <>
            <Defs>
              <LinearGradient id="ls-stripes" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                {Array.from({ length: 16 }, (_, i) => i).flatMap((i) => [
                  <Stop key={`a${i}`} offset={i / 16} stopColor={i % 2 ? "#facc15" : "#ef4444"} />,
                  <Stop key={`b${i}`} offset={(i + 1) / 16} stopColor={i % 2 ? "#facc15" : "#ef4444"} />,
                ])}
              </LinearGradient>
            </Defs>
            {text(68, { fill: "url(#ls-stripes)" })}
          </>
        );
      case "shadow":
        return (
          <>
            {text(62, { fill: "#a5f3fc" }, 7, 7)}
            {text(62, { fill: "#0e7490" }, 3.5, 3.5)}
            {text(62, { fill: "#06b6d4" })}
          </>
        );
      case "type":
        return text(64, { fill: "#57534e", fontFamily: MONO, fontWeight: "bold" });
    }
  };
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {draw()}
    </Svg>
  );
}

function StylesField({ r, both, small, miss, onFinish }: { r: StylesRound; both: boolean; small: boolean; miss: () => void; onFinish: () => void }) {
  const [found, setFound] = useState<Set<number>>(new Set());
  const [wrong, setWrong] = useState<number | null>(null);
  const finished = useRef(false);
  const room = useRoom("letter-styles");
  const label = both ? `${r.letter} ${r.letter.toLowerCase()}` : small ? r.letter.toLowerCase() : r.letter;

  const tap = (id: number, target: boolean) => {
    if (found.has(id) || finished.current) return;
    if (target) {
      sounds.good();
      const n = new Set(found).add(id);
      setFound(n);
      if (n.size === r.targets) {
        finished.current = true;
        notify("You found them all!", true, 1400);
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      setWrong(id);
      setTimeout(() => setWrong(null), 450);
    }
  };

  const cols = r.tiles.length > 9 ? 4 : 3;
  const rows = Math.ceil(r.tiles.length / cols);
  const tile = Math.floor(Math.min(130, (Math.min(room.w, 520) - 10 * (cols - 1)) / cols, (room.h - 26 - 62 - 24 - 10 * (rows - 1)) / rows));

  return (
    <>
      <Ask text={label} color="#9333ea" edge="#d8b4fe" fill="#faf5ff" count={`${found.size} / ${r.targets}`} />
      <Grid cols={cols} size={tile} gap={10}>
        {r.tiles.map((t) => {
          const got = found.has(t.id);
          return (
            <Shake key={t.id} on={wrong === t.id}>
              <Pop on={got}>
                <Pressable accessibilityLabel={t.char === t.char.toUpperCase() ? `Big ${t.char}` : `Small ${t.char}`} onPress={() => tap(t.id, t.target)} style={{ width: tile, height: tile, borderRadius: 20, borderWidth: 4, borderColor: got ? C.go : C.line, backgroundColor: got ? "#dcfce7" : C.card, alignItems: "center", justifyContent: "center", boxShadow: shadow }}>
                  <Styled char={t.char} look={t.style} size={tile - 8} />
                </Pressable>
              </Pop>
            </Shake>
          );
        })}
      </Grid>
    </>
  );
}

function LetterStyles({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => stylesPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <StylesField key={round} r={puzzle.rounds[round]} both={difficulty >= 8} small={difficulty >= 5 && difficulty <= 7} miss={miss} onFinish={() => void next(1100)} />
    </>
  );
}

/* ---------- Starts With ---------- */

function StartsGrid({ r, small, miss, onFinish }: { r: StartsRound; small: boolean; miss: () => void; onFinish: () => void }) {
  const [found, setFound] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<string | null>(null);
  const finished = useRef(false);
  const room = useRoom("starts-with");
  const shown = small ? r.letter.toLowerCase() : r.letter;

  const tap = (id: string) => {
    if (found.has(id) || finished.current) return;
    if (r.targets.includes(id)) {
      sounds.good();
      const n = new Set(found).add(id);
      setFound(n);
      if (n.size === r.targets.length) {
        finished.current = true;
        notify(`You found all the ${shown} pictures!`, true, 1500);
        onFinish();
      }
    } else {
      miss();
      sounds.oops();
      setWrong(id);
      setTimeout(() => setWrong((w) => (w === id ? null : w)), 900);
    }
  };

  const cols = r.pics.length === 8 && room.w > 448 ? 4 : 3;
  const rows = Math.ceil(r.pics.length / cols);
  const tile = Math.floor(Math.min(150, (Math.min(room.w, 560) - 10 * (cols - 1)) / cols, (room.h - 26 - 62 - 24 - 10 * (rows - 1)) / rows));

  return (
    <>
      <Ask text={shown} color="#ea580c" edge="#fdba74" fill="#fff7ed" count={`${found.size} / ${r.targets.length}`} />
      <Grid cols={cols} size={tile} gap={10}>
        {r.pics.map((id) => {
          const got = found.has(id);
          const bad = wrong === id;
          const w = picLabel(id);
          return (
            <Shake key={id} on={bad}>
              <Pop on={got} to={1.1}>
                <Pressable accessibilityLabel={w} onPress={() => tap(id)} style={{ width: tile, height: tile, borderRadius: 20, borderWidth: 4, borderColor: got ? C.go : bad ? "#fdba74" : C.line, backgroundColor: got ? "#dcfce7" : bad ? "#fff7ed" : C.card, alignItems: "center", justifyContent: "center", boxShadow: shadow }}>
                  <Pic id={id} size={tile * 0.62} />
                  {/* The word under the picture. The first letter is coloured. */}
                  {(got || bad) && (
                    <T w={700} numberOfLines={1} adjustsFontSizeToFit style={{ position: "absolute", bottom: 0, left: 2, right: 2, textAlign: "center", fontSize: 14, color: C.ink }}>
                      <T w={700} style={{ fontSize: 14, color: "#ea580c" }}>{w[0]}</T>
                      {w.slice(1)}
                    </T>
                  )}
                </Pressable>
              </Pop>
            </Shake>
          );
        })}
      </Grid>
    </>
  );
}

function StartsWith({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => startsPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <StartsGrid key={round} r={puzzle.rounds[round]} small={puzzle.small} miss={miss} onFinish={() => void next(1200)} />
    </>
  );
}

/* ---------- ABC Cards ---------- */

/** Look-and-learn. Swipe or tap the arrows. Tap the picture to see another word for the letter. */
function AbcCards({ seed, difficulty, onDone }: PlayProps) {
  const { letters } = useMemo(() => cardLetters(seed, difficulty), [seed, difficulty]);
  const [i, setI] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const moving = useRef(false);
  const ended = useRef(false);
  const room = useRoom("abc-cards");
  const letter = letters[i];
  const words = LETTER_WORDS[letter];
  const word = words[wordIdx % words.length];
  const label = picLabel(word);
  const last = i === letters.length - 1;
  const x = useSharedValue(0);
  const shown = useSharedValue(1);

  const go = (d: 1 | -1) => {
    if (moving.current || ended.current) return;
    if (d === 1 && last) {
      ended.current = true;
      sounds.win();
      onDone({ mistakes: 0 });
      return;
    }
    const n = i + d;
    if (n < 0) return;
    sounds.pop();
    moving.current = true;
    // The old card leaves, then the new one comes in from the other side.
    x.set(withTiming(d * -120, { duration: 200 }));
    shown.set(withTiming(0, { duration: 200 }));
    setTimeout(() => {
      setI(n);
      setWordIdx(0);
      x.set(d * 120);
      x.set(withTiming(0, { duration: 250 }));
      shown.set(withTiming(1, { duration: 250 }));
      moving.current = false;
    }, 210);
  };

  const pan = usePanGesture({
    runOnJS: true,
    activeOffsetX: [-12, 12],
    onUpdate: (e) => {
      if (!moving.current) x.set(e.translationX * 0.6);
    },
    onDeactivate: (e) => {
      if (e.translationX < -70) go(1);
      else if (e.translationX > 70) go(-1);
    },
    onFinalize: () => {
      if (!moving.current) x.set(withSpring(0));
    },
  });
  const card = useAnimatedStyle(() => ({ opacity: shown.get(), transform: [{ translateX: x.get() }, { rotate: `${x.get() / 30}deg` }] }));
  const pic = Math.max(80, Math.floor(Math.min(170, room.w * 0.45, room.h - 310)));

  const arrow = (text: string, d: 1 | -1, say: string, off: boolean, green: boolean) => (
    <Pressable accessibilityLabel={say} onPress={() => go(d)} disabled={off} style={({ pressed }) => ({ minWidth: 100, height: 60, paddingHorizontal: 20, borderRadius: 999, alignItems: "center", justifyContent: "center", backgroundColor: green ? "#16a34a" : C.card, boxShadow: shadow, opacity: off ? 0.35 : 1, transform: [{ scale: pressed ? 0.95 : 1 }] })}>
      <T w={700} style={{ fontSize: 26, color: green ? "#fff" : C.ink }}>{text}</T>
    </Pressable>
  );

  return (
    <>
      <RoundDots total={letters.length} done={i} />
      <GestureDetector gesture={pan}>
        <Animated.View style={[{ width: Math.min(room.w, 360), alignItems: "center", gap: 4, padding: 10, borderRadius: 28, borderWidth: 5, borderColor: "#fdba74", backgroundColor: C.card, boxShadow: shadow }, card]}>
          <T w={700} style={{ fontSize: 66, lineHeight: 76, color: "#ea580c" }}>
            {letter}
            <T w={700} style={{ fontSize: 66, lineHeight: 76, color: "#3b82f6" }}>{` ${letter.toLowerCase()}`}</T>
          </T>
          <Pressable
            accessibilityLabel={`${label}. Tap to see another picture.`}
            onPress={() => {
              sounds.pop();
              setWordIdx((w) => w + 1);
            }}
            style={{ padding: 8, borderRadius: 24, backgroundColor: "#f2f3fb" }}
          >
            <Animated.View key={word} entering={ZoomIn.duration(180)}>
              <Pic id={word} size={pic} />
            </Animated.View>
          </Pressable>
          <T w={700} style={{ fontSize: 32, lineHeight: 40, color: C.ink }}>
            <T w={700} style={{ fontSize: 32, lineHeight: 40, color: "#ea580c" }}>{label[0]}</T>
            {label.slice(1)}
          </T>
          {words.length > 1 && <T w={700} style={{ fontSize: 15, color: C.muted }}>{`Word ${(wordIdx % words.length) + 1} of ${words.length}`}</T>}
        </Animated.View>
      </GestureDetector>
      <View style={{ flexDirection: "row", gap: 16 }}>
        {arrow("◀︎", -1, "Back", i === 0, false)}
        {arrow(last ? "Done ✓" : "▶︎", 1, last ? "Done" : "Next", false, last)}
      </View>
    </>
  );
}

export const PLAYS: Record<string, ComponentType<PlayProps>> = {
  "word-bingo": WordBingo,
  "word-pairs": WordPairs,
  "picture-crossword": PictureCrossword,
  "picture-sudoku": PictureSudoku,
  "i-spy": ISpy,
  "letter-hunt": LetterHunt,
  "letter-styles": LetterStyles,
  "starts-with": StartsWith,
  "abc-cards": AbcCards,
};
