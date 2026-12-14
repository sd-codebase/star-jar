import { Stack } from "expo-router";
import { useState } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import CarryOver from "@/learn/CarryOver";
import { useAdded } from "@/learn/store";
import { useTheme } from "@/lib/theme";

/** Learn & Play. It needs no account and no internet. */
export default function LearnLayout() {
  // Coming in from Star Jar, the child there plays, whoever was picked last time.
  useState(() => useAdded.setState({ playing: null }));
  const t = useTheme();
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: t.bg }, animation: "slide_from_right" }} />
      <CarryOver />
    </GestureHandlerRootView>
  );
}
