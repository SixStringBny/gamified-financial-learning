# Phase 0 — Baseline and Guardrails

[Main plan](README.md) · [Evidence ledger](evidence.md#p0) · Next: [Phase 1](02-design-foundation.md)

| Field | Value |
|---|---|
| Phase ID | P0 |
| Status | Done (gate signed 2026-12-03) |
| Depends on | — |
| Blocks | P1 |
| Requirements | R4, R5, R11 |
| Decisions | D10, D11, D12, D13, D14, D15 |
| Owner | Integrator |
| Estimated shape | Small: measurement, inventory and documentation; no product code |
| Exit gate | [Gate P0](#exit-gate) |

## Objective

Establish a trustworthy baseline and freeze the boundaries of the refresh before any UI code changes. This phase exists so later phases can prove improvement rather than assert it, and so the visual redesign does not silently change progression, content or data.

## Scope

### In scope

- Record the branch, commit, toolchain and clean-tree state.
- Run and record the existing unit, build, end-to-end and screenshot commands.
- Record bundle and font asset sizes, and a Lighthouse baseline for the Home screen.
- Inventory the UI surfaces, type usage, hardcoded colours and inline SVG styling.
- Verify the licences and package names of the proposed fonts.
- Confirm the frozen files and the no-schema-change approach.
- Confirm assumptions A4, A6, A7, A8 and A10 from the main plan.
- Seed the evidence ledger.

### Out of scope

- Any change to `src/`, `index.html`, `package.json`, styling or app copy.
- Installing the new fonts. That is P1.
- Fixing issues found during inventory. Record them; fix them in the owning phase.

## Preconditions

- [x] `feature/ui-changes` exists and is checked out.
- [x] The working tree is clean before measurement, or unrelated changes are stashed and recorded.
- [x] Node.js 22 and npm are available.
- [x] Chromium is installed for Playwright (`npx playwright install chromium` if needed).
- [x] A port is free for the preview server (`4173` by default).

## Work breakdown

### Task P0-1 — Record the baseline environment

- [x] Record `git rev-parse HEAD`, branch name, `node --version`, `npm --version` and OS.
- [x] Record whether the tree is clean; if not, list the pre-existing changes and leave them untouched.
- [x] Confirm the remote and that `main` is the comparison base (`git merge-base main HEAD`).
- [x] Record the baseline commit SHA as the reference for screenshots and bundle comparison.

**Covers:** R11, AC-P0-1

### Task P0-2 — Run the existing quality gates

- [x] `npm ci`
- [x] `npm run test:run` — record file count, test count, pass/fail and duration.
- [x] `npm run build` — record exit code, warnings, and the generated `dist` asset list.
- [x] `npm run test:e2e` — record the five smoke tests and their result.
- [x] Start `npm run preview -- --host 127.0.0.1 --port 4173` and run `npm run screenshots`; record the output names.
- [x] Record total `dist` size, JavaScript size, CSS size, and each font file size.
- [x] Capture a Lighthouse mobile report for the Home screen from the preview build; record performance, accessibility, best-practices and SEO scores plus the tool version.

**Covers:** R4, R11, AC-P0-1, AC-P0-2

### Task P0-3 — Inventory the UI

Complete the table below from the code and rendered screens. Re-verify rather than trust this plan.

| Surface | Route | Files | Current characteristics to verify |
|---|---|---|---|
| Splash | n/a | `Splash.tsx`, `Coin.tsx` | Green/purple full-screen coin, ring animation, 1.1s boot |
| Login | `/login` | `LoginPage.tsx`, `AuthShell.tsx`, `PasswordField.tsx` | Blobs, floating panel, gold button, placeholder-only fields |
| Signup | `/signup` | `SignupPage.tsx` | Same shell, different panel, password rules |
| Home | `/` | `HomePage.tsx`, `BadgeTile.tsx`, `StreakCard.tsx`, `GameOrb.tsx` | Three sections, badge carousel, medals, arc labels |
| Badge detail | `/badges/:badgeId` | `BadgeDetailPage.tsx` | Earned/locked hero and hint card |
| Settings | `/settings` | `SettingsPage.tsx`, `Sheet.tsx`, `ConfirmDialog.tsx` | Grouped rows, sheets, destructive actions |
| General Knowledge | `/play/general-knowledge` | `GeneralKnowledgePage.tsx`, `GameIntro.tsx` | Intro dialog, 10 questions, explanation, result |
| Quick Time Choice | `/play/quick-time-choice` | `QuickTimeChoicePage.tsx` | Timer, urgent state, speed bonus, result |
| Budget map | `/budget` | `BudgetMapPage.tsx` | Six nodes, current/cleared/locked, legend |
| Budget level | `/budget/:levelId` | `BudgetLevelPage.tsx`, `BudgetResult.tsx` | Income, fixed costs, steppers, Fill, Save, hint |
| Profile menu | n/a | `ProfileMenu.tsx` | Popover, location/status sheets, settings/logout |
| Drawer | n/a | `Drawer.tsx` | Hamburger menu with four links |
| Toasts and refresh banner | n/a | `Toast.tsx`, `NeedRefreshBanner.tsx` | Transient message and PWA update prompt |

- [x] Verify the surface table against the current routes and components.
- [x] Record the component-to-route map and note shared components.
- [x] Record every place a font family is set, including inline SVG `fontFamily` attributes.
- [x] Record every raw colour literal in TSX/SVG and in CSS, grouped by role.
- [x] Record the `font-size` distribution, especially sizes below 16px.
- [x] Record the current breakpoints and the 480px shell behaviour.
- [x] Record the current focus-visible, reduced-motion and dialog/sheet implementations.
- [x] Record the current copy strings that will change (for example headings, buttons and menu labels).

**Covers:** R1, R2, R5, AC-P0-3

### Task P0-4 — Confirm font feasibility and licensing

- [x] Confirm `@fontsource-variable/inter` and `@fontsource-variable/bricolage-grotesque` exist and record their versions.
- [x] Read the licence metadata in each package and record the licence and attribution requirement.
- [x] Confirm latin subset files exist and record the intended import paths.
- [x] Confirm Inter supports tabular numerals in the packaged build, or record the fallback plan.
- [x] Confirm Bricolage Grotesque variable axes and choose the weight range used for display.
- [x] Record the expected woff2 sizes and compare with the current Baloo 2 and Caveat totals.

**Covers:** R2, AC-P0-4

### Task P0-5 — Freeze boundaries and confirm assumptions

- [x] Confirm `src/data/content.ts` must not change except if a content bug is found and separately approved.
- [x] Confirm `src/lib/progress.ts` rules must not change for visual reasons.
- [x] Confirm `coinquest:v1:data` keeps `version: 1` and its shape.
- [x] Confirm `coinquest:v1:prefs` changes are additive with defaults.
- [x] Record the decision that existing preferences remain global across accounts (A2).
- [x] Record the decision that the PR refresh supersedes the DAT_33501 visual direction and requires ADR-0007 (A4, D12).
- [x] Record the browser and accessibility targets (D10, D11).
- [x] Record the branch, never-commit-generated-files, and single-CSS-owner rules.
- [x] Record that no runtime network requests may be introduced.

**Covers:** R4, R5, R11, AC-P0-5

### Task P0-6 — Prepare the evidence ledger

- [x] Confirm the pre-seeded rows in [`evidence.md`](evidence.md) are sufficient.
- [x] Capture the P0 rows: environment, commands, inventory, fonts, screenshots and guardrails.
- [x] Add any additional row needed for an unplanned finding, using the next free ID.

**Covers:** R11, AC-P0-6

### Task P0-7 — Confirm assumptions

- [x] A4: demo data, badge copy and game content unchanged.
- [x] A6: baseline images preserved by git history; no duplicate image set committed.
- [x] A7: Node 22 matches CI.
- [x] A8: en-ZA and rand formatting unchanged.
- [x] A10: interface copy only; learning content unchanged.
- [x] If any assumption is rejected, update the main plan decision/assumption tables before the gate.

**Covers:** R5, R11

## Execution record — 2026-12-03

All rows below were captured by the Integrator (OpenCode agent) on the clean tree at commit
`1e938fe31c241366ad0fe98dcfb269d41aae56b8` (branch `feature/ui-changes`, `main` at `ec92f3f`).
Raw logs are machine-local; the reproducible commands are recorded here.

### P0-1 — Baseline environment (EV-P0-01)

| Item | Value |
|---|---|
| Branch | `feature/ui-changes` |
| HEAD at capture | `1e938fe31c241366ad0fe98dcfb269d41aae56b8` — `docs: add UI refresh implementation plan` |
| Comparison base | `git merge-base main HEAD` = `ec92f3fdfd943196b02e8b8da59d56a6042ad534` (`docs: add CoinQuest visual showcase`) |
| Commits ahead of `main` | 1 |
| Remote | `origin` → `https://github.com/SixStringBny/gamified-financial-learning.git` |
| Node.js | `v22.13.0` |
| npm | `10.9.2` |
| OS | Windows 11 (NT 10.0.22631) |
| Working tree | Clean (`git status --porcelain` empty) |
| Playwright browser | Chromium 1255 / Chrome Headless Shell 159.0.8154.6 installed |

**Environment note:** the first `npm ci` failed with `EPERM` unlinking
`node_modules/@rolldown/binding-win32-x64-msvc/rolldown-binding.win32-x64-msvc.node`. A leftover
`npm run dev` process from 2026-12-02 was holding the file. Both processes were stopped; `npm ci`
then passed. No source file changed. This is process hygiene, not a repository defect.

### P0-2 — Existing quality gates (EV-P0-02, EV-P0-05)

| Command | Exit | Result |
|---|---|---|
| `npm ci` | 0 | 374 packages installed in 8 s; 4 moderate advisories; one `glob@11.1.0` deprecation warning |
| `npm run test:run` | 0 | 4 test files, 29 tests passed, 0 failed, 607 ms |
| `npm run build` | 0 | `tsc --noEmit` clean; 70 modules; no warnings; PWA precache 24 entries / 808.99 KiB |
| `npm run test:e2e` | 0 | 5 of 5 Playwright smoke tests passed in 22.2 s (demo login, GK XP, signup, budget unlock, QTC) |
| `npm run screenshots` | 0 | 18 screenshots captured (`00-splash` … `17-home-320`), exit 0 |

The screenshot run overwrote tracked images; they were restored with `git checkout -- screenshots`
so P0 commits no duplicate baseline (A6). The pre-refresh set remains in git history at `1e938fe`.

**Build asset list and sizes**

| Asset group | Size |
|---|---|
| `dist` total | 21 files, 826.04 KiB |
| JavaScript (`index-*.js`) | 335.37 KiB (build reports 343.42 kB, gzip 105.72 kB) |
| CSS (`index-*.css`) | 30.38 KiB (build reports 31.11 kB, gzip 7.00 kB) |
| Baloo 2 woff2 (600/700/800) | 18.20 + 18.98 + 19.04 = 56.22 KiB |
| Caveat woff2 (500/700) | 49.71 + 49.82 = 99.53 KiB |
| **woff2 total** | **155.75 KiB** |
| Baloo 2 legacy woff | 22.07 + 22.86 + 22.99 = 67.92 KiB |
| Caveat legacy woff | 60.72 + 60.91 = 121.63 KiB |
| **All font assets** | **345.30 KiB** |
| Workbox runtime | 5.52 KiB |

**Lighthouse baseline — Home, mobile** (Lighthouse 12.8.2, `--form-factor=mobile`)

| Category | Score |
|---|---|
| Performance | 95 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 91 |

Metrics: FCP 2.2 s · LCP 2.4 s · CLS 0 · TBT 0 ms · Speed Index 2.2 s.

Method: a demo session was seeded in a dedicated Chrome profile, then Lighthouse was attached to that
browser via `--port=9222`. The report's final screenshot confirms the audited page was the signed-in
Home screen (demo account, Lv 3), not the login screen or the boot splash. Command shape:
`npx lighthouse "http://127.0.0.1:4173/#/" --port=9222 --form-factor=mobile --output=json`.
An incidental unauthenticated audit of `/#/login` scored 94 / 100 / 100 / 91.

**Preview-server note:** `npm run preview -- --host … --port …` mis-parses under npm 10 on this
Windows shell (Vite receives the host/port as positional arguments). `npx vite preview --host 127.0.0.1 --port 4173`
works and is the command to use for P1–P7 validation. Record in the admin guide at P7.

### P0-3 — UI inventory (EV-P0-03)

Every row of the surface table above was verified against the files and the running preview build.
Component-to-route map and shared components:

| Surface | Route | Entry component | Shared components |
|---|---|---|---|
| Splash / boot | all | `App.tsx` → `Splash.tsx` | `Coin` |
| Login | `/login` | `LoginPage.tsx` | `AuthShell`, `PasswordField`, `Coin` |
| Signup / add account | `/signup`, `/signup?add=1` | `SignupPage.tsx` | `AuthShell`, `PasswordField` |
| Home | `/` | `HomePage.tsx` | `BadgeTile`, `StreakCard`, `GameOrb` |
| Badge detail | `/badges/:badgeId` | `BadgeDetailPage.tsx` | `BadgeTile`, `Coin`, `Icons` |
| Settings | `/settings` | `SettingsPage.tsx` | `Sheet`, `ConfirmDialog`, `Toast`, `PasswordField` |
| General Knowledge | `/play/general-knowledge` | `GeneralKnowledgePage.tsx` | `GameIntro`, `GameTransition`, `QuizResult` |
| Quick Time Choice | `/play/quick-time-choice` | `QuickTimeChoicePage.tsx` | `GameIntro`, `GameTransition`, `QuizResult` |
| Budget map | `/budget` | `BudgetMapPage.tsx` | `GameTransition`, `Toast`, `Icons` |
| Budget level | `/budget/:levelId` | `BudgetLevelPage.tsx` | `BudgetResult`, `GameIntro` |
| Profile menu | n/a (popover) | `ProfileMenu.tsx` | `Sheet` |
| Drawer | n/a (dialog) | `Drawer.tsx` | `Icons` |
| Toasts / update banner | n/a | `Toast.tsx`, `NeedRefreshBanner.tsx` | — |

Shared: `ShellLayout` (header, outlet, drawer, profile menu), `Icons.tsx` (all glyphs),
`Splash`/`GameTransition` (route transitions), `Coin` (brand mark).

**Font-family declarations — 66 in `global.css` + 2 inline SVG**

- `src/styles/global.css`: 65 × `var(--font-display)` and 1 × `var(--font-hand)` (line 47, `body`).
- Tokens: `--font-display: 'Baloo 2', 'Trebuchet MS', system-ui, sans-serif` and
  `--font-hand: 'Caveat', 'Segoe Print', cursive` (lines 27–28).
- Inline SVG `fontFamily="'Baloo 2', system-ui, sans-serif"`: `Coin.tsx:36`, `StreakCard.tsx:18`.
- Loaded in `src/main.tsx`: Baloo 2 latin 600/700/800 and Caveat latin 500/700.
- `showcase.config.yaml` also references the display font (P1 must update).

**Font-size distribution — 91 declarations.** 35 are below 16px:

| Size | Count | Size | Count |
|---|---|---|---|
| 11.5px | 1 | 14px | 10 |
| 12px | 5 | 15px | 7 |
| 12.5px | 4 | 16px | 3 |
| 13px | 7 | 17–27px | 38 |
| 13.5px | 1 | 30px+ | 8 |

Sub-16px lines: 707, 717, 730, 799, 874, 913, 1004, 1167, 1186, 1212, 1243, 1271, 1346, 1526, 1543,
1571, 1607, 1620, 1661, 1666, 1688, 1706, 1806, 1856, 1870, 1908, 1933, 1951, 2001, 2051, 2095, 2130,
2146, 2161, 2210.

**Raw colour literals.** 96 occurrences / 82 distinct values in `global.css`; 15 in TSX/SVG; none in
`content.ts`. Grouped by role:

- **Primary / purple:** `#8938d5`, `#9a50df`, `#6d24ad`, `#8938f4`, `rgba(137,56,213,0.16/0.22)`.
- **Mint / green:** `#00a86b`, `#00b877`, `#007047`, `#005c3a`, `#d9f7e8`, `#e8f8f0`, `#f0fbf6`, `#9ed9bd`, `rgba(0,168,107,0.16/0.22)`.
- **Gold / amber:** `#ffd100`, `#b78700`, `#ffc44f`, `#ffb02e`, `#ffcb45`, `#ffd89a`, `#ff9d1e`, `#ff8a00`, `#ffcf4d`, `#ffb300`, `#fff7cf`, `#fff8d6`, `#fff6c9`, `#fffbeb`, `#e0c25a`, `#d97f00`, `#7a5a00`, `#4a2a00`, `rgba(183,135,0,0.28)`.
- **Blue / info:** `#2d9cdb`, `#1470a8`, `#d9efff`.
- **Danger / error:** `#b3261e`, `#8f1d16`, `#f0b4ae`, `#fff1ef`, `#ffe3df`, `#c98a8a`, `#8f4a45`.
- **Neutral ink / surface / line:** `#1d1d1d`, `#f4f6f9`, `#ffffff`, `#8993a5`, `#5f6673`, `#d5dae3`, `#b9c0cc`, `#c3c9d4`, `#e2e6ed`, `#e7eaf0`, `#e9e3f0`, `#3f4651`, `#667085`, `rgba(20,18,24,0.35/0.55/0.62)`, `rgba(0,0,0,0.06/0.16/0.18/0.2/0.25)`, `rgba(255,255,255,0.08/0.18/0.4/0.82/0.86/0.96)`.
- **Budget purple / accent:** `#a51caf`, `#ad4bb4`, `#f4ddff`, `#eee6fa`, `#efe4fb`, `#faf8ff`.
- **TSX/SVG literals:** `Coin.tsx` (gold stops/glyph, `#ffe45c`, `#ffd100`, `#f0b800`, `#b78700`, `#d99b00`, `#e4ac00`, `#c98a00`), `StreakCard.tsx` (`#ffcb45` ×3), `GameOrb.tsx` (`rgba(29,29,29,0.12)`), `Splash.tsx` (`rgba(255,255,255,0.22/0.42)`).
- **Outside CSS:** `index.html` `theme-color` `#8938d5`; `vite.config.ts` `theme_color` `#8938d5`, `background_color` `#00a86b`.

**Breakpoints and shell.** Only two media queries: `min-width: 560px` (decorative desktop backdrop and
shadow) and `max-width: 360px` (two size tweaks). `.app-shell` is `max-width: 480px`, centred, with a
sticky translucent header. There is no rail, tab bar or ≥1024px layout. Content padding is 20px.

**Focus, motion, dialogs.**

- `:focus-visible` = 3px solid `var(--blue)` with 2px offset (global). Inputs at lines 753/759 replace
  the outline with a border/shadow treatment.
- `prefers-reduced-motion: reduce` globally drops animation/transition duration to 0.001ms. Six
  keyframe animations exist: `spin`, `drawer-in`, `pop-in`, `sheet-in`, `urgent-pulse`, `node-pulse`.
  There is no app-level reduced-motion preference.
- `Sheet`, `ConfirmDialog`, `Drawer` and `GameIntro` are native `<dialog>` elements opened with
  `showModal()`, so the browser provides focus containment; Escape is intercepted via `onCancel`.
  `ProfileMenu` is a custom popover with outside-click and Escape handling but **no focus trap, no focus
  restore and no arrow-key menu navigation** despite `role="menu"` — carry into P2/P6.

**Copy strings that will change (interface chrome only).** `Sign-In`, `Login!`, `Logging in…`,
`No Login?`, `Sign up Now!`, `Try the demo`; `Make an account`, `Add account`, `Do It!`, `Creating…`,
`Start your financial journey`; `Badges`, `Streak`, `Mini-Games`; `Homepage`, `General Knowledge`,
`QTC`, `Budget Testing`; `General Knowledge Test`, `Quick Time Choice`, `Budget Testing`;
`Set Work Location`, `Available`, `Add Account`; `Sound effects`, `Reset progress`,
`Restore demo data`, `Sign out`, `Delete account`. Quiz prompts, explanations, badge copy and budget
content are content and stay frozen.

### P0-4 — Font feasibility and licensing (EV-P0-04)

| Item | Inter | Bricolage Grotesque |
|---|---|---|
| Package | `@fontsource-variable/inter` | `@fontsource-variable/bricolage-grotesque` |
| Version | 5.3.0 | 5.3.0 |
| Licence | OFL-1.1 | OFL-1.1 |
| Attribution | Copyright 2016 The Inter Project Authors (rsms/inter) | Copyright 2022 The Bricolage Grotesque Project Authors (ateliertriay/bricolage) |
| Exported family | `Inter Variable` | `Bricolage Grotesque Variable` |
| Axes | `wght` 100–900, `opsz` 14–32, `ital` 0–1 | `wght` 200–800, `wdth` 75–100, `opsz` 12–96 |
| Latin woff2 | `files/inter-latin-wght-normal.woff2` — 47.1 KiB | `files/bricolage-grotesque-latin-wght-normal.woff2` — 40.4 KiB |
| Candidate import | `@fontsource-variable/inter/wght.css` | `@fontsource-variable/bricolage-grotesque/wght.css` |

Both packages declare `font-display: swap` and `font-weight` ranges in their generated CSS. There is no
`latin-wght.css` shorthand; the `wght.css` entry point references every subset, which would make Vite
copy cyrillic/greek/vietnamese files too. **Recommendation for P1:** declare local `@font-face` rules
that point directly at the two latin `*-wght-normal.woff2` files (the packaged CSS uses the same
declarations), so only 87.5 KiB of font ships. This also fixes the expected sizes.

Inter supports tabular numerals via the `tnum` OpenType feature; use
`font-variant-numeric: tabular-nums` for money, XP and timers. Chosen display weight range: 600–800
(≥20px roles only, per RISK-15).

**Size comparison:** current 155.75 KiB woff2 + 189.55 KiB legacy woff = 345.30 KiB. Proposed
Inter + Bricolage latin woff2 = **87.5 KiB**, a ~75% reduction, before removing the legacy `.woff`
fallbacks.

### P0-5 — Frozen boundaries and guardrails (EV-P0-06)

- `src/data/content.ts` is frozen: no UI change may edit quiz, badge, budget or XP content.
- `src/lib/progress.ts` is frozen unless a bug is proven; no rule changes for visual reasons.
- `coinquest:v1:data` keeps `version: 1` and its exact shape; no migration.
- `coinquest:v1:prefs` stays additive and global: `loadPrefs()` currently returns the raw stored
  object, so P1 must merge defaults for legacy values such as `{ "sound": true }`. A2 (preferences are
  global across accounts) is confirmed from `src/lib/storage.ts` and `AppContext`.
- `src/lib/format.ts` is en-ZA / ZAR; A8 is confirmed.
- No runtime network requests may be added; fonts and assets are self-hosted and precached.
- Branch `feature/ui-changes`; never commit `dist/`, `test-results/`, `playwright-report/`; single CSS
  owner for `global.css`.
- Accessibility target WCAG 2.2 AA in both themes (D10); Chromium CI plus manual cross-browser smoke
  (D11). A manual Lighthouse/DevTools audit adds no project dependency (A5).

**Documentation impact:** P0 changes no user-visible behaviour, so `README.md`, `CHANGELOG.md`,
`docs/user-guide.md`, `docs/admin-guide.md`, `docs/releases/` and the ADR index need no update in this
change. ADR-0007 remains scheduled for P7. The only repository changes are these plan and evidence
documents, which satisfies the `AGENTS.md` maintenance rule.

**Frozen-file check:** `git diff main...HEAD -- src/data/content.ts src/lib/progress.ts` is empty, as
required by EV-X-03.

### P0-6 — Evidence ledger (EV-P0-07)

EV-P0-01 … EV-P0-07 were captured and the P0 gate row signed. No unplanned row was required beyond the
environment note recorded under P0-1.

### P0-7 — Assumptions

| ID | Assumption | Result |
|---|---|---|
| A4 | Demo data, badge copy and game content unchanged byte-for-byte | **Confirmed** — no diff in `src/data/content.ts`; no content edits |
| A6 | Baseline screenshots preserved by git history; no duplicate set committed | **Confirmed** — captured, then restored; baseline set at `1e938fe` |
| A7 | Node 22 matches CI | **Confirmed** — Node v22.13.0; workflow targets Node 22 |
| A8 | en-ZA and rand formatting unchanged | **Confirmed** — `Intl.NumberFormat('en-ZA', ZAR)` in `format.ts`; `lang="en-ZA"` |
| A10 | Interface copy only; learning content unchanged | **Confirmed** — copy list above is chrome/navigation only |

### Findings for the owning phases

1. **Screenshot script is copy-coupled.** It locates `Sign-In`, `Badges`, `Open menu`, `Try the demo`,
   `Homepage`, `General Knowledge`, `QTC`, `Budget Testing`. P2's copy and navigation refresh will
   break it; update `scripts/screenshots.mjs` in P2 (RISK-05 confirmed).
2. **`loadPrefs()` has no defaults merge** (`storage.ts:79-81`). A partial legacy object would produce
   `undefined` fields; P1 must add the merge and a unit test (RISK-11 confirmed).
3. **`ProfileMenu` is a `role="menu"` popover without menu keyboard semantics or focus restore.**
   Address in P2 (structure) and verify in P6.
4. **The drawer abbreviates Quick Time Choice as `QTC`** and exposes four links; removing it in P1
   must not drop Settings (reached via the profile menu) or Budget.
5. **`theme-color` is hard-coded** in `index.html` and `vite.config.ts`; P1/P5 must switch it with the
   effective theme (RISK-16).
6. **Legacy `.woff` files dominate font weight** (189.55 KiB) and are only needed for very old
   browsers; dropping them is safe for the declared browser matrix.
7. **Home has no primary action and badges are icon-only** — confirmed, matching the plan's premise.
8. **`npm run preview` argument passing is broken under this shell** — use `npx vite preview`.
9. **`GameOrb` SVG label text** is the only SVG text besides streak medals; both must move to Inter or
   be replaced by HTML labels in P2.
10. **No route exists for `/play`** — confirmed; P1 adds a placeholder, P2 the hub.

### Files P1–P5 must touch

| Phase | Files |
|---|---|
| P1 | `package.json`, `package-lock.json`, `src/main.tsx`, `src/components/Coin.tsx`, `showcase.config.yaml`, `src/styles/global.css`, `src/lib/storage.ts`, `src/state/AppContext.tsx`, `index.html`, `src/components/ShellLayout.tsx`, `src/App.tsx`, `src/components/Icons.tsx`, new `TabBar.tsx`, `SideRail.tsx`, `src/pages/PlayPage.tsx`; remove `Drawer.tsx` |
| P2 | `LoginPage.tsx`, `SignupPage.tsx`, `AuthShell.tsx`, `PasswordField.tsx`, `HomePage.tsx`, `BadgeTile.tsx`, `StreakCard.tsx`, `GameOrb.tsx`, `BadgeDetailPage.tsx`, `ProfileMenu.tsx`, `Toast.tsx`, `ShellLayout.tsx`, new `/play` hub, `scripts/screenshots.mjs`, `e2e/app.spec.ts`, `global.css` |
| P3 | `GeneralKnowledgePage.tsx`, `QuickTimeChoicePage.tsx`, `GameIntro.tsx`, `QuizResult.tsx`, `GameTransition.tsx`, new `src/components/quiz/*`, `global.css` |
| P4 | `BudgetMapPage.tsx`, `BudgetLevelPage.tsx`, `BudgetResult.tsx`, `global.css` |
| P5 | `SettingsPage.tsx`, `Sheet.tsx`, `ConfirmDialog.tsx`, `AppContext.tsx`, `storage.ts`, `global.css` |

"Touch" means the file is a likely consumer of tokens or a stated task target; phases may add files.
Frozen throughout: `src/data/content.ts`, `src/lib/progress.ts`, `src/lib/crypto.ts`, `src/lib/demo.ts`,
`src/types.ts` (except a purely additive type if unavoidable).

## Sub-agent opportunities

Do not start these automatically. Each is optional and requires the integrator's prompt with the context pack described in the main plan.

| Task | Agent type | Parallel with | Owns | Must not touch | Deliverable | Merge order |
|---|---|---|---|---|---|---|
| UI surface and route inventory | `explore` (read-only) | P0-3, P0-4 | None | All files | Filled inventory table and a list of discrepancies | Before P0 gate |
| Type, colour and SVG audit | `explore` (read-only) | P0-3 inventory | None | All files | Spreadsheet-style list of font declarations, sizes, raw colours and inline SVG fills | Before P0 gate |
| Independent baseline re-run | `general` in a temporary worktree | Integrator's baseline | Its worktree only | Main working tree, `dist`, screenshots | Command summary with counts, sizes and Lighthouse scores | After the integrator's baseline; used to cross-check |
| Font licence and package check | `general` (read-only) | P0-3 | None | All files | Package versions, licences, subset paths, size estimates | Before P0 gate |

**Context pack for P0 agents:** link to the [main plan](README.md) and this phase; state that no product code may change; list the commands to run; require evidence rows EV-P0-01 to EV-P0-06; require the report format from the main plan.

## Acceptance criteria

| ID | Criterion | Verification | Evidence |
|---|---|---|---|
| AC-P0-1 | Baseline environment and all existing gates are recorded on a clean tree. | Recorded commit, tool versions, commands, exit codes and counts. | EV-P0-01, EV-P0-02 |
| AC-P0-2 | Baseline screenshots and performance data exist for the pre-refresh build. | Screenshot names and commit SHA recorded; Lighthouse scores recorded. | EV-P0-05 |
| AC-P0-3 | The UI inventory covers every route, shared component, font declaration, raw colour and sub-16px size. | Inventory table completed and spot-checked against two files per surface. | EV-P0-03 |
| AC-P0-4 | Font packages, licences, subsets and sizes are verified rather than assumed. | Package metadata quoted; import paths recorded. | EV-P0-04 |
| AC-P0-5 | Frozen files, no-schema-change and no-runtime-network rules are recorded. | Guardrail checklist completed and acknowledged by the integrator. | EV-P0-06 |
| AC-P0-6 | The evidence ledger is ready and the P0 rows are captured. | Ledger rows filled with commands, results and dates. | EV-P0-07 |

## Exit gate

- [x] All P0 acceptance criteria pass with evidence.
- [x] `npm run test:run`, `npm run build`, `npm run test:e2e` and `npm run screenshots` pass at the baseline commit.
- [x] The inventory identifies every file that P1–P5 must touch.
- [x] No product code or dependency has changed; the only diffs are plan and evidence documents.
- [x] Assumptions A4, A6, A7, A8 and A10 are confirmed or escalated.
- [x] The integrator signs the P0 gate row in the evidence ledger.
- [x] P1 status is changed from Blocked to Ready.

## Handoff to Phase 1

Provide the P1 owner with:

- The baseline commit SHA and screenshot set.
- The exact font package versions and subset paths.
- The type/colour/SVG audit and the sub-16px inventory.
- The recorded bundle and font sizes, plus the Lighthouse baseline.
- The confirmed frozen-file list.
- Any discrepancy between this plan and the code, with a recommendation.

## Risks specific to this phase

- **Measurement drift:** running commands before stashing unrelated changes produces misleading counts. Mitigation: record the tree state and use a temporary worktree for the independent re-run.
- **Trusting the plan over the code:** the inventory may be stale. Mitigation: re-verify every row against the files and rendered screens.
- **Baseline bloat:** committing duplicate baseline screenshots grows the repo. Mitigation: rely on git history at the baseline SHA and record the SHA.
