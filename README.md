# CoinQuest

A gamified financial-learning app for young South Africans. Built from the DAT_33501 prototype PDFs as a fully local, installable web app.

**Live app:** https://sixstringbny.github.io/gamified-financial-learning/

**Demo account:** `demo` / `demo123` — or tap **Try the demo** on the login screen.

![CoinQuest home](screenshots/03-home.png)

## What it does

- **Home** with a badge carousel, daily streak card and three mini-games.
- **General Knowledge** — 10 untimed questions drawn from a 20-question bank, with an explanation after every answer.
- **Quick Time Choice** — 10 rapid-fire questions with a 15-second countdown and a small speed bonus.
- **Budget Testing** — a six-level map (11–16) where you allocate a monthly income, cover every minimum and save R100.
- **Progression** — XP curve, levels, six badges, daily streaks, best scores and per-account progress.
- **Local accounts** — signup, login, profile, location/status, settings, password change, reset, delete, add account.
- **Local only** — no backend, no analytics, no external network requests. Everything lives in `localStorage`.
- **Installable PWA** — works offline after the first visit; updates are offered, never forced mid-game.

## Run it locally

Requires Node 22+.

```bash
npm install
npm run dev
```

Open the URL Vite prints. The first launch seeds the demo account automatically.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Typecheck and produce `dist/` |
| `npm run preview` | Preview the production build |
| `npm run test:run` | Vitest unit tests |
| `npm run test:e2e` | Playwright browser tests (builds + previews automatically) |
| `npm run screenshots` | Capture the review screenshots in `screenshots/` (preview server must be running) |

## Tech

- React 19, TypeScript, Vite, React Router (`HashRouter`).
- CSS Modules are not used; styling is plain CSS with design tokens in `src/styles/global.css`.
- Inline SVG for all art and icons. No icon library, no raster page backgrounds.
- `@fontsource` for self-hosted **Baloo 2** (display/UI) and **Caveat** (questions/body).
- `vite-plugin-pwa` for the manifest, icons and precache service worker.
- Vitest for pure logic, Playwright for end-to-end flows.

## Architecture

```
src/
  data/content.ts      Badges, question bank, budget levels, constants
  lib/                 Crypto, progression, storage, formatting, sound, PWA
  state/AppContext.tsx Accounts, session, actions
  components/          Shell, drawers, sheets, badges, orbs, splash, game UI
  pages/               Login, signup, home, badge detail, settings, games
  styles/global.css    Design tokens and all styling
e2e/                   Playwright flows
.github/workflows/     CI and Pages deployment
original-reference-material/  Source PDFs (excluded from the build)
```

### Data model

`localStorage` keys are namespaced and versioned:

- `coinquest:v1:data` — `{ version: 1, accounts: Account[] }`
- `coinquest:v1:session` — current account id
- `coinquest:v1:prefs` — `{ sound: boolean }`

Passwords are hashed with PBKDF2-SHA-256 (120,000 iterations, per-account salt) using Web Crypto. **This is prototype-only and not real security.** The UI says so.

## Progression rules

- Level 1→2 costs 100 XP, then 150, 200, 250… (+50 per level). No level cap.
- First game: +50 XP. Streak check-in: +10 XP. Badge: +25 XP.
- General Knowledge: +10 per correct, +20 completion.
- Quick Time Choice: +10 per correct, +1 per 3 seconds remaining (max +5) per correct answer, +20 completion.
- Budget Testing: +25 per new level, +50 for the level 16 boss. Replays do not award XP.
- Daily streak advances on the first completed game of the local calendar day; a missed day resets it to 1.
- Badges: Getting Started (first game), All-Rounder (all three games), On a Roll (3-day streak), Rainy Day (level 14), Quick Thinker (8+ in QTC), Budget Boss (all six levels).

The demo account is seeded at **Level 3 (300 XP)**, **3-day streak**, budget level 13, best scores 7/10 and 6/10, and three earned badges. *Getting Started*, *All-Rounder* and *On a Roll* are earned because a 3-day streak necessarily unlocks On a Roll under the rule above.

## Editing content

All questions, budget scenarios, badge copy and XP constants live in `src/data/content.ts`. Stable IDs let you edit wording without losing player progress. The demo seed lives in `src/lib/demo.ts`, separate from the content bank, so resetting one does not touch the other.

## Accessibility

Targets WCAG 2.1 AA for what the UI controls:

- 44px minimum tap targets, visible keyboard focus, labelled fields.
- Contrast fixes where the reference used white-on-gold or faint grey.
- Native dialogs/sheets for focus trapping; Escape closes every overlay.
- `aria-live` for scores, XP, toasts and status changes.
- Reduced-motion support: the coin spin, pulses, sheet slides and transitions become instant.

Deliberate deviations from the PDFs: the gold button text is dark for contrast, locked badges get a small lock marker, the login screen gains **Try the demo**, Settings and game-rules screens were added, and new-account empty states were designed.

## Deployment

Push to `main` (or run the workflow manually) and GitHub Actions builds, tests and publishes `dist/` to GitHub Pages using the **GitHub Actions** source. Pull requests run unit tests, the production build and Playwright smoke tests.

Vite uses `base: './'` so the app works at the project subpath without extra routing configuration. `HashRouter` avoids the GitHub Pages 404 problem.

## Privacy

No telemetry, no cookies, no third-party requests. Accounts and progress stay in this browser. Deleting the account or clearing site data removes everything.

## License

MIT — see [LICENSE](LICENSE).
