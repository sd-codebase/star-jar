import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import META from "../generated/games.json";

/** The space an activity has under the Screen's title and instruction. The Screen does not scroll. */
export function useRoom(id: string) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const w = width - 32;
  const text = META.find((g) => g.id === id)?.instruction ?? "";
  const lines = Math.max(1, Math.ceil((text.length * 8.6) / w));
  return { w, h: height - insets.top - insets.bottom - 16 - 57 - 8 - lines * 24 - 34 };
}
