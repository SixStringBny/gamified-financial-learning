# Phase 3 — Quiz Experiences

[Main plan](README.md) · [Evidence ledger](evidence.md#p3) · Previous: [Phase 2](03-shell-auth-home-play.md) · Next: [Phase 4](05-budget-experience.md)

| Field | Value |
|---|---|
| Phase ID | P3 |
| Status | Blocked by P2 (P1 complete) |
| Depends on | P1, P2 |
| Blocks | P6 |
| Requirements | R1, R2, R5, R6, R7, R9 |
| Decisions | D1, D2, D3, D4, D6, D10 |
| Owner | Integrator plus CSS owner |
| Estimated shape | Medium–large: two quiz pages, shared primitives, intro, feedback and results |
| Exit gate | [Gate P3](#exit-gate) |

## Objective

Rebuild General Knowledge and Quick Time Choice with the new typography and a shared, legible question pattern, without touching scoring, sampling, timing, explanations or XP. At the end of this phase both games should be easier to read and feel more responsive, while behaving exactly as before.

## Scope

### In scope

- Shared quiz presentation primitives used by both quiz pages.
- General Knowledge page layout and states.
- Quick Time Choice layout, timer and timeout states.
- Feedback, explanation and result screens.
- Game intro dialogs and the transition wrapper.
- Responsive and theme treatment for these screens.
- Updated e2e and screenshots for quiz screens.
- Changelog entry for the visible quiz redesign.

### Out of scope

- Question text, answer order, correct answers, explanations, question counts, sampling, scoring, speed-bonus maths or the 700ms auto-advance interval.
- The `recordQuiz` API and `src/lib/progress.ts`.
- Game intro copy content beyond interface labels.
- Confetti, count-up and celebratory choreography. Those are P6; this phase only leaves the hooks.
- Budget screens. That is P4.

## Preconditions

- [ ] P1 and P2 gates signed off.
- [ ] Game cards link to both quiz routes.
- [ ] The shell content padding and tab-bar measurements are documented.
- [ ] The P0 inventory records the current quiz DOM, classes and timings.
- [ ] Copy for buttons such as Next, See results and Play again is approved in P2 or here.

## Work breakdown

### Task P3-1 — Extract shared quiz primitives

Create small presentational components. Keep all state and rule logic in the pages.

- [ ] `src/components/quiz/GameTopline.tsx`: back/exit affordance, progress label and rules/info button.
- [ ] `src/components/quiz/ProgressSegments.tsx`: ten segments (or total-driven) with an accessible progressbar label; visually distinct current/completed/remaining states; no colour-only meaning.
- [ ] `src/components/quiz/QuestionCard.tsx`: category/colour accent, question text at body-large, optional timer slot.
- [ ] `src/components/quiz/OptionButton.tsx`: A/B/C keycap, option text, default/selected/correct/wrong/disabled states, icon or text mark for correct and wrong.
- [ ] `src/components/quiz/FeedbackPanel.tsx`: title, explanation, next action and an announcement region.
- [ ] Confirm the primitives accept data and callbacks only; no imports from `src/lib/progress.ts`.
- [ ] Keep the existing `.option` class or document a deliberate replacement for test and script selectors.

**Covers:** R1, R2, AC-P3-1

### Task P3-2 — Rebuild General Knowledge

- [ ] Rewrite `GeneralKnowledgePage.tsx` markup to use the shared primitives; preserve all handlers and state transitions.
- [ ] Top line: exit to `/play`, "Question x of 10", rules button.
- [ ] Question card: readable prompt, category chip and segmented progress.
- [ ] Options: full-width, keycaps, 16px minimum text, 44px targets, disabled after answering.
- [ ] Correct/incorrect feedback: title, explanation, next/see-results action; focus moves to the feedback or it is announced.
- [ ] Skip remains available before answering and keeps its current behaviour.
- [ ] Verify the score and XP path are identical to the previous implementation.

**Covers:** R1, R2, R5, AC-P3-2, AC-P3-4

### Task P3-3 — Rebuild Quick Time Choice

- [ ] Rewrite `QuickTimeChoicePage.tsx` markup using the same primitives; preserve the 15-second timer, bonus maths, 700ms feedback and auto-advance.
- [ ] Present the timer as a number plus a progress indicator; keep the existing 5-second urgent threshold.
- [ ] Urgent state must not rely on colour alone: add a label or icon change and keep the number visible.
- [ ] Timeout shows a clear "Time's up" status and still auto-advances.
- [ ] Ensure the timer does not steal focus or announce every second.
- [ ] Verify a complete round and the speed bonus summary.

**Covers:** R1, R2, R5, R6, AC-P3-2, AC-P3-3

### Task P3-4 — Restyle results and intro

- [ ] Rewrite `QuizResult.tsx` with the score, XP breakdown, best score, streak/level-up and badge outcomes.
- [ ] Keep the existing result copy and summary data; only presentation changes.
- [ ] Primary action: play again; secondary: back to Home or Play.
- [ ] Rewrite `GameIntro.tsx` as a readable dialog with rules list, icon, note and a single start action.
- [ ] Restyle `GameTransition.tsx` without changing its timing contract.
- [ ] Leave a documented hook for the P6 level-up celebration; do not add confetti here unless the shared implementation already exists.

**Covers:** R1, R2, R5, R9, AC-P3-5

### Task P3-5 — Verify behaviour parity

- [ ] Diff the scoring, sampling and timing logic against `main`; explain every intentional change.
- [ ] Run the existing unit tests unchanged.
- [ ] Confirm the question bank, explanations and counts are untouched.
- [ ] Confirm XP, best score and streak persistence via `localStorage` in the e2e flow.
- [ ] Record any behavioural difference as a failure unless separately approved.

**Covers:** R5, AC-P3-6

### Task P3-6 — Update scripts, docs and evidence

- [ ] Update `e2e/app.spec.ts` selectors for the new quiz markup while keeping the two game flows.
- [ ] Update `scripts/screenshots.mjs` for quiz screens and any new navigation step.
- [ ] Add a `CHANGELOG.md` Unreleased entry for the visible quiz redesign.
- [ ] Capture screenshots at 390 and 1280 in light and dark for question, answer, timeout and result states.
- [ ] Record the P3 evidence rows and update statuses.

**Covers:** R7, R11, AC-P3-7, AC-P3-8

## Sub-agent opportunities

Do not start these automatically.

| Task | Agent type | Parallel with | Owns | Must not touch | Deliverable | Merge order |
|---|---|---|---|---|---|---|
| Shared quiz primitives | `general` | — | New `src/components/quiz/*` files | Pages, CSS, `progress.ts` | Presentational components with prop contracts | First; unblocks pages |
| General Knowledge page | `general` | Quick Time Choice | `GeneralKnowledgePage.tsx` | Shared primitives, CSS, QTC | Markup plus CSS proposal | Second |
| Quick Time Choice page | `general` | General Knowledge | `QuickTimeChoicePage.tsx` | Shared primitives, CSS, GK | Markup plus CSS proposal | Second, parallel |
| Results, intro and transition | `general` | Both quiz pages | `QuizResult.tsx`, `GameIntro.tsx`, `GameTransition.tsx` | Pages, CSS, primitives | Markup plus CSS proposal | Second, parallel |
| CSS integration | `general` (CSS owner) | — | P3 sections of `global.css` | TSX except integration fixes | Applied styles | Third |
| E2E and screenshot updates | `general` | — | `e2e/app.spec.ts`, `scripts/screenshots.mjs` | App code after freeze | Updated scripts and passing run | Fourth |
| Behaviour parity audit | `explore` | — | None | All files | Diff-style report on scoring, sampling, timing and content | Before gate |

**Conflict rules:** the three page-level agents own distinct TSX files and report CSS proposals. The CSS owner integrates. The parity auditor is read-only and must compare against `main`, not against memory.

## Acceptance criteria

| ID | Criterion | Verification | Evidence |
|---|---|---|---|
| AC-P3-1 | Shared presentational primitives exist and contain no rule logic. | Component review; no imports from `progress.ts`. | EV-P3-01 |
| AC-P3-2 | Both quizzes show readable questions, options, keycaps, progress and timer at 320–1280 in both themes. | Screenshots and visual review. | EV-P3-02 |
| AC-P3-3 | Timer, urgent state and timeout are clear without colour alone; timing and auto-advance are unchanged. | Manual round; parity diff; reduced-motion check. | EV-P3-02, EV-P3-01 |
| AC-P3-4 | Feedback and explanations are announced, keyboard readable and have a clear next action. | Keyboard and screen-reader spot check; DOM live-region review. | EV-P3-02 |
| AC-P3-5 | Results show score, XP breakdown, best score, badges and level-up data with working actions. | Complete a run and inspect each summary field. | EV-P3-02 |
| AC-P3-6 | Both games complete and persist XP; no content or rule changed. | E2E plus `localStorage` read; content diff. | EV-P3-03 |
| AC-P3-7 | Quiz screens hold at 320/390/1280, light/dark, and with reduced motion. | Screenshot matrix. | EV-P3-04 |
| AC-P3-8 | Unit tests pass unchanged; e2e and screenshot scripts pass. | `npm run test:run`, `npm run test:e2e`, `npm run screenshots`. | EV-P3-03, EV-P3-04 |

## Exit gate

- [ ] AC-P3-1 to AC-P3-8 pass with evidence.
- [ ] Both games can be completed from `/play`, and XP/streak/best score update as before.
- [ ] No diff in `src/data/content.ts` or `src/lib/progress.ts`.
- [ ] The 15-second timer, 5-second urgent threshold, speed bonus and 700ms advance are unchanged.
- [ ] Quiz screens are readable at 320px and in dark mode.
- [ ] Changelog entry added; e2e and screenshots pass.
- [ ] Integrator signs EV-P3-GATE.

## Handoff to Phase 4 and 6

Provide:

- The shared option/feedback markup and class names.
- The timer presentation contract and urgent state.
- The result screen structure and celebration hooks.
- Updated e2e selectors.
- A list of animations awaiting P6 polish.

## Risks specific to this phase

- **Logic drift during markup rewrite:** copy-pasting handlers can change state order. Mitigation: parity diff and unchanged unit tests.
- **Timer accessibility:** a per-second live region would flood a screen reader. Mitigation: keep the timer out of live announcements and use a progressbar label.
- **Disabled options and focus:** disabling the focused option can drop focus. Mitigation: keep focus on the feedback action or manage focus explicitly.
- **Selector churn:** replacing `.option` breaks tests and scripts. Mitigation: keep the class or update all consumers in the same phase.
- **Auto-advance too fast under test:** unchanged timing can be flaky. Mitigation: use the existing expectations and record the timing contract.
