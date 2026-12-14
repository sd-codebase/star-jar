import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, type ComponentRef } from "react";
import { Pressable, ScrollView, View, useWindowDimensions } from "react-native";
import { Icon } from "@/art";
import { T } from "@/components/ui";
import { activity, PLAYS } from "@/learn/registry";
import { GameIcon, HeartButton, UiIcon } from "@/learn/screens";
import { useProgress } from "@/learn/store";
import { Screen } from "@/learn/ui";
import { useTheme } from "@/lib/theme";
import { MAX_LEVEL } from "@learn/shared/progress-merge";

/** How far across the page each step of the road sits, from the bottom up. */
const BENDS = [0.72, 0.5, 0.3, 0.44, 0.66, 0.74, 0.54, 0.32, 0.28, 0.5];
const STEP = 76;

/** The ten levels as a winding road, first at the bottom. */
export default function LevelPicker() {
  const router = useRouter();
  const t = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { progress } = useProgress();
  const { width } = useWindowDimensions();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const a = activity(id);
  const stars = progress.games[id]?.levels ?? {};
  const road = Math.min(width, 560) - 32;
  const levels = Array.from({ length: MAX_LEVEL }, (_, i) => i + 1);
  // The first level not yet done; all done: the last.
  const next = levels.find((n) => !stars[String(n)]) ?? MAX_LEVEL;

  // Open with the next level in view.
  useEffect(() => {
    const timer = setTimeout(() => scroll.current?.scrollTo({ y: Math.max(0, (MAX_LEVEL - next - 2) * STEP), animated: false }), 0);
    return () => clearTimeout(timer);
  }, [next]);

  if (!a) return null;
  const play = (level: number | "surprise") => router.push(`/learn/game/${id}/${level}`);
  return (
    <Screen title={a.title} onBack={() => router.back()} right={<HeartButton id={id} size={46} />}>
      {!PLAYS[id] ? (
        <T w={600} style={{ fontSize: 18, color: t.soft, textAlign: "center" }}>Not converted yet.</T>
      ) : (
        <>
          <ScrollView showsVerticalScrollIndicator={false} ref={scroll} style={{ alignSelf: "stretch" }} contentContainerStyle={{ alignItems: "center", paddingVertical: 12 }}>
            <GameIcon id={id} size={90} />
            <View style={{ width: road, height: STEP * MAX_LEVEL }}>
              {levels.map((n) => {
                const s = stars[String(n)] ?? 0;
                const now = n === next && !s;
                return (
                  <View key={n} style={{ position: "absolute", top: (MAX_LEVEL - n) * STEP, left: BENDS[(n - 1) % BENDS.length] * road - 30, flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <Pressable
                      accessibilityLabel={`Level ${n}, ${s} stars`}
                      onPress={() => play(n)}
                      style={({ pressed }) => ({ width: 60, height: 60, borderRadius: 30, alignItems: "center", justifyContent: "center", backgroundColor: now ? t.sun : s ? t.main : t.card, borderWidth: 3, borderStyle: s || now ? "dashed" : "solid", borderColor: s || now ? t.card : t.line, boxShadow: `0 4px 0 ${t.line}`, transform: [{ scale: pressed ? 0.92 : 1 }] })}
                    >
                      <T w={700} style={{ fontSize: 22, color: now ? t.onSun : s ? t.onMain : t.ink }}>{n}</T>
                    </Pressable>
                    {s > 0 && (
                      <View style={{ flexDirection: "row" }}>
                        {[1, 2, 3].map((k) => (
                          <Icon key={k} name="star" size={15} color={k <= s ? "#f5a300" : t.line} fill />
                        ))}
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          </ScrollView>
          <View style={{ alignSelf: "stretch", gap: 10 }}>
            <Pressable onPress={() => play(next)} style={{ borderRadius: 999, paddingVertical: 14, alignItems: "center", backgroundColor: t.main }}>
              <T w={700} style={{ fontSize: 19, color: t.onMain }}>Play level {next}</T>
            </Pressable>
            <Pressable onPress={() => play("surprise")} style={{ flexDirection: "row", gap: 8, borderRadius: 999, paddingVertical: 10, alignItems: "center", justifyContent: "center", backgroundColor: t.card }}>
              <UiIcon name="gift" size={24} />
              <T w={700} style={{ fontSize: 17 }}>Surprise me</T>
            </Pressable>
          </View>
        </>
      )}
    </Screen>
  );
}
