import { type ReactNode } from "react";
import { View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SvgXml } from "react-native-svg";
import Art from "@/art";
import { PageHeader } from "@/components/page";
import { T, TextColor } from "@/components/ui";
import { useTheme } from "@/lib/theme";
import { Note } from "./notify";
import PICS_JSON from "./generated/pics.json";

export const C = { bg: "#f2f3fb", card: "#ffffff", ink: "#3a2e39", muted: "#7c6f7b", line: "#eaebf3", go: "#22c55e", sun: "#ffb703", orange: "#fb923c" };

type PicDef = { label: string; category?: string; svg?: string; emoji?: string };
export const PICS = PICS_JSON as Record<string, PicDef>;

/** Every colour in a drawing turned dark, for Shadow Match. */
const shadowOf = (svg: string) => svg.replace(/(fill|stroke|stop-color)="(?!none|url)[^"]*"/g, '$1="#3f3f46"');

/**
 * The web's "hue-rotate(150deg) saturate(1.4)" (games/odd-one/style.css), done on the drawing's own
 * colours: React Native has no such filter on iOS.
 */
function recolour(svg: string): string {
  const cos = Math.cos((150 * Math.PI) / 180);
  const sin = Math.sin((150 * Math.PI) / 180);
  const s = 1.4;
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return svg.replace(/"#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})"/g, (_, hex: string) => {
    const full = hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex;
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
    const R = clamp(r * (0.213 + cos * 0.787 - sin * 0.213) + g * (0.715 - cos * 0.715 - sin * 0.715) + b * (0.072 - cos * 0.072 + sin * 0.928));
    const G = clamp(r * (0.213 - cos * 0.213 + sin * 0.143) + g * (0.715 + cos * 0.285 + sin * 0.14) + b * (0.072 - cos * 0.072 - sin * 0.283));
    const B = clamp(r * (0.213 - cos * 0.213 - sin * 0.787) + g * (0.715 - cos * 0.715 + sin * 0.715) + b * (0.072 + cos * 0.928 + sin * 0.072));
    const grey = 0.213 * R + 0.715 * G + 0.072 * B;
    return `"#${[R, G, B].map((v) => clamp(grey + s * (v - grey)).toString(16).padStart(2, "0")).join("")}"`;
  });
}

export function Pic({ id, size, silhouette, otherColour }: { id: string; size: number; silhouette?: boolean; otherColour?: boolean }) {
  const def = PICS[id];
  if (!def) return <View style={{ width: size, height: size }} />;
  // A few pictures have no drawing on the web; the app has its own.
  if (def.emoji)
    return (
      <View style={{ opacity: silhouette ? 0.25 : 1 }}>
        <Art name={id} size={size} />
      </View>
    );
  return <SvgXml xml={silhouette ? shadowOf(def.svg!) : otherColour ? recolour(def.svg!) : def.svg!} width={size} height={size} />;
}

/**
 * A Learn & Play page in the child's theme. Puzzle boards were drawn for pale paper, so `paper="sheet"`
 * lays one under them in every theme; `"cards"` is for pages whose own white cards hold the text.
 */
export function Screen({ title, subtitle, instruction, onBack, paper, right, footer, children }: { title: string; subtitle?: string; instruction?: string; onBack: () => void; paper?: "sheet" | "cards"; right?: ReactNode; footer?: ReactNode; children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const t = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <StatusBar style={t.dark ? "light" : "dark"} />
      <View style={{ flex: 1, paddingTop: insets.top + 8, paddingBottom: footer ? 0 : insets.bottom + 8, paddingHorizontal: 16 }}>
        <PageHeader title={title} subtitle={subtitle} onBack={onBack}>
          {right}
        </PageHeader>
        {instruction ? <T w={600} style={{ marginTop: 10, fontSize: 16, textAlign: "center", color: t.soft }}>{instruction}</T> : null}
        <TextColor.Provider value={paper ? C.ink : null}>
          <View
            style={[
              { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
              paper === "sheet" && { marginTop: 10 },
              // Boards have dark words, so only the dark theme needs something pale behind them.
              paper === "sheet" && t.dark && { marginHorizontal: -8, paddingHorizontal: 8, paddingBottom: 8, borderRadius: 26, backgroundColor: C.bg },
            ]}
          >
            {children}
          </View>
        </TextColor.Provider>
        <Note />
      </View>
      {footer}
    </View>
  );
}

export function RoundDots({ total, done }: { total: number; done: number }) {
  return (
    <View style={{ flexDirection: "row", gap: 8 }}>
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: i < done ? C.go : "rgba(61,18,72,0.16)" }} />
      ))}
    </View>
  );
}

