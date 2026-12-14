import Art, { Icon } from "@/art";
import { createAudioPlayer, type AudioPlayer } from "expo-audio";
import { useCallback, useEffect, useRef, useState, type ComponentRef } from "react";
import { Pressable, ScrollView, View, useWindowDimensions } from "react-native";
import Svg, { Circle, Line, Path, Rect } from "react-native-svg";
import { T } from "@/components/ui";
import { sentenceOfWords } from "@learn/stories/sentences";
import { notify } from "../notify";
import { soundOn, sounds } from "../sounds";
import { markRead, setReading, useChild, useReading } from "../store";
import { C } from "../ui";
import { source, useLibrary, type Story } from "./library";
import { PartPicture } from "./Picture";

const GAP = 350;
const PART_GAP = 750;
const WORD = /[^\p{L}\p{N}'-]/gu;
const SIZES = [1, 1.2, 1.45];
const SPEEDS = [1, 0.85, 0.7];

/** "Read to me" and tapped words, from the same clips as the web. All of them are on the phone. */
function useVoice(story: Story) {
  const [playing, setPlaying] = useState(false);
  const [spot, setSpot] = useState<{ part: number; sentence: number } | null>(null);
  const words = useLibrary((s) => s.words);
  const player = useRef<AudioPlayer | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const at = useRef({ part: 0, sentence: 0 });

  const halt = useCallback(() => {
    clearTimeout(timer.current);
    // release() frees the phone's audio track; without it they pile up until no more can be made.
    player.current?.remove();
    player.current?.release();
    player.current = null;
  }, []);
  useEffect(() => halt, [halt]);

  const play = (hash: string, rate: number, onEnd?: () => void) => {
    halt();
    const p = createAudioPlayer(source(hash, "mp3"));
    player.current = p;
    p.addListener("playbackStatusUpdate", (s) => {
      if (player.current !== p) return;
      if (s.didJustFinish) onEnd?.();
      // A clip that fails never finishes: stop, so the button can start it again.
      else if (s.error) {
        halt();
        setPlaying(false);
        notify("Couldn't play the sound. Tap Read to me to try again.");
      }
    });
    p.shouldCorrectPitch = true;
    p.setPlaybackRate(rate);
    p.play();
  };

  const from = (next: { part: number; sentence: number }) => {
    const parts = story.clips!;
    at.current = next;
    setSpot(next);
    play(parts[next.part][next.sentence], useReading.getState().speed, () => {
      const last = next.sentence + 1 >= parts[next.part].length;
      const to = last ? { part: next.part + 1, sentence: 0 } : { part: next.part, sentence: next.sentence + 1 };
      if (to.part >= parts.length) {
        setPlaying(false);
        setSpot(null);
        at.current = { part: 0, sentence: 0 };
        return;
      }
      timer.current = setTimeout(() => from(to), last ? PART_GAP : GAP);
    });
  };

  return {
    playing,
    spot,
    toggle: () => {
      if (playing) {
        halt();
        return setPlaying(false);
      }
      if (!soundOn()) return notify("Sound is off. Tap the bell on the home page.", "info");
      setPlaying(true);
      from(at.current);
    },
    say: (word: string) => {
      const clip = words[word.replace(WORD, "").replace(/^['-]+|['-]+$/g, "").toLowerCase()];
      if (!clip || !soundOn()) return;
      setPlaying(false);
      play(clip, 0.85);
    },
  };
}

type TapProps = { text: string; part: number; said: string; onSay: (key: string, word: string) => void; reading: number | null; color: string; size: number; title?: boolean };

function TapText({ text, part, said, onSay, reading, color, size, title }: TapProps) {
  const words = text.split(/\s+/).filter(Boolean);
  const sentence = sentenceOfWords(text);
  const font = (title ? 25 : 18) * size;
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: title ? "center" : "flex-start" }}>
      {words.map((w, i) => (
        <Pressable
          key={i}
          onPress={() => onSay(`${part}:${i}`, w)}
          style={{ borderRadius: 8, paddingHorizontal: 3, backgroundColor: said === `${part}:${i}` ? "#ffe36e" : reading === sentence[i] ? `${color}33` : "transparent" }}
        >
          <T w={title ? 700 : 500} style={{ fontSize: font, lineHeight: font * 1.5, color: C.ink }}>{w}</T>
        </Pressable>
      ))}
    </View>
  );
}

/** A framed picture of hills and a sun; crossed out when the pictures are hidden. */
function PicturesIcon({ on }: { on: boolean }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <Rect x={2} y={3.5} width={20} height={17} rx={4} fill={on ? "#bfe6ff" : "#eee9ea"} />
      <Circle cx={8} cy={9} r={2.2} fill={on ? "#ffb703" : "#b9b1b6"} />
      <Path d="M2.5 18 L9 12.5 L12.5 15.5 L16 11 L21.5 17 V17 C21.5 19 20 20.5 18 20.5 H6 C4 20.5 2.5 19.5 2.5 18 Z" fill={on ? "#22c55e" : "#b9b1b6"} />
      <Rect x={2} y={3.5} width={20} height={17} rx={4} fill="none" stroke={C.ink} strokeWidth={2} />
      {!on && <Line x1={3} y1={22} x2={21} y2={2} stroke="#dc2626" strokeWidth={2.6} strokeLinecap="round" />}
    </Svg>
  );
}

const Round = ({ label, onPress, children }: { label: string; onPress: () => void; children: React.ReactNode }) => (
  <Pressable accessibilityLabel={label} onPress={onPress} style={{ flexDirection: "row", alignItems: "center", gap: 6, borderRadius: 999, backgroundColor: C.card, paddingHorizontal: 11, paddingVertical: 10, boxShadow: "0 3px 0 rgba(58,46,87,0.14)" }}>
    {children}
  </Pressable>
);

export default function StoryReader({ story, onNext, onShelf }: { story: Story; onNext: () => void; onShelf: () => void }) {
  const { width, height } = useWindowDimensions();
  const inner = Math.min(560, width - 32);
  const { size, pics, speed } = useReading();
  const child = useChild().id;
  const voice = useVoice(story);
  const [said, setSaid] = useState("");
  /** Parts on screen: only their pictures move. */
  const [seen, setSeen] = useState<[number, number]>([0, height]);
  const [tops, setTops] = useState<Record<number, { y: number; h: number }>>({});
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const cheered = useRef(false);

  const say = (key: string, word: string) => {
    setSaid(key);
    voice.say(word);
  };

  // Keep the part being read on screen.
  const reading = voice.spot?.part;
  const readingTop = reading === undefined ? undefined : tops[reading]?.y;
  useEffect(() => {
    if (readingTop !== undefined) scroll.current?.scrollTo({ y: Math.max(0, readingTop - 8), animated: true });
  }, [readingTop]);

  const onScreen = (i: number) => {
    const at = tops[i];
    return at ? at.y < seen[1] && at.y + at.h > seen[0] : i === 0;
  };

  return (
    <View style={{ flex: 1, alignSelf: "stretch" }}>
      <ScrollView showsVerticalScrollIndicator={false}
        ref={scroll}
        scrollEventThrottle={200}
        onScroll={({ nativeEvent: { contentOffset, layoutMeasurement, contentSize } }) => {
          setSeen([contentOffset.y, contentOffset.y + layoutMeasurement.height]);
          // Reading to the end counts the story as read.
          if (!cheered.current && contentOffset.y + layoutMeasurement.height > contentSize.height - 120) {
            cheered.current = true;
            markRead(child, story.id);
            sounds.win();
          }
        }}
        contentContainerStyle={{ alignItems: "center", paddingTop: 12, paddingBottom: 16, gap: 20 }}
      >
        {story.parts.map((p, i) => (
          <View
            key={i}
            onLayout={({ nativeEvent: { layout } }) => setTops((t) => ({ ...t, [i]: { y: layout.y, h: layout.height } }))}
            style={{ width: inner, borderRadius: 22, overflow: "hidden", backgroundColor: C.card }}
          >
            {pics && <PartPicture part={p} width={inner} live={onScreen(i)} />}
            <View style={{ padding: 14, gap: 8 }}>
              {i === 0 && <TapText title text={story.title} part={-1} said={said} onSay={say} reading={null} color={story.color} size={size} />}
              <TapText text={p.text} part={i} said={said} onSay={say} reading={voice.spot?.part === i ? voice.spot.sentence : null} color={story.color} size={size} />
            </View>
          </View>
        ))}
        <View style={{ width: inner, alignItems: "center", gap: 12, backgroundColor: C.card, borderRadius: 22, padding: 18 }}>
          <View style={{ flexDirection: "row", gap: 6 }}>
            {[0, 1, 2].map((i) => (
              <Art key={i} name="star" size={40} />
            ))}
          </View>
          <T w={700} style={{ fontSize: 26, color: C.ink }}>The End</T>
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
            <Round label="Read again" onPress={() => scroll.current?.scrollTo({ y: 0, animated: true })}>
              <T w={700} style={{ fontSize: 16, color: C.ink }}>Read again</T>
            </Round>
            <Pressable onPress={onNext} style={{ borderRadius: 999, backgroundColor: C.go, paddingHorizontal: 18, paddingVertical: 10 }}>
              <T w={700} style={{ fontSize: 16, color: "#fff" }}>Next story</T>
            </Pressable>
          </View>
          <Pressable onPress={onShelf}>
            <T w={600} style={{ fontSize: 15, color: C.muted }}>Back to the library</T>
          </Pressable>
        </View>
      </ScrollView>
      {/* A bar of its own, so the buttons never cover the words. */}
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingTop: 8, paddingBottom: 4 }}>
        <Round label="Text size" onPress={() => setReading({ size: SIZES[(SIZES.indexOf(size) + 1) % SIZES.length] })}>
          <T w={700} style={{ fontSize: 17, color: C.ink }}>Aa</T>
        </Round>
        <Round label={pics ? "Hide pictures" : "Show pictures"} onPress={() => setReading({ pics: !pics })}>
          <PicturesIcon on={pics} />
        </Round>
        <Round label="Talking speed" onPress={() => setReading({ speed: SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length] })}>
          <Art name={speed === 1 ? "rabbit" : "turtle"} size={26} />
          <T w={700} style={{ fontSize: 15, color: C.ink }}>{speed === 1 ? "1×" : `${speed}×`}</T>
        </Round>
        <View style={{ flex: 1 }} />
        {story.clips && (
          <Pressable onPress={voice.toggle} style={{ borderRadius: 999, backgroundColor: story.color, paddingHorizontal: 14, paddingVertical: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <Icon name={voice.playing ? "pause" : "play"} size={16} color="#fff" fill={!voice.playing} />
              <T w={700} numberOfLines={1} style={{ color: "#fff", fontSize: 16 }}>{voice.playing ? "Pause" : voice.spot ? "Go on" : "Read to me"}</T>
            </View>
          </Pressable>
        )}
      </View>
    </View>
  );
}


