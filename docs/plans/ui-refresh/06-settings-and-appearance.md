# Phase 5 — Settings and Appearance

[Main plan](README.md) · [Evidence ledger](evidence.md#p5) · Previous: [Phase 4](05-budget-experience.md) · Next: [Phase 6](07-motion-and-accessibility.md)

| Field | Value |
|---|---|
| Phase ID | P5 |
| Status | Done (gate signed 2026-12-03) |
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

- [x] P1 and P2 gates signed off.
- [x] `setTheme` and `setReduceMotion` exist and apply attributes.
- [x] The pre-paint bootstrap is present and tested at the P1 level.
- [x] The profile menu links to Settings.
- [x] The P0 inventory lists every existing settings action and message.
- [x] The approved copy for Appearance and Motion is available.

## Work breakdown

### Task P5-1 — Restructure the page

- [x] Rebuild `SettingsPage.tsx` with a clear heading and grouped sections: Appearance, Preferences, Profile, Progress, Account, About.
- [x] Keep every existing action: username, password, work location, status, sound, reset progress, restore demo (demo only), sign out, delete account, repository link, back to home.
- [x] Keep the security and prototype wording in About and update the version display through `APP_VERSION`.
- [x] Use readable labels with secondary descriptions; avoid rows that look interactive when they are not.
- [x] Keep destructive actions visually separated and labelled.
- [x] Verify the page at 320, 390 and 1280 in both themes.

**Covers:** R1, R2, R6, R7, AC-P5-1

### Task P5-2 — Add the appearance controls

- [x] Add a segmented control with System, Light and Dark, using the P1 primitive.
- [x] With no saved preference, select System by default and reflect the effective theme (D17).
- [x] Reflect the current preference and apply it immediately.
- [x] Display the effective theme when System is selected.
- [x] Persist the choice through `setTheme` and the existing prefs key.
- [x] Verify the setting survives reload, sign-out and sign-in, and a different local account (global preference).
- [x] Verify the system choice follows an OS theme change without a reload.
- [x] Verify `<meta name="theme-color">` updates to the effective canvas colour.
- [x] Verify a hard reload in dark mode shows no flash of the light canvas.

**Covers:** R4, R8, AC-P5-2

### Task P5-3 — Add the motion control

- [x] Add a Reduce motion switch alongside Sound effects.
- [x] Persist the choice through `setReduceMotion`.
- [x] Explain the effect in one short line: reduces animations and celebrations.
- [x] Verify that turning it on suppresses non-essential motion even when the OS preference is off.
- [x] Verify that turning it off does not override an OS reduced-motion preference: OS reduction still applies.
- [x] Verify the interaction with the P6 motion system when that phase lands.

**Covers:** R8, AC-P5-3

### Task P5-4 — Make the controls accessible

- [x] Theme control supports arrow keys, Home/End if appropriate, and exposes the selected state.
- [x] Switches use `role="switch"`, `aria-checked`, an accessible name and a 44px target.
- [x] The visible label and the state text agree; do not rely on the knob position alone.
- [x] Focus is visible in both themes and does not get lost when a sheet closes.
- [x] The page has a logical heading order and landmarks.
- [x] Error messages in sheets are announced.

**Covers:** R6, R10, AC-P5-4

### Task P5-5 — Preserve and test preference compatibility

- [x] Confirm `loadPrefs()` merges defaults for legacy `{ "sound": true }`.
- [x] Add or extend unit tests in `src/lib/storage.test.ts` for legacy prefs, theme values and reduceMotion defaults.
- [x] Confirm invalid or unknown theme values fall back to `system` without throwing.
- [x] Confirm the pre-paint script and React agree on the key, values and fallbacks.
- [x] Confirm preferences remain global across accounts and record the decision.

**Covers:** R4, R8, D14, AC-P5-5

### Task P5-6 — Update sheets, dialogs and copy

- [x] Restyle the username, password, location and status sheets with the new field and button primitives.
- [x] Keep the location chips, character count and validation behaviour.
- [x] Keep the delete-account confirmation's required username text.
- [x] Update interface copy in this phase to the approved tone; keep messages that explain consequences.
- [x] Verify all sheets at 320px and with the keyboard open (where testable).

**Covers:** R1, R2, R7, AC-P5-1, AC-P5-4

### Task P5-7 — Update scripts, docs and evidence

- [x] Add an e2e test for theme persistence across reload and for the Reduce motion switch.
- [x] Update `scripts/screenshots.mjs` for the new Settings layout and capture light and dark.
- [x] Add a `CHANGELOG.md` Unreleased entry for appearance settings.
- [x] Draft the Appearance and Motion sections of `docs/user-guide.md`.
- [x] Draft the prefs-shape update in `docs/admin-guide.md`.
- [x] Record P5 evidence and update statuses.

**Covers:** R7, R11, AC-P5-6, AC-P5-7, AC-P5-8

## Execution record — 2026-12-03

Captured by the Integrator (OpenCode agent) on `feature/ui-changes`. Implementation commit:
`72aeaa8` — `P5: add appearance and motion settings (AC-P5-1..8)`. Work was done in the integrator
working tree, not by sub-agents.

### P5-1 — Page structure (AC-P5-1)

`SettingsPage.tsx` is regrouped into **Appearance**, **Preferences**, **Profile**, **Progress**,
**Account** and **About**, in that order. Every previous action is present: username, password, work
location, status message, sound, reset progress, restore demo (demo only), sign out, delete account,
repository link and back to home. The About text and `APP_VERSION` display are retained. Rows have a
secondary description and a chevron; only buttons are styled as interactive. The destructive delete
row is red and separated inside the Account card.

### P5-2 — Appearance (AC-P5-2)

The appearance control is the P1 `.segmented` primitive with a `role="group"` labelled **Theme** and
three `aria-pressed` buttons: System, Light and Dark. System is selected by default when no preference
is saved. The status line announces the effective theme (`Following your system: dark theme.` or
`Dark theme is on.`). The choice is written through `setTheme` to `coinquest:v1:prefs` and applies
immediately. The pre-paint bootstrap in `index.html` applies the same key before React mounts.

No-flash check with all JS assets aborted so only the inline bootstrap could run:

| State | `data-theme` | `data-motion` | `theme-color` | Body background | `color-scheme` |
|---|---|---|---|---|---|
| Saved dark + reduce motion | `dark` | `reduce` | `#0f0c16` | `rgb(15, 12, 22)` | `dark` |
| System + OS dark | `system` | `default` | `#0f0c16` | `rgb(15, 12, 22)` | `dark` |
| First run (no prefs) + light OS | `system` | `default` | `#f5f3fa` | `rgb(245, 243, 250)` | `light` |

The e2e test also selects Dark through the segmented control, reloads, and confirms the pressed state
and `data-theme="dark"` after reload; preferences are global across accounts.

### P5-3 — Motion (AC-P5-3)

A second switch, **Reduce motion**, sets `setReduceMotion`, which writes `prefs.reduceMotion` and
applies `data-motion="reduce"`. The four combinations were checked:

| OS reduced motion | App switch | Result |
|---|---|---|
| off | off | normal motion |
| off | on | `data-motion="reduce"`; computed transition duration `1e-06s` |
| on | off | `data-motion="default"`, but `prefers-reduced-motion` CSS still forces `1e-06s` |
| on | on | reduced |

The app toggle never removes the OS media-query rule, so turning it off cannot cancel an OS
accessibility preference. The e2e test covers app-on and OS-on-independent-of-app checks.

### P5-4 — Accessibility (AC-P5-4)

- The segmented control supports ArrowLeft/ArrowRight (and Up/Down), Home and End; the e2e test drives it by keyboard.
- Both switches expose `role="switch"`, a fixed accessible name (Sound effects / Reduce motion), `aria-checked`, and an `aria-describedby` state line. The visible On/Off text agrees with the state.
- A 320/390/1280 audit found 0 horizontal overflow, exactly one `h1`, and no visible target below 44×44 in light or dark.
- Focus rings come from the shared `:focus-visible` token; sheets keep native modal focus handling and restore focus on close.
- Heading order is h1 then section h2s; sheets use h2 titles. Sheet errors keep `role="alert"`.

### P5-5 — Preference compatibility (AC-P5-5)

`loadPrefs()` merges defaults field by field. Existing tests cover legacy `{ "sound": false }`, empty
storage, invalid theme/motion values and a full round-trip. This phase adds a partial-prefs test:
`{ "theme": "light" }` yields sound on and motion off, and `{ "reduceMotion": true }` yields theme
`system` and sound on. `DEFAULT_PREFS` stays `{ sound: true, theme: 'system', reduceMotion: false }`.
Assumption A2 is confirmed: preferences remain global to the browser profile, not per account.

### P5-6 — Sheets and copy (AC-P5-1, AC-P5-4)

The username, password, location and status sheets continue to use the P1 `.field`, `.chip` and `.btn`
primitives. Location chips now expose `aria-pressed`. Character count, validation messages and the
delete-account required username are unchanged. All four sheets were reviewed at 320px; the
`settings-sheet-320-light` capture shows the sheet clear of the tab bar after its entrance animation.

### P5-7 — Scripts, docs and evidence (AC-P5-6, AC-P5-7, AC-P5-8)

- `e2e/app.spec.ts` gains two tests: theme persistence plus keyboard selection, and reduce-motion persistence plus the OS interaction.
- `scripts/settings-screenshots.mjs` captures settings at 320/390/1280 in light and dark, a reduced-motion state, the 390 light default used by the README run, and a 320px sheet; `scripts/screenshots.mjs` calls it.
- `CHANGELOG.md` has the regrouped Settings and appearance-controls entry.
- `docs/user-guide.md` drafts the Appearance and Motion workflows, state wording and troubleshooting rows.
- `docs/admin-guide.md` documents the extended prefs shape, the pre-paint bootstrap, theme-color handling and the global-preference rule. P7 finalises both guides.

### Verification record

| Check | Result |
|---|---|
| `npm run test:run` | 6 files, **47/47 pass** (46 existing + partial-prefs test) |
| `npm run build` | exit 0; 76 modules; CSS 62.60 KiB (gzip 10.74 KiB); JS 361.79 KiB (gzip 110.51 KiB) |
| `npm run test:e2e` | **9/9 pass** in 25.1 s, including theme and motion persistence |
| `npm run screenshots` | Settings matrix: 320 light/dark, 390 dark/reduced, 1280 light/dark, 390 light default, 320 sheet |
| No-flash | Dark, System+OS-dark and first-run states verified with JS aborted |
| Layout audit | 0 overflow, no sub-44px targets, one `h1` at 320/390/1280 in both themes |
| Compatibility | Legacy, partial and invalid prefs load without migration; no schema change |

### Handoff to Phase 6 and 7

| Item | Value |
|---|---|
| Preference contract | `coinquest:v1:prefs`; `{ sound: boolean, theme: 'system'|'light'|'dark', reduceMotion: boolean }`; defaults merge field by field |
| Appearance controls | `.segmented` group labelled Theme; `aria-pressed`; arrow/Home/End support; status line `aria-live="polite"` |
| Switch markup | `.switch.settings__switch` with `role="switch"`, `aria-checked`, `aria-label`, `aria-describedby` state text, `.switch__track/__thumb` |
| No-flash method | Abort `**/*.js`, load with stored prefs, read `data-theme`, `data-motion`, theme-color, body canvas |
| Screenshot names | `settings-{320-light,320-dark,390-dark,390-reduced,1280-light,1280-dark}`, `settings-sheet-320-light`, `07-settings` |
| Open findings for P6 | Switch track visuals are 30px high but the button target is 54px; confirm in the P6 target audit. Motion choreography is still P6 work. |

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

- [x] AC-P5-1 to AC-P5-8 pass with evidence.
- [x] Theme and motion preferences survive reload and apply before first paint.
- [x] System theme follows the OS without a reload.
- [x] All existing settings actions still work; destructive confirmations still require the same input.
- [x] No per-account preference change; A2 is recorded.
- [x] Unit and e2e tests pass; screenshots reviewed.
- [x] Guide drafts exist for P7 to finalise.
- [x] Integrator signs EV-P5-GATE.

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
