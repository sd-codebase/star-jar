# Star Jar: working rules

The same rules as the owner's exam apps (`jee-neet-adv-mock-tests`). Read before doing anything.
This repo is public: never put passwords, keys, emails or phone numbers in it.

## Storage: never write to the internal disk

The internal disk is small. Everything written by the work goes on `/Volumes/DevStorage`.

- Project copies, build output, caches, temporary files, downloads and screenshots: external drive only.
- Before builds and tools: `export TMPDIR=/Volumes/DevStorage/tmp`.
- iOS: use `xcodebuild` with `-derivedDataPath /Volumes/DevStorage/XcodeData/StarJar-build`. The Claude
  simulator build tool writes to the internal disk, so do not use it.
- Android SDK, AVDs, Gradle, npm, Expo, CocoaPods and CoreSimulator already point at the external drive.
  Keep it that way.
- Do not save Claude memory files (they live on the internal disk). Put lasting notes in this file.
- If something can only be written internally, say so and ask first.

## Testing

- Test on the Android emulator first (`adb -s emulator-5554`), then the iOS simulator.
- Touch the physical Android phone only when the owner asks for it.
- Only one emulator or simulator running at a time. Shut the other down first; if one is already up, use it.
- Test it yourself, with real screenshots of the real app.
- iOS debug build after a release archive: the React libraries in `ios/Pods` are still release copies
  (link errors, or a crash at launch). Delete `Pods/{React-Core-prebuilt,ReactNativeDependencies,hermes-engine}`
  and run `pod install`.
- Native Learn & Play work: plan and decisions are in `docs/native-plan.md`. Other sessions may use
  emulator-5554 and port 8081: share that emulator (one at a time), use your own dev server port.
- Shut down every emulator or simulator you started. Stop only processes you started, by process id.

## Git, deploy, production

- No commit, push, pull request, merge or deploy without an explicit "go".
- No production database or server changes without a go. Ask about a database backup first.
- The owner types passwords, OTPs and Apple codes.
- Never confirm Submit, Delete or Log out on production unless the owner asked ("deploy" / "publish"
  from the owner covers store submission).

## Releases

- Server first, deploy it, then the apps.
- Bump `version`, Android `versionCode` and iOS `buildNumber`; each upload needs higher numbers.
- Before upload, check the build contains only the production server address.
- New features: update What's New, store description and screenshots. Do not invent store text without
  approval. Play "AI asset declaration": don't label assets.
- India only.

## Replies

Keep them short. Report failures first.

## Product notes

- Learning activities are native screens (`mobile/src/learn`); puzzle logic and drawings come from
  `webapp/learn`. See `docs/native-plan.md`. Only the video player is a WebView.
- Games must work offline. New stories must reach the apps from the database without a store release.
  Publish them by hand: `cd webapp && MONGODB_DB=starjar npm run publish-stories` (`.env.local` points at
  `starjar_dev`). Do not add a scheduled job for this: the owner removed it.
- Redesign (themes, own drawings, no emojis on screen): plan in `docs/redesign-plan.md`. Check with
  `node mobile/scripts/check-no-emoji.mjs`.
- Also read `mobile/AGENTS.md` before changing the mobile app.
- Play upload: never ask the owner to drag the AAB. Serve it with
  `python3 -I ../jee-neet-adv-mock-tests/mobile/scripts/serve-aab-for-play.py <aab>` and follow the
  in-page fetch steps in that script, then stop the server.
