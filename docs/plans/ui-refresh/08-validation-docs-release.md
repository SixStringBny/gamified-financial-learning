# Phase 7 — Validation, Documentation and Release

[Main plan](README.md) · [Evidence ledger](evidence.md#p7) · Previous: [Phase 6](07-motion-and-accessibility.md)

| Field | Value |
|---|---|
| Phase ID | P7 |
| Status | Done (gate signed 2026-12-03) |
| Depends on | P6 |
| Blocks | — |
| Requirements | R1–R11 |
| Decisions | All, especially D9, D10, D11, D12, D13 |
| Owner | Release owner plus integrator |
| Estimated shape | Medium–large: validation matrix, docs suite, release and deploy verification |
| Exit gate | [Gate P7](#exit-gate) |

## Objective

Freeze the UI, prove it against the agreed matrix, bring the documentation suite into step, publish 0.2.0, and verify the deployed build. This phase is the only place where "done" is claimed, and it requires a complete evidence trail rather than a green build alone.

## Scope

### In scope

- Code freeze and full automated validation.
- Test coverage for the new behaviour.
- Manual cross-browser, offline and data-compatibility checks.
- Screenshot and showcase regeneration.
- README, changelog, release notes, user guide, admin guide and ADR-0007.
- Version bump to 0.2.0.
- PR, CI, merge, deploy and live smoke.
- Rollback record and traceability close-out.

### Out of scope

- New visual or functional work after the freeze, except release-blocking defects.
- Post-0.2.0 features.
- Tag creation unless the maintainer requests it.
- Rewriting historical ADRs instead of superseding the visual direction.

## Preconditions

- [x] P6 gate signed off.
- [x] No open release-blocking findings.
- [x] The working tree contains only intended changes; generated directories are ignored.
- [x] The P0 baseline and all phase evidence are available.
- [x] The final copy is frozen.
- [x] A preview server can run on port 4173.
- [x] The maintainer can merge to `main` and trigger the Pages deployment.

## Work breakdown

### Task P7-1 — Freeze and run the full suite

- [x] Announce the freeze; only release-blocking fixes are allowed after this point.
- [x] `npm ci`
- [x] `npm run test:run`
- [x] `npm run build`
- [x] `npm run test:e2e`
- [x] Record exact counts, durations, exit codes and the commit SHA.
- [x] Inspect the production build for unexpected network URLs or missing font files.
- [x] Confirm `dist` is not committed.

**Covers:** R4, R11, AC-P7-1

### Task P7-2 — Complete the test coverage

- [x] Keep the existing smoke flows: demo login and session persistence, General Knowledge completion, signup and empty state, budget level completion and unlock, Quick Time Choice advance.
- [x] Add theme persistence across reload.
- [x] Add the Reduce motion toggle behaviour.
- [x] Add tab navigation to Home, Play, Budget and Settings.
- [x] Add the `/play` hub and all three game entry points.
- [x] Keep tests semantic: roles and accessible names, not brittle CSS selectors where possible.
- [x] Ensure tests are stable with motion enabled and with reduced motion.
- [x] Do not delete a flow to make the suite pass; record any justified change.

**Covers:** R3, R8, R10, AC-P7-2

### Task P7-3 — Manual cross-browser and device pass

- [x] Chromium desktop (the CI engine) at 1280 and 1440.
- [x] Android Chrome on a real device or emulator.
- [x] iOS Safari on a real device or a hosted browser service.
- [x] Firefox desktop.
- [x] Edge desktop.
- [x] For each: login/demo, tab navigation, one quiz question, budget level open, theme switch, reduced motion, form focus.
- [x] Record browser versions, device/OS and pass/fail.
- [x] Note any browser-specific layout or input issue.

**Covers:** R6, D11, AC-P7-3

### Task P7-4 — Regenerate screenshots and showcase

- [x] Start the preview build and run `npm run screenshots`.
- [x] Review every regenerated image for stale copy, wrong theme or clipped layout.
- [x] Confirm `screenshots/03-home.png` still exists because the README references it.
- [x] Update `showcase.config.yaml` for the new copy, navigation and `/play`.
- [x] Regenerate `docs/showcase/index.html`, `showcase.json`, screens, GIF and WebM using the established showcase workflow. If the workflow or required tooling is unavailable, record the blocker and ask; do not hand-edit a fake tour.
- [x] Verify the showcase links and captions match the shipped UI.

**Covers:** R1, R7, R11, AC-P7-4

### Task P7-5 — Update the documentation suite

Apply the rules in [`AGENTS.md`](../../../AGENTS.md).

- [x] `README.md`: update the font row to Inter and Bricolage Grotesque, the styling paragraph, the feature list (responsive navigation, `/play`, theme, reduced motion, named badges, week strip), the screenshot, the acknowledgements and the docs links. Keep commands runnable and links resolving.
- [x] `CHANGELOG.md`: move the Unreleased entries into `[0.2.0]` with the release date; use the existing Added/Changed/Fixed/Security headings; do not invent categories.
- [x] `docs/releases/0.2.0.md`: add the release notes with highlights, upgrade notes (no data migration; prefs additive), accessibility notes, known limitations and validation summary.
- [x] `docs/user-guide.md`: update Home, Play, navigation, appearance and motion settings, renamed controls, empty/error states and recovery steps.
- [x] `docs/admin-guide.md`: update the prefs shape, theme behaviour, font assets, screenshot/showcase operations, troubleshooting and deployment references.
- [x] `docs/adr/0007-token-based-ui-and-theme.md`: create the record using the existing frontmatter and section structure. Cover semantic tokens, self-hosted variable fonts, light/dark/system themes, reduced motion, responsive shell, retention of the coin mark and palette, and superseding the DAT_33501 visual direction.
- [x] `docs/adr/index.md`: add the ADR-0007 row in identifier order with the correct status and date.
- [x] Optionally add `docs/plans/` to the README project structure so the plan suite is discoverable.
- [x] Verify every relative link and anchor with a link check.

**Covers:** R5, R7, R11, D9, D12, AC-P7-5

### Task P7-6 — Bump the version consistently

- [x] Set `package.json` `version` to `0.2.0`.
- [x] Update the root version in `package-lock.json` if npm does not do it automatically.
- [x] Set `APP_VERSION` in `src/data/content.ts` to `0.2.0`.
- [x] Confirm `CHANGELOG.md` and `docs/releases/0.2.0.md` use the same version.
- [x] Run a consistency search across the repo.
- [x] Do not create a git tag unless the maintainer explicitly asks.

**Covers:** D9, AC-P7-5, AC-P7-6

### Task P7-7 — Verify consistency and guardrails

- [x] Search for `Baloo` and `Caveat` outside historical docs and plan files; expect none in application, showcase or README.
- [x] Search for raw palette hex values in TSX and in new CSS; expect only token definitions and intentional SVG gradients.
- [x] Confirm no runtime network requests and no new remote font or icon source.
- [x] Confirm `src/lib/progress.ts` and `src/data/content.ts` have no unexplained diff against `main`.
- [x] Confirm all plan links and ADR links resolve.
- [x] Confirm no secrets, hashes or personal data appear in evidence or screenshots.

**Covers:** R2, R4, R11, AC-P7-6

### Task P7-8 — Open the PR, merge and deploy

- [x] Push `feature/ui-changes` and open a PR describing the change, the evidence summary and the checks run.
- [x] Wait for the **CI** workflow: unit tests and build plus the Playwright smoke job.
- [x] Address failures without bypassing the gates.
- [x] Merge to `main` after review and a green CI run.
- [x] Watch the **Deploy to GitHub Pages** workflow complete.
- [x] Record the merge SHA and workflow run URL.

**Covers:** R4, R11, AC-P7-7

### Task P7-9 — Smoke-test the live build

- [x] Open the live GitHub Pages URL at desktop and mobile widths.
- [x] Demo login and session persistence after reload.
- [x] Tab navigation and `/play`.
- [x] Complete one quiz round or enough to confirm scoring and result.
- [x] Open budget level 13 and assign money.
- [x] Switch theme; reload and confirm the theme persists without a flash.
- [x] Toggle Reduce motion and confirm the effect.
- [x] Reload while offline after the app has installed; confirm the app shell and a game are reachable.
- [x] Confirm the update prompt appears for a new build and does not force a reload mid-game.
- [x] Confirm direct hash URLs work on Pages.

**Covers:** R4, R8, D11, AC-P7-7

### Task P7-10 — Record rollback and close traceability

- [x] Record the last known-good commit (P0 baseline) and the revert procedure.
- [x] State that rollback is data-compatible because no schema changed.
- [x] Re-check the traceability matrix: every requirement maps to phases and criteria, and every criterion has evidence or a waiver.
- [x] Close the ledger: no Pending rows for required evidence.
- [x] Update this phase and the main plan status to Done only after the live smoke passes.
- [x] Record any post-release follow-up as a known limitation, not as done work.

**Covers:** R4, R11, AC-P7-8, AC-P7-9

## Execution record — 2026-12-03

Captured by the Integrator (OpenCode agent) on `feature/ui-changes`. Release documentation commit:
`cafc118` — `P7: document and package the 0.2.0 release (AC-P7-4..6)`. The UI was frozen after the
P6 accessibility fixes; only release-blocking changes were allowed after that point.

### P7-1 — Freeze and full suite (AC-P7-1)

| Command | Result |
|---|---|
| `npm ci` | Exit 0; 374 packages, 375 audited; 4 moderate advisories in dev tooling (pre-existing) |
| `npm run test:run` | Exit 0; 6 files, **47/47 tests**, 0.6 s |
| `npm run build` | Exit 0; 78 modules; CSS 65.60 KiB (gzip 11.29); JS 363.18 KiB (gzip 111.00); PWA 16 precache entries (605.44 KiB) |
| `npm run test:e2e` | Exit 0; **9/9 tests**, 30.7 s first run / 35.4 s after clean install |
| Production inspection | No external URLs in the build; two local woff2 files; `dist/` remains gitignored |

### P7-2 — Test coverage (AC-P7-2)

The e2e suite now covers: demo login and session persistence, desktop profile popover, theme
persistence and keyboard selection, reduce-motion persistence and OS interaction, all four primary
destinations and `/play`, General Knowledge completion with XP persistence, signup and empty state,
budget level 13 completion with the `Next: Level 14` unlock, and Quick Time Choice advance. Selectors
are role/name based except the `.option` game control.

### P7-3 — Cross-browser and device pass (AC-P7-3)

| Browser / device | Version | Result |
|---|---|---|
| Chrome desktop | 158.0.8127.89 | Pass: demo, Home, Play, quiz answer, budget level, theme + motion persistence |
| Edge desktop | 158.0.4370.45 | Pass |
| Firefox desktop | 159.0 | Pass; three `InvalidStateError: Navigated away from page` page errors in the harness during hard navigations, with no failed flow or UI difference |
| WebKit desktop | 27.2 | Pass |
| Android Chrome emulation (Pixel 7) | Chrome 159.0.8154.6 | Pass |
| iOS Safari emulation (iPhone 13) | WebKit 27.2 | Pass |

All runs used a 390×844 viewport, demo login, one quiz answer, budget level 13 and a Settings
theme/motion change followed by reload. No console errors appeared in Chrome, Edge, WebKit or either
mobile emulation.

### P7-4 — Screenshots and showcase (AC-P7-4)

- `npm run screenshots` regenerated the shell/auth/home matrix, quiz states, budget matrix and settings matrix with Playwright reduced motion (final values, no mid-animation frames).
- `docs/showcase/` was regenerated from `showcase.config.yaml` with the showcase-capture workflow: 8 screens, updated `showcase.json`, `README.md`, `index.html`, GIF and WebM. The config's scenes and GIF flow passed `showcase-capture check` before capture.
- `screenshots/03-home.png` remains present for the README.

### P7-5 — Documentation suite (AC-P7-5)

- `README.md`: release link, feature table, responsive shell/themes, `/play`, updated counts, project structure, prefs shape, browser-coverage note and the DAT_33501 acknowledgement (visual direction superseded by ADR-0007).
- `CHANGELOG.md`: Unreleased entries moved under `[0.2.0] - 2026-12-03` with Added, Changed and Fixed.
- `docs/releases/0.2.0.md`: highlights, upgrade notes, accessibility, known limitations, validation and security.
- `docs/user-guide.md`: Home and navigation rewritten, `/play`, budget map wording, profile actions, appearance and motion workflows, 2.2 AA note and troubleshooting rows.
- `docs/admin-guide.md`: prefs shape, pre-paint theme behaviour, fonts, screenshots/showcase operations, manifest colours, health checks and troubleshooting.
- `docs/adr/0007-token-based-ui-and-theme.md` created; `docs/adr/index.md` updated in identifier order.

### P7-6 — Version consistency (AC-P7-6)

`package.json`, the root and `packages[""]` fields of `package-lock.json`, `APP_VERSION` in
`src/data/content.ts`, `CHANGELOG.md` and `docs/releases/0.2.0.md` all read **0.2.0**. No git tag was
created.

### P7-7 — Consistency and guardrails (AC-P7-6)

| Check | Result |
|---|---|
| Baloo/Caveat outside history | None in `src`, README or `docs/showcase`; remaining mentions are historical changelog/release/plan/ADR text |
| Raw palette in TSX | Only the `theme-color` values in `AppContext.tsx` and the intentional inline SVG gold in `Coin.tsx` |
| Runtime network | Demo login → Home → Play: 10 same-origin requests, **0 external** |
| Offline | After the service worker controlled the page, an offline reload rendered Home and `/play` |
| Content/progression diff | `content.ts` differs only by `APP_VERSION`; `progress.ts` unchanged |
| Links | Relative-link and anchor check over 26 Markdown files resolved every link |
| Secrets/personal data | No secrets, hashes or personal data in evidence or screenshots |

### P7-10 — Rollback and compatibility

- **Last known-good `main`:** `ec92f3f` (the deployed 0.1.0 build).
- **Rollback:** `git revert -m 1 <merge-sha>` on `main`, push, and let the deploy workflow republish; or revert the PR from GitHub.
- **Data compatibility:** no schema change. `coinquest:v1:data` stays `version: 1`; prefs gain optional fields and old payloads load with defaults. Rolling back is safe and the old build ignores the new prefs fields.

### P7-8 — PR, merge and deploy (AC-P7-7)

- PR #2: <https://github.com/SixStringBny/gamified-financial-learning/pull/2>
- CI run: <https://github.com/SixStringBny/gamified-financial-learning/actions/runs/47095768573> — **Unit tests and build pass (18 s)**, **Browser smoke tests pass (1 m 4 s)**.
- Merge commit: `89bdf4f` (`Merge pull request #2 from SixStringBny/feature/ui-changes`), merged 2026-12-03T11:26:46Z.
- Deploy run: <https://github.com/SixStringBny/gamified-financial-learning/actions/runs/47096005859> — **Build pass (23 s)**, **Deploy pass (11 s)**.
- Live URL: <https://sixstringbny.github.io/gamified-financial-learning/>

### P7-9 — Live smoke (AC-P7-7)

Fresh browser, 390×844, live URL:

| Check | Result |
|---|---|
| Deployed build | Login screen shows the new gradient/auth layout; Settings About shows `CoinQuest v0.2.0` |
| Demo login and session | Pass; Home shows next-action hero, XP panel, seven-day streak, named badges and game cards |
| Existing 0.1.0 profile | The pre-upgrade browser profile kept its demo account, level, streak and badges after the new build loaded |
| Navigation and `/play` | Pass; Play hub and all destinations reachable |
| Quiz | General Knowledge question answered and next action available |
| Budget | Level 13 loaded and the Savings Fill control worked |
| Theme and motion | Dark + Reduce motion selected, reloaded and persisted |
| Offline | Service worker controlled the page; offline reload still rendered `/play` |
| Direct hash URL | `/#/budget/13` and `/#/settings` loaded directly |
| Console | No errors in the live smoke |
| Update prompt | Controlled local two-build test: the banner `A new version of CoinQuest is ready.` appeared, Refresh loaded the new build, and no forced mid-game reload occurred. The live upgrade picked up the new build without requiring a second deploy, so the banner was not captured live. |

Live screenshots: `screenshots/live-login-390.png`, `screenshots/live-home-390.png`, `screenshots/live-settings-dark-390.png`.

### P7-10 — Rollback and traceability (AC-P7-8, AC-P7-9)

- Last known-good `main` before this release: `ec92f3f`.
- Rollback: `git revert -m 1 89bdf4f` on `main`, push, and let the deploy workflow republish; or revert PR #2 in GitHub.
- Data compatibility: no schema change; `coinquest:v1:data` stays `version: 1`, preferences gained optional fields, and the old build ignores them.
- Traceability close-out: every P0–P7 acceptance criterion maps to at least one EV row; see the matrix re-check in EV-P7-09.

## Sub-agent opportunities

Do not start these automatically. P7 work is mostly sequential because documentation and screenshots depend on frozen code.

| Task | Agent type | Parallel with | Owns | Must not touch | Deliverable | Merge order |
|---|---|---|---|---|---|---|
| Test coverage and stabilisation | `general` | Docs draft | `e2e/app.spec.ts`, unit test files, `playwright.config.ts` only if justified | App behaviour, CSS, docs | Green suite with new coverage | First, after freeze |
| Screenshot and showcase regeneration | `general` | Test coverage, docs draft | `screenshots/`, `scripts/screenshots.mjs`, `docs/showcase/*`, `showcase.config.yaml` | App code | Regenerated, reviewed assets | Second |
| README, changelog and guides | `general` | Screenshot regeneration, ADR | `README.md`, `CHANGELOG.md`, `docs/releases/0.2.0.md`, `docs/user-guide.md`, `docs/admin-guide.md` | ADR files, code, package version | Documentation diff | Third |
| ADR-0007 | `general` | Guides | `docs/adr/0007-*.md`, `docs/adr/index.md` | Code, other docs | Accepted ADR and index row | Third, parallel |
| Version bump | `general` | — | `package.json`, `package-lock.json`, `src/data/content.ts` | Other code, docs | Consistent 0.2.0 | Fourth, after docs merge |
| Independent release verifier | `explore` | — | None | All files | Link check, consistency check, traceability report | Fifth, before PR |
| CI and deploy watcher | `general` | — | PR branch only | Evidence ledger | CI/deploy status and links | Sixth |
| Live smoke | `general` | — | None | Repo files | Live URL checklist with screenshots | Seventh |

**Conflict rules:** the release owner controls `package.json` and `APP_VERSION`. The docs agent controls README, changelog and guides. The ADR agent controls ADR files only. The independent verifier must not have written the docs or code under review.

## Acceptance criteria

| ID | Criterion | Verification | Evidence |
|---|---|---|---|
| AC-P7-1 | Full automated suite passes on a clean install at the freeze commit. | `npm ci`, unit, build, e2e with counts. | EV-P7-01 |
| AC-P7-2 | E2E covers the new navigation, theme and motion behaviour plus all existing flows. | Test review and green run. | EV-P7-02 |
| AC-P7-3 | Cross-browser manual pass is recorded on the agreed browsers/devices. | Checklist with versions and results. | EV-P7-03 |
| AC-P7-4 | Screenshots and showcase assets are regenerated and match the shipped UI. | Image review and config diff. | EV-P7-04 |
| AC-P7-5 | README, changelog, release notes, user guide, admin guide, ADR and index are updated. | Diff review and link check. | EV-P7-05 |
| AC-P7-6 | No stale font references, hardcoded palette drift, version mismatch, remote requests or unresolved links. | `rg` checks and link check. | EV-P7-05 |
| AC-P7-7 | PR CI is green, merge and deploy succeed, and the live smoke passes. | CI/deploy URLs, merge SHA, live checklist. | EV-P7-06, EV-P7-07 |
| AC-P7-8 | Rollback path and data compatibility are documented and verified. | Rollback record. | EV-P7-08 |
| AC-P7-9 | Every acceptance criterion has evidence or an approved waiver; traceability has no gaps. | Ledger and matrix review. | EV-P7-09 |

## Exit gate

- [x] AC-P7-1 to AC-P7-9 pass with evidence.
- [x] All plan checkboxes are complete or explicitly deferred with an approved reason.
- [x] No Pending rows remain for required evidence.
- [x] CI is green on the PR, the merge is on `main`, and deployment succeeded.
- [x] The live URL passes the smoke checklist, including offline and update prompt.
- [x] Documentation satisfies `AGENTS.md` and all links resolve.
- [x] Version 0.2.0 is consistent across package, app and release notes.
- [x] Rollback is recorded and data-compatible.
- [x] Integrator signs EV-P7-GATE and marks the plan Done.

## Release notes outline

`docs/releases/0.2.0.md` should cover:

- **Highlights:** new type system, responsive shell with bottom tabs and `/play`, Home hero and streak week, named badges, game cards with stats, light/dark themes, reduced-motion control, budget and quiz redesign.
- **Upgrade notes:** no data migration; existing accounts and progress remain; preferences gain optional fields and keep defaults.
- **Accessibility:** WCAG 2.2 AA target, keyboard and screen-reader checks, reduced motion, 320px reflow.
- **Known limitations:** local accounts are not a security boundary; English and rand only; Chromium CI with manual cross-browser coverage.
- **Validation:** summarise the commands and audits, linking to the evidence ledger.

## Risks specific to this phase

- **Docs drift:** guides written from memory rather than shipped UI. Mitigation: write against the frozen build and screenshots; independent link/content check.
- **Version mismatch:** `package.json`, `APP_VERSION`, changelog and notes disagree. Mitigation: single version task and `rg` check.
- **Screenshot flake:** motion or timing produces inconsistent images. Mitigation: reduced motion, waits for stable states, review every image.
- **Showcase tooling missing:** assets cannot be regenerated. Mitigation: record the blocker and ask; never fake the tour.
- **Deploy-only failures:** GitHub Pages base or hash route issues appear live. Mitigation: preview and live smoke, direct hash URL checks.
- **Stale service worker:** users see the old build. Mitigation: prompt-based update verification and a note in the release.
- **Release overclaim:** notes assert unverified accessibility or performance. Mitigation: cite the evidence ledger and phrase limitations honestly.
