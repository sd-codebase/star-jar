# Offline-first plan (built 18 Dec; not yet released in an app build)

Goal: the app is fully usable with no internet, after install. The phone is the home of the data.
The internet (the server) is an optional backup that a parent chooses.

## The idea

1. **Everything is saved on the phone first**, in files in the app's own storage. No screen waits for the
   server. This is how the no-sign-in family already works (`mobile/src/lib/demo.ts`); the plan makes it the
   only way: signed in or not, the app reads and writes the phone's copy.
2. **Sync is a choice.** In Parent Zone > More > Family there is a button "Sync data to the server".
   It also runs by itself when the app opens with internet, once the parent has signed in.
3. **A nudge to sign in.** Where a parent is not signed in, Family shows one friendly line, for example:
   "Keep your children's stars safe: if you lose or change this phone, they come back with your number."
   (Wording to be approved by the owner before release.)
4. **The server keeps only the big picture** for each child: name, birthday, picture, **total stars**,
   **milestones reached**, plus the family settings (parent PIN, tasks, gifts, rewards, videos list).
   It does **not** keep the daily log (each tap on each day). That stays only on the phone.

## What changes for each part

| Part | Today | After |
|---|---|---|
| Games, stories (packed), Learn progress | on the phone | same |
| Family, children, tasks, gifts | server when signed in, phone otherwise | phone always; server copy is a backup |
| Daily log (each star tap) | server when signed in | phone only |
| Total stars, milestones | computed from the log | stored as a running total and a list of reached milestones; these two go to the server |
| Sign-in | needed to see the family online | only needed to back up and restore |
| Two phones, one family | both see the same live data | both can sync the summary; the log is per phone (see decision 1) |

## Owner's answers (18 Dec)

- **Offline message.** Any call to the server that cannot reach it shows one plain message: "You're offline.
  Connect to the internet and try again." Done in `mobile/src/lib/api.ts` (every online call goes through it).
- **WhatsApp verification before anything goes to the server.** Saving to the server is the only reason a
  number is asked for, and no family is created on the server until the WhatsApp code is verified. This is
  how Parent Zone > Family already works (send code, verify, only then the family is made online), so the
  sync button must start from that same step and never send data before it.

## Decisions (18 Dec, owner)

1. Daily log stays on the phone only. 2. Delete the old daily logs on the server: after the new app is live and a
database backup is taken (not done yet). 3. Larger total wins; "Use this phone's numbers" resets the server.
4. Nudge only in Parent Zone > More > Family (home screen is fully offline). 5. Automatic sync: yes.

## What is built

- Phone: the family is always answered from the phone's own file (`lib/demo.ts`, `lib/api.ts`). Only sign-in,
  `/family/sync`, co-parent and account pages use the server. `lib/sync.ts` runs the sync (button, app start,
  app back in front, at most every 5 min when quiet). Offline shows "You're offline. ...".
- Server: `POST /api/family/sync` (deployed). Merge as above; old daily logs are not touched yet.
- Update from the old app: a family that lived online is copied onto the phone once, then synced.
- Tested on iOS simulator against a local server: verify, first sync, offline message. Not tested: Android,
  update-from-1.2.0 with a real signed-in family, two phones.

## Changes, in order

1. **Local store for the signed-in family.** Move the signed-in family onto the same on-phone store as the
   no-sign-in family. `load()` in `lib/store.ts` reads the file and never fails with no internet; all
   writes go to the file first. Remove the "error and dropped change" path in `flushFamily`.
2. **Totals kept on the child.** Add `totalStars`, `milestonesReached` and `updatedAt` to each child, updated
   each time a star is logged, instead of being recomputed from the log by the server. Old logs on a phone
   are summed once when the app updates, so nothing is lost.
3. **Sync button and automatic sync.** One call, `POST /family/sync`, sends the family summary (children,
   totals, milestones, settings, `updatedAt`) and receives the server's. Merge rule: per child, the larger
   `totalStars` wins and milestones are the union; settings: the newest `updatedAt` wins. Never delete a child
   because the other side lacks it. Shows "Last synced: 5 minutes ago" and any error in plain words.
4. **The nudge line** in Family, shown while not signed in, and "Last synced" once signed in.
5. **Server.** New `/family/sync` route and a slimmer child record (totals and milestones, no log). Keep the
   old routes working so apps already installed do not break. Stop writing new daily entries from new apps.
6. **Existing signed-in families.** On first sync after the update, the app keeps what the server had as the
   starting totals. The old daily log on the server is left alone for now (see decision 2).
7. **Offline notice.** Videos show "Videos need the internet". Sign-in and sync show the same plain message.
8. **Stories.** Packed stories work offline. "Sync Stories" fetches more. Optional later: fetch them
   quietly when the app opens on Wi-Fi.

## Tests (emulator first, then iOS)

- Fresh install in flight mode: set up, add child, tick habits, play games, read a story. Nothing errors.
- Sign in, change things in flight mode, restart offline: all still there. Go online, press Sync: the server
  has the totals and milestones, and no daily entries.
- Two phones: one gives stars, the other syncs and sees the new total.
- Update from 1.2.x with a signed-in family: totals survive, nothing doubles after two syncs.
- Reinstall, sign in, "Restore from server": children, totals and milestones come back.

## Decisions needed from the owner

1. **Daily log with two phones.** With no daily log on the server, a second phone will see totals but not
   the day-by-day history of the first. Accept? (Recommended: yes, as you described.)
2. **Old logs already on the server.** Keep them untouched (recommended), or delete them after the first
   successful sync of the new app? Deleting needs a database backup first.
3. **Merge rule.** "Larger total wins, milestones are added together" is safe but cannot reduce a total
   (for example after a parent removes an entry by mistake). Is it enough, or should a parent be able to
   "reset from this phone" (the phone's numbers replace the server's)? (Recommended: add the reset.)
4. **Nudge wording** and whether to show it on the home screen too, or only in Family.
5. **Automatic sync** when signed in and online: yes (recommended), or only by the button?

## Release

Server first (the new route, old routes kept), deploy, then the app. Bump version, `versionCode` and
`buildNumber` as in CLAUDE.md. Update What's New and the store text (owner approves the words).
