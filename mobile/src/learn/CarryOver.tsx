import { File, Paths } from "expo-file-system";
import { useState } from "react";
import { Platform, View } from "react-native";
import { WebView } from "react-native-webview";
import { carryOver } from "./store";

// The old Learn & Play pages lived at this address (plugins/withLearnGames.js), and so did their storage.
const PAGE = `${Platform.OS === "android" ? "file:///android_asset/learn/" : `${Paths.bundle.uri.replace(/\/?$/, "/")}learn/`}index.html`;
const done = new File(Paths.document, "learn-carried-over");

const READ = `window.ReactNativeWebView.postMessage(JSON.stringify(Object.assign({}, window.localStorage))); true;`;

/** Brings over stars, children and stories read from the web version, once, unseen. */
export default function CarryOver() {
  const [needed, setNeeded] = useState(() => !done.exists);
  if (!needed) return null;
  return (
    <View style={{ width: 0, height: 0, overflow: "hidden" }}>
      <WebView
        source={{ uri: PAGE }}
        originWhitelist={["file://*"]}
        allowFileAccess
        allowingReadAccessToURL={PAGE}
        domStorageEnabled
        autoManageStatusBarEnabled={false}
        injectedJavaScript={READ}
        onMessage={(e) => {
          try {
            carryOver(JSON.parse(e.nativeEvent.data));
            done.create();
            setNeeded(false);
          } catch {
            // Tried again the next time Learn & Play opens.
          }
        }}
      />
    </View>
  );
}
