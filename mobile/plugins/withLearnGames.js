// Packs the learning games (mobile/learn-web, built from webapp/learn) inside the app, so they work offline.
// Build them first: `npm --prefix ../webapp run build:learn:mobile`.
const fs = require("fs");
const path = require("path");
const { withDangerousMod, withXcodeProject } = require("expo/config-plugins");

const source = (root) => {
  const dir = path.join(root, "learn-web");
  if (!fs.existsSync(path.join(dir, "index.html"))) throw new Error("Games are not built. Run: npm --prefix ../webapp run build:learn:mobile");
  return dir;
};

const PHASE = "Copy learning games";

module.exports = (config) => {
  // Android: files in assets are at file:///android_asset/learn/.
  config = withDangerousMod(config, [
    "android",
    (c) => {
      const to = path.join(c.modRequest.platformProjectRoot, "app/src/main/assets/learn");
      fs.rmSync(to, { recursive: true, force: true });
      fs.cpSync(source(c.modRequest.projectRoot), to, { recursive: true });
      return c;
    },
  ]);
  // iOS: copy the folder into the app bundle on every build, so a rebuilt game needs no prebuild.
  return withXcodeProject(config, (c) => {
    source(c.modRequest.projectRoot);
    const project = c.modResults;
    const phases = project.hash.project.objects.PBXShellScriptBuildPhase ?? {};
    if (!Object.values(phases).some((p) => p.name === `"${PHASE}"`)) {
      project.addBuildPhase([], "PBXShellScriptBuildPhase", PHASE, project.getFirstTarget().uuid, {
        shellPath: "/bin/sh",
        shellScript:
          'DEST="$TARGET_BUILD_DIR/$UNLOCALIZED_RESOURCES_FOLDER_PATH/learn"\n' +
          'test -f "$SRCROOT/../learn-web/index.html" || { echo "error: games are not built (npm --prefix ../webapp run build:learn:mobile)"; exit 1; }\n' +
          'rm -rf "$DEST" && cp -R "$SRCROOT/../learn-web" "$DEST"\n',
      });
    }
    return c;
  });
};
