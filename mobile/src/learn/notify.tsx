import Animated, { FadeInDown, FadeOut } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { create } from "zustand";
import { T } from "@/components/ui";

/** A short message at the bottom of an activity, like the web's notify(). */
const useNotes = create<{ note: { text: string; good: boolean | "info"; n: number } | null }>(() => ({ note: null }));
let timer: ReturnType<typeof setTimeout> | undefined;
let count = 0;

/** good: true for right, false for wrong, "info" for a message that is neither. */
export function notify(text: string, good: boolean | "info" = false, ms = 1600) {
  clearTimeout(timer);
  useNotes.setState({ note: { text, good, n: ++count } });
  timer = setTimeout(() => useNotes.setState({ note: null }), ms);
}

export function Note() {
  const note = useNotes((s) => s.note);
  // Measured from above the navigation bar, not from the edge of the glass.
  const insets = useSafeAreaInsets();
  if (!note) return null;
  return (
    <Animated.View key={note.n} entering={FadeInDown} exiting={FadeOut} pointerEvents="none" style={{ position: "absolute", left: 16, right: 16, bottom: insets.bottom + 16, alignItems: "center" }}>
      <T w={700} style={{ color: "#fff", fontSize: 17, textAlign: "center", borderRadius: 22, overflow: "hidden", paddingHorizontal: 18, paddingVertical: 10, backgroundColor: note.good === "info" ? "#4338ca" : note.good ? "#15803d" : "#b45309" }}>{note.text}</T>
    </Animated.View>
  );
}
