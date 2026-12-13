import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
// Shared styles load first. Each game's own style.css loads after, so it can win.
import "./styles.css";
import { App } from "./app/App";
import { refreshLibrary } from "./stories/library";
// The font is packed with the app: no request to another company, and the same look offline.
import "@fontsource/baloo-2/500.css";
import "@fontsource/baloo-2/700.css";
import "@fontsource/baloo-2/800.css";

// The app saves its files for offline use.
// When a new version is online, reload once so the child gets it.
registerSW({
  immediate: true,
  onRegisteredSW(_url, reg) {
    if (!reg) return;
    // Tablets keep apps open for days. Check for a new version each time the app comes back to the front.
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") void reg.update().catch(() => undefined);
    });
  },
});

void refreshLibrary();
// The phone app and tablets stay open for days, so look again on return.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") void refreshLibrary();
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
