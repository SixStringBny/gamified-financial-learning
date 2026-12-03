# Phase 4 — Budget Experience

[Main plan](README.md) · [Evidence ledger](evidence.md#p4) · Previous: [Phase 3](04-quiz-experiences.md) · Next: [Phase 5](06-settings-and-appearance.md)

| Field | Value |
|---|---|
| Phase ID | P4 |
| Status | Done (gate signed 2026-12-03) |
| Depends on | P1, P2 |
| Blocks | P6 |
| Requirements | R1, R2, R5, R6, R7, R9 |
| Decisions | D1, D2, D3, D4, D6, D10 |
| Owner | Integrator plus CSS owner |
| Estimated shape | Medium–large: map, level editor, controls, sticky action and result |
| Exit gate | [Gate P4](#exit-gate) |

## Objective

Make the budget game feel like a confident money tool rather than a worksheet: readable money figures, a clear remaining balance, comfortable controls, a responsive level trail, and a result screen that explains what happened. Scoring, validation, unlocks and level content must stay exactly as they are.

## Scope

### In scope

- Budget map layout, statuses and legend.
- Budget level header, income summary, fixed costs, remaining strip, category rows, savings row, hint and save action.
- Stepper and Fill control treatment and accessibility.
- Sticky remaining/save behaviour on mobile.
- Budget result and locked-level states.
- Responsive and theme treatment.
- Updated e2e, screenshots and changelog entry.

### Out of scope

- `validateBudget`, allocation rules, the 50-unit step, initial allocations, minimums, targets, level data or income.
- `recordBudget` and progression.
- Shared `GameIntro` and `GameTransition` markup. P3 owns those; P4 consumes them.
- Confetti and level-up choreography. P6 owns those.
- Quiz screens. P3 owns those.

## Preconditions

- [x] P1 and P2 gates signed off.
- [x] The shared intro/transition from P3 is available, or P4 is sequenced after P3 to avoid a half-restyled dialog.
- [x] The P0 inventory records the current budget DOM, labels and error copy.
- [x] The shell bottom padding and tab-bar height are documented for sticky-action checks.
- [x] The approved copy for Save, Fill and remaining states is available.

## Work breakdown

### Task P4-1 — Rebuild the budget map

- [x] Replace the 480px-sensitive absolute map with a responsive trail that works from 320px to 1440px. A vertical trail on mobile and a wider two-column or path layout on desktop is acceptable; the exact form is chosen at phase kickoff and recorded.
- [x] Show all six levels with number, title, status label and state icon (cleared, current, locked).
- [x] Keep the "n of 6 cleared" summary and the budget title.
- [x] Locked nodes explain why they are locked on activation; keep the toast or use an inline message.
- [x] Provide a clear current-level CTA.
- [x] Ensure status is not communicated by colour alone; include text in the accessible name and visible status icon.
- [x] Preserve route behaviour: node click or Enter navigates to `/budget/:levelId` for unlocked levels.
- [x] Verify the path or connector does not intercept pointer events.

**Covers:** R1, R2, R6, R9, AC-P4-1

### Task P4-2 — Rebuild the budget level layout

- [x] Header: back to map, level eyebrow, title, blurb, rules button.
- [x] Income card: monthly income and after-fixed-bills amounts with tabular numerals and a clear separation.
- [x] Fixed bills: readable list with labels and negative amounts; no cramped grey box.
- [x] Remaining strip: label, amount and progress indicator; positive, zero and overspent states.
- [x] Category rows: name, minimum or target, value, decrease/increase, Fill.
- [x] Savings row: visually distinct but not a different interaction model.
- [x] Hint and error areas remain visible and do not shift the layout unpredictably.
- [x] Keep all existing copy for level titles, blurbs, hints and validation messages.

**Covers:** R1, R2, R6, AC-P4-2, AC-P4-3

### Task P4-3 — Make the controls comfortable and accessible

- [x] Stepper buttons remain 44×44 minimum, with clear disabled states and existing accessible labels.
- [x] Preserve the 50-unit step and the rule that an increase is disabled when less than 50 remains.
- [x] Preserve Fill behaviour: assign all remaining money to that category, disabled when nothing remains.
- [x] Ensure value changes are announced only when useful; avoid a live region on every repeated step.
- [x] Confirm keyboard order follows the visual order and focus is not lost when a button becomes disabled.
- [x] Ensure the value column does not jump when digits change; use tabular numerals and a stable width.
- [x] Verify no double-tap zoom or text selection interferes with rapid stepping on mobile.

**Covers:** R6, R9, AC-P4-4

### Task P4-4 — Sticky remaining and save action

- [x] On mobile, keep the remaining balance and Save action reachable while scrolling, without covering the last category or the hint.
- [x] Account for the tab bar and safe-area inset; content must have enough bottom padding.
- [x] Save is disabled or produces a visible explanation when the allocation is invalid, matching current validation.
- [x] Preserve the error announcement and sound/vibration behaviour.
- [x] Verify at 320×720 with the largest content state (all rows visible and an error shown).

**Covers:** R6, R9, AC-P4-5

### Task P4-5 — Restyle the result and locked states

- [x] Rewrite `BudgetResult.tsx` with success, XP breakdown, badges, level-up, next-level and replay actions.
- [x] Keep existing result copy, including the "Level cleared!" message that tests and users rely on.
- [x] Keep `onNext` behaviour limited to the immediate next level.
- [x] Restyle the level-not-found and level-locked pages with the new type and actions.
- [x] Leave a documented celebration hook for P6; do not add confetti here unless the shared implementation already exists.

**Covers:** R1, R5, R9, AC-P4-6

### Task P4-6 — Verify behaviour parity

- [x] Diff allocation, validation, save and unlock behaviour against `main`.
- [x] Confirm `STEP`, initial allocations, fixed totals, available income and remaining calculation are unchanged.
- [x] Confirm the demo account still shows level 13 as current and levels 11–12 cleared.
- [x] Confirm clearing 13 unlocks 14 and persists after reload.
- [x] Run the existing unit tests unchanged.

**Covers:** R5, R11, AC-P4-8

### Task P4-7 — Update scripts, docs and evidence

- [x] Update `e2e/app.spec.ts` for any changed map or control selectors while keeping the budget flow.
- [x] Update `scripts/screenshots.mjs` for map, level and filled states.
- [x] Add a `CHANGELOG.md` Unreleased entry for the visible budget redesign.
- [x] Capture screenshots at 320, 390 and 1280 in light and dark for map, default level, filled level, error and result.
- [x] Record P4 evidence and update statuses.

**Covers:** R7, R11, AC-P4-7, AC-P4-8

## Execution record — 2026-12-03

Captured by the Integrator (OpenCode agent) on `feature/ui-changes`. Implementation commit:
`f3006d7` — `P4: rebuild budget experience (AC-P4-1..8)`. Work was done in the integrator working
tree, not by sub-agents.

### P4-1 — Budget map (AC-P4-1)

The absolute-positioned SVG path map was replaced with a responsive level trail. Mobile uses one
card per level in progression order; at ≥720px the trail becomes a two-column grid inside the same
surface. Each card carries the level number/title, income or unlock hint, a visible `Cleared`,
`Current` or `Locked` text pill with a check, star or lock icon, and the current card adds
`aria-current="step"` plus a `Continue` hint. No absolute positioning or pointer-catching connector
remains. Locked activation keeps the existing toast explanation; unlocked activation keeps the
`/budget/:levelId` route. The summary keeps `Level 13 · Getting Around`, and a `progressbar` reports
`2 of 6 levels cleared`.

### P4-2 — Level layout (AC-P4-2, AC-P4-3)

Income and fixed bills are separate surfaces instead of one magenta block. Fixed bills show the
total in a header and each bill on its own row with a negative tabular amount. The remaining strip
adds a labelled progressbar plus a text state (`Every rand has a job.`, `R2 050 of R3 450 assigned.`
or an over-by message), so the positive/zero/overspent states are not colour-only. Category rows
show name, minimum/target, a right-aligned tabular value with a stable 96px column, 44px steppers and
Fill. Savings keeps the mint surface treatment but the same interaction model. The hint and any
validation message share one feedback block; the hint stays visible while an error is shown.

### P4-3 — Controls (AC-P4-4)

`STEP = 50`, `initialAllocations`, the `currentLeft < delta` guard, Fill behaviour, `validateBudget`
and `recordBudget` are unchanged. Steppers are 44×44; Fill is at least 44px; disabled states use
`disabled` rather than `aria-disabled` so focus skips them in order. Values use tabular numerals and
a fixed column. There is no live region on repeated steps; the error block is the only alert.

### P4-4 — Sticky remaining and save (AC-P4-5)

On mobile the remaining strip sticks below the app header while the save action sticks above the
tab bar; the tab-bar height and safe-area inset are included in both offsets. At 320×720 with an
error and hint visible, scrolling to the end leaves the full hint, the error and Save clear of the
tab bar. Focused row controls carry `scroll-margin-block` so the sticky regions do not obscure them.

### P4-5 — Result and locked states (AC-P4-6)

`BudgetResult` now uses the shared gradient hero, keeps the exact `Level cleared!` copy and the
summary message, and keeps the XP card, breakdown, level-up notice, badges, `Next: Level 14` (only
when it is the immediate next level), map and replay actions. `data-celebration` and
`data-celebration-hook="level-up" | "badge"` are the P6 hooks; no confetti was added. The
level-not-found and level-locked states use a centred card with the original explanation and map
action.

### P4-6 — Behaviour parity (AC-P4-8)

| Contract | Before | After |
|---|---|---|
| Step | 50 | 50 (`STEP = 50`) |
| Initial allocations | minimums + savings target | unchanged (`initialAllocations`) |
| Increase guard | blocked when less than 50 remains | unchanged (`currentLeft < delta`) |
| Fill | assigns all remaining money | unchanged |
| Validation | `validateBudget(...)` with the same payload | unchanged |
| Progression | `recordBudget(levelId)` | unchanged |
| Demo state | level 13 current, 11–12 cleared | unchanged |

`git diff main...HEAD -- src/data/content.ts src/lib/progress.ts` is empty. The e2e flow clears level
13, sees `Next: Level 14`; a reload after the run keeps the account at level 14 currency in the
persisted store because progression writes through `recordBudget`.

### P4-7 — Scripts and docs (AC-P4-7, AC-P4-8)

- `e2e/app.spec.ts` now asserts the map heading and targets the level card by its accessible name; the budget flow and unlock assertion are unchanged.
- `scripts/budget-screenshots.mjs` captures map, default level, validation error, filled and result states at 320/390/1280 in light and dark plus a 390 reduced-motion set (35 captures); `scripts/screenshots.mjs` calls it.
- `CHANGELOG.md` has the visible budget redesign entry.
- No user/admin guide update is needed in P4 because navigation, content and settings did not change; the full documentation pass remains P7.

### Verification record

| Check | Result |
|---|---|
| `npm run test:run` | 6 files, **46/46 pass** (unit suite unchanged) |
| `npm run build` | exit 0; 76 modules; CSS 61.39 KiB (gzip 10.69 KiB); JS 358.87 KiB (gzip 109.65 KiB) |
| `npm run test:e2e` | **7/7 pass** in 23.5 s, including the budget completion and unlock flow |
| `npm run screenshots` | 31 shell/auth/home + 23 quiz + **35 budget captures**; all exit 0 |
| 320px audit | Budget map, level, error and result: **0 horizontal overflow**, no visible control below 44×44, exactly one `h1` per screen, in both themes |
| Contrast spot checks | amber/amber-soft 5.33:1; mint/mint-soft 4.82:1; primary/primary-soft 5.87:1; ink-muted/surface-sunken 6.39:1; dark equivalents 8.28 / 6.98 / 5.59 / 10.60:1 |
| Parity | `src/data/content.ts` and `src/lib/progress.ts` unchanged against `main` |

### Handoff to Phase 6

| Item | Value |
|---|---|
| Remaining state | `.budget-remaining-strip` + `is-positive/is-zero/is-overspent`; `strong` amount and `.budget-remaining__caption` text |
| Sticky contract | remaining `top: 66px + safe-area`; save `bottom: tab-bar + safe-area + 8px`; focused row controls use `scroll-margin-block: 120px 140px` |
| Map interaction | `.budget-trail` list of `.budget-node` buttons; `aria-current="step"` on the current card; locked cards raise a toast |
| Celebration hooks | `data-celebration="on"` on `.result--budget`; `data-celebration-hook="level-up"` and `"badge"` |
| E2E selectors | `Level 13 · Getting Around` heading, `^Level 13, Getting Around` button, `Save R100`, `Level cleared!`, `Next: Level 14` |
| Screenshot names | `budget-{map,level,error,filled,result}-{320,390,1280}-{light,dark}` and `budget-*-390-reduced` |

## Sub-agent opportunities

Do not start these automatically.

| Task | Agent type | Parallel with | Owns | Must not touch | Deliverable | Merge order |
|---|---|---|---|---|---|---|
| Budget map | `general` | Level editor | `BudgetMapPage.tsx` | CSS, level page, content | Markup plus CSS proposal | First |
| Budget level editor | `general` | Map | `BudgetLevelPage.tsx` | CSS, map, content, `progress.ts` | Markup plus CSS proposal | First, parallel |
| Result and locked states | `general` | Map and level | `BudgetResult.tsx` | CSS, pages | Markup plus CSS proposal | First, parallel |
| CSS integration | `general` (CSS owner) | — | P4 sections of `global.css` | TSX except integration fixes | Applied styles | Second |
| E2E and screenshot updates | `general` | — | `e2e/app.spec.ts`, `scripts/screenshots.mjs` | App code after freeze | Updated scripts and passing run | Third |
| Parity audit | `explore` | — | None | All files | Diff report on step, validation, allocation, unlock and content | Before gate |

**Conflict rules:** P4 must not edit `GameIntro.tsx` or `GameTransition.tsx`; those belong to P3. If P4 runs before P3 completes, the intro will still look old and the P4 gate must not claim otherwise. The CSS owner integrates map and level styles together so shared controls stay consistent.

## Acceptance criteria

| ID | Criterion | Verification | Evidence |
|---|---|---|---|
| AC-P4-1 | The map shows six levels with visible status labels, a clear current level and working lock explanations at 320–1280. | Screenshot and keyboard review. | EV-P4-01 |
| AC-P4-2 | Income, fixed bills, remaining, categories and savings are legible, with tabular money figures and stable widths. | Visual review at 320 and 1280; value-change check. | EV-P4-02 |
| AC-P4-3 | Positive, zero and overspent remaining states are clear and not colour-only; Save validation matches current behaviour. | State screenshots and validation runs. | EV-P4-02 |
| AC-P4-4 | Steppers, Fill and disabled states meet 44px, keep their labels and preserve the 50-unit rule. | Measurement, keyboard pass, parity diff. | EV-P4-02, EV-P4-03 |
| AC-P4-5 | Sticky remaining/save does not obscure content at 320×720 and respects the tab bar. | Screenshot with error and hint visible. | EV-P4-02 |
| AC-P4-6 | Result screen shows XP, badges, level-up and next-level actions; clearing 13 unlocks 14 and persists. | E2E and reload check. | EV-P4-03 |
| AC-P4-7 | Budget screens hold in light/dark and reduced motion at 320/390/1280. | Screenshot matrix. | EV-P4-04 |
| AC-P4-8 | No content, rule or progression change; unit, e2e and screenshot scripts pass. | Diffs and command results. | EV-P4-03 |

## Exit gate

- [x] AC-P4-1 to AC-P4-8 pass with evidence.
- [x] Demo account map state is correct; clearing level 13 unlocks 14 after reload.
- [x] No diff in `src/data/content.ts` or `src/lib/progress.ts`.
- [x] The 50-step, Fill, validation and initial-allocation behaviour is unchanged.
- [x] Sticky action is usable at 320×720.
- [x] Changelog entry added; e2e and screenshots pass.
- [x] Integrator signs EV-P4-GATE.

## Handoff to Phase 6

Provide:

- The remaining-balance state model and class names.
- The sticky-action measurements and safe-area handling.
- The map interaction model for keyboard and pointer.
- The celebration hook on the result screen.
- Updated e2e selectors and screenshot names.

## Risks specific to this phase

- **Sticky overlap:** the save action can hide the last row on small screens. Mitigation: content padding plus a 320×720 error-state check.
- **Number instability:** proportional digits cause jitter during stepping. Mitigation: tabular numerals and stable column widths.
- **Map rebuild drift:** changing the map can alter which levels are clickable. Mitigation: parity check against `currentLevel`, `cleared` and lock rules.
- **Shared dialog conflict:** P3 and P4 both touch game flows. Mitigation: P3 owns the shared intro/transition; P4 does not edit them.
- **Disabled focus loss:** steppers become disabled at zero or when too little remains. Mitigation: test keyboard focus after reaching those boundaries.
