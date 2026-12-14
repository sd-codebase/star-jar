import { Modal, Pressable, View } from "react-native";
import Art, { Icon } from "@/art";
import { sounds } from "@/lib/fx";
import { setTheme, THEMES, useTheme, type ThemeName } from "@/lib/theme";
import { Btn3D, Card, T } from "./ui";

const FACE: Record<ThemeName, string> = { candy: "candy", ocean: "fish", space: "rocket" };

/** The button that opens the three themes; the choice is the child's own (`kidId` "" = no child). */
export function ThemeButton({ onPress }: { onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable accessibilityLabel="Pick your theme" onPress={onPress} style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: t.card, borderWidth: 2, borderColor: t.line, alignItems: "center", justifyContent: "center" }}>
      <Art name="palette" size={32} />
    </Pressable>
  );
}

export default function ThemePicker({ open, kidId, onClose }: { open: boolean; kidId: string; onClose: () => void }) {
  const now = useTheme();
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable onPress={onClose} style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: "rgba(10,10,30,0.65)" }}>
        <Pressable onPress={() => {}} style={{ width: "100%", maxWidth: 420 }}>
          <Card style={{ padding: 18, gap: 12 }}>
            <T w={700} style={{ fontSize: 22, textAlign: "center" }}>
              Pick your theme
            </T>
            {Object.values(THEMES).map((t) => (
              <Pressable
                key={t.name}
                accessibilityState={{ selected: now.name === t.name }}
                onPress={() => {
                  sounds.tap();
                  setTheme(kidId, t.name);
                }}
                style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 22, backgroundColor: t.bg, borderWidth: 4, borderColor: now.name === t.name ? t.main : t.line }}
              >
                <Art name={FACE[t.name]} size={52} />
                <View style={{ flex: 1 }}>
                  <T w={700} numberOfLines={1} adjustsFontSizeToFit style={{ fontSize: 20, color: t.ink, alignSelf: "stretch" }}>{t.label}</T>
                  <T style={{ fontSize: 14, color: t.soft }}>{t.hint}</T>
                </View>
                {now.name === t.name && <Icon name="check" size={28} color={t.ink} />}
              </Pressable>
            ))}
            <Btn3D bg={now.main} onPress={onClose} style={{ paddingVertical: 12 }}>
              <T w={700} style={{ fontSize: 18, color: now.onMain }}>Done</T>
            </Btn3D>
          </Card>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
