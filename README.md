# CoinQuest

[![Deploy to GitHub Pages](https://github.com/SixStringBny/gamified-financial-learning/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/SixStringBny/gamified-financial-learning/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/github/license/SixStringBny/gamified-financial-learning)](LICENSE)

A gamified financial-learning app for young South Africans. Built from the DAT_33501 prototype PDFs as a fully local, installable web app.

**Live app:** <https://sixstringbny.github.io/gamified-financial-learning/> · **Demo account:** `demo` / `demo123`, or tap **Try the demo** on the login screen.

**Docs:** [User guide](docs/user-guide.md) · [Administrator guide](docs/admin-guide.md) · [ADR index](docs/adr/index.md) · [Release notes](docs/releases/0.2.0.md) · [Changelog](CHANGELOG.md)

![CoinQuest visual tour](docs/showcase/coinquest.gif)

_A short tour of Home, the quizzes and Budget Testing. See the [full visual showcase](docs/showcase/README.md) for stills at mobile and desktop sizes._

![CoinQuest home](screenshots/03-home.png)

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Security](#security)
- [How to Contribute](#how-to-contribute)
- [What's Next](#whats-next)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Author](#author)

## About

CoinQuest teaches money skills through short games rather than lessons. Learners answer quiz questions, race a countdown, and balance a monthly budget, earning XP, levels, badges, and a daily streak as they go. Accounts, progress, and settings live entirely in the browser, so the app works offline and sends nothing to a server.

Accounts are created in the browser itself. A new username and password never leave the device: the password is hashed locally with PBKDF2-SHA-256 and only the hash and a per-account salt are stored in `localStorage`. GitHub Pages serves the static app but never receives account data. This is a convenience for a local prototype, not server-side authentication.

The project began as a set of DAT_33501 prototype screens in [`original-reference-material/DAT_33501_Prototype`](original-reference-material/DAT_33501_Prototype) and was implemented as a React PWA. It is an educational prototype, not financial advice, and its local accounts are deliberately not a production security boundary.

## Features

| Feature | What it does |
|---|---|
| **Home** | A next-best-action hero, a seven-day streak strip, named badges with earned/locked labels, and a visible XP bar. |
| **Play hub** | A `/play` destination with a card for each game, showing duration, best score, play count or budget progress. |
| **General Knowledge** | 10 untimed questions drawn from a 20-question bank, with an explanation after every answer. |
| **Quick Time Choice** | 10 rapid-fire questions with a 15-second countdown per question and a small speed bonus. |
| **Budget Testing** | A six-level map (11–16) where you allocate a monthly income, cover every minimum, and save R100. |
| **Progression** | XP curve, levels, six badges, daily streaks, best scores, and per-account progress. |
| **Local accounts** | Signup, login, profile, location/status, settings, password change, reset, delete, and add account. |
| **Appearance** | System, light and dark themes applied before first paint, plus a Reduce motion switch that also respects the OS setting. |
| **Responsive shell** | A bottom tab bar on mobile and tablet, and a left rail at 1024px and wider. |
| **Installable PWA** | Works offline after the first visit; updates are offered, never forced mid-game. |
| **Local only** | No backend, no analytics, and no external network requests. Everything lives in `localStorage`. |
| **Accessible UI** | 44px tap targets, keyboard focus, labelled fields, native dialogs, `aria-live` updates, and reduced-motion support. |

The full rules and award table are in the [user guide](docs/user-guide.md#badges-and-progression). In short: level 1→2 costs 100 XP and each later level costs 50 more; a first game awards +50 XP, a streak check-in +10, and a badge +25.

## Tech Stack

| Layer | Choice | Version |
|---|---|---|
| UI | React + React DOM | 19.3.1 |
| Language | TypeScript (strict) | 7.0.2 |
| Build | Vite | 8.4.1 |
| Routing | React Router (`HashRouter`) | 7.18.7 |
| PWA | `vite-plugin-pwa` + Workbox | 2.0.0 |
| Fonts | `@fontsource-variable` Inter and Bricolage Grotesque (self-hosted) | 5.3.0 |
| Unit tests | Vitest | 5.1.2 |
| Browser tests | Playwright | 1.65.2 |
| Runtime for builds | Node.js | 22+ |

Styling is plain CSS with design tokens in `src/styles/global.css`; there is no CSS framework or CSS Modules layer. Light, dark and system themes come from semantic tokens, and motion is CSS/Web Animations only. All art and icons are inline SVG. There is no icon library and no raster page background.

## Architecture

```mermaid
flowchart TD
  User["Learner's browser"] --> SPA["React SPA<br/>HashRouter routes"]
  SPA --> State["AppContext<br/>accounts, session, prefs"]
  State --> Store[("localStorage<br/>coinquest:v1:*")]
  SPA --> SW["Service worker<br/>precache + prompt update"]
  Actions["GitHub Actions<br/>test, build, deploy"] --> Pages["GitHub Pages<br/>static dist/"]
  Pages --> User
```

The app is a static bundle. `AppContext` loads the stored account list, seeds the demo account on first launch, and replaces accounts after each result. Progression rules are pure functions in `src/lib/progress.ts`, so XP, streaks, badges, and budget validation are tested without a browser. The service worker caches the build and surfaces a refresh banner when a new version is ready.

Why the boundaries sit here:

- [ADR-0001: Keep accounts and progress local to the browser](docs/adr/0001-local-first-browser-storage.md)
- [ADR-0003: Serve the SPA from GitHub Pages with a relative base and HashRouter](docs/adr/0003-static-hosting-hash-router.md)
- [ADR-0004: Ship an installable PWA with prompt-based updates](docs/adr/0004-pwa-prompt-updates.md)
- [ADR-0006: Implement progression as pure functions that return a summary](docs/adr/0006-pure-progression-engine.md)
- [ADR-0007: Adopt a token-based UI, self-hosted type and light/dark themes](docs/adr/0007-token-based-ui-and-theme.md)

## Project Structure

```text
src/
  data/content.ts      Badges, question banks, budget levels, XP constants
  lib/                 Crypto, progression, storage, demo seed, formatting, sound, PWA
  state/AppContext.tsx Accounts, session, preferences, and account actions
  components/          Shell, tab bar, rail, sheets, badges, motion, splash, game UI
  pages/               Login, signup, home, play, badge detail, settings, and the three games
  styles/global.css    Design tokens, themes, primitives and all styling
e2e/                   Playwright smoke flows
scripts/               Screenshot capture and game/settings matrices
public/                PWA icons
.github/workflows/     CI and GitHub Pages deployment
docs/                  Guides, ADRs, release notes, plans and the visual showcase
docs/plans/ui-refresh/ UI refresh plan and evidence ledger
original-reference-material/  Source PDFs, excluded from the build
screenshots/           Review screenshots referenced by this README
dist/                  Generated production build (gitignored)
```

Tooling and editor configuration are limited to `tsconfig.json`, `vite.config.ts`, `playwright.config.ts`, and the two GitHub Actions workflows.

## Getting Started

**Prerequisites:** Node.js 22 or newer and npm.

```bash
git clone https://github.com/SixStringBny/gamified-financial-learning.git
cd gamified-financial-learning
npm install
npm run dev
```

Open the URL Vite prints (normally `http://localhost:5173`). The first launch seeds the demo account automatically.

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server. |
| `npm run build` | Typecheck with `tsc --noEmit`, then produce `dist/`. |
| `npm run preview` | Preview the production build. |
| `npm run test:run` | Run the Vitest unit tests once. |
| `npm run test:e2e` | Run the Playwright browser tests; builds and previews automatically. |
| `npm run screenshots` | Capture review screenshots into `screenshots/`; a preview server must already be running. |

Verified in this repository: `npm run test:run` passes 47 tests across 6 files, `npm run test:e2e` passes 9 Playwright smoke tests, and `npm run build` produces the PWA bundle.

## Configuration

There are no environment variables or runtime configuration files. Settings are compiled into the build or kept per browser.

| Setting | Where | Default |
|---|---|---|
| Vite base path | `vite.config.ts` (`base: './'`) | `./` |
| PWA update mode | `vite.config.ts` (`registerType: 'prompt'`) | Prompt, never forced |
| App manifest | `vite.config.ts` (`manifest`) | CoinQuest, standalone |
| Questions, budgets, badges, XP | `src/data/content.ts` | See file |
| Demo seed | `src/lib/demo.ts` | Level 3, 300 XP |
| Sound, theme and motion preference | `localStorage` key `coinquest:v1:prefs` | `{ "sound": true, "theme": "system", "reduceMotion": false }` |
| Accounts | `localStorage` key `coinquest:v1:data` | `{ version: 1, accounts: [...] }` |
| Session | `localStorage` key `coinquest:v1:session` | Current account id |

### Editing content

All questions, budget scenarios, badge copy, and XP constants live in `src/data/content.ts`. Stable IDs (`gk-*`, `qtc-*`, badge IDs, and budget level numbers 11–16) let you edit wording without losing player progress. The demo seed lives in `src/lib/demo.ts`, separate from the content bank, so resetting one does not touch the other. See [ADR-0005](docs/adr/0005-centralized-typed-content.md).

Operational configuration, hosting, and secret handling are covered in the [administrator guide](docs/admin-guide.md#configuration).

## Security

- **Authentication model:** local-only accounts. Usernames, passwords, and progress are created and stored in the browser. Passwords are hashed with PBKDF2-SHA-256 (120,000 iterations, per-account salt) via Web Crypto, and verified with a constant-time comparison.
- **Not production security:** anyone with access to the browser profile can read or alter stored data. The signup screen and Settings both say so. See [ADR-0002](docs/adr/0002-pbkdf2-local-password-hashing.md).
- **Secrets:** none are required. There are no API keys, server credentials, or third-party runtime services.
- **Network:** no telemetry, analytics, advertising, cookies, or external requests.
- **Reporting a vulnerability:** open an issue at <https://github.com/SixStringBny/gamified-financial-learning/issues>. There is no dedicated security contact or response SLA in this repository; avoid posting exploit details in a public issue. Operational hardening is in the [administrator guide](docs/admin-guide.md#security-and-privacy-checklist).

### Account creation and GitHub Pages

GitHub Pages is static hosting: it serves HTML, CSS, JavaScript, fonts, and icons, but it cannot run account code or provide a server-side authentication boundary. Account creation therefore happens entirely in the browser.

Validated against the live deployment at <https://sixstringbny.github.io/gamified-financial-learning/> on 2026-12-03:

| Check | Result |
|---|---|
| Transport | HTTPS with `Strict-Transport-Security: max-age=31556952` |
| Sign-up network traffic | 10 same-origin `GET` requests; **0 external requests**, 0 non-GET requests, 0 request bodies |
| Stored account | `localStorage` `coinquest:v1:data` at `version: 1` with a per-account salt and a 44-character base64 PBKDF2 hash |
| Plaintext password | Not present in stored data |
| Cookies | None set by the app |
| Hosting headers | GitHub Pages does not set a Content-Security-Policy for this site |

What this does and does not mean:

- The password is never written to storage or sent over the network; only the salted hash is stored.
- GitHub Pages cannot authenticate users for the app. Anyone with access to the browser profile, developer tools, or a script running on the page can read or modify the stored account and progress.
- The app has no server-side secrets, session service, password recovery, or rate limiting. Do not use a real or reused password.
- The local account is a UX convenience for a prototype, not a security boundary.

## How to Contribute

There is no `CONTRIBUTING.md` yet; use the workflow below.

1. Fork the repository and create a branch from `main`.
2. Install dependencies with `npm install` and run `npm run dev` to check your change.
3. Keep content edits in `src/data/content.ts` and preserve stable IDs. Add or update Vitest tests when changing progression, validation, storage, or crypto.
4. Run `npm run test:run`, `npm run build`, and (when your change affects a user flow) `npm run test:e2e`.
5. Open a pull request describing the change and the checks you ran. Pull requests run the **CI** workflow: unit tests, build, and Playwright smoke tests.

Match the existing structure, naming, and plain-CSS style. If a change alters a durable architectural choice, add an ADR rather than rewriting history. See the [ADR index](docs/adr/index.md).

## What's Next

Nothing below is shipped. This repository has no published roadmap and no roadmap issue, so treat these as known gaps and candidate work, not commitments.

- **Cross-device sync or backup.** Today progress is bound to one browser and cannot be exported or imported.
- **Stronger account security.** Local hashing avoids plaintext but is not a security boundary; real authentication needs a backend.
- **Password recovery.** There is no reset channel; a forgotten password means a new local account.
- **More content and localisation.** The banks are fixed at 20 questions per quiz and six budget levels, in English with rand amounts.
- **Broader browser coverage.** The Playwright suite is a nine-test smoke set, not exhaustive coverage.
- **Content scaling.** `src/data/content.ts` is a single module and would benefit from splitting if the bank grows substantially.

Good first contributions are additional reviewed questions, clearer explanations, accessibility fixes, and tests around edge cases in streaks or budget validation.

## License

MIT — see [LICENSE](LICENSE).

## Acknowledgements

- The DAT_33501 prototype PDFs in [`original-reference-material/DAT_33501_Prototype`](original-reference-material/DAT_33501_Prototype), which supplied the screen flows and learning content. The prototype's visual direction was intentionally superseded in 0.2.0 by [ADR-0007](docs/adr/0007-token-based-ui-and-theme.md).
- [React](https://react.dev/), [Vite](https://vite.dev/), and [React Router](https://reactrouter.com/).
- [`vite-plugin-pwa`](https://vite-pwa-org.netlify.app/) and [Workbox](https://developer.chrome.com/docs/workbox/) for the installable, offline build.
- [Fontsource](https://fontsource.org/) for self-hosted Inter and Bricolage Grotesque (SIL Open Font License 1.1).
- [Vitest](https://vitest.dev/) and [Playwright](https://playwright.dev/) for the test suites.

## Author

Maintained by **SixStringBny**.

- GitHub: <https://github.com/SixStringBny>
- Questions, bugs, and feature suggestions: <https://github.com/SixStringBny/gamified-financial-learning/issues>
