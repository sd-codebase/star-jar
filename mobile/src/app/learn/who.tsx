import Art from "@/art";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, View, useWindowDimensions } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Stars, T } from "@/components/ui";
import { play, useChildren, useProgressOf } from "@/learn/store";
import { Screen } from "@/learn/ui";
import { useStore } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import { totalStars as jarTotal } from "@shared/rules";
import { totalStars } from "@learn/shared/progress-merge";

/** Each child taps their own face. */
export default function Who() {
  const router = useRouter();
  const t = useTheme();
  const children = useChildren();
  const progress = useProgressOf();
  // A Star Jar child shows the same stars as on their jar; others show what they won in activities.
  const data = useStore((s) => s.data);
  const stars = (id: string) => (data?.kids.some((k) => `sj-${k.id}` === id) ? jarTotal(data.entries.filter((e) => `sj-${e.kidId}` === id)) : progress[id] ? totalStars(progress[id]) : 0);
  const { width } = useWindowDimensions();
  const card = (Math.min(width, 560) - 32 - 12) / 2;
  return (
    <Screen title="Who is playing?" onBack={() => router.back()}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ alignSelf: "stretch" }} contentContainerStyle={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, paddingVertical: 16 }}>
        {children.map((c, i) => (
          <Animated.View key={c.id} entering={FadeInDown.delay(i * 60)}>
            <Pressable
              accessibilityLabel={c.name}
              onPress={() => {
                play(c.id);
                router.back();
              }}
              style={({ pressed }) => ({ width: card, alignItems: "center", gap: 4, padding: 16, borderRadius: 24, backgroundColor: t.card, transform: [{ scale: pressed ? 0.96 : 1 }] })}
            >
              <Art emoji={c.emoji} size={64} />
              <T w={700} style={{ fontSize: 20, textAlign: "center" }}>{c.name}</T>
              <Stars size={16} color={t.ink}>{stars(c.id)}</Stars>
            </Pressable>
          </Animated.View>
        ))}
        <View style={{ width: "100%" }}>
          <T w={500} style={{ fontSize: 14, color: t.soft, textAlign: "center" }}>Grown-ups can add children in the Grown-ups area.</T>
        </View>
      </ScrollView>
    </Screen>
  );
}
