import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, View, useWindowDimensions } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Icon } from "@/art";
import { TabBar } from "@/components/page";
import { T } from "@/components/ui";
import { notify } from "@/learn/notify";
import { useChild, useReading } from "@/learn/store";
import { syncStories, useLibrary, type Story } from "@/learn/story/library";
import { StoryPic } from "@/learn/story/Picture";
import Scene from "@/learn/story/Scene";
import { Screen } from "@/learn/ui";
import { useTheme } from "@/lib/theme";

const FILTERS = [
  { id: "all", title: "All" },
  { id: "short", title: "Short" },
  { id: "long", title: "Longer" },
  { id: "read", title: "Read" },
] as const;

/** The Story Library: books on shelves. */
export default function Shelf() {
  const router = useRouter();
  const stories = useLibrary((s) => s.stories);
  const read = useReading((s) => s.read)[useChild().id] ?? [];
  const { width } = useWindowDimensions();
  const book = (Math.min(width, 560) - 32 - 12) / 2;
  const [getting, setGetting] = useState<string | null>(null);

  const more = async () => {
    setGetting("Syncing…");
    try {
      const { added, removed } = await syncStories((done, total) => setGetting(total ? `Getting ${done} of ${total}` : "Almost done…"));
      const said = [added && `${added} new ${added === 1 ? "story" : "stories"}`, removed && `${removed} taken away`].filter(Boolean).join(", ");
      notify(said ? `${said}!` : "Your stories are up to date.", true, 2500);
    } catch {
      notify("Could not get them. Check the internet and try again.", false, 3000);
    }
    setGetting(null);
  };

  const t = useTheme();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const shown = stories.filter((s) => (filter === "all" ? true : filter === "read" ? read.includes(s.id) : (s.shelf === "long" ? "long" : "short") === filter));

  return (
    <Screen title="Story Library" instruction="Tap any word to hear it." onBack={() => router.back()} footer={<TabBar current="stories" />}>
      <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap", justifyContent: "center", marginTop: 10 }}>
        {FILTERS.map((f) => (
          <Pressable key={f.id} accessibilityState={{ selected: filter === f.id }} onPress={() => setFilter(f.id)} style={{ borderRadius: 999, paddingHorizontal: 16, paddingVertical: 7, borderWidth: 2, borderColor: filter === f.id ? t.main : t.line, backgroundColor: filter === f.id ? t.main : t.card }}>
            <T w={700} style={{ fontSize: 14, color: filter === f.id ? t.onMain : t.ink }}>{f.title}</T>
          </Pressable>
        ))}
      </View>
      <ScrollView showsVerticalScrollIndicator={false} key={filter} style={{ alignSelf: "stretch" }} contentContainerStyle={{ gap: 16, paddingBottom: 24, alignItems: "center" }}>
        <View style={{ width: book * 2 + 12, flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
          {shown.map((s, i) => (
            <Animated.View key={s.id} entering={FadeInDown.delay(Math.min(i, 8) * 60)}>
              <Book story={s} width={book} read={read.includes(s.id)} onPress={() => router.push(`/learn/stories/${s.id}`)} />
            </Animated.View>
          ))}
        </View>
        {!shown.length && <T w={600} style={{ color: t.soft, paddingVertical: 24 }}>No stories here yet.</T>}
        <Pressable disabled={!!getting} onPress={more} style={{ alignSelf: "stretch", flexDirection: "row", gap: 10, alignItems: "center", justifyContent: "center", borderRadius: 999, backgroundColor: t.main, paddingVertical: 14 }}>
          {getting && <ActivityIndicator color={t.onMain} />}
          <T w={700} style={{ color: t.onMain, fontSize: 18 }}>{getting ?? "Sync Stories"}</T>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

function Book({ story: s, width, read, onPress }: { story: Story; width: number; read: boolean; onPress: () => void }) {
  const t = useTheme();
  const art = width - 12;
  return (
    <Pressable accessibilityLabel={read ? `${s.title}, read` : s.title} onPress={onPress} style={({ pressed }) => ({ width, padding: 6, gap: 6, borderRadius: 20, backgroundColor: t.card, transform: [{ scale: pressed ? 0.96 : 1 }] })}>
      <View style={{ height: art * 1.05, borderRadius: 16, backgroundColor: s.color, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        {s.cover ? (
          <Scene picture={s.cover} width={Math.max(art, (art * 1.05 * s.cover.w) / s.cover.h)} />
        ) : (
          <View style={{ backgroundColor: "rgba(255,255,255,0.9)", borderRadius: 999, padding: art * 0.08 }}>
            <StoryPic id={s.pic} size={art * 0.46} />
          </View>
        )}
        {read && (
          <View style={{ position: "absolute", top: 6, right: 6, width: 26, height: 26, borderRadius: 13, backgroundColor: "#15803d", alignItems: "center", justifyContent: "center" }}>
            <Icon name="check" size={16} color="#fff" />
          </View>
        )}
      </View>
      <View style={{ minHeight: 40, justifyContent: "center" }}>
        <T w={700} style={{ fontSize: 14, textAlign: "center" }}>{s.title}</T>
      </View>
    </Pressable>
  );
}
