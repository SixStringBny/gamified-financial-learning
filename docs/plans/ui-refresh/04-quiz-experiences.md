# Phase 3 — Quiz Experiences

[Main plan](README.md) · [Evidence ledger](evidence.md#p3) · Previous: [Phase 2](03-shell-auth-home-play.md) · Next: [Phase 4](05-budget-experience.md)

| Field | Value |
|---|---|
| Phase ID | P3 |
| Status | Done (gate signed 2026-12-03) |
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

- [x] P1 and P2 gates signed off.
- [x] Game cards link to both quiz routes.
- [x] The shell content padding and tab-bar measurements are documented.
- [x] The P0 inventory records the current quiz DOM, classes and timings.
- [x] Copy for buttons such as Next, See results and Play again is approved in P2 or here.

## Work breakdown

### Task P3-1 — Extract shared quiz primitives

Create small presentational components. Keep all state and rule logic in the pages.

- [x] `src/components/quiz/GameTopline.tsx`: back/exit affordance, progress label and rules/info button.
- [x] `src/components/quiz/ProgressSegments.tsx`: ten segments (or total-driven) with an accessible progressbar label; visually distinct current/completed/remaining states; no colour-only meaning.
- [x] `src/components/quiz/QuestionCard.tsx`: category/colour accent, question text at body-large, optional timer slot.
- [x] `src/components/quiz/OptionButton.tsx`: A/B/C keycap, option text, default/selected/correct/wrong/disabled states, icon or text mark for correct and wrong.
- [x] `src/components/quiz/FeedbackPanel.tsx`: title, explanation, next action and an announcement region.
- [x] Confirm the primitives accept data and callbacks only; no imports from `src/lib/progress.ts`.
- [x] Keep the existing `.option` class or document a deliberate replacement for test and script selectors.

**Covers:** R1, R2, AC-P3-1

### Task P3-2 — Rebuild General Knowledge

- [x] Rewrite `GeneralKnowledgePage.tsx` markup to use the shared primitives; preserve all handlers and state transitions.
- [x] Top line: exit to `/play`, "Question x of 10", rules button.
- [x] Question card: readable prompt, category chip and segmented progress.
- [x] Options: full-width, keycaps, 16px minimum text, 44px targets, disabled after answering.
- [x] Correct/incorrect feedback: title, explanation, next/see-results action; focus moves to the feedback or it is announced.
- [x] Skip remains available before answering and keeps its current behaviour.
- [x] Verify the score and XP path are identical to the previous implementation.

**Covers:** R1, R2, R5, AC-P3-2, AC-P3-4

### Task P3-3 — Rebuild Quick Time Choice

- [x] Rewrite `QuickTimeChoicePage.tsx` markup using the same primitives; preserve the 15-second timer, bonus maths, 700ms feedback and auto-advance.
- [x] Present the timer as a number plus a progress indicator; keep the existing 5-second urgent threshold.
- [x] Urgent state must not rely on colour alone: add a label or icon change and keep the number visible.
- [x] Timeout shows a clear "Time's up" status and still auto-advances.
- [x] Ensure the timer does not steal focus or announce every second.
- [x] Verify a complete round and the speed bonus summary.

**Covers:** R1, R2, R5, R6, AC-P3-2, AC-P3-3

### Task P3-4 — Restyle results and intro

- [x] Rewrite `QuizResult.tsx` with the score, XP breakdown, best score, streak/level-up and badge outcomes.
- [x] Keep the existing result copy and summary data; only presentation changes.
- [x] Primary action: play again; secondary: back to Home or Play.
- [x] Rewrite `GameIntro.tsx` as a readable dialog with rules list, icon, note and a single start action.
- [x] Restyle `GameTransition.tsx` without changing its timing contract.
- [x] Leave a documented hook for the P6 level-up celebration; do not add confetti here unless the shared implementation already exists.

**Covers:** R1, R2, R5, R9, AC-P3-5

### Task P3-5 — Verify behaviour parity

- [x] Diff the scoring, sampling and timing logic against `main`; explain every intentional change.
- [x] Run the existing unit tests unchanged.
- [x] Confirm the question bank, explanations and counts are untouched.
- [x] Confirm XP, best score and streak persistence via `localStorage` in the e2e flow.
- [x] Record any behavioural difference as a failure unless separately approved.

**Covers:** R5, AC-P3-6

### Task P3-6 — Update scripts, docs and evidence

- [x] Update `e2e/app.spec.ts` selectors for the new quiz markup while keeping the two game flows.
- [x] Update `scripts/screenshots.mjs` for quiz screens and any new navigation step.
- [x] Add a `CHANGELOG.md` Unreleased entry for the visible quiz redesign.
- [x] Capture screenshots at 390 and 1280 in light and dark for question, answer, timeout and result states.
- [x] Record the P3 evidence rows and update statuses.

**Covers:** R7, R11, AC-P3-7, AC-P3-8

## Execution record — 2026-12-03

Captured by the Integrator (OpenCode agent) on `feature/ui-changes`. Implementation commit:
`ff5c562` — `P3: rebuild quiz experiences with shared primitives`. Work was done on the integrator
working tree, not by sub-agents.

### P3-1 — Shared primitives (AC-P3-1)

New presentational components in `src/components/quiz/`:

| Component | Contract |
|---|---|
| `GameTopline` | `current`, `total`, `onExit`, `onShowRules`; back to `/play`, progress text and 44px info button |
| `ProgressSegments` | `current`, `total`; ten segments with complete/current/remaining shape differences and a `progressbar` label |
| `QuestionCard` | `label`, `tone`, optional `timer` slot; question text at body-large, accent plus label |
| `OptionButton` | `index`, `label`, `state`, `selected`, `disabled`, `onClick`; A/B/C keycap, correct/wrong icon plus text |
| `FeedbackPanel` | `title`, `tone`, optional explanation/action/ref; polite live region and focus target |

None imports from `src/lib/progress.ts` or owns rule state. `.option` and `.is-correct` / `.is-wrong`
were kept so existing selectors and scripts continue to work.

### P3-2 — General Knowledge (AC-P3-2, AC-P3-4)

Markup now uses the shared top line, segmented progress, question card, option buttons and feedback
panel. Handlers, state variables, sampling, score refs and `recordQuiz('generalKnowledge', …)` are
unchanged. The feedback panel receives focus after answering so the explanation is announced and the
next action is a single Tab away. Skip remains available before answering and still counts as
incorrect. The page has one visually hidden h1.

### P3-3 — Quick Time Choice (AC-P3-2, AC-P3-3)

Same primitives with a blue tone. The timer is a labelled number plus a progressbar; it is not a live
region, so seconds are not announced. At ≤5 seconds the label changes to `Hurry!` with a clock icon and
red text, so urgency is not colour-only. Timeout shows a `Time's up` status and advances on the
unchanged 700ms timer. On timeout no option is marked correct, because the question was not answered.

### P3-4 — Results, intro and transition (AC-P3-5)

- `QuizResult` now uses a gradient score hero, best-score/speed pills, an XP card with breakdown, streak and level-up notices, badge outcomes and primary/secondary actions. Existing result copy and summary data are unchanged.
- `GameIntro` uses a token-styled dialog, h2 title, readable rules list and a single primary `Got it` action; Escape still dismisses.
- `GameTransition` keeps the 800ms Splash contract from P1.
- P6 hooks are explicit: `data-celebration="on"` on the result and `data-celebration-hook="level-up"` on the level-up notice. No confetti or count-up was added.

### P3-5 — Behaviour parity (AC-P3-6)

| Contract | Before | After |
|---|---|---|
| Quick Time Choice countdown | 15 s | 15 s (`SECONDS = 15`) |
| Urgent threshold | `timeLeft <= 5` | `URGENT_SECONDS = 5` |
| Feedback auto-advance | 700 ms | 700 ms (`FEEDBACK_MS = 700`) |
| Speed bonus | `min(5, floor(timeLeft / 3))` | unchanged |
| `recordQuiz` payloads | correct/total/timeBonus | unchanged |
| Question bank / explanations | frozen | unchanged |

`git diff main...HEAD -- src/data/content.ts src/lib/progress.ts` is empty. All handler names and state
transitions are preserved; the only additions are presentation state (urgent flag), focus handling and
markup.

### P3-6 — Scripts and docs (AC-P3-7, AC-P3-8)

- `e2e/app.spec.ts` still completes both games and reads XP from `localStorage`; the existing `.option`, `Next question`, `See results`, `Play again` and `Question x of 10` selectors still work.
- `scripts/quiz-screenshots.mjs` captures question, answer, result, urgent and timeout states at 390 and 1280 in both themes, plus 320 light/dark question states and a reduced-motion state; `scripts/screenshots.mjs` calls it.
- `CHANGELOG.md` has the visible quiz redesign entry.
- No user/admin guide update is needed in P3 because navigation and settings did not change; the full documentation pass remains P7.

### Verification record

| Check | Result |
|---|---|
| `npm run test:run` | 6 files, **46/46 pass** (unit suite unchanged) |
| `npm run build` | exit 0; 76 modules; CSS 54.41 KiB (gzip 10.31 KiB); JS 348.29 KiB (gzip 109.44 KiB) |
| `npm run test:e2e` | **7/7 pass** in 25.3 s, including both quiz completions and XP persistence |
| `npm run screenshots` | 31 shell/auth/home captures + **23 quiz captures** (question, answer, result, urgent, timeout; 390/1280 light/dark; 320 light/dark; reduced motion) |
| 320px audit | General Knowledge light/dark: 0 horizontal overflow; layout keeps keycaps, progress and timer |
| Parity | Constants and `recordQuiz` payloads identical; content and progression files unchanged |
| Mode audit | All quiz captures show readable question/option text in both themes; dark result and feedback use token surfaces |

### Handoff to Phase 4 and 6

| Item | Value |
|---|---|
| Option/feedback markup | `.option` + `.option__keycap/__text/__mark`, state classes `is-correct/is-wrong/is-selected`; `.feedback` + `--correct/--wrong/--timeout`, `__title/__copy` |
| Timer contract | `SECONDS = 15`, `URGENT_SECONDS = 5`, `FEEDBACK_MS = 700`; number plus `progressbar`, no live region; urgent adds `Hurry!` + clock icon |
| Result structure | `.result__hero` (h1, score, stats), `.result__card` (XP breakdown), `.result__notices`, `.result__badges`, `.result__actions`; `data-celebration` / `data-celebration-hook` for P6 |
| E2E selectors | `.option`, `Question x of 10`, `Next question`, `See results`, `Play again`, `Back to home`, `General Knowledge complete`, `Quick Time Choice complete` |
| Animations awaiting P6 | Result celebration level-up/badge burst, count-up for score/XP, page transitions; current motion is tokenised CSS only |
| CSS ownership | P4 owns budget sections only; do not edit quiz, Home, auth or shell sections |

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

- [x] AC-P3-1 to AC-P3-8 pass with evidence.
- [x] Both games can be completed from `/play`, and XP/streak/best score update as before.
- [x] No diff in `src/data/content.ts` or `src/lib/progress.ts`.
- [x] The 15-second timer, 5-second urgent threshold, speed bonus and 700ms advance are unchanged.
- [x] Quiz screens are readable at 320px and in dark mode.
- [x] Changelog entry added; e2e and screenshots pass.
- [x] Integrator signs EV-P3-GATE.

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
