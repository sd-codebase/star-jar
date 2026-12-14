# Redesign build (approved Dec 2026)

Design: claude.ai artifact "Star Jar redesign". Mobile apps only; no server change in phases 1-3.

Decisions
- Three themes: Candy Pop (light), Ocean Splash (light), Space Night (dark). Picked per child, kept on the phone.
- One font everywhere: Playpen Sans.
- No emojis on screen: saved emojis stay in the data and are shown as drawings (`mobile/src/art`).
  Emojis typed inside names are stripped. A test guards screen code.

Phases
1. Themes, font, drawings, emoji replacement, shared controls, theme picker.
2. Screen layouts: home, PIN, child jar, learn home/groups/levels, stories.
3. Parent zone (tabs, picture picker), activity screens.
4. Age looks (little / reader / explorer) from birthdate, with parent override.
Later, needs decisions or server: badges and streaks for activities, search, timer.

## Status, 14 Dec 2026

Phases 1 to 3 are in the app code, checked on the Android emulator with a temporary test family (never
committed). Jar page: "My week" and "My Treasure Road" open from links; bottom tabs for My Jar, Learn,
Stories, Videos. Parent zone tabs: Players, Tasks, Gifts (and videos), Log, More (Family, Settings).

Left out of the design, on purpose: search, badges and streaks for activities, timer, the "Keep going"
card, a paged story reader, locked levels. Age looks (phase 4) not started.

Not yet checked: iOS, the physical phone, login in Space Night, most activity boards, the learning
Grown-ups and "who is playing" pages, video playback. One "Star Jar isn't responding" freeze was seen on
the emulator early on 14 Dec; it has not returned. Cause not confirmed.

No login for now (14 Dec 2026, owner's choice): a phone without an account gets a family kept on the
phone (`mobile/src/lib/demo.ts`, same rules as the server). Accounts that are already signed in still use
the server. A server rule change must be copied there. Store text and privacy pages still describe
WhatsApp login; settle that before any release.

Age groups (14 Dec 2026): learning activities are filtered by the child's birthdate into 2 to 3, 4 to 5
and 6 and up. The table is in `mobile/src/learn/ages.ts` (first draft, owner to review). A child without a
birthdate sees everything. Screen headers stay put while the page below scrolls; no scroll bars.
