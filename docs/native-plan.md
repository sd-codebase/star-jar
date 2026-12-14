# Native rebuild of Learn & Play (built, not released)

## Goal

Replace the Learn & Play WebView in the phone app with React Native screens. Same look, same
activities, works offline, new stories still arrive without a store release.
The website (`/learn`) stays as it is. All other app screens are already native.

## What there is to convert

- 8 groups, 108 activities (86 have their own screen code; the rest are set-up on a shared board).
- About 33 use drag and drop. 11 need finger tracing or path drawing.
- Screens around them: who is playing, first child set-up (guests), home, group, level picker,
  activity screen, celebration, story shelf, story reader, grown-ups check and page.
- Several hundred drawings (SVG), story audio, word audio, small sound effects.

## How

| Part | Approach |
|---|---|
| Puzzle logic (generators, data) | Not rewritten. The app imports it from `webapp/learn/src`, like `@shared`. Existing tests still cover it. |
| Drawings | Not redrawn. A build script turns the web drawings into SVG files; `react-native-svg` shows them. |
| Screens and boards | Rewritten in React Native in `mobile/src/learn/`, routes in `mobile/src/app/learn/`. |
| Drag and tracing | `react-native-gesture-handler` (new) with Reanimated. |
| Sound effects | The beeps are saved as small sound files, played with `expo-audio`. |
| Read a word / read a story | Same clips; `expo-speech` (new) when a word has no clip. |
| Animations | CSS moves become Reanimated. |
| Stars, favourites, children | Saved on the device, as now. |

## Download size

Measured on the 1.1.0 Android bundle: about 23 MB reaches an ARM64 phone (compressed, estimated
from the bundle), of which activities are about 8.6 MB and their audio 7.3 MB.

- Screens and puzzle code ship inside the app. Downloading them after install would break first-run
  offline use and is restricted by store rules on downloaded code.
- Reuse: one drawing per picture, shared boards, activities set up by data.
- Audio: try 32 kbps instead of 48 (saves about 2 to 3 MB); keep only if it sounds the same.
- Optional: download story audio after install (saves about 4 to 5 MB). "Read to me" then needs
  internet the first time.
- Size is checked after stage 0 and at stage 8.

## Trial findings (stage 0)

- Drag and tracing work natively and reuse the web puzzle logic unchanged.
- Drawings convert to SVG by script, including the Shadow Match shadows.
- **Animating SVG natively does not work**: with `react-native-svg`, one moving story picture took
  about 2 seconds a frame on the emulator and four froze the app.
- **What works**: cut each story picture into small images at build time (headless Chrome,
  `mobile/scripts/build-story-layers.mjs`) and move the images. One story: 139 images, 377 KB.
  All 12 stories would be roughly 5 MB (estimate).
- Downloaded stories then need the publish script to send these images too.

## Story downloads (owner, 14 December 2026)

- The story shelf has a **Get more stories** button. Nothing downloads on its own.
- One press downloads every new story completely: text, pictures, cover, word clips and
  "Read to me" clips. It shows progress.
- A story appears on the shelf only when all of it is on the device. A failed or interrupted
  download can be retried and keeps what already arrived.
- "Read to me" and tapping a word never download anything.
- Server work needed first (publish script and API send the story images), so a server deploy
  comes before the app release. Old app versions keep the current format.

## Motion

- `react-native-reanimated` (already in the app) is the motion library: picking up and snapping
  into place, wobble on a wrong drop, star and confetti bursts, screen changes, story pictures.
- Decided: Reanimated only for now. Add Lottie for character reactions and celebrations after
  all screens are converted. It needs a new library
  and animation files whose licence allows use in the app.

## Stages (each ends with a test on the Android emulator, then the iOS simulator)

0. **Trial first.** One drag activity, one tracing activity, one story page. Proves drawings,
   gestures and story animation work natively. Stop and show screenshots.
1. **Base.** Shared parts: screen frame, level picker, rounds, celebration, sounds, stars,
   drag and drop, the boards. Home, group, who is playing.
2. **Shared-board activities** (about 26).
3. **Tap and choose activities.**
4. **Drag activities** with their own screens.
5. **Tracing and path activities** (11).
6. **Board and family activities** (snakes and ladders, board race, full house, bingo and others).
7. **Stories:** shelf, reader, read to me, downloaded stories.
8. **Finish:** grown-ups pages, remove the WebView, `learn-web` and `withLearnGames.js`,
   full sweep of all 108, new screenshots, version bump.

While stages 1 to 7 are in progress, an activity not yet converted still opens in the WebView.
Nothing is released until stage 8, so users never see a mix.

## Risks

- **Downloaded stories.** They arrive as SVG plus CSS animations, and native cannot run CSS.
  The publish script must also send the moves as data. Old app versions keep getting the current format.
- **A few drawing effects** (grain, outline, warp filters) may not work natively and would need a
  simpler version. Checked in stage 0.
- **Web code changes.** Some shared-board activities keep their settings next to web-only code.
  Those are split into plain files; web tests must still pass.
- **Two copies of the screens.** A new activity will need a web screen and a native screen.
- **App size and speed.** Expected to start faster; size checked in stage 8.

## Not included

- The video player stays a WebView: YouTube videos can only play through its web player.

## Owner's decisions (14 December 2026)

- Story and word audio stay inside the app.
- Stars earned in 1.1.0 carry over (one-time hidden read on first start, removed in a later version).
- Do stage 0 first, then the owner reviews.

## Progress (14 December 2026)

- Stage 0 passed on the Android emulator and the iOS simulator.
- Stage 1 and the first batch: home, favourites, group, level, play and "well done" screens, plus 17
  sort and tap activities that run from their own web `index.ts` (boards are swapped in
  `mobile/metro.config.js`). With Shadow Match and Trace a Letter, 19 of 108 are native.
- Second batch: the other 9 board activities (order, senses, family, number cards, twins) and 14
  tap-and-choose ones, in `mobile/src/learn/games/boards.tsx` and `choices.tsx`. 42 of 108 are native.
- iOS has no hue filter or dominant-baseline: recolour drawings and shift text instead.
- All 108 are native. Activities converted last are in `mobile/src/learn/games/pack-*.tsx`.
- Screens are at `mobile/src/app/learn/`; the WebView wrapper and packed web games are gone.
- Stories: `webapp/scripts/story-pack.mjs` cuts the pictures (needs Chrome). The app's own copy is
  made by `mobile/scripts/build-story-pack.mjs`; `publish-stories` stores the same for later ones.
  New server routes: `/api/stories/pack` and `/api/stories/image/<hash>`.
- After changing web drawings, activities or stories: run `build-learn-art.mjs` and
  `build-story-pack.mjs` in `mobile/`.
- Carry-over from the web version: `mobile/legacy` (one empty page at the old address) and
  `mobile/src/learn/CarryOver.tsx`. Remove both a few versions after release.

## To release

1. Deploy the server (new story routes), then run "Publish stories" (GitHub Actions; needs the
   `MONGODB_URI` secret). Without this, "Get more stories" says it could not get them.
2. Then the apps: version bump, new screenshots, What's New, store text.
