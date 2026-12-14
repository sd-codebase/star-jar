import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

/** The space an activity has under the title and instruction (dp). */
export function useRoom() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return { screen: width, w: Math.min(width, 520) - 32, h: height - insets.top - insets.bottom - 128 };
}

/** CSS clamp(). */
export const clamp = (min: number, v: number, max: number) => Math.max(min, Math.min(v, max));
