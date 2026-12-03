# UI Refresh — Execution Evidence Ledger

[Main plan](README.md) · [Phase 0](01-baseline-and-guardrails.md) · [Phase 1](02-design-foundation.md) · [Phase 2](03-shell-auth-home-play.md) · [Phase 3](04-quiz-experiences.md) · [Phase 4](05-budget-experience.md) · [Phase 5](06-settings-and-appearance.md) · [Phase 6](07-motion-and-accessibility.md) · [Phase 7](08-validation-docs-release.md)

This ledger is the canonical record of execution evidence for the UI refresh. It is append-only. The plan documents describe intent; this file describes what was actually observed.

## Rules

1. Never renumber an existing entry. Add new entries with the next number in the phase range.
2. Every acceptance criterion in a phase document must point at one or more entries here.
3. Each entry records the command, artifact or link, the commit SHA under test, the person or agent who captured it, the date, and the result.
4. A result of **Pass** requires the artifact or command summary to be present. "Looks fine" is not evidence.
5. Raw Playwright traces and reports stay in the gitignored `test-results/` and `playwright-report/` directories. Link to the path and the CI run; do not commit them.
6. Do not paste secrets, password hashes, complete `localStorage` dumps containing hashes, or personal data.
7. A **Waived** entry needs a reason and an approver. A criterion with no entry is **Pending**, not met.
8. The integrator writes to this file. Sub-agents report candidate rows; they do not edit it concurrently.

### Status values

| Status | Meaning |
|---|---|
| Pending | Not captured yet. |
| Captured | Evidence recorded; awaiting gate review. |
| Pass | Reviewed and accepted at the phase gate. |
| Fail | Reviewed, did not meet the criterion. |
| Waived | Accepted despite not meeting the criterion, with reason and approver. |

### Evidence types

- **Commit** — SHA and message.
- **Command** — exact command, exit code, summary (counts, pass/fail), commit SHA.
- **Screenshot** — path, viewport, theme, commit SHA.
- **Audit** — method, tool/version, measured values, checklist result.
- **CI** — workflow run URL, job names, commit SHA.
- **Deploy** — live URL, deployment time, smoke list.

### Capture templates

Command:

```text
Command: npm run test:run
Commit: <sha>
Exit: 0
Summary: 29 tests passed, 0 failed (record the actual count at capture time)
Artifact: <path or CI link>
```

Screenshot:

```text
Path: screenshots/03-home.png
Commit: <sha>
Viewport: 390x844, deviceScaleFactor 2
Theme/motion: light / default
Reviewer: <name or agent>
```

Audit:

```text
Method: Chrome DevTools contrast picker (or equivalent), WCAG 2.2 AA
Scope: Home, auth, quizzes, budget, settings, sheets
Measured: body 6.4:1, secondary 5.1:1, large 8.2:1 (record actual values)
Result: Pass / Fail with exceptions listed
```

---

<a id="p0"></a>
## P0 — Baseline and guardrails

| ID | Criterion | Type | Artifact / command / link | Captured by | Date | Result | Status |
|---|---|---|---|---|---|---|---|
| EV-P0-01 | AC-P0-1 | Command | Branch `feature/ui-changes`; HEAD `1e938fe`; base `ec92f3f`; Node v22.13.0; npm 10.9.2; Windows 11; tree clean (see P0 execution record) | Integrator (OpenCode agent) | 2026-12-03 | Pass | Pass |
| EV-P0-02 | AC-P0-1 | Command | `npm ci` exit 0 (374 pkgs); `npm run test:run` 4 files / 29 tests pass; `npm run build` exit 0, 70 modules; `npm run test:e2e` 5/5 pass (22.2 s) | Integrator (OpenCode agent) | 2026-12-03 | Pass | Pass |
| EV-P0-03 | AC-P0-3 | Audit | UI inventory completed in Phase 0 execution record: 13 surfaces, 66 CSS + 2 inline font families, 91 sizes (35 sub-16px), 96 CSS / 15 TSX colour literals, 2 breakpoints | Integrator (OpenCode agent) | 2026-12-03 | Pass | Pass |
| EV-P0-04 | AC-P0-4 | Audit | `@fontsource-variable/inter` 5.3.0 and `@fontsource-variable/bricolage-grotesque` 5.3.0, both OFL-1.1; latin woff2 47.1 + 40.4 KiB; import paths and axes recorded | Integrator (OpenCode agent) | 2026-12-03 | Pass | Pass |
| EV-P0-05 | AC-P0-2 | Screenshot | 18 baseline screenshots captured then restored to history; `dist` 21 files / 826.04 KiB; Lighthouse 12.8.2 mobile Home 95/100/100/91 (FCP 2.2 s, LCP 2.4 s, CLS 0, TBT 0 ms) | Integrator (OpenCode agent) | 2026-12-03 | Pass | Pass |
| EV-P0-06 | AC-P0-5 | Audit | Frozen files, no-schema-change, additive prefs, en-ZA/ZAR, no-network and branch/CSS-owner rules recorded in Phase 0 execution record | Integrator (OpenCode agent) | 2026-12-03 | Pass | Pass |
| EV-P0-07 | AC-P0-6 | Audit | Ledger checked; EV-P0-01…07 filled with commands, results and 2026-12-03 dates | Integrator (OpenCode agent) | 2026-12-03 | Pass | Pass |
| EV-P0-GATE | Phase 0 gate | Gate | All P0 rows reviewed; assumptions A4/A6/A7/A8/A10 confirmed; gate signed off 2026-12-03 | Integrator (OpenCode agent) | 2026-12-03 | Signed off | Pass |

<a id="p1"></a>
## P1 — Design foundation

| ID | Criterion | Type | Artifact / command / link | Captured by | Date | Result | Status |
|---|---|---|---|---|---|---|---|
| EV-P1-01 | AC-P1-1 | Command | Commit `c45fe75`. `@fontsource-variable/inter@5.3.0` + `@fontsource-variable/bricolage-grotesque@5.3.0` installed; `@fontsource/baloo-2` + `@fontsource/caveat` removed. `npm run build` exit 0 and emits only two woff2 assets (47.13 + 40.38 KiB = 87.51 KiB). Playwright load log: 0 external requests; `document.fonts` reports both families `loaded`. Grep finds Baloo/Caveat only in historical changelog, P0 records and plan files. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P1-02 | AC-P1-2, AC-P1-6 | Audit | `src/styles/global.css` section 01 contains light, dark and system token blocks plus type, spacing, radius, elevation, motion, layout and z-index tables; legacy names alias semantic tokens. Measured WCAG ratios: light ink 16.25, muted 7.00, subtle 4.85, primary 7.10, mint 5.48, amber 5.93, danger 6.57, focus 4.70; dark 17.64 / 10.37 / 6.73 / 7.12 / 10.07 / 11.60 / 7.00 / 10.74; dark primary on primary-soft 5.59. `color-scheme` resolves light/dark correctly. `data-motion="reduce"` yields computed transition-duration `1e-06s`. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P1-03 | AC-P1-3 | Command | Four new prefs tests pass (legacy `{sound:false}` merges to `{false, system, false}`, empty store equals defaults, invalid values discarded, extended round-trip) inside `npm run test:run` 33/33. First run: `data-theme="system"`, `data-motion="default"`, meta `#f5f3fa`. Dark OS context: `color-scheme: dark`, canvas `rgb(15, 12, 22)`, meta `#0f0c16`. Hard reload in light and dark paints the matching canvas; the media-query listener keeps meta in step while theme is System. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P1-04 | AC-P1-4 | Audit | Primitive inventory in `global.css` section 03: button variants incl. loading/disabled, 44×44 icon button, field with helper/error/disabled, card/panel, status pill, chip variants, segmented, switch, divider, skeleton, empty state. All use tokens and a visible focus ring; hover rules gated to fine pointers. Shell controls passed the 44px/keyboard check; segmented and switch are staged for the P5 settings screen. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P1-05 | AC-P1-5 | Audit | `TabBar` exposes Home/Play/Budget/Settings and marks Home `aria-current="page"`; `SideRail` replaces it at 1024/1280. Route smoke `/#/`, `/#/play`, `/#/budget`, `/#/settings` passes; browser Back returns to the previous tab. Skip link is the first Tab stop and moves focus to `#main-content`. Drawer and "Open menu" removed. No horizontal overflow at 320, 390, 768, 1024, 1280 or 1440px. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P1-06 | AC-P1-7 | Command | `npm run test:run`: 4 files, 33/33 pass. `npm run build`: exit 0, 69 modules, CSS 43.59 KiB (gzip 9.40), JS 338.28 KiB (gzip 106.56). `npm run test:e2e`: 5/5 pass in 16.4 s. `dist`: 13 files / 585.10 KiB, PWA precache 568.57 KiB. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P1-07 | AC-P1-8 | Screenshot | `screenshots/p1-shell-light-390.png`, `p1-shell-dark-390.png` (390×844, DPR 2) and `p1-shell-light-1280.png`, `p1-shell-dark-1280.png` (1280×800, commit `c45fe75`); reviewed for active nav, rail/tab switch, dark surfaces and contrast. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P1-08 | Legibility gate | Audit | Body is Inter 16px/1.55. Every `--font-display` declaration is ≥20px (the 18px result-badge heading was raised to 20px); the 19px orb label moved to Inter. No cursive font remains. Remaining sub-16px text is labels, eyebrows, helper text and pills, not body copy. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P1-GATE | Phase 1 gate | Gate | All P1 rows reviewed and Pass. A1 confirmed (CSS-only motion, fonts are the only new runtime dependency); A3 confirmed (rail ≥1024px, tab bar below). P2 set Ready; P3–P5 remain Blocked by P2 per their dependency tables (recorded deviation). Gate signed off 2026-12-03. | Integrator | 2026-12-03 | Signed off | Pass |

<a id="p2"></a>
## P2 — Shell, auth, Home and Play

| ID | Criterion | Type | Artifact / command / link | Captured by | Date | Result | Status |
|---|---|---|---|---|---|---|---|
| EV-P2-01 | AC-P2-1 | Screenshot | Commit `fc75270`. `01-login`, `02-signup` (390 light), `22-login-dark-390` / `22-signup-dark-390`, `23-login-1280` / `23-signup-1280`, `24-login-dark-1280` / `24-signup-dark-1280`, `25-login-error`, `26-login-loading`. Labels, inline alert, 16px inputs, disabled `aria-busy` form and `Signing in…` verified; user approved the copy table on 2026-12-03. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P2-02 | AC-P2-2, AC-P2-3 | Screenshot | `03-home` (demo, 390 light), `16-home-empty` (fresh account), `17-home-320`, `18-home-dark-390`, `19-home-dark-1280`, `20-home-light-1280`, `21-home-dark-320`. Demo shows level 3, streak 3, budget level 13 and three badges. `recommend.test.ts` 7/7: fresh → General Knowledge, demo → `/budget/13`, budget-complete → least-played, stable tie-break. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P2-03 | AC-P2-4 | Command | `streak.test.ts` 6/6: empty, live, at-risk, ended, count >7 and labels. Rendered states in `27-streak-empty`, `28-streak-live`, `29-streak-at-risk`, `30-streak-ended`, `31-streak-long`; stale chains show “Last streak” and are never presented as live. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P2-04 | AC-P2-5 | Screenshot | `04-play` (390) and `32-play-1280`. The hub lists General Knowledge, Quick Time Choice and Budget Testing with description, duration and stats; the e2e navigation test follows every card route, and the budget test reaches level 13. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P2-05 | AC-P2-6, AC-P2-7 | Audit | `05-profile-menu` (mobile sheet) plus desktop e2e popover test. Mobile is a native modal dialog with focus restoration; desktop is an anchored dialog with first-action focus, Escape, outside-click and trigger focus restore. Availability switch, location, status, Settings, Add account and Sign out all work. Toast remains `role="status" aria-live="polite"` above the tab bar. Drawer code, CSS, copy and screenshot are removed. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P2-06 | AC-P2-8 | Audit | Automated layout audit at 320/390/768/1280 × light/dark across `/`, `/play`, badge detail and Settings: 0px horizontal overflow on every combination, exactly one `h1`, no visible button/nav target below 44×44. At 320–768 `.app-main` bottom padding is 88px against a 65px tab bar; at 1280 it is 56px with the rail. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P2-07 | AC-P2-9 | Command | `npm run test:e2e`: 7/7 pass in 26.3 s (demo/profile, desktop popover, four destinations, General Knowledge, signup, budget unlock, Quick Time Choice). `npm run screenshots`: 31 captures exit 0 plus five streak captures. `showcase.config.yaml` selectors updated and validated by the screenshot run. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P2-GATE | Phase 2 gate | Gate | All P2 rows reviewed and Pass. Copy approved by the user; demo flow login → Home → Play → game works; fresh account shows the empty state; drawer fully removed; `CHANGELOG.md` has the user-visible entry; `src/data/content.ts` and `src/lib/progress.ts` unchanged. P3, P4 and P5 set Ready. Gate signed off 2026-12-03. | Integrator | 2026-12-03 | Signed off | Pass |

<a id="p3"></a>
## P3 — Quiz experiences

| ID | Criterion | Type | Artifact / command / link | Captured by | Date | Result | Status |
|---|---|---|---|---|---|---|---|
| EV-P3-01 | AC-P3-1, AC-P3-3 | Audit | Commit `ff5c562`. Five presentational components in `src/components/quiz/` with data/callback props only; no imports from `progress.ts`. Parity check: `SECONDS = 15`, `URGENT_SECONDS = 5`, `FEEDBACK_MS = 700`, speed bonus `min(5, floor(timeLeft/3))` and both `recordQuiz` payloads are identical to `main`; `git diff main...HEAD -- src/data/content.ts src/lib/progress.ts` empty. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P3-02 | AC-P3-2, AC-P3-3, AC-P3-4, AC-P3-5 | Screenshot | `quiz-gk-question-*`, `quiz-gk-answer-*`, `quiz-gk-result-*`, `quiz-qtc-urgent-*`, `quiz-qtc-timeout-*` at 390/1280 × light/dark. Feedback is a polite live region focused after answering; timeout shows `Time's up` without marking a correct answer; results show score, best, XP breakdown, streak/level-up and badge slots with working actions. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P3-03 | AC-P3-6, AC-P3-8 | Command | `npm run test:run`: 46/46 pass, unit suite unchanged. `npm run test:e2e`: 7/7 pass; General Knowledge and Quick Time Choice complete, and XP is read from `localStorage` before/after. No content or progression diff. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P3-04 | AC-P3-7, AC-P3-8 | Command | `npm run screenshots`: 31 shell/auth/home captures plus 23 quiz captures, including 320 light/dark question states and `quiz-gk-question-390-reduced.png`. 320px overflow measured 0 in both themes with keycaps, progress, timer and skip visible. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P3-GATE | Phase 3 gate | Gate | All P3 rows reviewed and Pass. Both games complete from `/play`; XP/streak/best score update; no content/progress diff; timer, urgent threshold, speed bonus and 700ms advance unchanged; quiz screens readable at 320 and in dark mode; changelog added. Gate signed off 2026-12-03. | Integrator | 2026-12-03 | Signed off | Pass |

<a id="p4"></a>
## P4 — Budget experience

| ID | Criterion | Type | Artifact / command / link | Captured by | Date | Result | Status |
|---|---|---|---|---|---|---|---|
| EV-P4-01 | AC-P4-1 | Screenshot | Commit `f3006d7`. `budget-map-{320,390,1280}-{light,dark}` plus `budget-map-390-reduced`. Six-level trail shows `Cleared`/`Current`/`Locked` text pills with check/star/lock icons, the current card carries `aria-current="step"`, the summary reads `Level 13 · Getting Around`, locked activation raises the existing toast, and the progressbar reads `2 of 6 levels cleared`. Keyboard review: cards are in visible order, Enter opens/explains. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P4-02 | AC-P4-2, AC-P4-3, AC-P4-5 | Screenshot | `budget-level-*`, `budget-error-*` and `budget-filled-*` at 320/390/1280 light/dark plus 390 reduced. Income, fixed bills, remaining strip, categories and savings are separate readable surfaces; money uses tabular numerals and a stable 96px value column. The remaining strip shows text states (`Every rand has a job.` and `R2 050 of R3 450 assigned.`) beside colour. Save without assigning shows the unchanged validation error. At 320×720 with error and hint, scrolling to the end keeps hint, error and Save clear of the tab bar; focused rows use `scroll-margin-block`. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P4-03 | AC-P4-4, AC-P4-6, AC-P4-8 | Command | Step 50, initial allocations, increase guard, Fill, `validateBudget` payload and `recordBudget` unchanged; `git diff main...HEAD -- src/data/content.ts src/lib/progress.ts` empty. `npm run test:run` 46/46; `npm run test:e2e` 7/7 in 23.5 s; budget flow sees `Next: Level 14`. `npm run build` exit 0. 320px audit: 0 overflow, no visible target below 44×44, one `h1` per screen in both themes. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P4-04 | AC-P4-7 | Screenshot | `budget-result-*` for all six light/dark combinations plus `budget-*-390-reduced`; result shows the `Level cleared!` h1, summary, XP/breakdown, level-up/badge hooks and next/map/replay actions. Contrast spot checks: amber/amber-soft 5.33, mint/mint-soft 4.82, primary/primary-soft 5.87, ink-muted/surface-sunken 6.39, dark 8.28/6.98/5.59/10.60:1. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P4-GATE | Phase 4 gate | Gate | All P4 rows reviewed and Pass. Demo map shows 11–12 cleared and 13 current; clearing 13 unlocks 14. No content/progress diff; 50-step, Fill and validation unchanged; sticky action usable at 320×720; changelog entry added; e2e and screenshots pass. Gate signed off 2026-12-03. | Integrator | 2026-12-03 | Signed off | Pass |

<a id="p5"></a>
## P5 — Settings and appearance

| ID | Criterion | Type | Artifact / command / link | Captured by | Date | Result | Status |
|---|---|---|---|---|---|---|---|
| EV-P5-01 | AC-P5-1, AC-P5-4 | Screenshot | Commit `72aeaa8`. `settings-{320-light,320-dark,390-dark,1280-light,1280-dark}`, `07-settings` and `settings-sheet-320-light`. Sections are Appearance, Preferences, Profile, Progress, Account, About; every prior action is present. The Theme group uses `aria-pressed`; both switches expose `role="switch"`, fixed names, `aria-checked` and `aria-describedby` state text. 320/390/1280 audit: 0 overflow, no visible target below 44×44, one `h1`. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P5-02 | AC-P5-2 | Audit | No-JS bootstrap check (all `**/*.js` aborted): saved dark → `data-theme="dark"`, `data-motion="reduce"`, meta `#0f0c16`, body `rgb(15,12,22)`, `color-scheme: dark`; System + OS dark → `system`, `#0f0c16`, `rgb(15,12,22)`; first run + light OS → `system`, `#f5f3fa`, `rgb(245,243,250)`. E2E selects Dark by keyboard, reloads `/settings`, sees the pressed state and `data-theme="dark"`; profile menu and sign-in are unaffected. Effective-theme status text reads `Following your system: dark theme.` / `Dark theme is on.` | Integrator | 2026-12-03 | Pass | Pass |
| EV-P5-03 | AC-P5-3 | Audit | Four combinations: OS off/app off normal; OS off/app on `data-motion="reduce"` with computed transition `1e-06s`; OS on/app off `data-motion="default"` but `prefers-reduced-motion` still forces `1e-06s`; both on reduced. The switch persists through reload; its visible On/Off text agrees with `aria-checked`. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P5-04 | AC-P5-5, AC-P5-7 | Command | `npm run test:run` 47/47 (new partial-prefs test: `{theme:'light'}` and `{reduceMotion:true}` merge the other fields). `npm run test:e2e` 9/9 in 25.1 s, including theme persistence/keyboard and reduce-motion/OS tests. `loadPrefs()` still accepts legacy `{sound:true}` and rejects invalid values. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P5-05 | AC-P5-6 | Screenshot | Settings light and dark at 320, 390 and 1280; controls and rows hold without clipping, and the 320px sheet clears the tab bar after its entrance animation. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P5-06 | AC-P5-8 | Audit | `CHANGELOG.md` entry added; `docs/user-guide.md` drafts Appearance, Reduce motion, preference persistence and two troubleshooting rows; `docs/admin-guide.md` drafts the extended prefs shape, pre-paint bootstrap, theme-color handling and global-preference rule. Links resolve; P7 finalises the guides. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P5-GATE | Phase 5 gate | Gate | All P5 rows reviewed and Pass. Theme and motion apply before first paint and survive reload; System follows the OS; every settings action still works; destructive confirmation still requires the username; A2 confirmed (global preferences); unit/e2e pass; screenshots reviewed; guide drafts exist. Gate signed off 2026-12-03. | Integrator | 2026-12-03 | Signed off | Pass |

<a id="p6"></a>
## P6 — Motion and accessibility

| ID | Criterion | Type | Artifact / command / link | Captured by | Date | Result | Status |
|---|---|---|---|---|---|---|---|
| EV-P6-01 | AC-P6-1, AC-P6-2, AC-P6-3 | Audit | Motion inventory (18 rows) in the phase execution record. Only functional infinite animations remain (skeleton, submit spinner); the decorative splash ring is one 1.2s turn. `useCountUp` settles exactly (+25 at 320/1280, right edge fixed at 279/1023, `.result__actions` top unchanged); reduced motion starts at the final value. `Confetti` renders only on level-up/new badge, is `aria-hidden`, `pointer-events: none`, removed after 1300ms, and absent with OS or app reduced motion. Four OS/app combinations verified. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P6-02 | AC-P6-4 | Audit | Measured WCAG ratios, light/dark: ink/canvas 16.25/17.64; ink-muted 7.00/10.37; ink-subtle 4.85/6.73; primary/primary-soft 5.87/5.59; mint/mint-soft 4.82/6.98; amber/amber-soft 5.33/8.28; danger/danger-soft 5.45/5.69; focus 4.70/10.74 (3:1 UI). Rendered gradients: Home hero title 5.96, eyebrow 6.56, supporting 6.14, meta 5.15; quiz eyebrow 5.93 and suffix 4.42 large; budget message 6.26; dark signup note 7.73–7.85; dark splash label 8.46. Focus: light ring/button 5.17 and outer separator/hero 8.30; dark ring/inner separator 10.74 and ring/hero 4.60. Switch off border 5.34/6.32. Lighthouse accessibility 100 in both themes. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P6-03 | AC-P6-5, AC-P6-6, AC-P6-7 | Audit | Skip link is first Tab stop and moves focus to `#main-content`; visible nav marks `aria-current="page"`; Theme group arrows/Home/End work; switches expose role/name/checked/description; sheets are native modals and restore focus; progressbars and live regions expose correct roles/values. 8 routes × 320 light/dark, 390 light, 1280 light/dark: 0 horizontal overflow, one `h1`, no visible target below 44×44. 640×400 (200%) and 320×200 (400%) spot checks: 0 overflow. All 12 budget row controls stay clear of the tab bar and save bar at 320×720. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P6-04 | AC-P6-8 | Audit | Lighthouse 12.8.2 mobile, preview build, demo Home: light 97/100/100/91, dark 97/100/100/91 (P0: 95/100/100/91). FCP 1.9/1.9 s, LCP 2.3/2.3 s, CLS 0, TBT 0/0 ms. CSS 65.60 KiB (gzip 11.29), JS 363.18 KiB (gzip 111.00); no new runtime dependency. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P6-05 | AC-P6-9 | Audit | Independent auditor findings F1–F12 all fixed: hero gradient contrast, finite splash ring, screenshot timing, budget result `h1`, switch naming, 320px back target, dark signup note, dark splash label, focus-ring contrast, hero CTA cascade, switch off-state boundary, and 44px auth links. The auditor re-checked the six new fixes against the rebuilt preview; no open findings. | Independent auditor + Integrator | 2026-12-03 | Pass | Pass |
| EV-P6-GATE | Phase 6 gate | Gate | All P6 rows reviewed and Pass. Four reduced-motion combinations correct; both themes pass measured contrast; keyboard and screen-reader spot checks recorded; 320/200% zoom/44px pass; confetti and count-up do not block, lag or misstate values; independent re-audit found no open issues. P7 set Ready. Gate signed off 2026-12-03. | Integrator | 2026-12-03 | Signed off | Pass |

<a id="p7"></a>
## P7 — Validation, docs and release

| ID | Criterion | Type | Artifact / command / link | Captured by | Date | Result | Status |
|---|---|---|---|---|---|---|---|
| EV-P7-01 | AC-P7-1 | Command | `npm ci` exit 0 (374 packages); `npm run test:run` 6 files / 47 tests; `npm run build` exit 0 (78 modules, CSS 65.60 KiB / gzip 11.29, JS 363.18 KiB / gzip 111.00, PWA 16 entries / 605.35 KiB); `npm run test:e2e` 9/9 in 30.7 s (35.4 s after clean install). No external URLs in the build; `dist/` gitignored. | Release owner | 2026-12-03 | Pass | Pass |
| EV-P7-02 | AC-P7-2 | CI | PR #2 run <https://github.com/SixStringBny/gamified-financial-learning/actions/runs/47095768573>: **Unit tests and build pass (18 s)** and **Browser smoke tests pass (1 m 4 s)**. All 9 e2e flows and the clean-install unit/build job are green. | Release owner | 2026-12-03 | Pass | Pass |
| EV-P7-03 | AC-P7-3 | Audit | Chrome 158.0.8127.89, Edge 158.0.4370.45, Firefox 159.0, WebKit 27.2, Android Chrome emulation (Pixel 7, Chrome 159.0.8154.6) and iOS Safari emulation (iPhone 13, WebKit 27.2): all completed demo, Home, Play, one quiz answer, budget level 13 and theme/motion persistence. Firefox logged three harness `InvalidStateError: Navigated away from page` errors during hard navigations; no flow failed. No console errors elsewhere. | Release owner | 2026-12-03 | Pass | Pass |
| EV-P7-04 | AC-P7-4 | Screenshot | `npm run screenshots` regenerated all shell/quiz/budget/settings matrices with reduced motion; `showcase-capture check` and `capture` regenerated 8 screens, `showcase.json`, `README.md`, `index.html`, GIF and WebM from `showcase.config.yaml`. `screenshots/03-home.png` present. | Release owner | 2026-12-03 | Pass | Pass |
| EV-P7-05 | AC-P7-5, AC-P7-6 | Command | README, changelog, release notes, user/admin guides, ADR-0007 and index updated. `package.json`, both lockfile version fields, `APP_VERSION`, changelog and release notes all 0.2.0. Baloo/Caveat absent from app/README/showcase; raw hex only in theme-color and Coin SVG. 26 Markdown files link-checked, 0 broken relative links/anchors. Content diff is `APP_VERSION` only; `progress.ts` unchanged. | Release owner | 2026-12-03 | Pass | Pass |
| EV-P7-06 | AC-P7-7 | Deploy | PR #2 merged as `89bdf4f` at 2026-12-03T11:26:46Z. Deploy run <https://github.com/SixStringBny/gamified-financial-learning/actions/runs/47096005859>: Build pass (23 s), Deploy pass (11 s). Live URL: <https://sixstringbny.github.io/gamified-financial-learning/>. | Release owner | 2026-12-03 | Pass | Pass |
| EV-P7-07 | AC-P7-7 | Audit | Live smoke at 390×844: `CoinQuest v0.2.0` shown in Settings; demo login, Home hero/streak/badges, Play hub, General Knowledge answer, budget level 13 Fill, Dark + Reduce motion persistence after reload, direct `/#/budget/13` and `/#/settings` URLs, service-worker control and offline `/play` all pass; no console errors. A pre-upgrade 0.1.0 browser profile retained its demo account, level, streak and badges. Controlled local two-build test: update banner appeared and Refresh loaded the new build without a forced mid-game reload. Screenshots `live-login-390`, `live-home-390`, `live-settings-dark-390`. | Release owner | 2026-12-03 | Pass | Pass |
| EV-P7-08 | AC-P7-8 | Audit | Last known-good `main` is `ec92f3f` (deployed 0.1.0). Rollback is `git revert -m 1 <merge-sha>` and push, or revert the PR; the deploy workflow republishes. No schema change, so `coinquest:v1:data` stays `version: 1`, old prefs load with defaults, and the old build ignores the new prefs fields. | Release owner | 2026-12-03 | Pass | Pass |
| EV-P7-09 | AC-P7-9 | Audit | Traceability close-out: P0 AC-1–6 → EV-P0-01–07; P1 AC-1–8 → EV-P1-01–08; P2 AC-1–9 → EV-P2-01–07; P3 AC-1–8 → EV-P3-01–04; P4 AC-1–8 → EV-P4-01–04; P5 AC-1–8 → EV-P5-01–06; P6 AC-1–9 → EV-P6-01–05; P7 AC-1–9 → EV-P7-01–09. Cross-phase EV-X-01–04 all Pass. No required row is Pending, and no criterion needs a waiver. | Integrator | 2026-12-03 | Pass | Pass |
| EV-P7-GATE | Phase 7 gate | Gate | All P7 rows reviewed and Pass. CI green on PR #2, merged to `main`, Pages deploy succeeded, live smoke passed; docs satisfy `AGENTS.md`; version 0.2.0 consistent; rollback recorded and data-compatible. Plan marked Done. Gate signed off 2026-12-03. | Integrator | 2026-12-03 | Signed off | Pass |

---

## Cross-phase checks

| ID | Check | Artifact / command / link | Captured by | Date | Result | Status |
|---|---|---|---|---|---|---|
| EV-X-01 | No runtime network requests after first load and while offline | Audit | Demo login → Home → Play made 10 same-origin requests and **0 external** requests. After a reload the service worker controlled the page; with the context offline, reload rendered Home and `/play` still loaded. | Integrator | 2026-12-03 | Pass | Pass |
| EV-X-02 | Existing 0.1.0 data, session and prefs load without migration | Audit | Unit tests cover legacy `{sound:false}`, partial and invalid prefs. Manual check: stored `{ "sound": false }` loaded as `{sound:false, theme:'system', reduceMotion:false}`, Settings showed Sound off and System theme; stored data stayed `version: 1` with one account and the demo session. | Integrator | 2026-12-03 | Pass | Pass |
| EV-X-03 | No changes to `src/data/content.ts` or progression rules | Command | `git diff main...HEAD -- src/data/content.ts src/lib/progress.ts` shows only the `APP_VERSION` line in `content.ts` (0.1.0 → 0.2.0); question, budget, badge and XP content and all progression functions are unchanged. | Integrator | 2026-12-03 | Pass | Pass |
| EV-X-04 | Documentation updates satisfy `AGENTS.md` | Audit | README, CHANGELOG, `docs/releases/0.2.0.md`, user guide, admin guide, ADR-0007 and the ADR index updated. Relative-link/anchor check over 26 Markdown files resolved every link. | Integrator | 2026-12-03 | Pass | Pass |
