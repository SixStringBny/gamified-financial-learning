# Phase 5 — Settings and Appearance

[Main plan](README.md) · [Evidence ledger](evidence.md#p5) · Previous: [Phase 4](05-budget-experience.md) · Next: [Phase 6](07-motion-and-accessibility.md)

| Field | Value |
|---|---|
| Phase ID | P5 |
| Status | Blocked by P2 (P1 complete) |
| Depends on | P1, P2 |
| Blocks | P6 |
| Requirements | R1, R2, R4, R6, R7, R8 |
| Decisions | D1, D2, D3, D6, D7, D10, D14, D17 |
| Owner | Integrator plus CSS owner |
| Estimated shape | Medium: settings page, appearance controls, persistence and tests |
| Exit gate | [Gate P5](#exit-gate) |

## Objective

Expose the theme and reduced-motion controls in a Settings page that feels deliberate, while preserving every existing account, profile, progress and destructive action. This is the phase that turns the theme plumbing from P1 into a user-facing feature and proves it persists.

## Scope

### In scope

- Settings page structure and section hierarchy.
- Appearance section: System, Light, Dark.
- Motion and sound controls using accessible switches.
- Profile, progress, account and about sections restyled with existing behaviour.
- Sheet forms for username, password, location and status.
- Destructive confirmations and required text.
- Theme and motion persistence tests, including legacy prefs.
- No-flash verification on hard reload.
- User-guide and admin-guide drafts for the new settings.
- Screenshots and changelog entry.

### Out of scope

- New account capabilities or password rules.
- Per-account preferences; preferences stay global (A2).
- New theme colours beyond the P1 tokens.
- Motion choreography itself. P6 applies it; P5 only controls the preference.
- Documentation finalisation and release notes. P7 owns the final pass.

## Preconditions

- [ ] P1 and P2 gates signed off.
- [ ] `setTheme` and `setReduceMotion` exist and apply attributes.
- [ ] The pre-paint bootstrap is present and tested at the P1 level.
- [ ] The profile menu links to Settings.
- [ ] The P0 inventory lists every existing settings action and message.
- [ ] The approved copy for Appearance and Motion is available.

## Work breakdown

### Task P5-1 — Restructure the page

- [ ] Rebuild `SettingsPage.tsx` with a clear heading and grouped sections: Appearance, Preferences, Profile, Progress, Account, About.
- [ ] Keep every existing action: username, password, work location, status, sound, reset progress, restore demo (demo only), sign out, delete account, repository link, back to home.
- [ ] Keep the security and prototype wording in About and update the version display through `APP_VERSION`.
- [ ] Use readable labels with secondary descriptions; avoid rows that look interactive when they are not.
- [ ] Keep destructive actions visually separated and labelled.
- [ ] Verify the page at 320, 390 and 1280 in both themes.

**Covers:** R1, R2, R6, R7, AC-P5-1

### Task P5-2 — Add the appearance controls

- [ ] Add a segmented control with System, Light and Dark, using the P1 primitive.
- [ ] With no saved preference, select System by default and reflect the effective theme (D17).
- [ ] Reflect the current preference and apply it immediately.
- [ ] Display the effective theme when System is selected.
- [ ] Persist the choice through `setTheme` and the existing prefs key.
- [ ] Verify the setting survives reload, sign-out and sign-in, and a different local account (global preference).
- [ ] Verify the system choice follows an OS theme change without a reload.
- [ ] Verify `<meta name="theme-color">` updates to the effective canvas colour.
- [ ] Verify a hard reload in dark mode shows no flash of the light canvas.

**Covers:** R4, R8, AC-P5-2

### Task P5-3 — Add the motion control

- [ ] Add a Reduce motion switch alongside Sound effects.
- [ ] Persist the choice through `setReduceMotion`.
- [ ] Explain the effect in one short line: reduces animations and celebrations.
- [ ] Verify that turning it on suppresses non-essential motion even when the OS preference is off.
- [ ] Verify that turning it off does not override an OS reduced-motion preference: OS reduction still applies.
- [ ] Verify the interaction with the P6 motion system when that phase lands.

**Covers:** R8, AC-P5-3

### Task P5-4 — Make the controls accessible

- [ ] Theme control supports arrow keys, Home/End if appropriate, and exposes the selected state.
- [ ] Switches use `role="switch"`, `aria-checked`, an accessible name and a 44px target.
- [ ] The visible label and the state text agree; do not rely on the knob position alone.
- [ ] Focus is visible in both themes and does not get lost when a sheet closes.
- [ ] The page has a logical heading order and landmarks.
- [ ] Error messages in sheets are announced.

**Covers:** R6, R10, AC-P5-4

### Task P5-5 — Preserve and test preference compatibility

- [ ] Confirm `loadPrefs()` merges defaults for legacy `{ "sound": true }`.
- [ ] Add or extend unit tests in `src/lib/storage.test.ts` for legacy prefs, theme values and reduceMotion defaults.
- [ ] Confirm invalid or unknown theme values fall back to `system` without throwing.
- [ ] Confirm the pre-paint script and React agree on the key, values and fallbacks.
- [ ] Confirm preferences remain global across accounts and record the decision.

**Covers:** R4, R8, D14, AC-P5-5

### Task P5-6 — Update sheets, dialogs and copy

- [ ] Restyle the username, password, location and status sheets with the new field and button primitives.
- [ ] Keep the location chips, character count and validation behaviour.
- [ ] Keep the delete-account confirmation's required username text.
- [ ] Update interface copy in this phase to the approved tone; keep messages that explain consequences.
- [ ] Verify all sheets at 320px and with the keyboard open (where testable).

**Covers:** R1, R2, R7, AC-P5-1, AC-P5-4

### Task P5-7 — Update scripts, docs and evidence

- [ ] Add an e2e test for theme persistence across reload and for the Reduce motion switch.
- [ ] Update `scripts/screenshots.mjs` for the new Settings layout and capture light and dark.
- [ ] Add a `CHANGELOG.md` Unreleased entry for appearance settings.
- [ ] Draft the Appearance and Motion sections of `docs/user-guide.md`.
- [ ] Draft the prefs-shape update in `docs/admin-guide.md`.
- [ ] Record P5 evidence and update statuses.

**Covers:** R7, R11, AC-P5-6, AC-P5-7, AC-P5-8

## Sub-agent opportunities

Do not start these automatically.

| Task | Agent type | Parallel with | Owns | Must not touch | Deliverable | Merge order |
|---|---|---|---|---|---|---|
| Settings UI | `general` | Preference tests, docs draft | `SettingsPage.tsx` | CSS, storage/context, docs | Markup plus CSS proposal | First |
| Preference tests | `general` | Settings UI | `src/lib/storage.test.ts` | `storage.ts` except a verified bug fix, CSS, pages | Tests for legacy and new prefs | First, parallel |
| CSS integration | `general` (CSS owner) | — | P5 sections of `global.css` | TSX except integration fixes | Applied styles | Second |
| Theme no-flash verification | `explore` | — | None | All files | Hard-reload evidence and meta colour check | Second |
| E2E and screenshots | `general` | — | `e2e/app.spec.ts`, `scripts/screenshots.mjs` | App code after freeze | Updated scripts and passing run | Third |
| Control accessibility audit | `explore` | — | None | All files | Switch/segmented semantics, focus and target report | Before gate |
| User/admin guide drafts | `general` | — | `docs/user-guide.md`, `docs/admin-guide.md` | Plan docs, code | Draft sections for P7 finalisation | Fourth |

**Conflict rules:** the Settings agent owns only `SettingsPage.tsx`; P2 already owns the profile menu and overlays. The docs draft does not finalise release notes; P7 reconciles. The CSS owner integrates after markup freeze.

## Acceptance criteria

| ID | Criterion | Verification | Evidence |
|---|---|---|---|
| AC-P5-1 | Every existing settings action still works and is reachable, with the new grouping and type. | Capability checklist and manual pass. | EV-P5-01 |
| AC-P5-2 | Theme choice persists, defaults to System on first run, follows System live, updates theme-color and shows no flash on hard reload. | Reload, account switch and OS-change checks; first-run default check. | EV-P5-02 |
| AC-P5-3 | Reduce motion persists and suppresses motion without overriding an OS reduction. | Four combinations of app toggle and OS setting. | EV-P5-03 |
| AC-P5-4 | Segmented control and switches are keyboard operable with correct roles, names and 44px targets. | Keyboard and DOM/ARIA inspection. | EV-P5-01 |
| AC-P5-5 | Legacy prefs load with defaults; invalid values fall back safely; tests exist. | `npm run test:run` and test review. | EV-P5-04 |
| AC-P5-6 | Settings holds at 320/390/1280 in light and dark. | Screenshot matrix. | EV-P5-05 |
| AC-P5-7 | E2E covers theme persistence and the motion switch. | `npm run test:e2e`. | EV-P5-04 |
| AC-P5-8 | Changelog and guide drafts are updated for appearance settings. | Diff review and link check. | EV-P5-06 |

## Exit gate

- [ ] AC-P5-1 to AC-P5-8 pass with evidence.
- [ ] Theme and motion preferences survive reload and apply before first paint.
- [ ] System theme follows the OS without a reload.
- [ ] All existing settings actions still work; destructive confirmations still require the same input.
- [ ] No per-account preference change; A2 is recorded.
- [ ] Unit and e2e tests pass; screenshots reviewed.
- [ ] Guide drafts exist for P7 to finalise.
- [ ] Integrator signs EV-P5-GATE.

## Handoff to Phase 6 and 7

Provide:

- The preference contract and the effective-theme logic.
- The switch and segmented control markup.
- The no-flash verification method.
- The updated settings screenshots.
- The guide draft sections for P7.
- Any open accessibility findings for the P6 audit.

## Risks specific to this phase

- **Theme flash:** React applies the theme too late. Mitigation: pre-paint script plus a hard-reload test in both themes.
- **OS override confusion:** an app toggle can unintentionally cancel an OS accessibility preference. Mitigation: define the combination matrix and test it.
- **Global preferences surprise:** users may expect per-account themes. Mitigation: keep current behaviour, state it in the guide, and revisit only if requested.
- **Row semantics:** a whole row acting as a switch can be announced oddly. Mitigation: proper switch role, name and state text, audited in P5 and P6.
- **Docs drift:** guide drafts can disagree with final copy. Mitigation: P7 reconciles against the shipped UI.
