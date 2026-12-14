import { useEffect } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import Animated, { BounceIn, FadeIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Art from "@/art";
import { emitConfetti } from "@/components/Confetti";
import SkyBackground from "@/components/SkyBackground";
import { T } from "@/components/ui";
import { useTheme } from "@/lib/theme";

/** A level finished: its own page, with the stars and where to go next. */
export default function Celebration({ stars, level, onAgain, onNext, onHome }: { stars: number; level: number | null; onAgain: () => void; onNext?: () => void; onHome: () => void }) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  useEffect(() => {
    emitConfetti({ x: 0.5, y: 0.35, count: 90, spread: 100, velocity: 40, angle: 90, colors: ["#f472b6", "#facc15", "#4ade80", "#60a5fa", "#fb923c", "#a78bfa"] });
  }, []);
  const button = (label: string, onPress: () => void, main: boolean) => (
    <Pressable accessibilityLabel={label} onPress={onPress} style={({ pressed }) => ({ borderRadius: 999, paddingVertical: 15, alignItems: "center", backgroundColor: main ? t.main : t.card, boxShadow: `0 4px 0 ${t.line}`, transform: [{ scale: pressed ? 0.97 : 1 }] })}>
      <T w={700} style={{ fontSize: 19, color: main ? t.onMain : t.ink }}>{label}</T>
    </Pressable>
  );
  return (
    <Animated.View entering={FadeIn} style={StyleSheet.absoluteFill}>
      <SkyBackground />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20, paddingTop: insets.top + 24, paddingBottom: insets.bottom + 16, gap: 12 }}>
        <View style={{ flexGrow: 1, alignItems: "center", justifyContent: "center", gap: 18 }}>
          <Art name={stars === 3 ? "prize" : "party"} size={130} />
          <T w={700} style={{ fontSize: 32, lineHeight: 42, textAlign: "center" }}>{level === null ? (stars === 3 ? "Super!" : "Well done!") : `Level ${level} done!`}</T>
          <View style={{ flexDirection: "row", gap: 10 }}>
            {[1, 2, 3].map((n) => (
              <Animated.View key={n} entering={BounceIn.delay(300 + n * 250)}>
                <View style={{ opacity: n <= stars ? 1 : 0.2 }}>
                  <Art name="star" size={n === 2 ? 80 : 64} />
                </View>
              </Animated.View>
            ))}
          </View>
        </View>
        {onNext && button("Next level", onNext, true)}
        {button("Play again", onAgain, !onNext)}
        {button("Home", onHome, false)}
      </ScrollView>
    </Animated.View>
  );
}
