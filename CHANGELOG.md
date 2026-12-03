# Changelog

All notable changes to CoinQuest are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow the `package.json` version.

## [Unreleased]

### Added

- An explicit local-account security note on sign-up and in Settings, plus a README section documenting the account-creation model and the validated GitHub Pages security posture.

The UI refresh release. XP rules, learning content, progression and the local storage schema are unchanged.

### Added

- Light, dark and system themes, plus a Reduce motion preference, stored on this device.
- A Play hub at `/play` with cards for all three games, showing best scores, play counts and budget progress.
- Home now leads with a next-best-action card, a seven-day streak strip and named badges with earned/locked labels.

### Changed

- Replaced the decorative Baloo 2 and Caveat type system with self-hosted Inter and Bricolage Grotesque.
- Replaced the hamburger drawer with a bottom tab bar on mobile and a side rail on desktop.
- Refreshed interface copy across sign-in, sign-up, Home, Play and the profile menu; game names and learning content are unchanged.
- Rebuilt General Knowledge and Quick Time Choice with a shared question layout, answer keycaps, segmented progress, a clearer timer and restyled results. Scoring, timing, sampling and explanations are unchanged.
- Rebuilt Budget Testing with a responsive level trail, readable income and fixed-bill summaries, a sticky remaining balance and save action, tabular money figures and a clearer result screen. Allocation rules, validation, unlocks and level content are unchanged.
- Regrouped Settings into Appearance, Preferences, Profile, Progress, Account and About, with System/Light/Dark theme control, a Reduce motion switch and clearer preference descriptions.

### Fixed

- Darkened the hero gradient so small mixed-white text meets 4.5:1 in both themes.
- Removed the decorative infinite splash spin and kept only functional loading animations.
- Restored a 44px target for the compact back control at 320px and a visible `h1` on the budget result.

## [0.1.0] - 2026-12-02

The initial implementation, merged from the `feat/coinquest-app` branch.

### Added

- Local signup, sign-in, session persistence, password change, profile editing, progress reset, account deletion, and multi-account support.
- Home screen with a six-badge carousel, daily streak card, and three mini-game entry points.
- General Knowledge game: 10 untimed questions sampled from a 20-question bank, explanations, skip, scoring, and best-score tracking.
- Quick Time Choice game: 10 questions with a 15-second countdown and a speed bonus.
- Budget Testing: a six-level map (11–16) with fixed bills, category minimums, a savings target, and a level-16 boss.
- XP curve, levels, six badges, daily streaks, and per-account progress.
- Demo account seeded at level 3 with a 3-day streak, budget level 13, and three earned badges.
- Installable PWA with offline precache and opt-in update banner.
- Settings for sound, username, password, work location, status message, progress reset, demo restore, sign-out, and account deletion.
- Vitest unit tests for crypto, storage, progression, and random sampling.
- Playwright smoke tests for demo login, quiz completion, signup, budget completion, and Quick Time Choice.
- GitHub Actions CI for pull requests and a GitHub Pages deployment workflow for `main`.

### Changed

- Styling moved to a single token-based stylesheet with self-hosted Baloo 2 and Caveat fonts.
- Gold button text was darkened and locked badges gained a lock marker for contrast and clarity beyond colour alone.

### Fixed

- Initialisation was made idempotent under React StrictMode so the demo account is seeded once.
- Modal and sheet focus handling was corrected, including Escape-to-close and focus trapping.
- Tap targets were raised to at least 44px, and the responsive layout was polished for narrow viewports.

### Security

- Passwords are hashed with PBKDF2-SHA-256 (120,000 iterations, per-account salt) before storage. This is a prototype safeguard, not a production authentication boundary; the UI states this explicitly.
