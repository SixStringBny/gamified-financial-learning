# Phase 7 — Validation, Documentation and Release

[Main plan](README.md) · [Evidence ledger](evidence.md#p7) · Previous: [Phase 6](07-motion-and-accessibility.md)

| Field | Value |
|---|---|
| Phase ID | P7 |
| Status | Blocked by P6 |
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

- [ ] P6 gate signed off.
- [ ] No open release-blocking findings.
- [ ] The working tree contains only intended changes; generated directories are ignored.
- [ ] The P0 baseline and all phase evidence are available.
- [ ] The final copy is frozen.
- [ ] A preview server can run on port 4173.
- [ ] The maintainer can merge to `main` and trigger the Pages deployment.

## Work breakdown

### Task P7-1 — Freeze and run the full suite

- [ ] Announce the freeze; only release-blocking fixes are allowed after this point.
- [ ] `npm ci`
- [ ] `npm run test:run`
- [ ] `npm run build`
- [ ] `npm run test:e2e`
- [ ] Record exact counts, durations, exit codes and the commit SHA.
- [ ] Inspect the production build for unexpected network URLs or missing font files.
- [ ] Confirm `dist` is not committed.

**Covers:** R4, R11, AC-P7-1

### Task P7-2 — Complete the test coverage

- [ ] Keep the existing smoke flows: demo login and session persistence, General Knowledge completion, signup and empty state, budget level completion and unlock, Quick Time Choice advance.
- [ ] Add theme persistence across reload.
- [ ] Add the Reduce motion toggle behaviour.
- [ ] Add tab navigation to Home, Play, Budget and Settings.
- [ ] Add the `/play` hub and all three game entry points.
- [ ] Keep tests semantic: roles and accessible names, not brittle CSS selectors where possible.
- [ ] Ensure tests are stable with motion enabled and with reduced motion.
- [ ] Do not delete a flow to make the suite pass; record any justified change.

**Covers:** R3, R8, R10, AC-P7-2

### Task P7-3 — Manual cross-browser and device pass

- [ ] Chromium desktop (the CI engine) at 1280 and 1440.
- [ ] Android Chrome on a real device or emulator.
- [ ] iOS Safari on a real device or a hosted browser service.
- [ ] Firefox desktop.
- [ ] Edge desktop.
- [ ] For each: login/demo, tab navigation, one quiz question, budget level open, theme switch, reduced motion, form focus.
- [ ] Record browser versions, device/OS and pass/fail.
- [ ] Note any browser-specific layout or input issue.

**Covers:** R6, D11, AC-P7-3

### Task P7-4 — Regenerate screenshots and showcase

- [ ] Start the preview build and run `npm run screenshots`.
- [ ] Review every regenerated image for stale copy, wrong theme or clipped layout.
- [ ] Confirm `screenshots/03-home.png` still exists because the README references it.
- [ ] Update `showcase.config.yaml` for the new copy, navigation and `/play`.
- [ ] Regenerate `docs/showcase/index.html`, `showcase.json`, screens, GIF and WebM using the established showcase workflow. If the workflow or required tooling is unavailable, record the blocker and ask; do not hand-edit a fake tour.
- [ ] Verify the showcase links and captions match the shipped UI.

**Covers:** R1, R7, R11, AC-P7-4

### Task P7-5 — Update the documentation suite

Apply the rules in [`AGENTS.md`](../../../AGENTS.md).

- [ ] `README.md`: update the font row to Inter and Bricolage Grotesque, the styling paragraph, the feature list (responsive navigation, `/play`, theme, reduced motion, named badges, week strip), the screenshot, the acknowledgements and the docs links. Keep commands runnable and links resolving.
- [ ] `CHANGELOG.md`: move the Unreleased entries into `[0.2.0]` with the release date; use the existing Added/Changed/Fixed/Security headings; do not invent categories.
- [ ] `docs/releases/0.2.0.md`: add the release notes with highlights, upgrade notes (no data migration; prefs additive), accessibility notes, known limitations and validation summary.
- [ ] `docs/user-guide.md`: update Home, Play, navigation, appearance and motion settings, renamed controls, empty/error states and recovery steps.
- [ ] `docs/admin-guide.md`: update the prefs shape, theme behaviour, font assets, screenshot/showcase operations, troubleshooting and deployment references.
- [ ] `docs/adr/0007-token-based-ui-and-theme.md`: create the record using the existing frontmatter and section structure. Cover semantic tokens, self-hosted variable fonts, light/dark/system themes, reduced motion, responsive shell, retention of the coin mark and palette, and superseding the DAT_33501 visual direction.
- [ ] `docs/adr/index.md`: add the ADR-0007 row in identifier order with the correct status and date.
- [ ] Optionally add `docs/plans/` to the README project structure so the plan suite is discoverable.
- [ ] Verify every relative link and anchor with a link check.

**Covers:** R5, R7, R11, D9, D12, AC-P7-5

### Task P7-6 — Bump the version consistently

- [ ] Set `package.json` `version` to `0.2.0`.
- [ ] Update the root version in `package-lock.json` if npm does not do it automatically.
- [ ] Set `APP_VERSION` in `src/data/content.ts` to `0.2.0`.
- [ ] Confirm `CHANGELOG.md` and `docs/releases/0.2.0.md` use the same version.
- [ ] Run a consistency search across the repo.
- [ ] Do not create a git tag unless the maintainer explicitly asks.

**Covers:** D9, AC-P7-5, AC-P7-6

### Task P7-7 — Verify consistency and guardrails

- [ ] Search for `Baloo` and `Caveat` outside historical docs and plan files; expect none in application, showcase or README.
- [ ] Search for raw palette hex values in TSX and in new CSS; expect only token definitions and intentional SVG gradients.
- [ ] Confirm no runtime network requests and no new remote font or icon source.
- [ ] Confirm `src/lib/progress.ts` and `src/data/content.ts` have no unexplained diff against `main`.
- [ ] Confirm all plan links and ADR links resolve.
- [ ] Confirm no secrets, hashes or personal data appear in evidence or screenshots.

**Covers:** R2, R4, R11, AC-P7-6

### Task P7-8 — Open the PR, merge and deploy

- [ ] Push `feature/ui-changes` and open a PR describing the change, the evidence summary and the checks run.
- [ ] Wait for the **CI** workflow: unit tests and build plus the Playwright smoke job.
- [ ] Address failures without bypassing the gates.
- [ ] Merge to `main` after review and a green CI run.
- [ ] Watch the **Deploy to GitHub Pages** workflow complete.
- [ ] Record the merge SHA and workflow run URL.

**Covers:** R4, R11, AC-P7-7

### Task P7-9 — Smoke-test the live build

- [ ] Open the live GitHub Pages URL at desktop and mobile widths.
- [ ] Demo login and session persistence after reload.
- [ ] Tab navigation and `/play`.
- [ ] Complete one quiz round or enough to confirm scoring and result.
- [ ] Open budget level 13 and assign money.
- [ ] Switch theme; reload and confirm the theme persists without a flash.
- [ ] Toggle Reduce motion and confirm the effect.
- [ ] Reload while offline after the app has installed; confirm the app shell and a game are reachable.
- [ ] Confirm the update prompt appears for a new build and does not force a reload mid-game.
- [ ] Confirm direct hash URLs work on Pages.

**Covers:** R4, R8, D11, AC-P7-7

### Task P7-10 — Record rollback and close traceability

- [ ] Record the last known-good commit (P0 baseline) and the revert procedure.
- [ ] State that rollback is data-compatible because no schema changed.
- [ ] Re-check the traceability matrix: every requirement maps to phases and criteria, and every criterion has evidence or a waiver.
- [ ] Close the ledger: no Pending rows for required evidence.
- [ ] Update this phase and the main plan status to Done only after the live smoke passes.
- [ ] Record any post-release follow-up as a known limitation, not as done work.

**Covers:** R4, R11, AC-P7-8, AC-P7-9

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

- [ ] AC-P7-1 to AC-P7-9 pass with evidence.
- [ ] All plan checkboxes are complete or explicitly deferred with an approved reason.
- [ ] No Pending rows remain for required evidence.
- [ ] CI is green on the PR, the merge is on `main`, and deployment succeeded.
- [ ] The live URL passes the smoke checklist, including offline and update prompt.
- [ ] Documentation satisfies `AGENTS.md` and all links resolve.
- [ ] Version 0.2.0 is consistent across package, app and release notes.
- [ ] Rollback is recorded and data-compatible.
- [ ] Integrator signs EV-P7-GATE and marks the plan Done.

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
