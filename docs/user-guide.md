# CoinQuest User Guide

CoinQuest is a local-first financial-learning game for young South Africans. You play short quizzes and budget challenges, earn XP, level up, and collect badges. Everything is stored in the browser you use; there is no account server.

This guide covers the learner experience. For deployment and maintenance, see the [administrator guide](admin-guide.md). For the design decisions behind the app, see the [ADR index](adr/index.md).

## Who This Is For

- **Learners** who want to practise money skills through short games.
- **First-time users** who want to explore with the prepared demo account before creating their own.
- **Facilitators or reviewers** who need to understand what the app does and does not store.

You do not need a bank account, email address, or network connection after the first visit.

## Before You Begin

- Use a current version of Chrome, Edge, Firefox, or Safari on a phone, tablet, or desktop.
- The app targets a 320px-wide screen at minimum and works best in a mobile-sized viewport.
- Allow `localStorage` for the site. Private or incognito windows may block or discard it, which prevents progress from being saved.
- Decide whether you are using the demo account or creating your own. The demo account is shared by name but local to each browser.
- CoinQuest is an educational prototype, not financial advice. See [Privacy and Data Handling](#privacy-and-data-handling).

## Sign In and First Use

### Try the demo

1. Open the app. The first launch shows a short splash screen while local data loads.
2. On the **Sign-In** screen, select **Try the demo**, or enter `demo` / `demo123`.
3. The demo account opens at **level 3**, with a 3-day streak, budget level 13, best scores of 7/10 and 6/10, and three earned badges.

The demo account is created automatically on first launch and is restored to its starting state only when you choose **Restore demo data** in Settings.

### Create your own account

1. On **Sign-In**, select **Sign up Now!**.
2. Enter a username: 3–20 characters, using letters, numbers, or underscores.
3. Enter a password of at least 6 characters, then confirm it.
4. Select **Do It!**. You start at level 1 with no badges, an empty streak, and budget level 11 unlocked.

Usernames are case-insensitive for sign-in but keep the capitalisation you typed for display. Passwords are checked locally; there is no password-reset email.

**Where your account lives:** account creation happens entirely in this browser. Your username, password hash, and progress are stored in `localStorage`; nothing is sent to GitHub Pages or any server. The password is hashed on the device before it is stored, but local accounts are not a security boundary. Anyone with access to this browser profile can read or change the data, so use a throwaway password.

### Add another local account

Open the profile menu in the top-right, choose **Add account**, and complete the signup form. Accounts are separate for profile, XP, badges and streaks. Appearance and preference settings (theme, reduced motion, sound) are shared across accounts on this device.

## Main Workflows

### Home

Home leads with the next useful action:

- **Next up hero** — the recommended game or budget level, with a short reason and a primary button. It changes with your progress.
- **XP panel** — your level, progress within the level, and XP still needed for the next one.
- **Streak** — a seven-day strip showing which days counted, plus the current streak message.
- **Badges** — all six badges with names and `Earned` or `Locked` labels. Select one to open its detail page.
- **Games** — cards for General Knowledge, Quick Time Choice and Budget Testing, with duration and your best score or progress. Select **All games** for the full Play hub.

The header shows your level (`Lv N`) and a progress bar for XP within the current level. Use the bottom tab bar on mobile or the left rail on desktop for **Home**, **Play**, **Budget** and **Settings**. The profile button in the header opens availability, work location, status, Settings, Add account and Sign out.

### Navigation

- **Home** — next action, XP, streak, badges and game cards.
- **Play** — the full game hub at `/play`; each card opens one game.
- **Budget** — the six-level budget map.
- **Settings** — appearance, preferences, profile, progress, account and about.

The current destination is marked in the navigation. Browser Back returns to the previous screen, and deep links such as `/#/budget/13` work because the app uses `HashRouter`.

### General Knowledge

1. Open **Play**, then choose **General Knowledge**.
2. Read the rules and select **Got it**. You can reopen the rules with the info button during a run.
3. Answer 10 questions drawn from a 20-question bank. Each has three options and no timer.
4. After each answer, the correct option is marked and an explanation appears. Select **Next question**, or **See results** on the last question.
5. Use the skip button to pass a question. Skipping counts as incorrect but has no extra penalty.
6. At the end, review your score, best score, XP breakdown, any new badges, and level-up. Choose **Play again** or **Back to home**.

### Quick Time Choice

1. Open **Play**, then choose **Quick Time Choice**.
2. Read the rules and select **Got it**.
3. Answer 10 rapid-fire questions. Each question has a 15-second countdown.
4. A correct answer earns XP and a speed bonus. The faster you answer, the larger the bonus, up to +5 XP per correct answer.
5. When time runs out, the question counts as incorrect and the game moves on automatically.
6. Feedback displays briefly before the next question. At the end, review your score, speed bonus, XP breakdown, new badges, and level-up.

### Budget Testing

Budget Testing is a six-level map, numbered 11 to 16. Clear a level to unlock the next one.

1. Open **Play**, then choose **Budget Testing**.
2. Select the current level card. Locked cards say `Locked` and name the level you must clear first; selecting one shows a message.
3. Read the level rules and select **Got it**.
4. Review the monthly income and fixed bills. Fixed bills are already deducted; the remaining amount is what you can assign.
5. Use **+** and **−** to move money in R50 steps, or **Fill** to assign all remaining money to a category.
6. Meet every category minimum, assign every rand so **Left to assign** is R0, and put at least R100 into **Savings**. The remaining strip and Save button stay visible while you scroll on mobile.
7. Select **Save R100**. If a rule is unmet, an error explains what to fix. If it passes, the level is marked cleared.
8. Choose **Next: Level N**, **Back to budget map**, or **Replay this level**.

Replays do not award level XP again, but the habit still counts for the daily streak. The level-16 boss awards more XP than the other levels.

### Badges and progression

XP comes from playing, not from time spent in the app. Current rules:

| Action | XP |
|---|---|
| First game ever | +50 once |
| General Knowledge correct answer | +10 each |
| General Knowledge run complete | +20 |
| Quick Time Choice correct answer | +10 each |
| Quick Time Choice speed bonus | up to +5 per correct answer |
| Quick Time Choice run complete | +20 |
| New budget level | +25 |
| Budget level 16 (boss) | +50 |
| Daily streak advance | +10 |
| New badge | +25 |

Level 1→2 costs 100 XP; each later level costs 50 XP more than the previous one (150, 200, 250…). There is no level cap.

The six badges are:

| Badge | How to earn it |
|---|---|
| Getting Started! | Play your first mini-game. |
| All-Rounder | Play General Knowledge, Quick Time Choice, and Budget Testing at least once. |
| On a Roll | Reach a 3-day streak. |
| Rainy Day | Clear budget level 14. |
| Quick Thinker | Score 8 or more in Quick Time Choice. |
| Budget Boss | Clear all six budget levels. |

The daily streak advances on the first completed game of each local calendar day. A missed day resets the streak to 1 on your next game.

### Profile and settings

The profile menu (top-right) provides:

- **Available** — a local status toggle shown only to you.
- **Work location** — choose a suggested city or type your own.
- **Status message** — up to 60 characters.
- **Settings** — opens the full settings page.
- **Add account** — creates another local account.
- **Sign out** — keeps your data on the device.

Settings lets you:

- Choose **System**, **Light** or **Dark** under **Appearance**. System follows your operating system; the choice is saved on this device and applies across local accounts.
- Turn **Reduce motion** on or off. CoinQuest also respects your operating-system reduced-motion setting, and either one is enough to minimise animations.
- Change your **username** (same 3–20 character rules).
- **Change password** (current password plus a new one of at least 6 characters).
- Set or clear your **work location** and **status message**.
- Turn **sound effects** on or off.
- **Reset progress** — clears XP, level, streak, badges, scores, and budget progress while keeping your profile and password.
- **Restore demo data** — visible on the demo account only.
- **Sign out** — keeps your data on the device.
- **Delete account** — permanently removes the account after you type its username to confirm.
- Read the app version, the prototype disclaimer, and the repository link.

Appearance and preference changes apply immediately. If **System** is selected while the operating system changes between light and dark, CoinQuest follows the change without a reload.

## Offline and Reconnect Behavior

- After the first successful visit, the service worker precaches the app so it can open offline.
- Install CoinQuest from your browser menu if you want an app-like entry point. Settings repeats this hint.
- There is no server, so there is no sync or reconnect step. Changes save to this browser immediately.
- When a new version is available, a banner reads **A new version of CoinQuest is ready.** Select **Refresh** when you are ready. The app never reloads itself mid-game.
- Clearing site data or using a private window can remove or hide saved progress. There is no cloud copy to restore.

## Statuses and Notifications

- **XP and level** update in the header after a completed game.
- **Toasts** confirm saved changes such as an updated username or password.
- **Inline errors** explain sign-in, signup, password, and budget-validation problems. They use an alert role so assistive technology announces them.
- **Result screens** announce scores, XP breakdowns, new badges, streak advances, and level-ups.
- **Streak strip** shows which days counted and the current streak message.
- **Update banner** announces a ready update without forcing it.
- CoinQuest does not send push notifications, email, or SMS.

## Attachments or Other Data

There are no attachments, uploads, or file imports. The only data you create is your local account profile, progress, and appearance preferences (sound, theme and reduced motion). The [Privacy and Data Handling](#privacy-and-data-handling) section explains where it lives.

## Accessibility and Mobile Use

CoinQuest targets WCAG 2.2 AA for the controls it ships:

- Tap targets are at least 44px.
- Keyboard focus is visible, and fields have labels.
- Native dialogs and sheets trap focus; **Escape** closes every overlay.
- `aria-live` regions announce scores, XP, toasts, and status changes.
- Locked badges use a lock marker and a `Locked` label, not colour alone.
- Budget and quiz states pair colour with text and icons.
- The gold button text is dark for contrast.
- Reduced-motion preferences, from the operating system or the **Reduce motion** switch in Settings, make transitions, pulses, sheet slides, and celebrations instant.
- **System** theme follows the operating system; **Light** and **Dark** are explicit choices.
- The layout is responsive down to a 320px viewport and holds at 200% zoom.

If you use a screen reader, start at the page heading and use the bottom tab bar or side rail to navigate. Game options are ordinary buttons and can be activated with Enter or Space.

## Privacy and Data Handling

- Accounts, progress, and preferences are stored in this browser's `localStorage` under keys beginning `coinquest:v1:`.
- Account creation is local. GitHub Pages only serves the static app; it does not receive your username, password, or progress.
- There is no telemetry, analytics, advertising, cookie, or third-party request.
- Passwords are hashed with PBKDF2-SHA-256 before storage, but **local accounts are not secure**. Anyone with access to this browser profile or its developer tools can read or alter the data. The app says so on signup and in Settings.
- Deleting an account removes it from this browser. Clearing site data removes everything, including accounts you did not delete.
- There is no export, import, or server backup. If you need a record, keep your own notes.
- CoinQuest is an educational prototype, not financial advice.

## Troubleshooting

| Problem | What to try |
|---|---|
| **Try the demo** does not open Home | Wait for the splash to finish, then retry. If it still fails, reload once; the demo is recreated when no accounts exist. |
| Sign-in says "Incorrect username or password" | Usernames are case-insensitive, passwords are not. Check the password and retry. There is no reset email. |
| You forgot your password | There is no recovery. Create a new local account, or delete the old one from a signed-in session if you still have access. |
| Progress disappears after closing the browser | Check whether you are in a private window or have site-data clearing enabled. A different browser or device has separate accounts. |
| The app shows an old version | Use the **A new version of CoinQuest is ready.** banner and select **Refresh**. If it is absent, reload once online. |
| A budget level will not unlock | Clear the previous level first. The map and the locked-level screen name the level you need. |
| **Save R100** shows a budget error | Assign every rand, meet every category minimum, and keep at least R100 in Savings. |
| Quick Time Choice seems stuck | Wait for the brief feedback delay, or let the 15-second timer expire. The next question loads automatically. |
| Sound does not play | Check **Settings → Preferences → Sound effects**, and check the device or browser volume. Some browsers require a tap before audio starts. |
| A theme change did not stick | Set the theme under **Settings → Appearance**; **System** follows the operating system, so it can change on its own. The choice applies to this browser, not to a cloud profile. |
| Animations still play | Turn on **Settings → Preferences → Reduce motion**. If it is already on, the operating system setting may also need attention; CoinQuest reduces motion when either setting asks for it. |
| The screen looks cramped | The app is designed for 320px and wider. Rotate to portrait or widen the window; if text is still clipped, report the viewport size. |

## Getting Help

- Report a bug or ask a question in the [GitHub issue tracker](https://github.com/SixStringBny/gamified-financial-learning/issues).
- Read the [README](../README.md) for the feature overview and local setup.
- Read the [release notes](releases/0.2.0.md) for the current version and validation status.
- If you are deploying or maintaining the app, use the [administrator guide](admin-guide.md).
