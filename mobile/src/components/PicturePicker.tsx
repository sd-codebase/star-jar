import { useState } from "react";
import { Modal, Pressable, ScrollView } from "react-native";
import Art from "@/art";
import { useTheme } from "@/lib/theme";
import { Card, T } from "./ui";

/** The pictures a parent can choose, saved in the data as the emoji each one stands for. */
export const TASK_PICTURES = ["🌅", "🛏️", "🪥", "🛁", "😴", "🥣", "🍱", "🍛", "🍽️", "🍎", "💐", "🛠️", "😇", "📚", "📝", "🔢", "🔤", "🌳", "✍️", "🏫", "⚽", "📵", "🎉", "🌟", "😠", "🙉", "😤", "🗣️", "🍟", "📱", "😭", "🧸", "😕"];
export const BADGE_PICTURES = ["⭐", "🌟", "🚀", "🌈", "🦖", "🦄", "🏆", "🐉", "👑", "💎", "🏅", "🎁", "🍦", "🧸", "🎡", "🍿", "🎢", "✨"];

/** A picture button that opens the grid. */
export default function PicturePicker({ value, choices, onChange }: { value: string; choices: string[]; onChange: (emoji: string) => void }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable accessibilityLabel="Choose a picture" onPress={() => setOpen(true)} style={{ width: 64, height: 56, borderRadius: 14, borderWidth: 2, borderColor: t.line, backgroundColor: t.card, alignItems: "center", justifyContent: "center" }}>
        <Art emoji={value} size={42} />
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable onPress={() => setOpen(false)} style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 20, backgroundColor: "rgba(10,10,30,0.65)" }}>
          <Pressable onPress={() => {}} style={{ width: "100%", maxWidth: 420, maxHeight: "80%" }}>
            <Card style={{ padding: 14 }}>
              <T w={700} style={{ fontSize: 20, textAlign: "center", marginBottom: 10 }}>
                Choose a picture
              </T>
              <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
                {choices.map((e) => (
                  <Pressable
                    key={e}
                    accessibilityState={{ selected: e === value }}
                    onPress={() => {
                      onChange(e);
                      setOpen(false);
                    }}
                    style={{ width: 68, height: 68, borderRadius: 18, borderWidth: e === value ? 4 : 2, borderColor: e === value ? t.main : t.line, alignItems: "center", justifyContent: "center" }}
                  >
                    <Art emoji={e} size={48} />
                  </Pressable>
                ))}
              </ScrollView>
            </Card>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
