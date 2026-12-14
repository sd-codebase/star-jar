import { useRouter, usePathname } from "expo-router";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon } from "@/art";
import { sounds } from "@/lib/fx";
import { useData, useStore } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import { T } from "./ui";

/** A round button in a page header. */
export function RoundButton({ label, onPress, children }: { label: string; onPress: () => void; children: React.ReactNode }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityLabel={label}
      hitSlop={4}
      onPress={onPress}
      style={({ pressed }) => ({ width: 46, height: 46, borderRadius: 23, backgroundColor: t.card, alignItems: "center", justifyContent: "center", boxShadow: `0 4px 0 ${t.line}`, transform: [{ scale: pressed ? 0.93 : 1 }] })}
    >
      {children}
    </Pressable>
  );
}

/** Back button, title and line under it, then whatever sits on the right. */
export function PageHeader({ title, subtitle, onBack, left, children }: { title: string; subtitle?: string; onBack?: () => void; left?: React.ReactNode; children?: React.ReactNode }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      {onBack && (
        <RoundButton label="Back" onPress={onBack}>
          <Icon name="back" size={22} color={t.ink} />
        </RoundButton>
      )}
      {left}
      <View style={{ flex: 1, minWidth: 0 }}>
        <T w={700} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7} style={{ fontSize: 24, lineHeight: 31 }}>
          {title}
        </T>
        {subtitle ? (
          <T w={600} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75} style={{ fontSize: 13, color: t.soft }}>
            {subtitle}
          </T>
        ) : null}
      </View>
      {children}
    </View>
  );
}

type Tab = "jar" | "learn" | "stories" | "videos";

/** My Jar, Learn, Stories, Videos along the bottom of the child's main pages. */
export function TabBar({ current }: { current: Tab }) {
  const t = useTheme();
  const router = useRouter();
  const path = usePathname();
  const insets = useSafeAreaInsets();
  const kid = useStore((s) => s.activeKidId);
  const videos = useData()?.features?.videos === true;

  const tabs: { id: Tab; label: string; icon: "star" | "book" | "page" | "play" }[] = [
    ...(kid ? [{ id: "jar" as const, label: "My Jar", icon: "star" as const }] : []),
    { id: "learn", label: "Learn", icon: "book" },
    { id: "stories", label: "Stories", icon: "page" },
    ...(kid && videos ? [{ id: "videos" as const, label: "Videos", icon: "play" as const }] : []),
  ];

  const go = (tab: Tab) => {
    if (tab === current) return;
    sounds.tap();
    // Under every other tab sits the child's jar; stories sit on top of the Learn page.
    const jar = kid ? ({ pathname: "/kid/[id]", params: { id: kid } } as const) : null;
    if (tab === "jar") return jar && router.dismissTo(jar);
    if (tab === "videos") {
      if (jar && !path.startsWith("/kid/")) router.dismissTo(jar);
      return router.push("/videos");
    }
    if (current === "videos" && jar) router.dismissTo(jar);
    if (tab === "learn") return current === "stories" ? router.dismissTo("/learn") : router.push("/learn");
    if (current !== "learn") router.push("/learn");
    router.push("/learn/stories");
  };

  return (
    <View style={{ flexDirection: "row", backgroundColor: t.card, borderTopWidth: 2, borderColor: t.line, paddingBottom: insets.bottom }}>
      {tabs.map((tab) => {
        const on = tab.id === current;
        return (
          <Pressable key={tab.id} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={tab.label} onPress={() => go(tab.id)} style={{ flex: 1, alignItems: "center", paddingTop: 8, paddingBottom: 4, gap: 2 }}>
            <Icon name={tab.icon} size={22} color={on ? t.main : t.soft} fill={on && (tab.icon === "star" || tab.icon === "play")} />
            <T w={on ? 700 : 600} style={{ fontSize: 12, color: on ? t.ink : t.soft }}>
              {tab.label}
            </T>
          </Pressable>
        );
      })}
    </View>
  );
}
