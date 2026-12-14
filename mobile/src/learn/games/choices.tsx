/** Tap-the-right-answer activities: the native twins of the web's games/<id>/Play.tsx. Same puzzles. */
import { useMemo, useState } from "react";
import { View, useWindowDimensions } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import { SvgXml } from "react-native-svg";
import { T } from "@/components/ui";
import { VOWELS } from "@learn/data/vowel-words";
import { generate as countPuzzle } from "@learn/games/count-tap/generator";
import { generate as feelRounds } from "@learn/games/feelings/generator";
import { generate as soundPuzzle } from "@learn/games/first-sound/generator";
import { generate as choiceScenes } from "@learn/games/good-choice/generator";
import { generate as namePuzzle, numberWord } from "@learn/games/number-names/generator";
import { generate as oddPuzzle, type OddRound } from "@learn/games/odd-one/generator";
import { generate as oppPuzzle } from "@learn/games/opposites/generator";
import { generate as smallPuzzle } from "@learn/games/pick-small/generator";
import { endingOf, generate as rhymePuzzle } from "@learn/games/rhyme-time/generator";
import { generate as sightPuzzle } from "@learn/games/sight-words/generator";
import { generate as saidRounds } from "@learn/games/who-said/generator";
import { generate as saysPuzzle } from "@learn/games/who-says/generator";
import type { PlayProps } from "@learn/games/types";
import { Big, Card, Choice, Choices, useChoice } from "../choice";
import ICONS from "../generated/icons.json";
import LISTS from "../generated/lists.json";
import { notify } from "../notify";
import { useRounds } from "../rounds";
import { C, Pic, PICS, RoundDots } from "../ui";

/* eslint-disable @typescript-eslint/no-require-imports */
// These two puzzle files take picLabel from the web's art/Pic (swapped in metro.config.js),
// so they are required, to keep TypeScript out of the web drawing code.
const blendPuzzle: (seed: number, level: number) => { rounds: { pic: string; word: string; blend: string; choices: string[] }[] } = require("@learn/games/blend-start/generator").generate;
const gapPuzzle: (seed: number, level: number) => { rounds: { pic: string; word: string; gap: number; answer: string }[] } = require("@learn/games/vowel-gap/generator").generate;

const label = (id: string) => PICS[id]?.label ?? id;

/** Sizes for this screen: `k` shrinks tall pictures on short phones; `fit(n, max)` gives n choices one row. */
function useFit() {
  const { width, height } = useWindowDimensions();
  const room = Math.min(width, 500) - 32;
  return { room, k: Math.min(1, Math.max(0.65, (height - 250) / 520)), fit: (n: number, max: number) => Math.min(max, Math.floor((room - 12 * (n - 1)) / n)) };
}

/** One round: the puzzle's rounds, the dots and the choice state. */
function useGame<R>(rounds: R[], onDone: PlayProps["onDone"]) {
  const game = useRounds(rounds.length, onDone);
  const choice = useChoice<string | number>();
  return {
    r: rounds[game.round],
    round: game.round,
    dots: <RoundDots total={game.total} done={game.round} />,
    choice,
    /** A tap on answer `k`. `right` moves on after `delay`. */
    pick: (k: string | number, right: boolean, delay: number, then?: () => void) => {
      if (choice.locked) return;
      if (right) {
        choice.markRight(k);
        void game.next(delay).then(() => {
          choice.reset();
          then?.();
        });
      } else {
        game.miss();
        choice.markWrong(k);
      }
      return right;
    },
  };
}

export function SightWords({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => sightPuzzle(seed, difficulty), [seed, difficulty]);
  const { r, dots, choice, pick } = useGame(rounds, onDone);
  const { k } = useFit();
  return (
    <>
      {dots}
      <Card><Pic id={r.pic} size={160 * k} /></Card>
      <Choices width={340}>
        {r.choices.map((w) => (
          <Choice key={w} state={choice.stateOf(w)} onPress={() => pick(w, w === r.word, 1200)} label={w} style={{ width: 160, minHeight: 90 }}>
            <Big size={40}>{w}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

export function WhoSaid({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => saidRounds(seed, difficulty), [seed, difficulty]);
  const { r, dots, choice, pick } = useGame(rounds, onDone);
  return (
    <>
      {dots}
      <T w={700} style={{ fontSize: 18, color: C.muted }}>{r.story}</T>
      <Card style={{ borderWidth: 4, borderColor: "#3b2f4a" }}><Big size={26}>{`“${r.line}”`}</Big></Card>
      <Choices>
        {r.choices.map((w) => (
          <Choice key={w} state={choice.stateOf(w)} onPress={() => pick(w, w === r.who, 1600) && notify(`Yes! The ${label(w)} said it, in ${r.story}.`, true, 1500)} label={label(w)}>
            <Pic id={w} size={80} />
          </Choice>
        ))}
      </Choices>
    </>
  );
}

export function Feelings({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => feelRounds(seed, difficulty), [seed, difficulty]);
  const { r, round, dots, choice, pick } = useGame(rounds, onDone);
  const { k } = useFit();
  return (
    <>
      {dots}
      <Animated.View key={round} entering={ZoomIn} style={{ alignItems: "center", gap: 8 }}>
        {r.mode === "face" ? (
          <Pic id={r.feeling} size={150 * k} />
        ) : (
          <>
            <Card><Big size={48}>{label(r.feeling)}</Big></Card>
            <T w={600} style={{ fontSize: 16, color: C.muted }}>{`Tap the face that looks ${label(r.feeling)}.`}</T>
          </>
        )}
      </Animated.View>
      <Choices width={340}>
        {r.choices.map((c) => (
          <Choice key={c} state={choice.stateOf(c)} onPress={() => pick(c, c === r.feeling, 1200) && notify(`Yes! That face looks ${label(c)}.`, true, 1100)} label={label(c)} style={r.mode === "face" ? { minWidth: 150 } : undefined}>
            {r.mode === "face" ? <Big size={26}>{label(c)}</Big> : <Pic id={c} size={84} />}
          </Choice>
        ))}
      </Choices>
    </>
  );
}

export function WhoSays({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => saysPuzzle(seed, difficulty), [seed, difficulty]);
  const { r, dots, choice, pick } = useGame(rounds, onDone);
  const { k } = useFit();
  return (
    <>
      {dots}
      <Card><Big size={38}>{`${r.answer.sound}!`}</Big></Card>
      <Choices width={340}>
        {r.choices.map((id) => (
          <Choice key={id} state={choice.stateOf(id)} onPress={() => pick(id, id === r.answer.pic, 1800) && notify(`The ${label(id)} says ${r.answer.sound}!`, true, 1800)} label={label(id)} style={{ width: 150, height: 140 * k }}>
            <Pic id={id} size={110 * k} />
          </Choice>
        ))}
      </Choices>
    </>
  );
}

export function PickSmall({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => smallPuzzle(seed, difficulty), [seed, difficulty]);
  const { r, dots, choice, pick } = useGame(rounds, onDone);
  const { fit, k } = useFit();
  return (
    <>
      {dots}
      <Card style={{ flexDirection: "row", gap: 24 }}>
        <Big size={130 * k} color="#fb923c">{r.big}</Big>
        <Pic id={r.pic} size={130 * k} />
      </Card>
      <Choices>
        {r.choices.map((l) => (
          <Choice key={l} state={choice.stateOf(l)} onPress={() => pick(l, l === r.answer, 1400)} label={`Small ${l}`} style={{ width: fit(r.choices.length, 80), minWidth: 0, height: 88, padding: 2 }}>
            <Big size={46}>{l}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

export function FirstSound({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => soundPuzzle(seed, difficulty, LISTS.moreWords), [seed, difficulty]);
  const { r, dots, choice, pick } = useGame(puzzle.rounds, onDone);
  const { fit, k } = useFit();
  return (
    <>
      {dots}
      <Card>
        <Pic id={r.itemId} size={180 * k} />
        <T w={700} style={{ fontSize: 40, color: C.ink, letterSpacing: 2 }}>
          <T w={700} style={{ fontSize: 40, color: "#fb923c", textDecorationLine: "underline" }}> ? </T>
          {r.word.slice(1)}
        </T>
      </Card>
      <Choices>
        {r.choices.map((l) => (
          <Choice key={l} state={choice.stateOf(l)} onPress={() => pick(l, l === r.answer, 1400)} label={l.toUpperCase()} style={{ width: fit(r.choices.length, 80), minWidth: 0, height: 88, padding: 2 }}>
            <Big size={44}>{puzzle.upper ? l.toUpperCase() : l}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

export function Opposites({ seed, difficulty, onDone }: PlayProps) {
  const { rounds, mode } = useMemo(() => oppPuzzle(seed, difficulty), [seed, difficulty]);
  const { r, dots, choice, pick } = useGame(rounds, onDone);
  const { width } = useWindowDimensions();
  const cols = r.choices.length === 4 ? 2 : 3;
  const cell = Math.min(cols === 2 ? 110 : 130, (width - 32 - 24) / 3);
  return (
    <>
      {dots}
      <Card>
        <Pic id={r.prompt} size={mode === "words" ? 56 : 100} />
        <Big size={34}>{label(r.prompt)}</Big>
        <T w={700} style={{ fontSize: 17, color: C.muted }}>opposite is…</T>
      </Card>
      <Choices width={cell * cols + 12 * (cols - 1) + 1}>
        {r.choices.map((w) => (
          <Choice key={w} state={choice.stateOf(w)} onPress={() => pick(w, w === r.answer, 1300) && notify(`${label(r.prompt)} ↔ ${label(r.answer)}`, true, 1300)} label={label(w)} style={{ width: cell, height: cell, padding: 4 }}>
            {mode !== "words" && <Pic id={w} size={cell * 0.55} />}
            {mode !== "pics" && <Big size={mode === "words" ? 24 : 16}>{label(w)}</Big>}
          </Choice>
        ))}
      </Choices>
    </>
  );
}

export function GoodChoice({ seed, difficulty, onDone }: PlayProps) {
  const { scenes } = useMemo(() => choiceScenes(seed, difficulty), [seed, difficulty]);
  const { r, round, dots, choice, pick } = useGame(scenes, onDone);
  const answer = (k: "good" | "bad") => {
    const right = pick(k, (k === "good") === r.good, 1200);
    if (right) notify(r.good ? "Yes! That is a good choice." : "Yes! That is not a good choice.", true, 1100);
    else if (right === false) notify(r.good ? "Look again. This one is kind and helpful." : "Look again. Is that kind or safe?", false, 1500);
  };
  const { fit, k } = useFit();
  return (
    <>
      {dots}
      <Animated.View key={round} entering={ZoomIn}>
        <Card>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {r.pics.map((id, i) => (
              <Pic key={i} id={id} size={(r.pics.length > 2 ? 90 : 120) * k} />
            ))}
          </View>
          <Big size={24}>{r.words}</Big>
        </Card>
      </Animated.View>
      <Choices>
        {(["good", "bad"] as const).map((k) => (
          <Choice key={k} state={choice.stateOf(k)} onPress={() => answer(k)} label={k === "good" ? "Good choice" : "Not a good choice"} style={{ width: fit(2, 160), flexDirection: "row", gap: 8 }}>
            <SvgXml xml={ICONS.ui[k === "good" ? "thumb-up" : "thumb-down"]} width={34} height={34} />
            <Big size={22}>{k === "good" ? "Good" : "Not good"}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

/** A word with a gap that fills in when the child gets it. */
function GapWord({ before, gap, after, done }: { before: string; gap: string; after: string; done: boolean }) {
  return (
    <T w={700} style={{ fontSize: 52, color: C.ink, letterSpacing: 3 }}>
      {before}
      <T w={700} style={{ fontSize: 52, color: done ? "#16a34a" : "#fb923c", textDecorationLine: "underline" }}>{done ? gap : " ? "}</T>
      {after}
    </T>
  );
}

export function BlendStart({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => blendPuzzle(seed, difficulty), [seed, difficulty]);
  const { r, dots, choice, pick } = useGame(rounds, onDone);
  const [filled, setFilled] = useState(false);
  const { fit, k } = useFit();
  return (
    <>
      {dots}
      <Card>
        <Pic id={r.pic} size={140 * k} />
        <GapWord before="" gap={r.blend} after={r.word.slice(r.blend.length)} done={filled} />
      </Card>
      <Choices>
        {r.choices.map((b) => (
          <Choice key={b} state={choice.stateOf(b)} onPress={() => pick(b, b === r.blend, 1300, () => setFilled(false)) && setFilled(true)} label={b} style={{ width: fit(r.choices.length, 90), minWidth: 0, height: 88, padding: 2 }}>
            <Big size={38}>{b}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

export function VowelGap({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => gapPuzzle(seed, difficulty), [seed, difficulty]);
  const { r, dots, choice, pick } = useGame(rounds, onDone);
  const [filled, setFilled] = useState(false);
  const { fit, k } = useFit();
  return (
    <>
      {dots}
      <Card>
        <Pic id={r.pic} size={140 * k} />
        <GapWord before={r.word.slice(0, r.gap)} gap={r.answer} after={r.word.slice(r.gap + 1)} done={filled} />
      </Card>
      <Choices>
        {VOWELS.map((v) => (
          <Choice key={v} state={choice.stateOf(v)} onPress={() => pick(v, v === r.answer, 1300, () => setFilled(false)) && setFilled(true)} label={v} style={{ width: fit(5, 62), minWidth: 0, height: 72, padding: 0 }}>
            <Big size={36}>{v}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

export function NumberNames({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => namePuzzle(seed, difficulty), [seed, difficulty]);
  const { r, dots, choice, pick } = useGame(rounds, onDone);
  const asWord = r.ask === "word";
  const { fit } = useFit();
  return (
    <>
      {dots}
      <Card>
        <Big size={asWord ? 90 : 46} color={asWord ? "#15803d" : "#7c3aed"}>{asWord ? r.n : numberWord(r.n)}</Big>
        {asWord && r.n <= 10 && (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, width: 114 }}>
            {Array.from({ length: r.n }, (_, i) => (
              <View key={i} style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: "#f97316" }} />
            ))}
          </View>
        )}
      </Card>
      <Choices width={340}>
        {r.choices.map((k) => (
          <Choice key={k} state={choice.stateOf(k)} onPress={() => pick(k, k === r.n, 1200) && notify(`${r.n} is ${numberWord(r.n)}!`, true, 1300)} label={asWord ? numberWord(k) : String(k)} style={asWord ? { minWidth: 150 } : { width: fit(r.choices.length, 90), minWidth: 0, padding: 2 }}>
            <Big size={asWord ? 26 : 40}>{asWord ? numberWord(k) : k}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}

const WHY: Record<OddRound["kind"], string> = {
  picture: "It is a different picture.",
  colour: "It is a different colour.",
  flip: "It is turned the other way.",
  size: "It is a different size.",
  group: "It does not belong with the others.",
};

export function OddOne({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => oddPuzzle(seed, difficulty), [seed, difficulty]);
  const { r, round, dots, choice, pick } = useGame(rounds, onDone);
  const { k, room } = useFit();
  const cols = r.count > 4 ? 3 : 2;
  const cell = Math.min(140 * k, Math.floor((room - 12 * (cols - 1)) / cols));
  return (
    <>
      {dots}
      <Choices key={round} width={cols * cell + 12 * (cols - 1) + 1}>
        {Array.from({ length: r.count }, (_, i) => {
          const odd = i === r.odd;
          const id = r.kind === "group" ? (odd ? r.other : r.group![i < r.odd ? i : i - 1]) : odd && r.kind === "picture" ? r.other : r.pic;
          return (
            <Choice key={i} state={choice.stateOf(i)} onPress={() => pick(i, odd, 1500) && notify(`Yes! ${WHY[r.kind]}`, true, 1500)} label={`Picture ${i + 1}`} style={{ width: cell, height: cell, minWidth: 0, padding: 4 }}>
              {/* The web's look: see games/odd-one/style.css. */}
              <View style={odd && r.kind === "flip" ? { transform: [{ scaleX: -1 }] } : odd && r.kind === "size" ? { transform: [{ scale: 0.72 }] } : undefined}>
                <Pic id={id} size={cell - 28} otherColour={odd && r.kind === "colour"} />
              </View>
            </Choice>
          );
        })}
      </Choices>
    </>
  );
}

/** A word with its rhyme ending in colour. */
function Rhyme({ id, colour, size }: { id: string; colour: boolean; size: number }) {
  const w = label(id);
  const e = colour ? endingOf(id) : "";
  return (
    <Big size={size}>
      {w.slice(0, w.length - e.length)}
      {e ? <T w={700} style={{ fontSize: size, color: "#ea580c" }}>{e}</T> : null}
    </Big>
  );
}

export function RhymeTime({ seed, difficulty, onDone }: PlayProps) {
  const { rounds, showEnding } = useMemo(() => rhymePuzzle(seed, difficulty), [seed, difficulty]);
  const { r, dots, choice, pick } = useGame(rounds, onDone);
  const { width } = useWindowDimensions();
  const { k } = useFit();
  const cols = r.choices.length === 4 ? 2 : 3;
  const cell = Math.floor(Math.min(140 * k, (width - 32 - 12 * (cols - 1)) / cols));
  return (
    <>
      {dots}
      <Card>
        <Pic id={r.prompt} size={100 * k} />
        <Rhyme id={r.prompt} colour={showEnding} size={32} />
      </Card>
      <Choices width={cell * cols + 12 * (cols - 1) + 1}>
        {r.choices.map((w) => (
          <Choice key={w} state={choice.stateOf(w)} onPress={() => pick(w, w === r.answer, 1300) && notify(`${label(r.prompt)} and ${label(r.answer)} rhyme!`, true, 1300)} label={label(w)} style={{ width: cell, height: cell, padding: 4 }}>
            <Pic id={w} size={cell * 0.56} />
            <Rhyme id={w} colour={showEnding} size={20} />
          </Choice>
        ))}
      </Choices>
    </>
  );
}

export function CountTap({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => countPuzzle(seed, difficulty, LISTS.countIds), [seed, difficulty]);
  const { r, round, dots, choice, pick } = useGame(rounds, onDone);
  const size = r.count > 10 ? 46 : r.count > 8 ? 64 : r.count > 4 ? 76 : 96;
  const { fit } = useFit();
  return (
    <>
      {dots}
      <Card style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, minHeight: 120, width: r.count > 10 ? 5 * (size + 8) + 48 : "100%" }}>
        {Array.from({ length: r.count }, (_, i) => (
          <View key={`${round}-${i}`} style={r.count > 10 ? undefined : { transform: [{ rotate: `${((i * 37) % 21) - 10}deg` }] }}>
            <Pic id={r.itemId} size={size} />
          </View>
        ))}
      </Card>
      <Choices>
        {r.choices.map((n) => (
          <Choice
            key={n}
            state={choice.stateOf(n)}
            onPress={() => pick(n, n === r.count, r.count === 0 ? 1400 : 900) && n === 0 && notify("Yes! None at all. That is zero.", true, 1300)}
            label={String(n)}
            style={{ width: fit(r.choices.length, 88), minWidth: 0, height: 88, padding: 2 }}
          >
            <Big size={40}>{n}</Big>
          </Choice>
        ))}
      </Choices>
    </>
  );
}
