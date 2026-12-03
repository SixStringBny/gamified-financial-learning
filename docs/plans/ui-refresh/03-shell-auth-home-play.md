# Phase 2 — Shell, Auth, Home and Play

[Main plan](README.md) · [Evidence ledger](evidence.md#p2) · Previous: [Phase 1](02-design-foundation.md) · Next: [Phase 3](04-quiz-experiences.md)

| Field | Value |
|---|---|
| Phase ID | P2 |
| Status | Ready (P1 complete) |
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

- [ ] P1 gate signed off.
- [ ] Fonts, tokens, primitives and shell are available.
- [ ] The `/play` placeholder route exists.
- [ ] The legacy selector list from P1 identifies what this phase must retire.
- [ ] The question of which preferences are global (A2) is recorded; this phase must not make theme per-account.

## Work breakdown

### Task P2-1 — Approve the interface copy

- [ ] Review the proposed copy table with the user or integrator and record the approved strings.
- [ ] Keep game names and learning content unchanged.
- [ ] Keep accessible names semantic and stable enough for tests.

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

- [ ] Rewrite `AuthShell.tsx` as a responsive brand panel plus form panel: split at desktop, stacked on mobile.
- [ ] Rewrite `LoginPage.tsx` with labels above fields, inline errors, loading state and the approved copy.
- [ ] Rewrite `SignupPage.tsx` with the same field treatment, password rules and inline errors.
- [ ] Restyle `PasswordField.tsx`; keep the reveal control accessible and keyboard operable.
- [ ] Use the P1 button and field primitives, 16px minimum input text and 44px targets.
- [ ] Keep demo login behaviour and its accessible name if possible.
- [ ] Ensure error text is announced and not colour-only.
- [ ] Verify tab order, Enter submission and focus after errors.

**Covers:** R1, R2, R6, R7, AC-P2-1

### Task P2-3 — Add pure presentation helpers with tests

- [ ] Create `src/lib/recommend.ts` with a pure `recommendNextAction(account)` returning a game id, path, title, supporting line and progress metadata.
- [ ] Recommendation rule, in order: General Knowledge if it has zero plays; Quick Time Choice if it has zero plays; otherwise the first uncleared budget level in 11–16; otherwise the game with the fewest plays. Tie-break General Knowledge, Quick Time Choice, Budget.
- [ ] Create `src/lib/streak.ts` with a pure week-strip helper: seven day cells ending today, each with key, short label, active flag, is-today flag and state; plus a `live | at-risk | ended | empty` status.
- [ ] Define states explicitly: empty (count 0 or no last day), live (last played today), at-risk (last played yesterday), ended (last played before yesterday). In `ended`, do not render the stored count as a live chain; label it as the last streak.
- [ ] Handle count greater than seven by filling the last seven played days and showing the stored total in text.
- [ ] Add `src/lib/recommend.test.ts` and `src/lib/streak.test.ts` covering demo, fresh account, all games played, budget complete, today, yesterday, stale, zero and count greater than seven.
- [ ] Do not modify `src/lib/progress.ts` or account state.

**Covers:** R3, R9, AC-P2-3, AC-P2-4

### Task P2-4 — Rebuild Home

- [ ] Greeting row with username, availability/status chip and level avatar frame.
- [ ] Hero card using `recommendNextAction`: eyebrow, title, supporting line, progress indicator and one primary CTA.
- [ ] XP-to-next-level bar with an accessible progressbar and animated fill (motion polish in P6).
- [ ] Weekly streak strip using the helper: seven cells, today marked, total and state message; accessible labels for each day.
- [ ] Badge strip with the badge name and earned/locked text on each tile; keep horizontal scrolling and keyboard access.
- [ ] Two compact game cards with names and stats, linking to `/play` and directly to games.
- [ ] Empty-account variant: recommend the first game, show "Start your streak" and locked badges without implying failure.
- [ ] Verify the demo account shows level 3, streak 3, budget level 13 and three earned badges, matching the existing seed.
- [ ] Ensure headings follow a sensible order and the page has one `h1`.

**Covers:** R1, R2, R3, R5, R9, AC-P2-2

### Task P2-5 — Build the Play hub and game cards

- [ ] Create `src/components/GameCard.tsx` with game name, one-line description, approximate duration, best score and play count, or budget progress for Budget Testing.
- [ ] Replace the `/play` placeholder with `PlayPage.tsx` listing all three games in a responsive grid.
- [ ] Use colour plus icon plus label for each game; never colour alone.
- [ ] Use the same card for Home previews and the Play hub, with a compact variant.
- [ ] Verify navigation to `/play/general-knowledge`, `/play/quick-time-choice` and `/budget`.
- [ ] Keep the approximate durations as interface copy and confirm them at the copy review.

**Covers:** R3, R5, R9, R10, AC-P2-5

### Task P2-6 — Restyle badges and badge detail

- [ ] Rewrite `BadgeTile.tsx` to show the icon, name and earned/locked status, with `sm`, `md` and `lg` sizes.
- [ ] Preserve the existing accessible name pattern so the badge detail route remains discoverable.
- [ ] Restyle `BadgeDetailPage.tsx` with the large badge, name, status, description and hint.
- [ ] Ensure locked badges remain distinguishable without colour and retain the lock icon.
- [ ] Verify all six badges render in both themes and at narrow widths.

**Covers:** R1, R2, R9, AC-P2-2, AC-P2-6

### Task P2-7 — Replace the profile menu and restyle overlays

- [ ] Rewrite `ProfileMenu.tsx` as an anchored popover at desktop and a bottom sheet at mobile.
- [ ] Keep the header trigger, level indicator and `data-profile-trigger` behaviour or a documented replacement.
- [ ] Include username, level, location, status, add account, Settings and log out, matching current capabilities.
- [ ] Use focus trapping on mobile sheet presentation and focus restoration on close.
- [ ] Keep Escape and outside-click dismissal; verify no focus is lost to the page behind.
- [ ] Restyle `Sheet.tsx`, `ConfirmDialog.tsx` and `Toast.tsx` with the new tokens; keep native dialog semantics.
- [ ] Keep toast announcements in a live region and ensure it sits above the tab bar.
- [ ] Remove any remaining drawer-related CSS and tests.

**Covers:** R1, R6, R7, R10, AC-P2-6, AC-P2-7

### Task P2-8 — Update flows, scripts and docs for the phase

- [ ] Update `e2e/app.spec.ts` for the new login/signup headings, submit labels and tab navigation.
- [ ] Update `scripts/screenshots.mjs` for the new navigation and copy; remove the drawer step and add `/play`.
- [ ] Update `showcase.config.yaml` selectors and scene names that reference removed copy.
- [ ] Add a `CHANGELOG.md` Unreleased entry for the visible navigation, Home and Play changes.
- [ ] Capture screenshots at 320, 390 and 1280 in light and dark.
- [ ] Verify no horizontal scroll and no tab-bar overlap at 320px.
- [ ] Record the phase evidence.

**Covers:** R7, R11, AC-P2-8, AC-P2-9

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

- [ ] AC-P2-1 to AC-P2-9 pass with evidence.
- [ ] The demo flow from login to Home to `/play` to a game entry works end to end.
- [ ] A fresh account shows the correct empty state; the demo seed is unchanged.
- [ ] No drawer code, copy or test remains.
- [ ] Light and dark screenshots at 320 and 1280 are reviewed.
- [ ] The changelog has a user-visible entry for P2.
- [ ] `src/data/content.ts` and `src/lib/progress.ts` are unchanged.
- [ ] P3, P4 and P5 statuses are updated.
- [ ] Integrator signs EV-P2-GATE.

## Handoff to Phase 3 and 4

Provide:

- The game card API and class names.
- The shell content padding and tab-bar safe-area measurements.
- The approved copy and heading hierarchy.
- The helper APIs and their test patterns.
- The updated e2e/screenshot selectors.
- The CSS sections still owned by quizzes and budget.

## Risks specific to this phase

- **Hero logic implies a new rule:** the recommendation must only choose among existing routes and must not award or predict XP. Mitigation: pure helper, no state mutation, unit tests.
- **Streak overstatement:** a stale stored count could look live. Mitigation: explicit ended state and copy.
- **Accessible-name churn:** copy changes break tests and screenshot scripts. Mitigation: update scripts in the same phase and prefer meaningful names over test IDs.
- **Profile menu regression:** replacing a popover with a sheet can lose focus or actions. Mitigation: capability checklist and keyboard pass.
- **320px crowding:** tab bar plus sticky actions can overlap. Mitigation: explicit safe-area and bottom-padding checks.
