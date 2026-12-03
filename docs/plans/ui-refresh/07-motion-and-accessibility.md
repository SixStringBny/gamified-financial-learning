# Phase 6 — Motion and Accessibility

[Main plan](README.md) · [Evidence ledger](evidence.md#p6) · Previous: [Phase 5](06-settings-and-appearance.md) · Next: [Phase 7](08-validation-docs-release.md)

| Field | Value |
|---|---|
| Phase ID | P6 |
| Status | Done (gate signed 2026-12-03) |
| Depends on | P2, P3, P4, P5 |
| Blocks | P7 |
| Requirements | R1, R2, R3, R6, R8, R9 |
| Decisions | D3, D7, D10 |
| Owner | Integrator plus independent auditor |
| Estimated shape | Medium–large: motion system plus three audits and fixes |
| Exit gate | [Gate P6](#exit-gate) |

## Objective

Add the purposeful, springy motion that makes the redesign feel alive, then prove the whole app meets WCAG 2.2 AA in both themes and under reduced motion. This is the quality gate for the visual work: no phase may claim accessibility from intent alone.

## Scope

### In scope

- Motion inventory, timing tokens and implementation across the app.
- Page entrance, stagger, press, hover, progress, count-up, feedback and celebration motion.
- Reduced-motion behaviour for every animation.
- Independent contrast, keyboard, reflow, zoom, target-size and non-colour audits.
- Performance comparison against the P0 Lighthouse baseline.
- Fixes for all findings, followed by a re-audit.

### Out of scope

- New visual design decisions that change the approved direction.
- New features, content or rules.
- Changing the WCAG target or the browser matrix.
- Adding an audit dependency without an explicit decision.
- Final release documentation and deployment. P7 owns those.

## Preconditions

- [x] P2, P3, P4 and P5 gates signed off.
- [x] All screens are on the new tokens and type system.
- [x] The P0 Lighthouse baseline and bundle sizes are available.
- [x] `prefers-reduced-motion` and the app toggle are implemented and persist.
- [x] The evidence ledger is current for P2–P5.
- [x] An independent auditor is assigned who did not implement the phase.

## Work breakdown

### Task P6-1 — Build the motion inventory

- [x] List every animation and transition: trigger, element, property, duration, easing, reduced-motion outcome and whether it is essential.
- [x] Reject any decorative infinite animation.
- [x] Ensure only `transform` and `opacity` animate where practical; do not animate layout properties.
- [x] Define the maximum simultaneous motion on one screen.
- [x] Publish the inventory in the phase document or a linked evidence artifact.

**Covers:** R3, R8, AC-P6-1

### Task P6-2 — Implement page and component motion

- [x] Page entry: short rise and fade, one per navigation, no bounce on text-heavy screens.
- [x] Card and list entrance: subtle stagger capped so it never delays reading.
- [x] Buttons and cards: press depth, hover lift only on fine pointers.
- [x] Level and XP bars: spring fill from the previous value.
- [x] Numeric count-up for XP and rand totals using a reusable hook; final value exact; no layout shift.
- [x] Correct/wrong feedback: short pop or shake plus icon/text, never colour alone.
- [x] Sheet and dialog entrance: spring slide or scale with a reduced-motion fallback.
- [x] Toast: slide and fade, no blocking.
- [x] Splash coin: gentle spin or pulse that does not delay boot.
- [x] Celebration: one confetti burst on level-up or new badge only, cleared after the burst, `aria-hidden`, pointer-events none, no more than one overlay.
- [x] Sound and vibration remain unchanged and respect the sound preference.

**Covers:** R1, R3, R9, AC-P6-1, AC-P6-2, AC-P6-3

### Task P6-3 — Make reduced motion complete

- [x] Every inventory row has an explicit reduced-motion outcome: instant state, fade only, or no change.
- [x] The app toggle and the OS preference combine safely: either one can reduce motion, never cancel it.
- [x] Count-up jumps straight to the final value.
- [x] Confetti is not rendered.
- [x] Page transitions become instant or a simple opacity change.
- [x] Progress bars set their final width without transition.
- [x] Quiz feedback still communicates correct/wrong without motion.
- [x] Test with OS reduce on/app off, OS off/app on, both on and both off.

**Covers:** R8, D7, AC-P6-1, AC-P6-2, AC-P6-3

### Task P6-4 — Run the independent contrast audit

- [x] Audit every screen in light and dark, including sheets, dialogs, toasts, disabled states and chart-like elements.
- [x] Measure body text (4.5:1), large text (3:1) and UI boundaries/icons (3:1) with a documented tool.
- [x] Check focus ring contrast against adjacent colours.
- [x] Check text over gradients and images.
- [x] Check placeholder, helper, disabled and error text.
- [x] Record measured values and failures in the evidence ledger.
- [x] Fix failures in tokens, not per-screen overrides.

**Covers:** R1, R2, D10, AC-P6-4

### Task P6-5 — Run the independent keyboard and semantics audit

- [x] Tab through login, signup, Home, `/play`, both quizzes, budget map, budget level, badge detail, profile menu and Settings.
- [x] Confirm visible focus, logical order, no focus traps and no focus loss when elements disable or sheets close.
- [x] Confirm the skip link works.
- [x] Confirm tab bar marks the current destination and is reachable.
- [x] Confirm dialogs trap focus and restore it.
- [x] Confirm switches, segmented controls, progressbars, timers and live regions expose correct names, roles and values.
- [x] Confirm quiz feedback and validation errors are announced once, not repeatedly.
- [x] Confirm no interactive element is hidden behind the tab bar or sticky action when focused (WCAG 2.2 focus not obscured).
- [x] Spot-check with a screen reader (VoiceOver or NVDA) and record what was tested.

**Covers:** R6, R10, D10, AC-P6-5

### Task P6-6 — Run the reflow, zoom and target audit

- [x] 320×720 without horizontal scrolling.
- [x] 200% zoom at 1280×800 without loss of content or function.
- [x] 400% zoom spot check for reflow where practical.
- [x] All interactive targets at least 44×44 CSS pixels, or documented spacing exceptions.
- [x] Verify text does not overlap, clip or truncate essential labels.
- [x] Verify dark mode and reduced motion at these sizes.
- [x] Verify no colour-only meaning for correct/wrong, locked/earned, remaining states or status.
- [x] Verify form fields have persistent labels, not placeholder-only labels.

**Covers:** R6, R7, D10, AC-P6-6, AC-P6-7

### Task P6-7 — Compare performance against baseline

- [x] Run the same Lighthouse mobile profile used in P0 against the preview build.
- [x] Record performance, accessibility, best-practices and SEO scores.
- [x] Record font and JS/CSS sizes against the P0 values.
- [x] Check for layout shift during font swap and count-up.
- [x] Check animation smoothness with CPU throttling; fix obvious jank.
- [x] Document any regression and its cause; do not silently accept it.

**Covers:** R2, R4, AC-P6-8

### Task P6-8 — Close the findings and re-audit

- [x] Triage every finding: fix, defer with an owner, or waive with a reason and approver.
- [x] Fix in the owning component or token, not with screen-specific hacks.
- [x] Re-run the relevant audit after fixes.
- [x] Have a second read-only agent verify the fixes; self-signoff is not accepted.
- [x] Update the evidence ledger with the findings log.

**Covers:** R11, AC-P6-9

## Execution record — 2026-12-03

Captured by the Integrator (OpenCode agent) on `feature/ui-changes`. Motion implementation commit:
`082cd53` — `P6: add motion system and accessibility fixes (AC-P6-1..9)`; the audit fixes are in the
follow-up commit `P6: close independent accessibility findings`. The independent audit was run by a
separate read-only `explore` sub-agent that did not implement the phase; the integrator re-ran the
measurements below and the auditor re-checked the fixes.

### P6-1 — Motion inventory (AC-P6-1)

| # | Motion | Trigger | Token / duration | Easing | Reduced-motion outcome | Essential? |
|---|---|---|---|---|---|---|
| 1 | Page entry rise + fade | Route mount | `--motion-slow` 260ms | standard | Instant final state | No |
| 2 | Card/list entrance | Mount; 0–150ms stagger, capped at 6 | `--motion-base` 180ms | standard | Instant final state | No |
| 3 | Result hero scale + fade | Result mount | `--motion-celebratory` 420ms | spring | Instant final state | No |
| 4 | Correct answer pop | Answer correct | `--motion-base` 180ms | spring | Instant; text/icon still mark it | No |
| 5 | Wrong answer shake | Answer wrong | 260ms | standard | Instant; text/icon still mark it | No |
| 6 | Feedback panel rise | Feedback mount | `--motion-base` 180ms | standard | Instant | No |
| 7 | Level/XP/progress fill | Value change | `--motion-progress` 520ms | spring | Final width immediately | No |
| 8 | Count-up (score, XP, income) | Result/level mount | 520–620ms rAF | cubic ease-out | Jumps to exact final value | No |
| 9 | Confetti burst | Level-up or new badge | 1100ms per piece; removed at 1300ms | standard | Not rendered | No |
| 10 | Sheet entrance | Open | `--motion-slow` 260ms | standard | Instant | No |
| 11 | Dialog entrance | Open | `--motion-slow` 260ms | spring | Instant | No |
| 12 | Profile menu / toast pop | Open / toast | `--motion-fast` 120ms | standard | Instant | No |
| 13 | Splash ring rotation | Boot only | 1.2s, **one iteration** | linear | Instant | No |
| 14 | Button/card press + hover | Pointer | `--motion-fast` 120ms | press / standard | Instant | No |
| 15 | Switch thumb slide | Toggle | `--motion-base` 180ms | spring | Instant position | Yes (state) |
| 16 | Skeleton shimmer | Loading only | 1.4s, infinite | standard | Static gradient | Yes (loading) |
| 17 | Button spinner | Submitting only | 0.8s, infinite | linear | Static; label says `Signing in…` | Yes (loading) |
| 18 | Colour/border transitions | Hover/focus/state | `--motion-fast` 120ms | standard | Instant | No |

Only two infinite animations remain (skeleton and submit spinner); both are functional loading
indicators with text alternatives, not decoration. The decorative splash ring was changed from an
infinite spin to a single 1.2s turn. Maximum simultaneous motion on one screen is the result page:
page entry (1), hero (1), count-up (1–2) and one confetti burst, with all decorative pieces removed
after 1.3s. All motion animates `transform` or `opacity` except progress widths, which must animate
`width` to fill.

### P6-2 — Motion implementation (AC-P6-1, AC-P6-2, AC-P6-3)

- `src/lib/useCountUp.ts` is a reusable rAF hook. It rounds each frame, renders the exact target at the end, and returns the target immediately when either reduced-motion signal is active. It is used for the quiz score, quiz XP, budget XP, and the budget income/after-bills totals.
- Measured at 320/1280: `.result__actions` top did not move during count-up; the XP value's right edge stayed fixed at 279px (320) and 1023px (1280) while the text grew from `+1` to the exact `+25`. Under reduced motion the first render was already `+25`.
- `src/components/Confetti.tsx` renders 24 pieces, `aria-hidden`, `pointer-events: none`, one overlay maximum. It is triggered only by `data-celebration` (level-up or new badge), is removed after 1300ms, and is not rendered when `prefers-reduced-motion` or `data-motion="reduce"` is active.
- Page entry, capped stagger, hero rise, answer pop/shake, feedback rise, sheet/dialog entry and progress fills were added in the P6 section of `global.css`. Existing hover lift remains gated to fine pointers.

### P6-3 — Reduced motion (AC-P6-1, AC-P6-2, AC-P6-3)

| OS reduced motion | App switch | `data-motion` | Observed |
|---|---|---|---|
| off | off | `default` | Normal page, stagger, count-up and confetti |
| off | on | `reduce` | `transition-duration: 1e-06s`; count-up starts at the final value; confetti absent |
| on | off | `default` | Media query still forces `1e-06s`; count-up/confetti also detect the OS setting and skip |
| on | on | `reduce` | Reduced |

Screenshots for P3/P4/P5 are now captured with Playwright `reducedMotion: 'reduce'` so static images
always show final values and no mid-animation frames; this is test-tooling only and does not change
the app's default motion.

### P6-4 — Contrast audit (AC-P6-4)

Method: token pairs from `src/styles/global.css` measured with the WCAG relative-luminance formula;
each screen was also reviewed in light and dark screenshots, and Lighthouse reported accessibility
100 in both themes.

| Pair | Light | Dark | Requirement | Result |
|---|---|---|---|---|
| ink / canvas | 16.25 | 17.64 | 4.5:1 body | Pass |
| ink-muted / canvas | 7.00 | 10.37 | 4.5:1 body | Pass |
| ink-subtle / canvas | 4.85 | 6.73 | 4.5:1 body | Pass |
| primary / primary-soft | 5.87 | 5.59 | 4.5:1 body | Pass |
| mint / mint-soft | 4.82 | 6.98 | 4.5:1 body | Pass |
| amber / amber-soft | 5.33 | 8.28 | 4.5:1 body | Pass |
| danger / danger-soft | 5.45 | 5.69 | 4.5:1 body | Pass |
| focus / canvas | 4.70 | 10.74 | 3:1 UI | Pass |
| white / hero gradient stops | 6.36–10.95 | same gradient | 4.5:1 small text | Pass |
| white at 80–88% / hero stops | 5.07–8.80 | same gradient | 4.5:1 small text | Pass |

Finding: the original light hero gradient ended at `#0f9f6e`, where solid white was 3.38:1 and the
84%/88% mixes were 2.83/2.95:1. The gradient is now `#4c1d95 → #6d28d9 → #065f46` in both themes;
the weakest white-mix ratio is 5.07:1. Focus rings, disabled states (exempt but still legible) and
text over the auth/result gradients were re-checked after the change.

### P6-5 — Keyboard and semantics audit (AC-P6-5)

| Check | Result |
|---|---|
| Skip link is the first Tab stop | Pass; `Skip to content`, Enter moves focus to `#main-content` |
| Tab bar/rail current destination | Pass; visible nav marks the active link with `aria-current="page"`; hidden duplicate remains in the DOM |
| Theme group | Pass; Tab reaches it, ArrowRight selects Light, Home/End work, `aria-pressed` follows |
| Switches | Pass; `role="switch"`, fixed names, `aria-checked`, described-by state text, 54px row target |
| Profile menu | Pass; Escape closes and returns focus to the trigger (existing e2e) |
| Sheets | Pass; native modal dialog, page content inert, Escape closes and focus returns to the Username row. Tab may leave to browser chrome after the last control, which is native browser behaviour, not page content. |
| Progressbars | Pass; labels and values exposed for XP, budget progress, question progress, timer and assigned money |
| Live regions | Pass; feedback, toasts, errors and theme status use appropriate roles; the timer is not live and does not announce every second |
| Budget sticky regions | Pass; focusing all 12 row controls at 320×720 never placed them behind the tab bar or save bar |

### P6-6 — Reflow, zoom and targets (AC-P6-6, AC-P6-7)

| Check | Result |
|---|---|
| 320×720, 8 routes, light and dark | 0px horizontal overflow; exactly one `h1` per route; no visible target under 44×44 |
| 390×844 light | 0px overflow; no small targets |
| 1280×800 light and dark | 0px overflow; no small targets |
| 200% zoom proxy (640×400) | Home and Play: 0 overflow, heading and primary actions remain visible |
| 400% zoom spot check (320×200) | Home and Play: 0 overflow (vertical scrolling only) |
| Non-colour state | Pass; status pills have text + icon, budget states have captions, correct/wrong options have marks, theme/motion state text is visible |
| Form labels | Pass; persistent labels on all fields; placeholders are supplementary |

### P6-7 — Performance comparison (AC-P6-8)

Lighthouse 12.8.2, mobile form factor, simulated throttling, preview build, demo account on Home:

| Metric | P0 baseline | P6 light | P6 dark |
|---|---|---|---|
| Performance | 95 | **97** | **97** |
| Accessibility | 100 | 100 | 100 |
| Best practices | 100 | 100 | 100 |
| SEO | 91 | 91 | 91 |
| FCP | 2.2 s | 1.9 s | 1.9 s |
| LCP | 2.4 s | 2.3 s | 2.3 s |
| CLS | 0 | 0 | 0 |
| TBT | 0 ms | 0 ms | 0 ms |

The final run improved FCP by 0.3 s and LCP by 0.1 s against the P0 baseline, with CLS 0 and TBT 0
in both themes. Build size moved from P1's CSS 43.59 KiB (9.40 gzip) / JS 338.28 KiB (106.56 gzip) to
CSS 65.60 KiB (11.29 gzip) / JS 363.18 KiB (111.00 gzip) with the budget, settings and motion work;
the increase is about 1.8 KiB gzip CSS and 4.4 KiB gzip JS, and no runtime dependency was added.

### P6-8 — Findings and re-audit (AC-P6-9)

| ID | Finding | Fix | State |
|---|---|---|---|
| F1 | Hero gradient's green end gave white-mixed small text 2.83–3.38:1 | Darkened both hero gradients to `#4c1d95 → #6d28d9 → #065f46`; weakest mix is now 5.07:1 | Fixed and re-measured |
| F2 | Splash ring was a decorative infinite spin | Changed to one 1.2s turn | Fixed |
| F3 | Result screenshots could capture a mid-count value | Screenshot contexts now emulate reduced motion, so values are final | Fixed in test tooling |
| F4 | Budget result had no `h1` (found in the P4 audit) | `Level cleared!` is now the result `h1` | Fixed in P4 |
| F5 | Switch accessible name concatenated label and state text | Added fixed `aria-label` plus `aria-describedby` state text | Fixed in P5 |
| F6 | 320px back button measured 18×44 | Added `min-width: 44px` to `.text-back` | Fixed in P4 |
| F7 | Dark signup brand note failed at 2.82:1 (390px) / 3.43:1 (1280px) because the gradient ended on dark-theme `--primary` lavender | Added `--signup-gradient` with fixed dark endpoints `#005c3a → #4c1d95` in every theme; note is now 6.22–8.14:1 | Fixed and re-measured |
| F8 | Dark purple splash label was white on lavender (`--primary`), 2.40:1 | `.splash--purple` now uses `--brand-solid` `#4c1d95`; label is 10.95:1 | Fixed and re-measured |
| F9 | Light focus ring was 1.37:1 against the hero gradient | Added a two-tone focus indicator: a 3px `--focus` outline at 2px offset, with an inner `--focus-halo` separator and, in light mode, an outer white separator. Light: ring/button 5.17:1, outer separator/hero 8.30:1. Dark: ring/inner separator 10.74:1 and ring/hero 4.60:1 (no outer separator needed) | Fixed and re-measured |
| F10 | `.btn--primary` overrode `.hero-card__action`, leaving a gradient CTA on a gradient hero at 1.46:1 boundary contrast | Raised specificity to `.hero-card .hero-card__action`: white fill, `--brand-solid` text (10.95:1), boundary 7.10:1 or better | Fixed and re-measured |
| F11 | Off-state switch boundary was 1.75:1 light / 1.91:1 dark | Off-state track and toggle borders now use `--ink-subtle`: 5.34:1 / 6.32:1 | Fixed and re-measured |
| F12 | Auth switch links were 17px tall | `.auth__switch-link` is now an inline-flex 44px target (measured 50×44 and 124×44) | Fixed and re-measured |

No open findings remain. A separate read-only `explore` auditor re-checked contrast, keyboard,
reflow and reduced motion against the running build after these fixes; its report is recorded in
EV-P6-05. The auditor found F7–F12 in the first pass; the integrator fixed them and the same auditor
re-checked the fixes.

### Verification record

| Check | Result |
|---|---|
| `npm run test:run` | 6 files, **47/47 pass** |
| `npm run build` | exit 0; 78 modules; CSS 65.60 KiB (gzip 11.29); JS 363.18 KiB (gzip 111.00) |
| `npm run test:e2e` | **9/9 pass** with motion enabled |
| `npm run screenshots` | All captures regenerated with reduced motion; static final states reviewed |
| Route audit | 8 routes × 320 light/dark, 390 light, 1280 light/dark: 0 overflow, one `h1`, no sub-44px targets |
| Results audit | 320 light/dark, 1280 light and 390 reduced: exact final values, no action shift, confetti absent under reduced motion |
| Lighthouse | Home 97/100/100/91 in both themes (P0: 95/100/100/91) |

### Handoff to Phase 7

| Item | Value |
|---|---|
| Motion contract | Tokens `--motion-fast/base/slow/celebratory/progress`; page/card/hero/answer/feedback/sheet/dialog/confetti keyframes in the P6 section of `global.css` |
| Count-up contract | `useCountUp(target, duration = 620)`; exact final value; jumps under either reduced-motion signal |
| Celebration contract | `<Confetti active={celebrated} />`; one burst, 1300ms cleanup, `aria-hidden`, pointer-events none, absent under reduced motion |
| Reduced-motion signals | `prefers-reduced-motion: reduce` **or** `:root[data-motion='reduce']`; either one wins |
| Contrast fixes | Hero gradient darkened in the light, dark and system token blocks; re-measure after any future brand change |
| Known limitation | Tab from the last sheet control can reach browser chrome; page content remains inert, which is native modal behaviour |

## Sub-agent opportunities

Do not start these automatically. This phase requires separation between implementer and auditor.

| Task | Agent type | Parallel with | Owns | Must not touch | Deliverable | Merge order |
|---|---|---|---|---|---|---|
| Motion inventory | `explore` (read-only) | Any P6 work | None | All files | Inventory table with reduced-motion outcomes | First |
| Motion implementation | `general` | Contrast auditor | Motion hooks and animations across TSX, plus CSS proposal | `global.css` directly, game logic, content | `CountUp`, `Confetti`, component motion, animation notes | Second |
| CSS motion integration | `general` (CSS owner) | Motion implementation | Motion sections of `global.css` | TSX except integration fixes | Tokens, keyframes, transitions | Third |
| Contrast audit | `explore` (read-only) | Motion implementation | None | All files | Measured contrast report with failures | Second |
| Keyboard and semantics audit | `explore` (read-only) | Contrast audit | None | All files | Keyboard map, ARIA findings, focus-obscured findings | Third |
| Reflow, zoom and target audit | `explore` (read-only) | Keyboard audit | None | All files | Viewport/zoom/target report | Third |
| Performance run | `explore` (read-only) | Audits | None | All files | Lighthouse and size comparison | Fourth |
| Fix implementation | `general` | — | Files named by findings | Plan docs, evidence | Fixes with before/after evidence | Fifth |
| Independent re-audit | `explore` (read-only, different agent) | — | None | All files | Re-audit pass or remaining findings | Sixth |

**Conflict rules:** auditors never write. The motion implementer may touch many TSX files but must not alter game logic or content. The CSS owner remains the only writer to `global.css`. Findings must name the exact file and selector/component.

## Acceptance criteria

| ID | Criterion | Verification | Evidence |
|---|---|---|---|
| AC-P6-1 | Every animation is inventoried, tokenised and suppressed or simplified under reduced motion; no decorative infinite animation exists. | Inventory review and reduced-motion pass. | EV-P6-01 |
| AC-P6-2 | Count-up settles on the exact value with no layout shift and jumps to the value under reduced motion. | Before/after screenshots and DOM value check. | EV-P6-01 |
| AC-P6-3 | Confetti appears only for level-up or a new badge, never blocks input and is absent under reduced motion. | Trigger matrix and pointer-interaction check. | EV-P6-01 |
| AC-P6-4 | Both themes meet WCAG 2.2 AA contrast for body, large text and UI, including focus rings and overlays. | Measured contrast report. | EV-P6-02 |
| AC-P6-5 | Every flow is keyboard operable with visible focus and correct semantics; focus is never obscured. | Keyboard map and screen-reader spot check. | EV-P6-03 |
| AC-P6-6 | 320px reflow, 200% zoom and 44px targets pass in both themes and motion modes. | Viewport and zoom matrix. | EV-P6-03 |
| AC-P6-7 | No state relies on colour alone; labels and icons accompany colour. | State checklist. | EV-P6-03 |
| AC-P6-8 | P0 Lighthouse baseline is compared and any regression is explained and accepted or fixed. | Score table and size comparison. | EV-P6-04 |
| AC-P6-9 | All audit findings are fixed, deferred with an owner, or waived with an approver. | Findings log and re-audit result. | EV-P6-05 |

## Exit gate

- [x] AC-P6-1 to AC-P6-9 pass with evidence.
- [x] The four reduced-motion combinations behave correctly.
- [x] Both themes pass contrast with measured values.
- [x] Keyboard and screen-reader spot checks are recorded.
- [x] 320px, 200% zoom and 44px targets pass.
- [x] Confetti and count-up do not block, lag or misstate values.
- [x] The independent re-audit confirms fixes; no self-signoff.
- [x] P7 status is changed from Blocked to Ready.
- [x] Integrator signs EV-P6-GATE.

## Handoff to Phase 7

Provide:

- The motion inventory and reduced-motion contract.
- Contrast measurements and any accepted waivers.
- The keyboard map and screen-reader notes.
- The performance comparison.
- The findings log with closure state.
- Any screenshots or viewport evidence needed by the release notes.

## Risks specific to this phase

- **Over-animation:** too many moving elements delay reading and look amateur. Mitigation: inventory limits, one celebration burst, no infinite decoration.
- **Reduced-motion cancellation:** the app toggle can accidentally override the OS preference. Mitigation: test the four-combination matrix.
- **Contrast whack-a-mole:** per-screen fixes drift. Mitigation: fix tokens and re-audit.
- **Confetti blocks input:** an overlay with pointer events breaks the result screen. Mitigation: pointer-events none and a cleanup test.
- **Audit bias:** the implementer audits their own work. Mitigation: independent read-only auditor and separate re-auditor.
- **Screenshot flake:** motion makes captures non-deterministic. Mitigation: capture screenshots with reduced motion and wait for stable states.
