import { Paths } from "expo-file-system";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState, type ComponentRef } from "react";
import { ActivityIndicator, BackHandler, Platform, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeIn } from "react-native-reanimated";
import { WebView } from "react-native-webview";
import { T } from "@/components/ui";
import { API_URL } from "@/lib/api";
import { fs, tw } from "@/theme";
import type { Kid } from "@shared/types";

// The games are packed inside the app (plugins/withLearnGames.js), so they need no internet.
const ROOT = Platform.OS === "android" ? "file:///android_asset/learn/" : `${Paths.bundle.uri.replace(/\/?$/, "/")}learn/`;

/** The learning games, for `kid` when known. `onExit` runs when the child leaves them. */
export default function LearnGames({ kid, family, onExit }: { kid?: Kid; family?: Kid[]; onExit: () => void }) {
  const insets = useSafeAreaInsets();
  const web = useRef<ComponentRef<typeof WebView>>(null);
  const canGoBack = useRef(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (canGoBack.current) web.current?.goBack();
      else onExit();
      return true;
    });
    return () => sub.remove();
  }, [onExit]);

  // Runs before the games load: where the server is (for new stories), and who is playing.
  const handoff = kid ? JSON.stringify({ id: kid.id, name: kid.name, avatar: kid.avatar }) : null;
  const before =
    `window.__STARJAR_API__=${JSON.stringify(API_URL)};` +
    (family ? `sessionStorage.setItem("starjar.family",${JSON.stringify(JSON.stringify(family.map((k) => k.id)))});` : "") +
    (handoff ? `sessionStorage.setItem("starjar.learn",${JSON.stringify(handoff)});` : `sessionStorage.removeItem("starjar.learn");`) +
    "true;";

  return (
    <Animated.View entering={FadeIn} style={[StyleSheet.absoluteFill, { backgroundColor: "#fff8e7", paddingTop: insets.top, paddingBottom: Platform.OS === "android" ? insets.bottom : 0 }]}>
      {/* Dark clock and battery: the games have a pale background. */}
      <StatusBar style="dark" />
      <WebView
        ref={web}
        source={{ uri: `${ROOT}index.html` }}
        originWhitelist={["file://*"]}
        allowFileAccess
        allowFileAccessFromFileURLs
        allowingReadAccessToURL={ROOT}
        injectedJavaScriptBeforeContentLoaded={before}
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback
        // Otherwise the WebView puts the clock and battery back to white while the games are open.
        autoManageStatusBarEnabled={false}
        domStorageEnabled
        webviewDebuggingEnabled={__DEV__}
        onNavigationStateChange={(s) => (canGoBack.current = s.canGoBack)}
        onMessage={(e) => e.nativeEvent.data === "exit" && onExit()}
        onLoadEnd={() => setLoaded(true)}
        style={{ backgroundColor: "#fff8e7" }}
      />
      {/* The games' code takes a few seconds to start on a phone; the page is blank until then. */}
      {!loaded && (
        <View style={[StyleSheet.absoluteFill, { alignItems: "center", justifyContent: "center", gap: 16, backgroundColor: "#fff8e7" }]}>
          <ActivityIndicator size="large" color={tw.orange500} />
          <T w={700} style={{ fontSize: fs["2xl"], color: tw.orange500 }}>
            ⭐ Loading games…
          </T>
        </View>
      )}
    </Animated.View>
  );
}
