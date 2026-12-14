// Learn & Play used to be web pages packed at this address, and kept each child's stars in that page's
// storage. One small page (mobile/legacy) stays at the same address, so the stars can be read once.
const fs = require("fs");
const path = require("path");
const { withDangerousMod, withXcodeProject } = require("expo/config-plugins");

const source = (root) => path.join(root, "legacy");

const PHASE = "Copy old learning page";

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
    const project = c.modResults;
    const phases = project.hash.project.objects.PBXShellScriptBuildPhase ?? {};
    if (!Object.values(phases).some((p) => p.name === `"${PHASE}"`)) {
      project.addBuildPhase([], "PBXShellScriptBuildPhase", PHASE, project.getFirstTarget().uuid, {
        shellPath: "/bin/sh",
        shellScript:
          'DEST="$TARGET_BUILD_DIR/$UNLOCALIZED_RESOURCES_FOLDER_PATH/learn"\n' +
          'rm -rf "$DEST" && cp -R "$SRCROOT/../legacy" "$DEST"\n',
      });
    }
    return c;
  });
};
