/** The activities on the shared boards that have their own screen code (the web's games/<id>/Play.tsx). */
import { useMemo, useRef, useState } from "react";
import { Pressable, View, useWindowDimensions } from "react-native";
import { T } from "@/components/ui";
import { ALPHABET } from "@learn/data/alphabet";
import { DAYS, MONTHS, PLANETS } from "@learn/data/orders";
import { SENSES } from "@learn/data/quiet-book";
import { generate as abcRounds } from "@learn/games/abc-order/generator";
import { generate as dayRounds } from "@learn/games/days-months/generator";
import { generate as twinRounds } from "@learn/games/find-twins/generator";
import { generate as stepRounds } from "@learn/games/first-next-last/generator";
import { generate as sensePuzzle } from "@learn/games/five-senses/generator";
import { generate as familyPuzzle } from "@learn/games/my-family/generator";
import { generate as numberPuzzle, NUMBER_WORDS, type SpotKind } from "@learn/games/number-cards/generator";
import { generate as storyRounds } from "@learn/games/story-order/generator";
import type { PlayProps } from "@learn/games/types";
import { OrderBoard } from "../boards/OrderBoard";
import { SortBoard, ZoneName } from "../boards/SortBoard";
import { TapAllBoard } from "../boards/TapAllBoard";
import { Big } from "../choice";
import { notify } from "../notify";
import { Planet } from "../parts/Planet";
import { DiceFace, filled, TenFrame } from "../parts/TenFrame";
import { useRounds } from "../rounds";
import { C, Pic, PICS, RoundDots } from "../ui";

const label = (id: string) => PICS[id]?.label ?? id;
const nice = (id: string) => label(id)[0].toUpperCase() + label(id).slice(1);
const Words = ({ size, children }: { size: number; children: string }) => (
  <T w={700} numberOfLines={3} adjustsFontSizeToFit style={{ fontSize: size, lineHeight: size * 1.2, textAlign: "center", color: C.ink }}>{children}</T>
);
/* eslint-disable react/display-name -- these make card drawings, not components */
/** A picture with a few words under it, filling a card. */
const picCard = (pic: string, words: string) => (size: number) => (
  <View style={{ width: size, alignItems: "center" }}>
    <Pic id={pic} size={size * 0.62} />
    <Words size={Math.max(10, size * 0.14)}>{words}</Words>
  </View>
);

export function AbcOrder({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => abcRounds(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const words = rounds[round];
  const cards = useMemo(
    () =>
      words.map((w) => ({
        id: w,
        label: label(w),
        view: (size: number) => (
          <View style={{ width: size, alignItems: "center" }}>
            <Pic id={w} size={size * 0.55} />
            <T w={700} numberOfLines={1} adjustsFontSizeToFit style={{ fontSize: size * 0.2, color: C.ink }}>
              <T w={700} style={{ fontSize: size * 0.2, color: "#ea580c" }}>{label(w)[0]}</T>
              {label(w).slice(1)}
            </T>
          </View>
        ),
      })),
    [words],
  );
  const firsts = words.map((w) => label(w)[0].toUpperCase());
  return (
    <>
      <RoundDots total={total} done={round} />
      {difficulty <= 5 && (
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 2 }}>
          {ALPHABET.map((l) => (
            <T key={l} w={700} style={{ width: 22, textAlign: "center", fontSize: 15, borderRadius: 6, overflow: "hidden", color: firsts.includes(l) ? "#fff" : "#a8a29e", backgroundColor: firsts.includes(l) ? "#ea580c" : "transparent" }}>{l}</T>
          ))}
        </View>
      )}
      <OrderBoard key={round} cards={cards} seed={seed + round} miss={miss} wide wrongText={(n, placed) => `${placed ? "Next" : "First"} comes "${n.label}". ${n.label[0].toUpperCase()} comes first in the ABC.`} onFinish={() => { notify("A, B, C! In order!", true, 1200); void next(1300); }} />
    </>
  );
}

const dayColor = Object.fromEntries(DAYS.map((d) => [d.name, d.color]));
const monthPic = Object.fromEntries(MONTHS.map((m) => [m.name, m.pic]));

export function DaysMonths({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => dayRounds(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const r = rounds[round];
  const cards = useMemo(
    () =>
      r.names.map((name) => ({
        id: name,
        label: name,
        view: (size: number) =>
          r.kind === "days" ? (
            <View style={{ width: size, height: size, borderRadius: 12, alignItems: "center", justifyContent: "center", backgroundColor: dayColor[name] }}>
              <Words size={size * 0.28}>{name.slice(0, 3)}</Words>
              <Words size={size * 0.13}>{name}</Words>
            </View>
          ) : (
            <View style={{ width: size, alignItems: "center" }}>
              <Pic id={monthPic[name]} size={size * 0.52} />
              <Words size={size * 0.24}>{name.slice(0, 3)}</Words>
            </View>
          ),
      })),
    [r],
  );
  return (
    <>
      <RoundDots total={total} done={round} />
      <Big size={24}>{`Start with ${r.names[0]}`}</Big>
      <OrderBoard key={round} cards={cards} seed={seed + round} miss={miss} wrongText={(n, placed) => `What comes ${placed ? "next" : "first"}? It is ${n.label}.`} onFinish={() => { notify(r.kind === "days" ? "The days are in order!" : "The months are in order!", true, 1200); void next(1300); }} />
    </>
  );
}

export function FirstNextLast({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => stepRounds(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const r = rounds[round];
  const cards = useMemo(() => r.steps.map((s, i) => ({ id: `${i}`, label: s.words, view: picCard(s.pic, s.words) })), [r]);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Big size={24}>{r.name}</Big>
      <OrderBoard key={round} cards={cards} seed={seed + round} miss={miss} wrongText={(n, placed) => `What comes ${placed ? "next" : "first"}? Look for "${n.label}".`} onFinish={() => { notify("Just right!", true, 1200); void next(1300); }} />
    </>
  );
}

export function PlanetLine({ seed, difficulty, onDone }: PlayProps) {
  const n = difficulty <= 3 ? 4 : difficulty <= 7 ? 6 : 8;
  const { round, total, miss, next } = useRounds(2, onDone);
  const planets = useMemo(() => PLANETS.slice(0, n), [n]);
  const cards = useMemo(
    () =>
      planets.map((p) => ({
        id: p.name,
        label: p.name,
        view: (size: number) => (
          <View style={{ width: size, alignItems: "center" }}>
            <Planet name={p.name} size={size * 0.7} />
            <Words size={Math.max(9, size * 0.16)}>{p.name}</Words>
          </View>
        ),
      })),
    [planets],
  );
  return (
    <>
      <RoundDots total={total} done={round} />
      {difficulty <= 5 && (
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 4, backgroundColor: "#1e1b4b", borderRadius: 16, paddingHorizontal: 10, paddingVertical: 4 }}>
          <Pic id="sun" size={36} />
          {planets.map((p) => (
            <View key={p.name} style={{ alignItems: "center" }}>
              <Planet name={p.name} size={30} />
              <T w={700} style={{ fontSize: 11, color: "#fff" }}>{p.name}</T>
            </View>
          ))}
        </View>
      )}
      <OrderBoard key={round} cards={cards} seed={seed + round * 7} miss={miss} wrongText={(c, placed) => `The ${placed ? "next" : "first"} planet from the Sun is ${c.label}.`} onFinish={() => { notify("All the planets are lined up!", true, 1300); void next(1300); }} />
    </>
  );
}

type Story = ReturnType<typeof storyRounds>["rounds"][number];

/** First the child sees the story in order. Then the cards mix up. */
function StoryRound({ r, seed, miss, onDone }: { r: Story; seed: number; miss: () => void; onDone: () => void }) {
  const [look, setLook] = useState(true);
  const { width } = useWindowDimensions();
  const cell = Math.min(120, (width - 32 - 20) / 3);
  const cards = useMemo(() => r.steps.map((s, i) => ({ id: `${i}`, label: s.words, view: picCard(s.pic, s.words) })), [r]);
  return (
    <>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <Pic id={r.pic} size={36} />
        <Big size={22}>{r.name}</Big>
      </View>
      {look ? (
        <>
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10, alignSelf: "stretch" }}>
            {r.steps.map((s, i) => (
              <View key={i} style={{ width: cell, height: cell * 1.25, backgroundColor: C.card, borderWidth: 4, borderColor: "#e4e5f0", borderRadius: 18, alignItems: "center", justifyContent: "center" }}>
                {picCard(s.pic, s.words)(cell - 16)}
                <T w={700} style={{ position: "absolute", top: 2, left: 8, fontSize: 13, color: C.muted }}>{i + 1}</T>
              </View>
            ))}
          </View>
          <Pressable onPress={() => setLook(false)} style={{ backgroundColor: C.go, borderRadius: 999, paddingHorizontal: 24, paddingVertical: 14 }}>
            <T w={700} style={{ fontSize: 19, color: "#fff" }}>Ready! Mix them up ▶︎</T>
          </Pressable>
        </>
      ) : (
        <OrderBoard cards={cards} seed={seed} miss={miss} wide wrongText={(n) => `What happens next? "${n.label}"`} onFinish={onDone} />
      )}
    </>
  );
}

export function StoryOrder({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => storyRounds(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <StoryRound key={round} r={rounds[round]} seed={seed + round} miss={miss} onDone={() => { notify("The end! Well told!", true, 1300); void next(1400); }} />
    </>
  );
}

export function FindTwins({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => twinRounds(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const r = rounds[round];
  const n = r.tiles.length;
  return (
    <>
      <RoundDots total={total} done={round} />
      <Big size={24}>{r.theme}</Big>
      <TapAllBoard key={round} cols={n === 6 || n === 9 ? 3 : 4} things={r.tiles.map((t) => ({ id: t.key, good: t.twin, label: label(t.id), view: (size) => <Pic id={t.id} size={size} /> }))} miss={miss} wrongText={() => "There is only one of those. Find the two that are the same."} onFinish={() => { notify("Twins found!", true, 1200); void next(1300); }} />
    </>
  );
}

const bySense = Object.fromEntries(SENSES.map((s) => [s.id, s]));
const zoneHead = (pic: string, name: string) => (width: number, k: number) => (
  <View style={{ alignItems: "center" }}>
    <Pic id={pic} size={44 * k} />
    <ZoneName name={name} width={width} size={15} />
  </View>
);

export function FiveSenses({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => sensePuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const r = puzzle.rounds[round];
  const senseOf = Object.fromEntries(r.things.map((t) => [t.id, t.sense]));
  return (
    <>
      <RoundDots total={total} done={round} />
      <SortBoard key={round} items={r.things.map((t) => ({ id: t.id, label: label(t.id), view: (size) => <Pic id={t.id} size={size} /> }))} zones={r.senses.map((s) => ({ id: s, label: s, head: zoneHead(bySense[s].pic, s) }))} fits={(item, zone) => senseOf[item] === zone} wrongText={(item) => `We ${senseOf[item.id]} a ${item.label}.`} miss={miss} onFinish={() => { notify("Great senses!", true, 1300); void next(1300); }} />
    </>
  );
}

export function MyFamily({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => familyPuzzle(seed, difficulty), [seed, difficulty]);
  const misses = useRef(0);
  // The spots are in a different order from the people in the tray.
  const zones = [...puzzle.people].sort().map((id) => ({
    id,
    label: nice(id),
    head: (_width: number, k: number) => (
      <View style={{ alignItems: "center" }}>
        {puzzle.hint !== "none" && <View style={{ opacity: puzzle.hint === "faint" ? 0.3 : 1 }}><Pic id={id} size={40 * k} /></View>}
        <T w={700} numberOfLines={1} adjustsFontSizeToFit style={{ fontSize: 15, alignSelf: "stretch", textAlign: "center", color: C.ink }}>{nice(id)}</T>
      </View>
    ),
  }));
  return (
    <>
      <Big size={24}>My Family</Big>
      <SortBoard items={puzzle.people.map((id) => ({ id, label: nice(id), view: (size) => <Pic id={id} size={size} /> }))} zones={zones} fits={(item, zone) => item === zone} wrongText={(item) => `This is ${item.label}. Find the ${item.label} spot.`} miss={() => { misses.current += 1; }} onFinish={() => { notify("What a lovely family!", true, 1400); setTimeout(() => onDone({ mistakes: misses.current }), 1300); }} />
    </>
  );
}

/** n shown as dots, a dice, a ten frame, a domino, or n small pictures. */
function Count({ n, thing, kind }: { n: number; thing: string | null; kind: SpotKind }) {
  if (kind === "dice") return <DiceFace n={n} size={46} />;
  if (kind === "frame") return <TenFrame on={filled(n)} width={110} color="#f97316" />;
  if (kind === "domino") {
    const left = Math.min(6, Math.ceil(n / 2));
    return (
      <View style={{ flexDirection: "row", gap: 2, padding: 3, backgroundColor: C.ink, borderRadius: 10 }}>
        <DiceFace n={left} size={36} />
        {n - left > 0 ? <DiceFace n={n - left} size={36} /> : <View style={{ width: 36, height: 36, backgroundColor: "#fff", borderRadius: 8 }} />}
      </View>
    );
  }
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 4, width: 126 }}>
      {Array.from({ length: n }, (_, i) => (thing && kind === "thing" ? <Pic key={i} id={thing} size={22} /> : <View key={i} style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: "#f97316" }} />))}
    </View>
  );
}

export function NumberCards({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => numberPuzzle(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const r = puzzle.rounds[round];
  const zones = [...r.numbers].sort((a, b) => a - b);
  return (
    <>
      <RoundDots total={total} done={round} />
      <SortBoard
        key={round}
        items={r.numbers.map((n) => ({
          id: String(n),
          label: NUMBER_WORDS[n],
          view: (size) => (
            <View style={{ width: size, alignItems: "center" }}>
              {puzzle.showDigit && <T w={700} style={{ fontSize: size * 0.48, lineHeight: size * 0.58, color: "#16a34a" }}>{n}</T>}
              <T w={700} style={{ fontSize: size * 0.22, color: C.ink }}>{NUMBER_WORDS[n]}</T>
            </View>
          ),
        }))}
        zones={zones.map((n) => ({ id: String(n), label: `${n} things`, head: () => <Count n={n} thing={r.thing} kind={r.kinds[n]} /> }))}
        fits={(item, zone) => item === zone}
        wrongText={(item) => `${item.label}? Count again.`}
        miss={miss}
        onFinish={() => { notify("Good counting!", true, 1300); void next(1300); }}
      />
    </>
  );
}
