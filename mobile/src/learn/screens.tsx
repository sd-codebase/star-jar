import { useRouter } from "expo-router";
import { Pressable, View, useWindowDimensions } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SvgXml } from "react-native-svg";
import { Stars, T } from "@/components/ui";
import { useTheme } from "@/lib/theme";
import ICONS from "./generated/icons.json";
import type { Activity } from "./registry";
import { PLAYS } from "./registry";
import { useProgress } from "./store";
import { GROUPS } from "@learn/games/types";

export const UiIcon = ({ name, size = 28 }: { name: keyof typeof ICONS.ui; size?: number }) => <SvgXml xml={ICONS.ui[name]} width={size} height={size} />;
export const GameIcon = ({ id, size }: { id: string; size: number }) => <SvgXml xml={(ICONS.games as Record<string, string>)[id]} width={size} height={size} />;
export const GroupIcon = ({ id, size }: { id: string; size: number }) => <SvgXml xml={(ICONS.groups as Record<string, string>)[id]} width={size} height={size} />;

export function HeartButton({ id, size = 40 }: { id: string; size?: number }) {
  const { favorites, toggle } = useProgress();
  const t = useTheme();
  const on = favorites.includes(id);
  return (
    <Pressable accessibilityLabel={on ? "Remove from favourites" : "Add to favourites"} hitSlop={8} onPress={() => toggle(id)} style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: t.card, alignItems: "center", justifyContent: "center" }}>
      <UiIcon name={on ? "heart" : "heart-off"} size={size * 0.6} />
    </Pressable>
  );
}

/** Activities as cards, two or three across, each edged in its group's colour. */
export function Cards({ list }: { list: Activity[] }) {
  const router = useRouter();
  const { progress } = useProgress();
  const { width } = useWindowDimensions();
  const t = useTheme();
  const cols = width > 600 ? 3 : 2;
  const card = Math.floor((width - 32 - 12 * (cols - 1)) / cols);
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
      {list.map((a, i) => {
        const done = Object.keys(progress.games[a.id]?.levels ?? {}).length;
        return (
          <Animated.View key={a.id} entering={FadeInDown.delay(Math.min(i, 10) * 30)} style={{ width: card }}>
            <Pressable onPress={() => router.push(`/learn/game/${a.id}`)} style={({ pressed }) => ({ flexGrow: 1, alignItems: "center", gap: 6, minHeight: 148, padding: 10, paddingTop: 14, borderRadius: 20, borderTopWidth: 6, borderColor: GROUPS.find((g) => g.id === a.group)?.color, backgroundColor: t.card, opacity: PLAYS[a.id] ? 1 : 0.45, transform: [{ scale: pressed ? 0.96 : 1 }] })}>
              <GameIcon id={a.id} size={76} />
              <T w={700} style={{ fontSize: 15, textAlign: "center" }}>{a.title}</T>
              {done > 0 && <Stars size={13} w={600} color={t.soft}>{done}/10</Stars>}
            </Pressable>
            <View style={{ position: "absolute", top: 12, right: 6 }}>
              <HeartButton id={a.id} size={32} />
            </View>
          </Animated.View>
        );
      })}
    </View>
  );
}
