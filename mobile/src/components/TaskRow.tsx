import { Pressable, View, type GestureResponderEvent } from "react-native";
import { formatWait, type Check } from "@shared/rules";
import type { Activity } from "@shared/types";
import Art, { Icon, plain } from "@/art";
import { useTheme } from "@/lib/theme";
import { Stars, T } from "./ui";

/** One thing to do today: its drawing, its stars and a tick. */
export default function TaskRow({ activity, doneToday, maxPerDay, check, onTap }: { activity: Activity; doneToday: number; maxPerDay: number; check: Check; onTap: (e: GestureResponderEvent) => void }) {
  const t = useTheme();
  const good = activity.kind === "good";
  const done = doneToday > 0;
  // The short break after any tap is said once above the list, not on every row.
  const wait = !check.ok && check.reason === "same" ? formatWait(check.waitMs) : null;
  const note = wait ? `Again in ${wait}` : !check.ok && check.reason === "daily" ? "Done for today" : good && maxPerDay > 1 && done ? `${doneToday} of ${maxPerDay} today` : null;

  return (
    <Pressable
      accessibilityLabel={`${plain(activity.name)}, ${activity.points} stars${note ? `, ${note}` : ""}`}
      onPress={onTap}
      style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: 10, padding: 10, borderRadius: 20, backgroundColor: t.card, boxShadow: `0 4px 0 ${t.line}`, transform: [{ scale: pressed ? 0.97 : 1 }] })}
    >
      <Art emoji={activity.emoji} size={44} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <T w={700} numberOfLines={2} style={{ fontSize: 16 }}>
          {plain(activity.name)}
        </T>
        {note && (
          <T w={600} style={{ fontSize: 12, color: t.soft, fontVariant: ["tabular-nums"] }}>
            {note}
          </T>
        )}
      </View>
      <Stars size={14}>{activity.points > 0 ? `+${activity.points}` : activity.points}</Stars>
      {good && (
        <View style={{ width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center", borderWidth: 3, borderColor: done ? "#15803d" : t.line, backgroundColor: done ? "#15803d" : "transparent" }}>
          {/* An empty ring until it is done, so it cannot be read as finished already. */}
          {done && <Icon name="check" size={20} color="#fff" />}
        </View>
      )}
    </Pressable>
  );
}
