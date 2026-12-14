import { useEffect, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from "react-native-reanimated";

/** Wobbles its children when `on` turns true: the "try again" move. */
export function Shake({ on, style, children }: { on: boolean; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const x = useSharedValue(0);
  useEffect(() => {
    if (on) x.set(withSequence(withTiming(-8, { duration: 100 }), withTiming(8, { duration: 100 }), withTiming(-4, { duration: 100 }), withTiming(0, { duration: 100 })));
  }, [on, x]);
  const move = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));
  return <Animated.View style={[style, move]}>{children}</Animated.View>;
}
