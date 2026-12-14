import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pressable, View, type StyleProp, type ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from "react-native-reanimated";
import { T } from "@/components/ui";
import { Shake } from "./anim";
import { sounds } from "./sounds";
import { C } from "./ui";

type State = "idle" | "right" | "wrong";

/** Right and wrong taps for one set of choices. */
export function useChoice<K extends string | number>() {
  const [wrong, setWrong] = useState<K | null>(null);
  const [right, setRight] = useState<K | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  return {
    stateOf: (k: K): State => (right === k ? "right" : wrong === k ? "wrong" : "idle"),
    markWrong: (k: K) => {
      sounds.oops();
      setWrong(k);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setWrong(null), 500);
    },
    markRight: (k: K) => {
      sounds.good();
      setRight(k);
    },
    reset: () => {
      setWrong(null);
      setRight(null);
    },
    locked: right !== null,
  };
}

/** A big choice: wobbles when wrong, pops when right. */
export function Choice({ state, onPress, label, style, children }: { state: State; onPress: () => void; label: string; style?: ViewStyle; children: ReactNode }) {
  const scale = useSharedValue(1);
  useEffect(() => {
    if (state === "right") scale.set(withSequence(withTiming(1.15, { duration: 180 }), withTiming(1, { duration: 220 })));
  }, [state, scale]);
  const pop = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
  return (
    <Shake on={state === "wrong"}>
      <Animated.View style={pop}>
        <Pressable
          accessibilityLabel={label}
          onPress={onPress}
          style={({ pressed }) => [
            { minWidth: 72, minHeight: 72, padding: 10, borderRadius: 24, borderWidth: 4, alignItems: "center", justifyContent: "center", boxShadow: "0 6px 0 rgba(58,46,87,0.14)", transform: [{ scale: pressed ? 0.94 : 1 }] },
            { borderColor: state === "right" ? C.go : state === "wrong" ? "#f87171" : "#e4e5f0", backgroundColor: state === "right" ? "#dcfce7" : state === "wrong" ? "#fee2e2" : C.card },
            style,
          ]}
        >
          {children}
        </Pressable>
      </Animated.View>
    </Shake>
  );
}

/** The row (or grid) the choices sit in. */
export function Choices({ children, width }: { children: ReactNode; width?: number }) {
  return <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, width }}>{children}</View>;
}

/** The white card that shows the question. */
export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ alignItems: "center", justifyContent: "center", gap: 6, backgroundColor: C.card, borderRadius: 26, paddingHorizontal: 24, paddingVertical: 14, minWidth: 220, maxWidth: "100%", boxShadow: "0 6px 0 rgba(58,46,87,0.14)" }, style]}>{children}</View>;
}

/** Big friendly words. */
export function Big({ size, color = C.ink, children }: { size: number; color?: string; children: ReactNode }) {
  return <T w={700} style={{ fontSize: size, lineHeight: size * 1.25, color, textAlign: "center" }}>{children}</T>;
}
