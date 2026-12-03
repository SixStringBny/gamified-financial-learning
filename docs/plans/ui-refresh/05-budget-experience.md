# Phase 4 — Budget Experience

[Main plan](README.md) · [Evidence ledger](evidence.md#p4) · Previous: [Phase 3](04-quiz-experiences.md) · Next: [Phase 5](06-settings-and-appearance.md)

| Field | Value |
|---|---|
| Phase ID | P4 |
| Status | Blocked by P2 (P1 complete) |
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

- [ ] P1 and P2 gates signed off.
- [ ] The shared intro/transition from P3 is available, or P4 is sequenced after P3 to avoid a half-restyled dialog.
- [ ] The P0 inventory records the current budget DOM, labels and error copy.
- [ ] The shell bottom padding and tab-bar height are documented for sticky-action checks.
- [ ] The approved copy for Save, Fill and remaining states is available.

## Work breakdown

### Task P4-1 — Rebuild the budget map

- [ ] Replace the 480px-sensitive absolute map with a responsive trail that works from 320px to 1440px. A vertical trail on mobile and a wider two-column or path layout on desktop is acceptable; the exact form is chosen at phase kickoff and recorded.
- [ ] Show all six levels with number, title, status label and state icon (cleared, current, locked).
- [ ] Keep the "n of 6 cleared" summary and the budget title.
- [ ] Locked nodes explain why they are locked on activation; keep the toast or use an inline message.
- [ ] Provide a clear current-level CTA.
- [ ] Ensure status is not communicated by colour alone; include text in the accessible name and visible status icon.
- [ ] Preserve route behaviour: node click or Enter navigates to `/budget/:levelId` for unlocked levels.
- [ ] Verify the path or connector does not intercept pointer events.

**Covers:** R1, R2, R6, R9, AC-P4-1

### Task P4-2 — Rebuild the budget level layout

- [ ] Header: back to map, level eyebrow, title, blurb, rules button.
- [ ] Income card: monthly income and after-fixed-bills amounts with tabular numerals and a clear separation.
- [ ] Fixed bills: readable list with labels and negative amounts; no cramped grey box.
- [ ] Remaining strip: label, amount and progress indicator; positive, zero and overspent states.
- [ ] Category rows: name, minimum or target, value, decrease/increase, Fill.
- [ ] Savings row: visually distinct but not a different interaction model.
- [ ] Hint and error areas remain visible and do not shift the layout unpredictably.
- [ ] Keep all existing copy for level titles, blurbs, hints and validation messages.

**Covers:** R1, R2, R6, AC-P4-2, AC-P4-3

### Task P4-3 — Make the controls comfortable and accessible

- [ ] Stepper buttons remain 44×44 minimum, with clear disabled states and existing accessible labels.
- [ ] Preserve the 50-unit step and the rule that an increase is disabled when less than 50 remains.
- [ ] Preserve Fill behaviour: assign all remaining money to that category, disabled when nothing remains.
- [ ] Ensure value changes are announced only when useful; avoid a live region on every repeated step.
- [ ] Confirm keyboard order follows the visual order and focus is not lost when a button becomes disabled.
- [ ] Ensure the value column does not jump when digits change; use tabular numerals and a stable width.
- [ ] Verify no double-tap zoom or text selection interferes with rapid stepping on mobile.

**Covers:** R6, R9, AC-P4-4

### Task P4-4 — Sticky remaining and save action

- [ ] On mobile, keep the remaining balance and Save action reachable while scrolling, without covering the last category or the hint.
- [ ] Account for the tab bar and safe-area inset; content must have enough bottom padding.
- [ ] Save is disabled or produces a visible explanation when the allocation is invalid, matching current validation.
- [ ] Preserve the error announcement and sound/vibration behaviour.
- [ ] Verify at 320×720 with the largest content state (all rows visible and an error shown).

**Covers:** R6, R9, AC-P4-5

### Task P4-5 — Restyle the result and locked states

- [ ] Rewrite `BudgetResult.tsx` with success, XP breakdown, badges, level-up, next-level and replay actions.
- [ ] Keep existing result copy, including the "Level cleared!" message that tests and users rely on.
- [ ] Keep `onNext` behaviour limited to the immediate next level.
- [ ] Restyle the level-not-found and level-locked pages with the new type and actions.
- [ ] Leave a documented celebration hook for P6; do not add confetti here unless the shared implementation already exists.

**Covers:** R1, R5, R9, AC-P4-6

### Task P4-6 — Verify behaviour parity

- [ ] Diff allocation, validation, save and unlock behaviour against `main`.
- [ ] Confirm `STEP`, initial allocations, fixed totals, available income and remaining calculation are unchanged.
- [ ] Confirm the demo account still shows level 13 as current and levels 11–12 cleared.
- [ ] Confirm clearing 13 unlocks 14 and persists after reload.
- [ ] Run the existing unit tests unchanged.

**Covers:** R5, R11, AC-P4-8

### Task P4-7 — Update scripts, docs and evidence

- [ ] Update `e2e/app.spec.ts` for any changed map or control selectors while keeping the budget flow.
- [ ] Update `scripts/screenshots.mjs` for map, level and filled states.
- [ ] Add a `CHANGELOG.md` Unreleased entry for the visible budget redesign.
- [ ] Capture screenshots at 320, 390 and 1280 in light and dark for map, default level, filled level, error and result.
- [ ] Record P4 evidence and update statuses.

**Covers:** R7, R11, AC-P4-7, AC-P4-8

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

- [ ] AC-P4-1 to AC-P4-8 pass with evidence.
- [ ] Demo account map state is correct; clearing level 13 unlocks 14 after reload.
- [ ] No diff in `src/data/content.ts` or `src/lib/progress.ts`.
- [ ] The 50-step, Fill, validation and initial-allocation behaviour is unchanged.
- [ ] Sticky action is usable at 320×720.
- [ ] Changelog entry added; e2e and screenshots pass.
- [ ] Integrator signs EV-P4-GATE.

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
