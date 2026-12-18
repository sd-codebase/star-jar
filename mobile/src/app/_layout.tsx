import { Fredoka_700Bold } from "@expo-google-fonts/fredoka";
import { PlaypenSans_400Regular, PlaypenSans_500Medium, PlaypenSans_600SemiBold, PlaypenSans_700Bold, PlaypenSans_800ExtraBold, useFonts } from "@expo-google-fonts/playpen-sans";
import { DefaultTheme, Stack, ThemeProvider, usePathname, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { AppState, Pressable, View } from "react-native";
import { syncNow } from "@/lib/sync";
import Art, { plain } from "@/art";
import Animated, { FadeInDown, FadeOutDown } from "react-native-reanimated";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import ConfettiHost from "@/components/Confetti";
import SkyBackground from "@/components/SkyBackground";
import { Btn, Card, T } from "@/components/ui";
import { dismissError, load, useStore } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import { fs, tw } from "@/theme";

void SplashScreen.preventAutoHideAsync();

// iOS paints the native stack container with the theme background, which would cover SkyBackground.
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: "transparent" } };

export default function RootLayout() {
  // Fredoka stays for the colouring activity, whose letter parts are measured on it.
  const [fontsLoaded] = useFonts({ PlaypenSans_400Regular, PlaypenSans_500Medium, PlaypenSans_600SemiBold, PlaypenSans_700Bold, PlaypenSans_800ExtraBold, Fredoka_700Bold });
  const skin = useTheme();
  const status = useStore((s) => s.status);
  const ready = fontsLoaded && status !== "loading";

  // Learn & Play works with no internet, so the "could not load" page offers it too.
  const [offline, setOffline] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const inLearn = pathname.startsWith("/learn");
  const [wasInLearn, setWasInLearn] = useState(false);
  if (offline && inLearn !== wasInLearn) {
    setWasInLearn(inLearn);
    if (!inLearn) setOffline(false);
  }
  useEffect(() => {
    if (offline) router.replace("/learn");
  }, [offline, router]);

  useEffect(() => void load(), []);
  // Saves the big picture online (only if a number is linked) whenever the app comes back to the front.
  useEffect(() => {
    const sub = AppState.addEventListener("change", (s) => s === "active" && void syncNow(true));
    return () => sub.remove();
  }, []);
  useEffect(() => {
    if (ready) void SplashScreen.hideAsync();
  }, [ready]);

  return (
    <SafeAreaProvider>
      <ThemeProvider value={theme}>
        <StatusBar style={skin.dark ? "light" : "dark"} />
        <View style={{ flex: 1 }}>
          <SkyBackground />
          {ready &&
            (status === "error" && !offline ? (
              <LoadError onPlay={() => setOffline(true)} />
            ) : (
              <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "transparent" }, animation: "fade" }}>
                <Stack.Screen name="index" />
                <Stack.Screen name="kid/[id]" />
                <Stack.Screen name="videos" />
                <Stack.Screen name="parent" />
                <Stack.Screen name="learn" />
              </Stack>
            ))}
          <ConfettiHost />
          <Toast />
        </View>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function LoadError({ onPlay }: { onPlay: () => void }) {
  const error = useStore((s) => s.error);
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 16 }}>
      <Card style={{ maxWidth: 384, padding: 24, alignItems: "center" }}>
        <Art name="rain" size={72} />
        <T w={600} style={{ marginTop: 8, fontSize: fs.xl, textAlign: "center" }}>
          {error ?? "Couldn't load Star Jar."}
        </T>
        <Btn bg={tw.purple600} label="Try again" onPress={() => void load()} style={{ marginTop: 16, paddingHorizontal: 24 }} />
        <Btn bg={tw.pink600} label="Learn & Play" onPress={onPlay} style={{ marginTop: 12, paddingHorizontal: 24 }} />
      </Card>
    </View>
  );
}

function Toast() {
  const error = useStore((s) => s.error);
  const status = useStore((s) => s.status);
  const insets = useSafeAreaInsets();
  if (!error || status === "error") return null;
  return (
    <Animated.View entering={FadeInDown} exiting={FadeOutDown} style={{ position: "absolute", left: 16, right: 16, bottom: insets.bottom + 16, alignItems: "center", zIndex: 100 }}>
      <Pressable onPress={dismissError} style={{ width: "100%", maxWidth: 448, borderRadius: 16, backgroundColor: tw.red600, paddingHorizontal: 16, paddingVertical: 12, boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}>
        <T w={600} style={{ color: tw.white }}>
          {plain(error)}
        </T>
      </Pressable>
    </Animated.View>
  );
}
