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

## App access / App Review notes (same text in both consoles)

Fill <NUMBER> and <CODE> in the console only; never write them here. The demo account is only for
the optional online features. App Store: App Review Information, notes = the text below.

```
No login or account is needed. The whole app works as soon as it is opened.

A. Main features (no account)
1. Open the app. Tap "Set up Star Jar" (or "Grown-ups" at the bottom).
2. Create a parent PIN: tap 1 2 3 4. (This PIN is chosen on your device; any 4 digits work.)
3. On the Players tab tap "+ Add child". Enter a name, pick birthdate 1 January 2021, tap "Save".
4. Tap the house icon at the top to go back, then tap the child.
5. Enter the child's code 0101 (day and month of the birthdate).
6. "My Jar": tap the circle next to a habit, for example "Brushed Teeth", to earn stars. Tap the card
   at the top to see the rewards road.
7. "Learn": open any group, for example "ABC", pick an activity and tap "Play level 1".
8. "Stories": open any story and tap "Read to me".
9. Parent tools: go to the first screen, tap "Grown-ups", enter 1234. Tabs: Players, Tasks, Gifts,
   Log, More. "More" then "Settings" has sound, tap limits, PIN and backup.

B. Optional: save and share the family online
10. In the Parent Zone tap "More", then "Family".
11. Enter the demo mobile number <NUMBER> and tap "Send code on WhatsApp".
    This is a demo number: no WhatsApp message is sent.
12. Enter the code <CODE> and tap "Verify".
13. If asked which family to keep, choose "Keep the saved family".
14. The saved demo family has its own parent PIN and child code: 1203.
15. "More" then "Family" now shows the family name, co-parent invite, "Log out" and
    "Delete my account".

The app has no ads, no in-app purchases, no chat, and no analytics or tracking.
```


Play (App content, Sign in details, 500 characters), number and code in the username and password fields:

```
No login needed; the app works without an account.
1. Tap "Set up Star Jar", create parent PIN 1234.
2. Tap "+ Add child": name, birthdate 1 Jan 2021, Save.
3. House icon, tap the child, enter 0101.
Optional online account:
4. First screen: "Grown-ups", 1234, More, Family.
5. Enter the number above (+91 preset), "Send code on WhatsApp" (nothing is sent), enter the password above as code, "Verify".
6. Choose "Keep the saved family". Its parent PIN and child code are 1203.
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
