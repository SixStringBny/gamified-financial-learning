# Phase 6 — Motion and Accessibility

[Main plan](README.md) · [Evidence ledger](evidence.md#p6) · Previous: [Phase 5](06-settings-and-appearance.md) · Next: [Phase 7](08-validation-docs-release.md)

| Field | Value |
|---|---|
| Phase ID | P6 |
| Status | Blocked by P4, P5 (P2 and P3 complete) |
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

- [ ] P2, P3, P4 and P5 gates signed off.
- [ ] All screens are on the new tokens and type system.
- [ ] The P0 Lighthouse baseline and bundle sizes are available.
- [ ] `prefers-reduced-motion` and the app toggle are implemented and persist.
- [ ] The evidence ledger is current for P2–P5.
- [ ] An independent auditor is assigned who did not implement the phase.

## Work breakdown

### Task P6-1 — Build the motion inventory

- [ ] List every animation and transition: trigger, element, property, duration, easing, reduced-motion outcome and whether it is essential.
- [ ] Reject any decorative infinite animation.
- [ ] Ensure only `transform` and `opacity` animate where practical; do not animate layout properties.
- [ ] Define the maximum simultaneous motion on one screen.
- [ ] Publish the inventory in the phase document or a linked evidence artifact.

**Covers:** R3, R8, AC-P6-1

### Task P6-2 — Implement page and component motion

- [ ] Page entry: short rise and fade, one per navigation, no bounce on text-heavy screens.
- [ ] Card and list entrance: subtle stagger capped so it never delays reading.
- [ ] Buttons and cards: press depth, hover lift only on fine pointers.
- [ ] Level and XP bars: spring fill from the previous value.
- [ ] Numeric count-up for XP and rand totals using a reusable hook; final value exact; no layout shift.
- [ ] Correct/wrong feedback: short pop or shake plus icon/text, never colour alone.
- [ ] Sheet and dialog entrance: spring slide or scale with a reduced-motion fallback.
- [ ] Toast: slide and fade, no blocking.
- [ ] Splash coin: gentle spin or pulse that does not delay boot.
- [ ] Celebration: one confetti burst on level-up or new badge only, cleared after the burst, `aria-hidden`, pointer-events none, no more than one overlay.
- [ ] Sound and vibration remain unchanged and respect the sound preference.

**Covers:** R1, R3, R9, AC-P6-1, AC-P6-2, AC-P6-3

### Task P6-3 — Make reduced motion complete

- [ ] Every inventory row has an explicit reduced-motion outcome: instant state, fade only, or no change.
- [ ] The app toggle and the OS preference combine safely: either one can reduce motion, never cancel it.
- [ ] Count-up jumps straight to the final value.
- [ ] Confetti is not rendered.
- [ ] Page transitions become instant or a simple opacity change.
- [ ] Progress bars set their final width without transition.
- [ ] Quiz feedback still communicates correct/wrong without motion.
- [ ] Test with OS reduce on/app off, OS off/app on, both on and both off.

**Covers:** R8, D7, AC-P6-1, AC-P6-2, AC-P6-3

### Task P6-4 — Run the independent contrast audit

- [ ] Audit every screen in light and dark, including sheets, dialogs, toasts, disabled states and chart-like elements.
- [ ] Measure body text (4.5:1), large text (3:1) and UI boundaries/icons (3:1) with a documented tool.
- [ ] Check focus ring contrast against adjacent colours.
- [ ] Check text over gradients and images.
- [ ] Check placeholder, helper, disabled and error text.
- [ ] Record measured values and failures in the evidence ledger.
- [ ] Fix failures in tokens, not per-screen overrides.

**Covers:** R1, R2, D10, AC-P6-4

### Task P6-5 — Run the independent keyboard and semantics audit

- [ ] Tab through login, signup, Home, `/play`, both quizzes, budget map, budget level, badge detail, profile menu and Settings.
- [ ] Confirm visible focus, logical order, no focus traps and no focus loss when elements disable or sheets close.
- [ ] Confirm the skip link works.
- [ ] Confirm tab bar marks the current destination and is reachable.
- [ ] Confirm dialogs trap focus and restore it.
- [ ] Confirm switches, segmented controls, progressbars, timers and live regions expose correct names, roles and values.
- [ ] Confirm quiz feedback and validation errors are announced once, not repeatedly.
- [ ] Confirm no interactive element is hidden behind the tab bar or sticky action when focused (WCAG 2.2 focus not obscured).
- [ ] Spot-check with a screen reader (VoiceOver or NVDA) and record what was tested.

**Covers:** R6, R10, D10, AC-P6-5

### Task P6-6 — Run the reflow, zoom and target audit

- [ ] 320×720 without horizontal scrolling.
- [ ] 200% zoom at 1280×800 without loss of content or function.
- [ ] 400% zoom spot check for reflow where practical.
- [ ] All interactive targets at least 44×44 CSS pixels, or documented spacing exceptions.
- [ ] Verify text does not overlap, clip or truncate essential labels.
- [ ] Verify dark mode and reduced motion at these sizes.
- [ ] Verify no colour-only meaning for correct/wrong, locked/earned, remaining states or status.
- [ ] Verify form fields have persistent labels, not placeholder-only labels.

**Covers:** R6, R7, D10, AC-P6-6, AC-P6-7

### Task P6-7 — Compare performance against baseline

- [ ] Run the same Lighthouse mobile profile used in P0 against the preview build.
- [ ] Record performance, accessibility, best-practices and SEO scores.
- [ ] Record font and JS/CSS sizes against the P0 values.
- [ ] Check for layout shift during font swap and count-up.
- [ ] Check animation smoothness with CPU throttling; fix obvious jank.
- [ ] Document any regression and its cause; do not silently accept it.

**Covers:** R2, R4, AC-P6-8

### Task P6-8 — Close the findings and re-audit

- [ ] Triage every finding: fix, defer with an owner, or waive with a reason and approver.
- [ ] Fix in the owning component or token, not with screen-specific hacks.
- [ ] Re-run the relevant audit after fixes.
- [ ] Have a second read-only agent verify the fixes; self-signoff is not accepted.
- [ ] Update the evidence ledger with the findings log.

**Covers:** R11, AC-P6-9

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

- [ ] AC-P6-1 to AC-P6-9 pass with evidence.
- [ ] The four reduced-motion combinations behave correctly.
- [ ] Both themes pass contrast with measured values.
- [ ] Keyboard and screen-reader spot checks are recorded.
- [ ] 320px, 200% zoom and 44px targets pass.
- [ ] Confetti and count-up do not block, lag or misstate values.
- [ ] The independent re-audit confirms fixes; no self-signoff.
- [ ] P7 status is changed from Blocked to Ready.
- [ ] Integrator signs EV-P6-GATE.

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
