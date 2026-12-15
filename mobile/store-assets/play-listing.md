# Star Jar: store listing and console answers

Everything the Play Console asks for, in one place. Keep it in step with the app and with
`webapp/src/app/privacy/page.tsx` when either changes.

## Links

| Field | Value |
|---|---|
| Website | https://star-jar-lovat.vercel.app |
| Privacy policy | https://star-jar-lovat.vercel.app/privacy |
| Account deletion | https://star-jar-lovat.vercel.app/delete-account |
| Terms of use | https://star-jar-lovat.vercel.app/terms |
| Support email | krishna.dhas021815@gmail.com |

## Store listing

- **App name (both stores):** Star Jar: Learn, Play, Reward
- **Category:** Parenting
- **Short description** (80 max):
  Learning activities, stories and a star jar that rewards good habits.
- **Full description:**

  Star Jar brings learning activities, stories and rewards together in one app your kids will love.

  🧩 LEARN & PLAY
  • Over 100 learning activities: letters, words, numbers, shapes and more
  • A story library with read-aloud
  • Learning activities work without internet

  No login needed: open the app and start.

  Every child gets their own jar. Woke up early? Brushed teeth? Finished homework? One tap
  drops a star into the jar, with happy sounds, confetti and a cheering voice. Kids watch the
  jar fill up, walk the treasure road and unlock badges, and you decide which real-world
  rewards they're working towards.

  ⭐ FOR KIDS
  • Big, bright picture buttons made for small fingers
  • A star jar that fills up as they earn
  • A treasure road and badges to collect
  • "Oops moments" that teach honesty without shaming
  • Each child opens their own jar with a 4-digit PIN
  • Pick a theme: Candy Pop, Ocean Splash, Space Night and more

  👨‍👩‍👧 FOR PARENTS
  • Choose the activities and how many stars each is worth
  • Set milestones with badges and real gifts, and get reminded when it's time to hand one over
  • Give bonus stars, add missed entries, or undo an accidental tap
  • A Parent Zone protected by your PIN
  • Daily limits and gaps between taps, so stars can't be farmed
  • Save your family online with your WhatsApp number, and share it with a co-parent (optional)
  • Backup and restore your family's chart

  🔒 SAFE BY DESIGN
  • No ads, no in-app purchases, no tracking
  • No account needed; children never have one
  • Without a verified number, your family's chart stays on your phone
  • Delete your account and data any time, right in the app

  Saving and sharing online works with Indian (+91) WhatsApp numbers.

- **Graphics:** `play-icon-512.png`, `feature-graphic-1024x500.png`, and phone screenshots
  `screenshots/01-…06-*.png` (upload in that order).
- **AI asset declaration:** Don't label assets. The screenshots are real captures and the
  graphics are drawn by scripts (`scripts/frame-screenshots.mjs`), not a generative model.

## What's New in 1.2.0 (both stores)

  A fresh new look with themes you can choose. No login needed to start: add your WhatsApp
  number in the Parent Zone only if you want to save or share your family. Smoother learning
  activities and a fix for story read-aloud.

## App Store only

- **Subtitle** (30 max): Learning, stories & habits
- **Keywords** (100 max): kids,activities,learning,abc,numbers,stories,phonics,rewards,habits,chores,star chart,preschool

## App access / App Review notes (tested on the release build, 15 December 2026)

App Store, "Sign-in required" off. Demo number and code go in only in the console, never here.

```
If the old version was signed in on this device (children already listed): "Grown-ups", parent PIN (demo 1203), More > Family > Log out, back arrow; "Set up Star Jar" then shows.
1) Open the app, "Set up Star Jar". 2) Parent PIN 1234. 3) "+ Add child": name; "Pick a date", the 15th in the January shown (Login PIN 1501); Save. 4) House icon, tap the child. 5) Code 1501.
6) My Jar: tick one habit; tap the jar card for the reward road, then the back arrow. 7) Learn > ABC > ABC Path > Play level 1. 8) Back to the tabs; Stories > The Thirsty Crow > Read to me.
9) Leave the child: back arrow until the bottom tabs show, "My Jar", tap the child's picture (top left). 10) "Grown-ups", 1234: Players, Tasks, Gifts, Log, More (Family, Settings).
Optional online account: 11) More > Family. 12) <NUMBER>, "Send code on WhatsApp" (nothing is sent). 13) <CODE>, "Verify". 14) "Keep the saved family" (not "Keep this phone's family"). 15) Demo parent PIN 1203. 16) Family shows invite, Log out, Delete my account. Demo child: house icon, Aru, code 1203.
```

Play (App content, Sign in details, 500 characters), number and code in the username and password fields:

```
No login needed. Children already listed? 'Grown-ups' (PIN 1203) > More > Family > Log out, back arrow. 'Set up Star Jar', PIN 1234. '+ Add child': name, date 15 Jan, Save. House icon, tap child, code 1501. Tick a habit; Learn > ABC > ABC Path; Stories > a story > 'Read to me'. Back arrow, My Jar tab, tap child's picture. Optional online: 'Grown-ups' 1234 > More > Family, number above without +91, 'Send code on WhatsApp' (none sent), Password code, 'Verify', 'Keep the saved family', PIN 1203.
```

## Ads

No, the app contains no ads.

## Content rating (IARC questionnaire)

Category: All Other App Types. Answer **No** to everything:
violence, fear, sexuality, gambling, drugs, language, crude humour, user-to-user
interaction or communication, sharing location, digital purchases, and unrestricted
internet access. Also No to cash rewards or gift cards (gifts are promised by parents, not
paid out by the app) and to "primarily news or educational". Result: All ages (Brazil: L).

## Target audience and content

- **Target age groups:** **5 and under, 6–8, 9–12**. Play only accepts consecutive age
  groups, so 18 and over is left out; parents still use the app (an account is optional).
  Including children's ages puts the app under the **Families policy**. Star Jar complies:
  no ads, no third-party SDKs that collect data, no device identifiers, and policies linked
  in the app (Parent Zone → More, and More → Family).
- The under-13 groups unlock only after the content rating is submitted.
- **App details:** certify compliance with children's privacy laws (COPPA, GDPR).
- **Teacher Approved program:** not joined (can opt in later under Policy and programs).
- Declare that the app does not use the device's advertising ID.

## Data safety

- The account is optional (Parent Zone, More, Family). Without one, nothing is collected: the
  family's chart stays on the device. So every type below is **optional: users can choose**.
- Does the app collect or share user data? **Collects: Yes.** **Shares: No.** Service
  providers (MongoDB Atlas, Vercel, Meta WhatsApp for login codes) process data on our
  behalf, which Play doesn't count as sharing.
- Data encrypted in transit: **Yes** (HTTPS only).
- Users can request deletion: **Yes** (in app, and at the account deletion URL).
- Show "Committed to follow the Play Families policy" in the Data safety section: **Yes**.

| Data type | Collected | Required | Purpose | What it is |
|---|---|---|---|---|
| Personal info → Name | Yes | No (optional) | App functionality, Account management | Parent's display name; each child's first name or nickname |
| Personal info → Phone number | Yes | No (optional) | App functionality, Account management | Number a parent chooses to verify; numbers invited as co-parents |
| Personal info → Other info | Yes | No (optional) | App functionality | Child's birth date (makes the child's PIN) |
| App activity → Other user-generated content | Yes | No (optional) | App functionality | Activities, rewards, star history, badges |

Not collected: location, email, contacts, photos/videos, audio, files, calendar, health,
financial info, messages, web history, device or other IDs, crash logs and diagnostics.
Nothing is processed ephemerally only. None of the data is used for advertising, marketing,
analytics, personalisation or fraud prevention.

## Permissions (release build)

INTERNET, ACCESS_NETWORK_STATE, WAKE_LOCK, VIBRATE (haptics) and MODIFY_AUDIO_SETTINGS
(sound effects). All are normal permissions, so no declarations are needed. Microphone,
foreground service, overlay, storage and biometric permissions pulled in by Expo or library
defaults are blocked in `app.config.ts`.

## Other declarations

- Government app: No. Financial features: None. Health: No. News: No.
- COVID-19 contact tracing: No. Data safety for Families: as above.
- App signing: enable **Play App Signing** and upload `app-release.aab` signed with the local upload key.
