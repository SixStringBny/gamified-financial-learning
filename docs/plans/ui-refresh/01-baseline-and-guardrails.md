# Phase 0 — Baseline and Guardrails

[Main plan](README.md) · [Evidence ledger](evidence.md#p0) · Next: [Phase 1](02-design-foundation.md)

| Field | Value |
|---|---|
| Phase ID | P0 |
| Status | Ready |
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

- [ ] `feature/ui-changes` exists and is checked out.
- [ ] The working tree is clean before measurement, or unrelated changes are stashed and recorded.
- [ ] Node.js 22 and npm are available.
- [ ] Chromium is installed for Playwright (`npx playwright install chromium` if needed).
- [ ] A port is free for the preview server (`4173` by default).

## Work breakdown

### Task P0-1 — Record the baseline environment

- [ ] Record `git rev-parse HEAD`, branch name, `node --version`, `npm --version` and OS.
- [ ] Record whether the tree is clean; if not, list the pre-existing changes and leave them untouched.
- [ ] Confirm the remote and that `main` is the comparison base (`git merge-base main HEAD`).
- [ ] Record the baseline commit SHA as the reference for screenshots and bundle comparison.

**Covers:** R11, AC-P0-1

### Task P0-2 — Run the existing quality gates

- [ ] `npm ci`
- [ ] `npm run test:run` — record file count, test count, pass/fail and duration.
- [ ] `npm run build` — record exit code, warnings, and the generated `dist` asset list.
- [ ] `npm run test:e2e` — record the five smoke tests and their result.
- [ ] Start `npm run preview -- --host 127.0.0.1 --port 4173` and run `npm run screenshots`; record the output names.
- [ ] Record total `dist` size, JavaScript size, CSS size, and each font file size.
- [ ] Capture a Lighthouse mobile report for the Home screen from the preview build; record performance, accessibility, best-practices and SEO scores plus the tool version.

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

- [ ] Verify the surface table against the current routes and components.
- [ ] Record the component-to-route map and note shared components.
- [ ] Record every place a font family is set, including inline SVG `fontFamily` attributes.
- [ ] Record every raw colour literal in TSX/SVG and in CSS, grouped by role.
- [ ] Record the `font-size` distribution, especially sizes below 16px.
- [ ] Record the current breakpoints and the 480px shell behaviour.
- [ ] Record the current focus-visible, reduced-motion and dialog/sheet implementations.
- [ ] Record the current copy strings that will change (for example headings, buttons and menu labels).

**Covers:** R1, R2, R5, AC-P0-3

### Task P0-4 — Confirm font feasibility and licensing

- [ ] Confirm `@fontsource-variable/inter` and `@fontsource-variable/bricolage-grotesque` exist and record their versions.
- [ ] Read the licence metadata in each package and record the licence and attribution requirement.
- [ ] Confirm latin subset files exist and record the intended import paths.
- [ ] Confirm Inter supports tabular numerals in the packaged build, or record the fallback plan.
- [ ] Confirm Bricolage Grotesque variable axes and choose the weight range used for display.
- [ ] Record the expected woff2 sizes and compare with the current Baloo 2 and Caveat totals.

**Covers:** R2, AC-P0-4

### Task P0-5 — Freeze boundaries and confirm assumptions

- [ ] Confirm `src/data/content.ts` must not change except if a content bug is found and separately approved.
- [ ] Confirm `src/lib/progress.ts` rules must not change for visual reasons.
- [ ] Confirm `coinquest:v1:data` keeps `version: 1` and its shape.
- [ ] Confirm `coinquest:v1:prefs` changes are additive with defaults.
- [ ] Record the decision that existing preferences remain global across accounts (A2).
- [ ] Record the decision that the PR refresh supersedes the DAT_33501 visual direction and requires ADR-0007 (A4, D12).
- [ ] Record the browser and accessibility targets (D10, D11).
- [ ] Record the branch, never-commit-generated-files, and single-CSS-owner rules.
- [ ] Record that no runtime network requests may be introduced.

**Covers:** R4, R5, R11, AC-P0-5

### Task P0-6 — Prepare the evidence ledger

- [ ] Confirm the pre-seeded rows in [`evidence.md`](evidence.md) are sufficient.
- [ ] Capture the P0 rows: environment, commands, inventory, fonts, screenshots and guardrails.
- [ ] Add any additional row needed for an unplanned finding, using the next free ID.

**Covers:** R11, AC-P0-6

### Task P0-7 — Confirm assumptions

- [ ] A4: demo data, badge copy and game content unchanged.
- [ ] A6: baseline images preserved by git history; no duplicate image set committed.
- [ ] A7: Node 22 matches CI.
- [ ] A8: en-ZA and rand formatting unchanged.
- [ ] A10: interface copy only; learning content unchanged.
- [ ] If any assumption is rejected, update the main plan decision/assumption tables before the gate.

**Covers:** R5, R11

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

- [ ] All P0 acceptance criteria pass with evidence.
- [ ] `npm run test:run`, `npm run build`, `npm run test:e2e` and `npm run screenshots` pass at the baseline commit.
- [ ] The inventory identifies every file that P1–P5 must touch.
- [ ] No product code or dependency has changed; the only diffs are plan and evidence documents.
- [ ] Assumptions A4, A6, A7, A8 and A10 are confirmed or escalated.
- [ ] The integrator signs the P0 gate row in the evidence ledger.
- [ ] P1 status is changed from Blocked to Ready.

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
