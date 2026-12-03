# Phase 2 — Shell, Auth, Home and Play

[Main plan](README.md) · [Evidence ledger](evidence.md#p2) · Previous: [Phase 1](02-design-foundation.md) · Next: [Phase 3](04-quiz-experiences.md)

| Field | Value |
|---|---|
| Phase ID | P2 |
| Status | Done (gate signed 2026-12-03) |
| Depends on | P1 |
| Blocks | P3, P4, P5 |
| Requirements | R1, R2, R3, R5, R6, R7, R9, R10 |
| Decisions | D1, D2, D4, D5, D6, D8, D10 |
| Owner | Integrator plus CSS owner |
| Estimated shape | Large: authentication, Home, `/play`, badges, profile and overlays |
| Exit gate | [Gate P2](#exit-gate) |

## Objective

Turn the P1 foundation into a coherent first impression: a credible auth experience, a Home screen with an obvious next action, a real Play hub, named badges, a weekly streak strip, and a profile/menu system that replaces the removed drawer. This is the phase where the redesign becomes visible end to end.

## Scope

### In scope

- Login, signup and auth shell.
- Interface copy refresh for the surfaces in this phase.
- Home greeting, next-best-action hero, XP progress, weekly streak strip, badge strip and game preview.
- New `/play` page and shared game card with stats.
- Badge tile labels and badge detail restyle.
- Profile menu as desktop popover and mobile sheet.
- Sheet, dialog and toast styling.
- Update e2e and screenshot/showcase scripts for the new copy and navigation.
- Changelog entry for the visible navigation and Home changes.

### Out of scope

- Quiz, budget and settings page layouts. P3–P5.
- Motion choreography beyond base primitives. P6.
- New content, game rules or progression logic.
- The recommendation and streak helpers must be presentation utilities only; they may not mutate account state.

## Preconditions

- [x] P1 gate signed off.
- [x] Fonts, tokens, primitives and shell are available.
- [x] The `/play` placeholder route exists.
- [x] The legacy selector list from P1 identifies what this phase must retire.
- [x] The question of which preferences are global (A2) is recorded; this phase must not make theme per-account.

## Work breakdown

### Task P2-1 — Approve the interface copy

- [x] Review the proposed copy table with the user or integrator and record the approved strings.
- [x] Keep game names and learning content unchanged.
- [x] Keep accessible names semantic and stable enough for tests.

| Current | Proposed | Location |
|---|---|---|
| `Sign-In` | `Welcome back` | Login heading |
| `Login!` | `Sign in` | Login submit |
| `Try the demo` | `Try the demo` (keep) | Login secondary action |
| `No Login? Sign up Now!` | `New to CoinQuest? Create an account` | Login footer |
| `Make an account` | `Create your account` | Signup heading |
| `Do It!` | `Create account` | Signup submit |
| `Homepage` | `Home` | Navigation |
| `QTC` | `Quick Time Choice` | Navigation |
| `Budget Testing` | `Budget Testing` (keep, it is the game name) | Game card |
| `Open menu` | Removed | Drawer |
| `Start your streak` | Keep or refine at review | Empty streak |

**Covers:** R7, D6, AC-P2-1

### Task P2-2 — Rebuild authentication

- [x] Rewrite `AuthShell.tsx` as a responsive brand panel plus form panel: split at desktop, stacked on mobile.
- [x] Rewrite `LoginPage.tsx` with labels above fields, inline errors, loading state and the approved copy.
- [x] Rewrite `SignupPage.tsx` with the same field treatment, password rules and inline errors.
- [x] Restyle `PasswordField.tsx`; keep the reveal control accessible and keyboard operable.
- [x] Use the P1 button and field primitives, 16px minimum input text and 44px targets.
- [x] Keep demo login behaviour and its accessible name if possible.
- [x] Ensure error text is announced and not colour-only.
- [x] Verify tab order, Enter submission and focus after errors.

**Covers:** R1, R2, R6, R7, AC-P2-1

### Task P2-3 — Add pure presentation helpers with tests

- [x] Create `src/lib/recommend.ts` with a pure `recommendNextAction(account)` returning a game id, path, title, supporting line and progress metadata.
- [x] Recommendation rule, in order: General Knowledge if it has zero plays; Quick Time Choice if it has zero plays; otherwise the first uncleared budget level in 11–16; otherwise the game with the fewest plays. Tie-break General Knowledge, Quick Time Choice, Budget.
- [x] Create `src/lib/streak.ts` with a pure week-strip helper: seven day cells ending today, each with key, short label, active flag, is-today flag and state; plus a `live | at-risk | ended | empty` status.
- [x] Define states explicitly: empty (count 0 or no last day), live (last played today), at-risk (last played yesterday), ended (last played before yesterday). In `ended`, do not render the stored count as a live chain; label it as the last streak.
- [x] Handle count greater than seven by filling the last seven played days and showing the stored total in text.
- [x] Add `src/lib/recommend.test.ts` and `src/lib/streak.test.ts` covering demo, fresh account, all games played, budget complete, today, yesterday, stale, zero and count greater than seven.
- [x] Do not modify `src/lib/progress.ts` or account state.

**Covers:** R3, R9, AC-P2-3, AC-P2-4

### Task P2-4 — Rebuild Home

- [x] Greeting row with username, availability/status chip and level avatar frame.
- [x] Hero card using `recommendNextAction`: eyebrow, title, supporting line, progress indicator and one primary CTA.
- [x] XP-to-next-level bar with an accessible progressbar and animated fill (motion polish in P6).
- [x] Weekly streak strip using the helper: seven cells, today marked, total and state message; accessible labels for each day.
- [x] Badge strip with the badge name and earned/locked text on each tile; keep horizontal scrolling and keyboard access.
- [x] Two compact game cards with names and stats, linking to `/play` and directly to games.
- [x] Empty-account variant: recommend the first game, show "Start your streak" and locked badges without implying failure.
- [x] Verify the demo account shows level 3, streak 3, budget level 13 and three earned badges, matching the existing seed.
- [x] Ensure headings follow a sensible order and the page has one `h1`.

**Covers:** R1, R2, R3, R5, R9, AC-P2-2

### Task P2-5 — Build the Play hub and game cards

- [x] Create `src/components/GameCard.tsx` with game name, one-line description, approximate duration, best score and play count, or budget progress for Budget Testing.
- [x] Replace the `/play` placeholder with `PlayPage.tsx` listing all three games in a responsive grid.
- [x] Use colour plus icon plus label for each game; never colour alone.
- [x] Use the same card for Home previews and the Play hub, with a compact variant.
- [x] Verify navigation to `/play/general-knowledge`, `/play/quick-time-choice` and `/budget`.
- [x] Keep the approximate durations as interface copy and confirm them at the copy review.

**Covers:** R3, R5, R9, R10, AC-P2-5

### Task P2-6 — Restyle badges and badge detail

- [x] Rewrite `BadgeTile.tsx` to show the icon, name and earned/locked status, with `sm`, `md` and `lg` sizes.
- [x] Preserve the existing accessible name pattern so the badge detail route remains discoverable.
- [x] Restyle `BadgeDetailPage.tsx` with the large badge, name, status, description and hint.
- [x] Ensure locked badges remain distinguishable without colour and retain the lock icon.
- [x] Verify all six badges render in both themes and at narrow widths.

**Covers:** R1, R2, R9, AC-P2-2, AC-P2-6

### Task P2-7 — Replace the profile menu and restyle overlays

- [x] Rewrite `ProfileMenu.tsx` as an anchored popover at desktop and a bottom sheet at mobile.
- [x] Keep the header trigger, level indicator and `data-profile-trigger` behaviour or a documented replacement.
- [x] Include username, level, location, status, add account, Settings and log out, matching current capabilities.
- [x] Use focus trapping on mobile sheet presentation and focus restoration on close.
- [x] Keep Escape and outside-click dismissal; verify no focus is lost to the page behind.
- [x] Restyle `Sheet.tsx`, `ConfirmDialog.tsx` and `Toast.tsx` with the new tokens; keep native dialog semantics.
- [x] Keep toast announcements in a live region and ensure it sits above the tab bar.
- [x] Remove any remaining drawer-related CSS and tests.

**Covers:** R1, R6, R7, R10, AC-P2-6, AC-P2-7

### Task P2-8 — Update flows, scripts and docs for the phase

- [x] Update `e2e/app.spec.ts` for the new login/signup headings, submit labels and tab navigation.
- [x] Update `scripts/screenshots.mjs` for the new navigation and copy; remove the drawer step and add `/play`.
- [x] Update `showcase.config.yaml` selectors and scene names that reference removed copy.
- [x] Add a `CHANGELOG.md` Unreleased entry for the visible navigation, Home and Play changes.
- [x] Capture screenshots at 320, 390 and 1280 in light and dark.
- [x] Verify no horizontal scroll and no tab-bar overlap at 320px.
- [x] Record the phase evidence.

**Covers:** R7, R11, AC-P2-8, AC-P2-9

## Execution record — 2026-12-03

Captured by the Integrator (OpenCode agent) on `feature/ui-changes`. Implementation commit:
`fc75270` — `P2: rebuild auth, Home, Play hub and profile flow`. Work was done on the integrator
working tree, not by sub-agents.

### P2-1 — Approved copy

The user approved this set on 2026-12-03 (recommended option):

| Current | Approved |
|---|---|
| Login heading | `Welcome back` |
| Login submit | `Sign in` / `Signing in…` while busy |
| Demo action | `Try the demo` (kept) |
| Login footer | `New to CoinQuest? Create an account` |
| Signup heading | `Create your account` (add mode: `Add account`) |
| Signup submit | `Create account` / `Creating…` while busy |
| Navigation | `Home`, `Play`, `Budget`, `Settings` |
| Empty streak | `Start your streak: play a game today.` |
| Durations | General Knowledge ≈5 min; Quick Time Choice ≈3 min; Budget Testing ≈5 min per level |

Game names, quiz prompts, explanations, badge copy and budget content were not changed.

### P2-2 — Authentication (AC-P2-1)

- `AuthShell` is now a brand panel plus form panel: stacked on mobile, split at ≥900px on desktop. The coin mark, gradient brand panel and form footnote are shared by login and signup.
- Login and signup use visible labels above fields, 16px input text, inline `role="alert"` errors, `aria-invalid`/`aria-describedby`, and a disabled `aria-busy` form while hashing.
- `PasswordField` keeps the reveal control accessible, moves it inside a relative control wrapper, and supports helper and error text.
- Demo login, signup validation, add-account mode and Enter submission still work.
- Loading state verified with a slowed PBKDF2 test hook: form `aria-busy="true"`, submit disabled, label `Signing in…` (`screenshots/26-login-loading.png`).

### P2-3 — Presentation helpers (AC-P2-3, AC-P2-4)

| Helper | Behaviour |
|---|---|
| `src/lib/recommend.ts` | Pure `recommendNextAction(account)`: zero-play General Knowledge → zero-play Quick Time Choice → first uncleared budget level 11–16 → fewest plays with GK/QTC/Budget tie-break. Returns game, path, title, eyebrow, supporting line, meta, 0–100 progress and action label. Budget-complete with budget least-played returns a replay action. |
| `src/lib/streak.ts` | Pure `buildStreakWeek(streak, today)`: seven cells ending today with key, short label, date label, active/is-today flags, state and aria label; status `empty \| live \| at-risk \| ended`; total retained for long/stale chains. |

`src/lib/recommend.test.ts` covers fresh, demo-like, both-quizzes-played, budget-complete, tie-break and budget-replay paths (7 tests). `src/lib/streak.test.ts` covers empty, live, at-risk, ended, long chain and labels (6 tests). Neither helper mutates account state; `src/lib/progress.ts` and `src/data/content.ts` are unchanged.

### P2-4 — Home (AC-P2-2)

- Greeting row: eyebrow, `Hi, {username}` h1, location/status line, availability pill and level avatar.
- Hero card: recommendation eyebrow/title/supporting line, progress bar and one primary CTA.
- XP bar with an accessible progressbar and exact XP values.
- Seven-day streak strip with flames, today ring, total pill and state message.
- Named badge tiles with earned/locked text, lock marker and horizontal scrolling.
- Game section with two compact `GameCard`s and an `All games` link.
- Empty account variant recommends General Knowledge, shows `Start your streak: play a game today.`, all badges locked and budget level 11.
- Demo seed confirmed: level 3, streak 3, budget level 13, three earned badges.

### P2-5 — Play hub (AC-P2-5)

`src/components/GameCard.tsx` is shared by Home and `/play`. It shows the game name, description, approximate duration and stats (best score/plays for quizzes, current level/cleared count for budget), with icon plus label plus colour. `/play` is a responsive grid of all three cards. All cards navigate to their existing routes.

### P2-6 — Badges (AC-P2-2, AC-P2-6)

`BadgeTile` shows icon, name and `Earned`/`Locked` status at `sm`, `md` and `lg`, keeps the lock marker and preserves the accessible name pattern (`Name, earned` / `Name, locked`). Badge detail uses the large tile, a status pill, description card and unlock hint.

### P2-7 — Profile and overlays (AC-P2-6, AC-P2-7)

- Desktop (≥768px): anchored `role="dialog"` popover; Escape and outside-click close; focus moves to the first action and returns to the trigger on close.
- Mobile (<768px): native `<dialog>` bottom sheet; native focus containment plus focus restoration in `Sheet`.
- Content: username, level, location, availability switch, work location, status, Settings, Add account and Sign out. All previous capabilities are retained; sign-out is now available from the menu.
- `Sheet`, `ConfirmDialog` and `Toast` use tokens; toast stays a polite live region and sits above the tab bar.
- The drawer code, CSS, copy and screenshot are gone.

### P2-8 — Scripts and docs (AC-P2-8, AC-P2-9)

- `e2e/app.spec.ts` now has 7 tests: demo login/profile focus, desktop popover, all four destinations, General Knowledge, signup empty state, budget unlock and Quick Time Choice.
- `scripts/screenshots.mjs` uses the new copy/navigation, removes the drawer step, adds `/play`, auth/error/loading states and light/dark home matrices at 320/390/1280.
- `showcase.config.yaml` selectors and captions use `Welcome back`, `Hi, demo`, the Play hub and the new Home.
- `CHANGELOG.md` has Unreleased Added/Changed entries for themes, motion, Play, Home, fonts and navigation.

### Verification record

| Check | Result |
|---|---|
| `npm run test:run` | 6 files, **46/46 pass** (13 new helper tests) |
| `npm run build` | exit 0; 71 modules; CSS 50.46 KiB (gzip 9.92 KiB); JS 345.37 KiB (gzip 108.62 KiB) |
| `npm run test:e2e` | **7/7 pass** in 26.3 s |
| `npm run screenshots` | 31 captures, including auth matrix, error/loading and home matrix; plus five streak-state captures (`27`–`31`) |
| Layout audit | 320/390/768/1280 × light/dark across `/`, `/play`, badge detail and Settings: 0 horizontal overflow, exactly one h1 per page, no visible button/nav target below 44px |
| Demo flow | login → Home → Play → General Knowledge / Budget / Quick Time Choice all reachable |
| Data/rule changes | `git diff main...HEAD -- src/data/content.ts src/lib/progress.ts` remains empty |

### Documentation impact

`README.md` is unchanged in P2 beyond the P1 font table; the feature list, screenshots and styling paragraph remain P7. `docs/user-guide.md`, `docs/admin-guide.md`, release notes and ADR-0007 remain P7 per the main plan. The only documentation changed in P2 is `CHANGELOG.md` and this plan/evidence set, which satisfies `AGENTS.md`.

### Deviations and notes

1. **Auth breakpoint:** the split layout starts at 900px, chosen so the form keeps a comfortable measure; mobile stacks to 390 and 320 without overflow.
2. **Profile breakpoint:** the desktop popover starts at 768px; below that the native sheet is used. This keeps the sheet reachable on tablets and avoids a tiny popover.
3. **Badge detail repetition:** the `lg` badge tile keeps its name/status (per P2-6) and the page also shows the badge name as its h1. This is intentional for accessible labelling; P6 may revisit if it reads as redundant.
4. **Loading screenshot:** captured with a test-only slowed PBKDF2 init script in `scripts/screenshots.mjs`; no application timing changed.
5. **P3–P5:** all three are now Ready. Their dependency on P2 is satisfied.

## Sub-agent opportunities

Do not start these automatically.

| Task | Agent type | Parallel with | Owns | Must not touch | Deliverable | Merge order |
|---|---|---|---|---|---|---|
| Recommendation and streak helpers | `general` | Auth, Home markup | `src/lib/recommend.ts`, `src/lib/streak.ts`, their tests | Pages, CSS, `progress.ts` | Pure helpers and passing tests | First; unblocks Home |
| Auth screens | `general` | Helpers, overlays | `AuthShell.tsx`, `LoginPage.tsx`, `SignupPage.tsx`, `PasswordField.tsx` | CSS, Home, helpers | Markup and CSS proposal block in the report | Second |
| Home and Play | `general` | Auth, overlays | `HomePage.tsx`, `PlayPage.tsx`, `GameCard.tsx`, `BadgeTile.tsx`, `BadgeDetailPage.tsx` | CSS, helpers, auth | Markup and CSS proposal block | Third, after helpers |
| Profile and overlays | `general` | Auth, Home | `ProfileMenu.tsx`, `Sheet.tsx`, `ConfirmDialog.tsx`, `Toast.tsx` | CSS, Home, auth | Markup and CSS proposal block | Fourth |
| CSS integration | `general` (CSS owner) | — | `global.css` P2 sections | TSX except integration fixes | Applied styles, no concurrent writers | Fifth |
| E2E and screenshot updates | `general` | — | `e2e/app.spec.ts`, `scripts/screenshots.mjs`, `showcase.config.yaml` | App code after freeze | Updated scripts and passing run | Sixth, after integration |
| Copy and state audit | `explore` | — | None | All files | Discrepancy list: copy, empty/live/ended states, badge labels | Before gate |

**Conflict rules:** markup agents deliver CSS as a proposal block, never as edits to `global.css`. The CSS owner integrates all P2 proposals in one pass. No agent edits `evidence.md`, `CHANGELOG.md` or the plan documents except the integrator.

## Acceptance criteria

| ID | Criterion | Verification | Evidence |
|---|---|---|---|
| AC-P2-1 | Login and signup use the new type, labels, errors, loading and responsive layout; copy is approved. | Visual review at 390/1280, keyboard pass, error and loading states. | EV-P2-01 |
| AC-P2-2 | Home shows greeting, hero recommendation, XP bar, weekly streak, named badges and game previews; demo and empty states are correct. | Demo and fresh-account screenshots; seed values cross-checked. | EV-P2-02 |
| AC-P2-3 | Recommendation is deterministic and tested for demo, fresh, all-played and budget-complete accounts. | Unit tests and expected-path review. | EV-P2-02 |
| AC-P2-4 | Streak states render correctly for empty, live, at-risk, ended and count greater than seven. | Unit tests and five rendered state screenshots. | EV-P2-03 |
| AC-P2-5 | `/play` lists all three games with readable names and stats; every card navigates correctly. | Route smoke at 390 and 1280. | EV-P2-04 |
| AC-P2-6 | Profile menu works as a desktop popover and mobile sheet, with focus handling and all current actions. | Keyboard and pointer pass; compare against current capabilities. | EV-P2-05 |
| AC-P2-7 | Sheet, dialog and toast use the new system and retain semantics; the drawer is gone. | DOM/ARIA inspection and visual review. | EV-P2-05 |
| AC-P2-8 | Layouts hold at 320/390/768/1280 in both themes with 44px targets and no horizontal scroll. | Screenshot and measurement pass. | EV-P2-06 |
| AC-P2-9 | Updated e2e, screenshot and showcase scripts pass. | `npm run test:e2e`, `npm run screenshots`. | EV-P2-07 |

## Exit gate

- [x] AC-P2-1 to AC-P2-9 pass with evidence.
- [x] The demo flow from login to Home to `/play` to a game entry works end to end.
- [x] A fresh account shows the correct empty state; the demo seed is unchanged.
- [x] No drawer code, copy or test remains.
- [x] Light and dark screenshots at 320 and 1280 are reviewed.
- [x] The changelog has a user-visible entry for P2.
- [x] `src/data/content.ts` and `src/lib/progress.ts` are unchanged.
- [x] P3, P4 and P5 statuses are updated.
- [x] Integrator signs EV-P2-GATE.

## Handoff to Phase 3 and 4

| Item | Value |
|---|---|
| Game card API | `GameCard({ game: GameId, account: Account, compact?: boolean })` in `src/components/GameCard.tsx`; classes `game-card`, `game-card--mint\|blue\|violet`, `game-card--compact`, child `__icon/__body/__title/__description/__meta/__arrow` |
| Shell padding | `--page-pad` 20px (32px at ≥1024), `--content-max` 1080px, `--rail-width` 248px, `--tab-bar-height` 64px; `.app-main` bottom padding is 88px below 1024 and 56px above; tab bar uses `env(safe-area-inset-bottom)` |
| Copy and hierarchy | Approved copy table above; every shell page has one `h1` (`Hi, {username}`, `Choose a game`, badge name, `Settings`), sections use `h2` |
| Helper APIs | `recommendNextAction(account): NextAction`; `buildStreakWeek(streak, today?): StreakWeek`; both pure, tested in `recommend.test.ts` / `streak.test.ts` |
| Scripts | `e2e/app.spec.ts` logs in with `Welcome back`, waits for `Hi, {username}`, uses the Primary nav and Play cards; screenshot script names are listed in the execution record; showcase uses `Welcome back`, `Hi, demo`, `Choose a game` |
| CSS still owned by P3 | `.game-page`, `.game-topline`, `.game-progress`, `.question-card`, `.option*`, `.feedback*`, `.skip-button`, `.qtc-timer`, `.game-intro*`, `.result*` |
| CSS still owned by P4 | `.budget-*`, `.stepper`, `.text-back`, `.legend-dot` |
| Shared CSS caution | P3/P4 must not edit Home/auth/profile/game-card/streak sections; route new selectors into their own screen section and keep the single-CSS-owner rule |

## Risks specific to this phase

- **Hero logic implies a new rule:** the recommendation must only choose among existing routes and must not award or predict XP. Mitigation: pure helper, no state mutation, unit tests.
- **Streak overstatement:** a stale stored count could look live. Mitigation: explicit ended state and copy.
- **Accessible-name churn:** copy changes break tests and screenshot scripts. Mitigation: update scripts in the same phase and prefer meaningful names over test IDs.
- **Profile menu regression:** replacing a popover with a sheet can lose focus or actions. Mitigation: capability checklist and keyboard pass.
- **320px crowding:** tab bar plus sticky actions can overlap. Mitigation: explicit safe-area and bottom-padding checks.
