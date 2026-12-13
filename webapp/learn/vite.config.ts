import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// A version label for the Grown-ups page. It changes on every build.
const APP_VERSION = new Date().toISOString().slice(0, 16).replace("T", " ");

/** Every clip in the build, by the hash of its bytes, so a story from the database reuses it. */
function bundledClips(): Record<string, string> {
  const out: Record<string, string> = {};
  const root = path.join(__dirname, "public");
  for (const f of readdirSync(path.join(root, "audio"), { recursive: true, encoding: "utf8" }))
    if (f.endsWith(".mp3")) out[createHash("sha256").update(readFileSync(path.join(root, "audio", f))).digest("hex")] = `audio/${f}`;
  return out;
}

// "mobile" mode packs the games inside the phone app, opened as files: relative paths, one plain script.
export default defineConfig(({ mode }) => {
  const mobile = mode === "mobile";
  return {
  // Served by Star Jar at /learn. The build lands in the web app's public folder.
  base: mobile ? "./" : "/learn/",
  build: mobile
    ? { outDir: "../../mobile/learn-web", emptyOutDir: true, modulePreload: false, rolldownOptions: { output: { format: "iife" } },
        // Fonts go inside the script: its CSS is added by code, where a file path would not resolve.
        assetsInlineLimit: (file: string) => (file.endsWith(".woff2") ? true : undefined) }
    : { outDir: "../public/learn", emptyOutDir: true },
  define: { __APP_VERSION__: JSON.stringify(APP_VERSION), __BUNDLED_CLIPS__: JSON.stringify(bundledClips()), __MOBILE__: JSON.stringify(mobile) },
  plugins: [
    react(),
    // Web pages opened as files cannot load module scripts.
    mobile && { name: "plain-script", enforce: "post" as const, transformIndexHtml: (html: string) => html.replace(/<script type="module" crossorigin/g, "<script defer").replace(/ crossorigin(?=[ >])/g, "") },
    VitePWA({
      disable: mobile,
      // The page is /learn (no slash). next.config.ts allows this scope.
      scope: "/learn",
      registerType: "autoUpdate",
      includeAssets: ["icon.svg"],
      manifest: {
        name: "Star Jar Learn & Play",
        short_name: "Little Stars",
        description: "Fun learning activities for young children",
        theme_color: "#ffb703",
        background_color: "#fff8e7",
        display: "standalone",
        orientation: "any",
        icons: [{ src: "icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }],
      },
      workbox: {
        // The app files, plus the story word clips and "Read to me" clips, so stories can talk offline.
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        globPatterns: ["**/*.{js,wasm,css,html,svg,woff2}", "audio/words/*.mp3", "audio/stories/**/*.mp3"],
        navigateFallback: "/learn/index.html",
      },
    }),
  ],
  test: {
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
  },
  };
});
