import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Pressable, ScrollView, View, useWindowDimensions } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import Art, { Icon } from "@/art";
import { PageHeader, RoundButton, TabBar } from "@/components/page";
import { useTheme } from "@/lib/theme";
import { Stars, T } from "@/components/ui";
import { syncGameAges, useActivities, useAllActivities } from "@/learn/ages";
import { Cards, GroupIcon, UiIcon } from "@/learn/screens";
import { play, setReading, useAdded, useChild, useChildren, useProgress, useReading } from "@/learn/store";
import { useStore } from "@/lib/store";
import { totalStars as jarTotal } from "@shared/rules";
import { GROUPS } from "@learn/games/types";
import { totalStars } from "@learn/shared/progress-merge";

export default function LearnHome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const child = useChild();
  const { progress, favorites } = useProgress();
  const several = useChildren().length > 1;
  const sound = useReading((s) => s.sound);
  const [view, setView] = useState<"mine" | "all" | "fav">("mine");
  const { width } = useWindowDimensions();
  // With several children and none chosen in Star Jar, ask who is playing.
  const chosen = useStore((s) => s.activeKidId);
  const ask = several && !chosen;
  const current = child.id;
  const mine = useActivities();
  const every = useAllActivities();
  useEffect(() => void syncGameAges(), []);
  // The same stars as on the child's jar page; stars from activities are counted on their own line.
  const jar = useStore((s) => (s.data?.kids.some((k) => `sj-${k.id}` === current) ? jarTotal(s.data.entries.filter((e) => `sj-${e.kidId}` === current)) : null));
  const learned = totalStars(progress);
  // Once per visit, and only with this page in front (not while a child is being added).
  useFocusEffect(
    useCallback(() => {
      if (!ask || useAdded.getState().playing) return;
      play(current); // Going back without picking keeps this child.
      router.push("/learn/who");
    }, [ask, current, router]),
  );
  const tile = (width - 32 - 12) / 2;
  const t = useTheme();
  const shown = view === "all" ? every : mine;
  const fav = favorites.flatMap((id) => every.find((a) => a.id === id) ?? []);
  const chip = (v: "mine" | "all" | "fav", label: string) => (
    <Pressable key={v} accessibilityState={{ selected: view === v }} onPress={() => setView(v)} style={{ borderRadius: 999, paddingHorizontal: 18, paddingVertical: 8, borderWidth: 2, borderColor: view === v ? t.main : t.line, backgroundColor: view === v ? t.main : t.card }}>
      <T w={700} style={{ fontSize: 15, color: view === v ? t.onMain : t.ink }}>{label}</T>
    </Pressable>
  );
  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <StatusBar style={t.dark ? "light" : "dark"} />
      <View style={{ paddingHorizontal: 16, paddingTop: insets.top + 8, paddingBottom: 10, gap: 12 }}>
        <PageHeader
          title={`Hi ${child.name}!`}
          subtitle={[jar !== null && learned ? `${learned} play stars` : null].filter(Boolean).join(" · ") || (several ? "Tap to change child" : undefined)}
          onBack={chosen ? undefined : () => router.replace("/")}
          left={
            <RoundButton label="Who is playing" onPress={() => several && router.push("/learn/who")}>
              <Art emoji={child.emoji} size={36} />
            </RoundButton>
          }
        >
          <View style={{ borderRadius: 999, backgroundColor: t.card, paddingHorizontal: 12, paddingVertical: 8 }}>
            <Stars size={17}>{jar ?? learned}</Stars>
          </View>
          <RoundButton label={sound ? "Sounds are on. Tap to turn them off." : "Sounds are off. Tap to turn them on."} onPress={() => setReading({ sound: !sound })}>
            <Art name={sound ? "bell" : "bell-off"} size={28} />
          </RoundButton>
        </PageHeader>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {chip("all", "All")}
          {chip("mine", "My")}
          {chip("fav", `Favourites${fav.length ? ` ${fav.length}` : ""}`)}
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} key={view} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 4, gap: 14, paddingBottom: 24 }}>
        {view === "fav" ? (
          fav.length ? (
            <Cards list={fav} />
          ) : (
            <View style={{ alignItems: "center", gap: 8, paddingVertical: 32 }}>
              <UiIcon name="heart-off" size={72} />
              <T w={700} style={{ fontSize: 18 }}>No favourites yet.</T>
              <T w={500} style={{ fontSize: 15, color: t.soft, textAlign: "center" }}>Tap the heart on an activity to keep it here.</T>
            </View>
          )
        ) : (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
            {GROUPS.filter((g) => shown.some((a) => a.group === g.id)).map((g, i) => {
              const list = shown.filter((a) => a.group === g.id);
              return (
                <Animated.View key={g.id} entering={FadeInDown.delay(i * 50)} style={{ width: tile }}>
                  <Pressable onPress={() => router.push(view === "all" ? `/learn/group/${g.id}?all=1` : `/learn/group/${g.id}`)} style={({ pressed }) => ({ flexGrow: 1, alignItems: "center", gap: 2, padding: 12, borderRadius: 22, borderBottomWidth: 6, borderColor: g.color, backgroundColor: t.card, transform: [{ scale: pressed ? 0.96 : 1 }] })}>
                    <GroupIcon id={g.id} size={80} />
                    <T w={700} style={{ fontSize: 16, textAlign: "center" }}>{g.title}</T>
                    <T w={600} style={{ fontSize: 12, color: t.soft }}>{list.length === 1 ? "1 activity" : `${list.length} activities`}</T>
                  </Pressable>
                </Animated.View>
              );
            })}
          </View>
        )}
        <Pressable onPress={() => router.push("/learn/grown-ups")} style={{ alignSelf: "center", paddingVertical: 8, paddingHorizontal: 16 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            <Icon name="lock" size={16} color={t.soft} />
            <T w={600} style={{ fontSize: 15, color: t.soft }}>Grown-ups</T>
          </View>
        </Pressable>
      </ScrollView>
      <TabBar current="learn" />
    </View>
  );
}
