// Types, rules, defaults and API wire types live in the Next.js app and are shared, not copied.
const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);
const shared = path.resolve(__dirname, "../webapp/src/lib");

// Puzzle logic, story text and story sound for the native Learn & Play screens.
const learn = path.resolve(__dirname, "../webapp/learn/src");
const learnAudio = path.resolve(__dirname, "../webapp/learn/public/audio");

config.watchFolders = [...(config.watchFolders ?? []), shared, learn, learnAudio];
config.resolver.extraNodeModules = { ...config.resolver.extraNodeModules, "@shared": shared, "@learn": learn };
// Files outside this folder (the story sound clips) still find React Native here.
config.resolver.nodeModulesPaths = [path.resolve(__dirname, "node_modules")];

// Some activities are only set-up (their index.ts) on a shared board. The phone app loads those
// files unchanged and swaps the web screens they import for native ones.
const native = (file) => ({ type: "sourceFile", filePath: path.resolve(__dirname, "src/learn", file) });
const SWAPS = {
  "../../shared/sortGame": "boards/sortGame.tsx",
  "../../shared/pickGame": "boards/pickGame.tsx",
  "./Half": "parts/Half.tsx",
  "./ShapeIcon": "parts/ShapeIcon.tsx",
  "./Coat": "parts/Coat.tsx",
  "../../art/Pic": "parts/pic-label.ts",
};
config.resolver.resolveRequest = (context, name, platform) => {
  if (context.originModulePath.startsWith(learn)) {
    if (name.endsWith(".css")) return { type: "empty" };
    if (SWAPS[name]) return native(SWAPS[name]);
    // One copy of React: the app's.
    if (name === "react") return context.resolveRequest({ ...context, originModulePath: __filename }, name, platform);
  }
  return context.resolveRequest(context, name, platform);
};

module.exports = config;
