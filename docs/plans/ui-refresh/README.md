# CoinQuest UI Refresh — Implementation Plan

- **Status:** P0 and P1 done (2026-12-03); P2 ready to start
- **Branch:** `feature/ui-changes`
- **Created:** 2026-12-03
- **Target release:** 0.2.0
- **Scope owner:** Integrator (unassigned)
- **Companion files:** [Evidence ledger](evidence.md) · [Phase 0](01-baseline-and-guardrails.md) · [Phase 1](02-design-foundation.md) · [Phase 2](03-shell-auth-home-play.md) · [Phase 3](04-quiz-experiences.md) · [Phase 4](05-budget-experience.md) · [Phase 5](06-settings-and-appearance.md) · [Phase 6](07-motion-and-accessibility.md) · [Phase 7](08-validation-docs-release.md)
- **Governing repo rules:** [`AGENTS.md`](../../../AGENTS.md)

This suite is the implementation plan for the UI refresh requested on 2026-12-03. It records intended work only. It is **not** a record of completed work. Every claim of completion must be backed by an entry in the [evidence ledger](evidence.md), and every evidence entry must point at a commit, command result, screenshot, audit, CI run or deployment.

---

## 1. Request and current state

The request: recreate and improve the UI for a professional, young-adult audience, with font legibility as the main change and a modern, dynamic interface that encourages engagement.

The current implementation is a faithful, cartoon-leaning translation of the DAT_33501 prototype PDFs:

| Finding | Location | Consequence |
|---|---|---|
| Body copy uses the Caveat handwriting font at 21px. | `src/styles/global.css`, `src/main.tsx` | Cursive body text slows reading and reads as a school worksheet rather than an adult product. |
| The stylesheet contains 157 `font-family` / `font-size` declarations, including cursive and display labels at 11.5–15px. | `src/styles/global.css` | Small, decorative text is the least legible content in the app. |
| Baloo 2 is used for both display headings and small UI labels. | `src/styles/global.css`, `Coin.tsx`, `StreakCard.tsx` | Heading and UI roles compete instead of contrasting. |
| Game names are bent along SVG arcs. | `src/components/GameOrb.tsx` | Names are hard to parse and provide no stats or duration. |
| Home has three equal-weight sections and no primary action. | `src/pages/HomePage.tsx` | No clear "do this next" path; badges are icon-only. |
| The shell is a fixed 480px phone column with a hamburger drawer. | `src/styles/global.css`, `src/components/ShellLayout.tsx`, `Drawer.tsx` | Desktop presentation is letterboxed and navigation is hidden. |
| Palette and surfaces are hardcoded for light mode only. | `src/styles/global.css`, inline SVG fills | No dark mode; theme work requires semantic tokens. |
| Streak UI shows three medals, not a habit week. | `src/components/StreakCard.tsx` | The daily habit loop is less visible than it could be. |

The app is local-first: accounts, progress and preferences live in `localStorage`; there is no backend and no runtime network dependency. The refresh must preserve that boundary.

## 2. Goals and non-goals

### Goals

1. Make all copy comfortably legible at 320–1440px, in both themes, without decorative body fonts.
2. Give CoinQuest a modern, adult, energetic visual identity that still feels game-like.
3. Make the next useful action obvious on Home and make games discoverable.
4. Add a purposeful motion system, including a user-controlled reduced-motion override.
5. Ship a responsive shell with bottom-tab navigation on mobile and a rail on desktop.
6. Add light, dark and system themes with no flash of the wrong theme.
7. Preserve all existing behaviour, content, progression rules and local data.
8. Leave a traceable plan and evidence trail for every acceptance criterion.

### Non-goals

- No changes to XP rules, level curve, badge rules, streak rules, quiz content, budget content or demo seed.
- No change to the `coinquest:v1:data` storage schema or `version: 1`.
- No backend, accounts service, analytics, telemetry or runtime network requests.
- No new game modes, content packs or localisation.
- No new avatar generator or rank-frame feature.
- No animation library; motion is CSS and Web Animations (see assumption A1).
- No visual fidelity requirement to the DAT_33501 PDFs beyond screen flow and content (see D12).

## 3. Decisions

| ID | Decision | Source | Affects |
|---|---|---|---|
| D1 | Adopt a "modern fintech-game" visual direction: warm off-white or near-black canvas, semantic surfaces, a refined purple/violet primary with green/mint and gold/amber accents, soft elevation, one bold hero per screen. | User, 2026-12-03 | P1–P7 |
| D2 | Use Inter for UI, body and money, and Bricolage Grotesque for display only. Remove Caveat and Baloo 2 entirely. | User, 2026-12-03 | P1–P7 |
| D3 | Build a token-based semantic design system with light and dark themes. | User (dark mode selected), 2026-12-03 | P1, P5, P6 |
| D4 | Replace the 480px shell and drawer with a responsive shell: bottom tab bar on mobile, left rail at ≥1024px. | User, 2026-12-03 | P1, P2 |
| D5 | Add a `/play` hub page so the Play tab has a real destination. | User, 2026-12-03 | P2 |
| D6 | Refresh interface copy to a professional-friendly tone; keep game names and all learning content. | User, 2026-12-03 | P2–P5, P7 |
| D7 | Use purposeful springy motion, honour `prefers-reduced-motion`, and add a Reduce motion setting. | User, 2026-12-03 | P1, P5, P6 |
| D8 | Engagement upgrades: next-best-action hero, game cards with stats, badge names on Home, weekly streak strip. | User, 2026-12-03 | P2, P6 |
| D9 | Release as 0.2.0 with `docs/releases/0.2.0.md`. | User, 2026-12-03 | P7 |
| D10 | Enforce WCAG 2.2 AA in both themes. | User, 2026-12-03 | P1–P7 |
| D11 | Keep Playwright on Chromium and add a manual cross-browser smoke pass at release. | User, 2026-12-03 | P7 |
| D12 | Treat DAT_33501 as the source of flow and content; supersede its visual direction in ADR-0007. | User, 2026-12-03 | P0, P7 |
| D13 | Store execution evidence as a repo Markdown ledger plus tracked screenshots and links; raw traces stay gitignored. | User, 2026-12-03 | All |
| D14 | Extend the existing prefs object additively; preferences remain global across accounts, as they are today. | Code-derived, `src/lib/storage.ts` | P1, P5 |
| D15 | Keep one plain-CSS stylesheet with no CSS framework or CSS Modules. | Repo convention, `README.md` | All |
| D16 | Keep the CoinQuest name, the rand coin mark and the purple/green/gold family; refine them into the new system rather than replacing the brand. | User, 2026-12-03 | P1, P2, P7 |
| D17 | First-run theme is System: with no saved preference, the effective theme follows the operating system. Light and Dark are explicit choices. | User, 2026-12-03 | P1, P5, P7 |

## 4. Assumptions to validate

These are planning assumptions, not user decisions. Revisit them at the stated gate and record any change in the decision table.

| ID | Assumption | Validate at |
|---|---|---|
| A1 | Motion can be delivered with CSS and Web Animations, with no new runtime dependency beyond fonts. | P1 gate, re-check P6 |
| A2 | Preferences stay global across accounts rather than per-account. | P5 gate |
| A3 | The desktop rail appears at ≥1024px; tablet uses the bottom bar or a condensed rail. | P1 gate |
| A4 | Demo data, badge copy and game content remain byte-for-byte unchanged. | P0 gate |
| A5 | Accessibility and performance audits are manual using browser DevTools; no new audit dependency is added. | P6 gate |
| A6 | The pre-refresh screenshots are preserved by git history at the P0 commit; no duplicate baseline image set is committed. | P0 gate |
| A7 | Node.js 22 is the supported build runtime, matching CI. | P0 gate |
| A8 | The product remains en-ZA with rand formatting. | P0 gate |
| A9 | Rollout is a branch merge and GitHub Pages deploy; there are no feature flags or staging environment. | P7 gate |
| A10 | Copy changes are limited to interface chrome; quiz prompts, explanations and budget copy stay unchanged. | P0 gate |

If an assumption is rejected, update this table, the affected decision, and the affected phase documents before continuing.

## 5. Requirements traceability

Requirement IDs are derived from the original request and the confirmed answers, not from an external specification.

| ID | Requirement |
|---|---|
| R1 | Redesign UI elements for a professional young-adult audience. |
| R2 | Make typography legible; replace the current body font. |
| R3 | Add modern, dynamic UI that encourages engagement. |
| R4 | Preserve app behaviour, local-first storage and offline support. |
| R5 | Preserve DAT_33501 screen flows and content; visual direction may change. |
| R6 | Support mobile and desktop layouts responsively. |
| R7 | Refresh interface copy to a professional-friendly tone. |
| R8 | Add dark mode and a reduced-motion preference. |
| R9 | Add next-best-action hero, game cards with stats, named badges and a weekly streak strip. |
| R10 | Add bottom-tab navigation on mobile and a `/play` hub. |
| R11 | Plan the work in traceable phases and record execution evidence. |

### Traceability matrix

| Requirement | Decisions | Phases | Primary acceptance criteria |
|---|---|---|---|
| R1 | D1, D3, D4, D6, D16 | P1–P6 | AC-P1-2, AC-P2-1, AC-P2-8, AC-P3-2, AC-P4-2, AC-P6-4 |
| R2 | D2, D3 | P1–P5 | AC-P1-1, AC-P1-2, AC-P3-2, AC-P5-5, AC-P6-4 |
| R3 | D7, D8 | P2, P6 | AC-P2-2, AC-P6-1, AC-P6-2, AC-P6-3 |
| R4 | D14 | P0, P7 | AC-P0-5, AC-P7-1, AC-P7-7, AC-P7-8 |
| R5 | D12 | P0, P7 | AC-P0-3, AC-P7-5 |
| R6 | D4 | P1, P2, P6 | AC-P1-5, AC-P2-8, AC-P6-6 |
| R7 | D6 | P2–P5, P7 | AC-P2-1, AC-P2-6, AC-P7-5 |
| R8 | D3, D7, D17 | P1, P5, P6 | AC-P5-1, AC-P5-2, AC-P5-3, AC-P6-1 |
| R9 | D8 | P2, P6 | AC-P2-2, AC-P2-3, AC-P2-4, AC-P2-5 |
| R10 | D4, D5 | P1, P2 | AC-P1-5, AC-P2-5, AC-P2-7 |
| R11 | D13 | P0, P7 | AC-P0-6, AC-P7-9 |

## 6. Phase map

| Phase | Document | Depends on | Blocks | Status | Exit gate |
|---|---|---|---|---|---|
| P0 | [Baseline and guardrails](01-baseline-and-guardrails.md) | — | P1 | Done | Baseline captured, inventory complete, guards recorded |
| P1 | [Design foundation](02-design-foundation.md) | P0 | P2, P3, P4, P5 | Done | Tokens, fonts, themes and shell primitives verified |
| P2 | [Shell, auth, Home and Play](03-shell-auth-home-play.md) | P1 | P3, P4, P5 | Ready | Navigation, auth, Home hero, streak, badges and `/play` verified |
| P3 | [Quiz experiences](04-quiz-experiences.md) | P1, P2 | P6 | Blocked | Both quiz games complete and persist XP |
| P4 | [Budget experience](05-budget-experience.md) | P1, P2 | P6 | Blocked | Map and level flow complete, unlock persists |
| P5 | [Settings and appearance](06-settings-and-appearance.md) | P1, P2 | P6 | Blocked | Theme and motion controls persist; settings intact |
| P6 | [Motion and accessibility](07-motion-and-accessibility.md) | P2, P3, P4, P5 | P7 | Blocked | Motion, contrast, keyboard and reflow audits pass |
| P7 | [Validation, docs and release](08-validation-docs-release.md) | P6 | — | Blocked | CI, docs, release and deployment verified |

```mermaid
flowchart LR
  P0[P0 Baseline] --> P1[P1 Foundation]
  P1 --> P2[P2 Shell, auth, Home, Play]
  P2 --> P3[P3 Quizzes]
  P2 --> P4[P4 Budget]
  P2 --> P5[P5 Settings]
  P3 --> P6[P6 Motion and accessibility]
  P4 --> P6
  P5 --> P6
  P6 --> P7[P7 Validation and release]
```

**Critical path:** P0 → P1 → P2 → P6 → P7.

**Parallel after P2:** P3, P4 and P5 touch mostly disjoint files and may run concurrently, subject to the file-ownership rules below. P6 starts only when all three are merged.

**Status note:** P3, P4 and P5 remain Blocked after P1 because P2 is their dependency. P1's exit gate records this deliberate deviation from its phase-document wording; the dependency table is authoritative.

**Status values:** Planned (not started) · Ready (preconditions met, can start) · In progress · Blocked (dependency or decision outstanding) · Done (exit gate signed off).

**Status update procedure:** when a phase starts or finishes, update (1) the phase document header and checkboxes, (2) this phase table, and (3) the evidence ledger gate row. A phase becomes Done only after the evidence row records the gate sign-off date and reviewer.

## 7. Execution rules

### Branch and commits

- All work happens on `feature/ui-changes`, branched from `main`.
- One logical change per commit; reference the phase and acceptance IDs in the commit body, for example `P2: rebuild Home hero (AC-P2-2)`.
- Keep commits buildable. Do not commit generated `dist/`, `test-results/` or `playwright-report/`.
- Do not merge to `main` until the P7 gate is signed off.

### File ownership

| Area | Owner rule |
|---|---|
| `src/styles/global.css` | Single integration owner per phase. Sub-agents propose selectors/patch fragments; they do not edit the file concurrently. |
| `docs/plans/ui-refresh/evidence.md` | Integrator only. Sub-agents report evidence rows; the integrator records them. |
| `docs/plans/ui-refresh/README.md` | Integrator only. |
| Phase documents | The phase owner edits only their own phase document. |
| `src/data/content.ts` | Frozen. No UI work may change content, XP constants, badge copy or budget data. |
| `src/lib/progress.ts` | Frozen unless a bug is proven; no rule changes for visual reasons. |
| `package.json` | Integrator only; dependency changes require the P1 decision check. |

### Rule of least change

Prefer rewriting styles and component markup over changing logic. If a visual requirement appears to need a progression or content change, stop and record it as an out-of-scope follow-up rather than implementing it.

### Sub-agent operating model

Sub-agent work is optional and is not started by this plan. Agent type names refer to the OpenCode `explore` and `general` sub-agents; map them to equivalent read-only and implementation roles if the plan is executed elsewhere. When used:

1. **Read-only agents** (`explore`) produce inventories and audits. They must not write files.
2. **Write agents** (`general`) may implement only the files listed in their phase's sub-agent table.
3. Every sub-agent prompt must include: the main plan link, the phase document link, the decisions that apply, files owned, files forbidden, acceptance IDs, evidence IDs to report, commands to run, and the report format.
4. Sub-agents must not edit shared docs or `global.css` unless explicitly named as the integration owner.
5. Sub-agents must not commit or push unless the integrator explicitly authorises it.
6. Required report format: summary, files changed, commands and results, acceptance criteria status, evidence rows, open issues, screenshots.
7. The integrator independently re-runs the phase gate. A sub-agent's self-report is not evidence.
8. A second read-only agent performs the P6 audits and the P7 release verification to avoid self-signoff.

## 8. Definition of done

A phase is done only when all of the following are true:

- [ ] Every task checkbox is complete or explicitly deferred with an approved reason.
- [ ] Every acceptance criterion is verified by the stated method.
- [ ] Evidence rows are recorded in the ledger with a result, date and artifact or command.
- [ ] `npm run test:run` and `npm run build` pass; `npm run test:e2e` passes for phases that touch user flows.
- [ ] Screenshots affected by the phase are recaptured and reviewed.
- [ ] Documentation required by `AGENTS.md` is updated in the same change, or the omission is justified in the phase document.
- [ ] The phase exit gate is signed off by the integrator.
- [ ] No new known accessibility or data-compatibility regression is open.

Global completion additionally requires:

- [ ] R1–R11 are all satisfied and the traceability matrix has no gaps.
- [ ] WCAG 2.2 AA checks are recorded for both themes.
- [ ] Existing `localStorage` data from 0.1.0 loads without migration.
- [ ] All quality gates in [P7](08-validation-docs-release.md#exit-gate) pass.
- [ ] The deployed 0.2.0 build is smoke-tested at the live URL.

## 9. Evidence model

- The canonical ledger is [`evidence.md`](evidence.md). Entries are append-only.
- IDs follow `EV-P<phase>-<NN>`.
- Each entry records: phase, acceptance criterion, evidence type, artifact or command, captured by, date, result.
- Allowed evidence types: commit, command output summary, screenshot, manual audit, CI run, deployment.
- Raw Playwright traces and reports stay under gitignored `test-results/` and `playwright-report/`; link to the path and CI run instead of committing them.
- Screenshots that ship in the repo are tracked under `screenshots/` and `docs/showcase/`.
- Never paste secrets, password hashes, full `localStorage` dumps containing hashes, or personal data into evidence.
- A criterion with no evidence is not met. A waived criterion requires a recorded reason and approver.

## 10. Risks

Ratings are initial planning estimates and are revisited at each gate.

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
|---|---|---|---|---|---|
| RISK-01 | The stylesheet rewrite regresses untouched screens. | High | High | One CSS owner, section-by-section rewrite, per-phase screenshot review, full e2e at P3/P4/P7. | Integrator |
| RISK-02 | Dark mode exposes hardcoded colours and fails contrast. | High | High | Semantic tokens only; audit inline SVG fills; P6 contrast audit recorded. | UI implementer |
| RISK-03 | Font swap causes FOUT, layout shift or unnoticed size increase. | Medium | Medium | Latin subsets, `font-display: swap`, record `dist` font sizes in P0 and P1. | UI implementer |
| RISK-04 | PWA precache grows or update flow breaks. | Medium | Medium | Record bundle size; verify update banner; no new network requests. | Integrator |
| RISK-05 | Copy and navigation changes break e2e tests or screenshot scripts. | High | Medium | Update tests and scripts in the same phase as the change; use semantic accessible names. | Phase owner |
| RISK-06 | Navigation restructure breaks deep links or back behaviour. | Medium | High | Keep existing routes; add `/play`; route and browser-back checks in P2. | Integrator |
| RISK-07 | Removing the drawer hides Settings or game entry points. | Medium | Medium | Tab bar plus profile menu; user-guide update; discovery check. | UI implementer |
| RISK-08 | Motion or confetti distracts, janks or harms vestibular users. | Medium | High | Tokenised durations, one burst maximum, reduced-motion override, no blocking overlay. | UI implementer |
| RISK-09 | Scope creeps into game rules or content. | Medium | High | Frozen files; rule-of-least-change; reject mixed changes. | Integrator |
| RISK-10 | Desktop layout grows unboundedly in complexity. | Medium | Medium | Mobile-first; one rail + max-width canvas; test 320/768/1024/1280/1440. | UI implementer |
| RISK-11 | Legacy prefs or data fail to load. | Low | High | Additive optional prefs with a merge default; explicit legacy test in P5. | Integrator |
| RISK-12 | Version drifts between `package.json`, `APP_VERSION` and release notes. | Medium | Low | Single P7 checklist; `rg` check before merge. | Release owner |
| RISK-13 | Plan drifts from execution. | Medium | Medium | Evidence ledger, gate sign-off, traceability matrix re-check at P7. | Integrator |
| RISK-14 | Concurrent sub-agents conflict on shared files. | Medium | Medium | File ownership table; merge order; single CSS owner. | Integrator |
| RISK-15 | Bricolage Grotesque is used at small sizes and hurts legibility. | Medium | Medium | Restrict to ≥20px display roles; review at 320px in P1/P2. | UI implementer |
| RISK-16 | Wrong theme flashes before React mounts. | Medium | Medium | Inline pre-paint bootstrap in `index.html`; hard-reload test in P5. | UI implementer |

## 11. Migration and rollout

### Data compatibility

- No storage migration is planned. `coinquest:v1:data` keeps `version: 1` and its current shape.
- `coinquest:v1:prefs` gains optional `theme` and `reduceMotion` fields. `loadPrefs()` must merge defaults so a stored `{ "sound": true }` object still works.
- `coinquest:v1:session` is unchanged.
- Existing accounts, progress, badges and demo data must load unchanged. This is a P0/P5/P7 check.
- Rolling back the UI must remain safe because neither schema changes. The old build ignores unknown prefs fields.

### Routes

- Existing routes stay: `/`, `/login`, `/signup`, `/badges/:badgeId`, `/settings`, `/play/general-knowledge`, `/play/quick-time-choice`, `/budget`, `/budget/:levelId`.
- Add `/play`. Because the app uses `HashRouter`, no hosting rewrite is needed.
- Keep deep-link and browser-back behaviour intact.

### Deployment

- Validation happens on the feature branch with `npm run preview`.
- Merge to `main` triggers `.github/workflows/deploy.yml`, which runs unit tests and the build, then deploys to GitHub Pages.
- PWA updates remain prompt-based (`vite.config.ts`); no forced reload.
- Verify the live URL after deployment, as well as the update banner behaviour.

### Rollback

- Revert the merge commit on `main` and let the deploy workflow republish the previous build.
- Because no storage schema changed, rollback does not corrupt user data.
- Record the rollback command and the last known-good commit in P7 evidence.
- A rollback also reverts the documentation and screenshots, so re-run the release checklist after any redeploy.

## 12. Validation strategy

### Automated gates

| Command | Purpose | Required phases |
|---|---|---|
| `npm ci` | Reproducible install | P0, P7 |
| `npm run test:run` | Vitest unit tests | P0, P1–P7 |
| `npm run build` | Typecheck plus production build | P0–P7 |
| `npm run test:e2e` | Playwright smoke suite (Chromium) | P0, P2–P4, P6, P7 |
| `npm run screenshots` | Review screenshots; preview server must be running | P0, P1–P5, P7 |
| `npm run preview` | Local production preview | P0, P7 |

### Manual matrix

| Dimension | Values |
|---|---|
| Viewport | 320×720, 390×844, 768×1024, 1024×768, 1280×800, 1440×900 |
| Theme | Light, dark, system-follows-OS |
| Motion | Default, OS reduced motion, app toggle on |
| Browser | Chromium (CI), Android Chrome, iOS Safari, Firefox, Edge |
| Zoom | 200% at 1280×800 |
| Keyboard | Tab/Shift+Tab, Enter/Space, Escape |
| Offline | Reload while offline after install; navigate and play one round |
| Data | Demo account, fresh account, legacy 0.1.0 prefs, reset and restore |

### Audit requirements

- WCAG 2.2 AA: 4.5:1 body text, 3:1 large text and UI components, visible focus, keyboard operability, 44px targets, reduced motion, reflow at 320px, no colour-only meaning.
- Record measured contrast values and the audit method in the evidence ledger.
- Record the P0 Lighthouse baseline and the P6 comparison. Do not accept an unexplained regression.
- Confirm no runtime network requests in DevTools on first load and after install.

## 13. Documentation deliverables

| Document | Change | Phase |
|---|---|---|
| `README.md` | Font table and acknowledgement already updated in P1; styling paragraph, feature list and screenshots in P7. | P1, P7 |
| `CHANGELOG.md` | Unreleased entries during work; move to 0.2.0 at release. | P2–P7 |
| `docs/releases/0.2.0.md` | New release notes. | P7 |
| `docs/user-guide.md` | Navigation, `/play`, theme and motion settings, renamed controls. | P7 |
| `docs/admin-guide.md` | Prefs shape, font assets, screenshot and deploy operations. | P7 |
| `docs/adr/0007-token-based-ui-and-theme.md` | New record superseding the DAT_33501 visual direction. | P7 |
| `docs/adr/index.md` | Add ADR-0007 row. | P7 |
| `docs/showcase/*` | Regenerate config, screens and tour assets if the showcase is retained. | P7 |
| `docs/plans/ui-refresh/*` | Status updates and evidence during execution. | All |

The ADR must follow the existing frontmatter and section structure (`id`, `applies_to`, `status`, `Agent Rules`, `Verify`, context, options, outcome, links). It records: semantic tokens, self-hosted variable fonts, light/dark/system themes, bottom-tab navigation, and the deliberate departure from the prototype's visual style.

## 14. Open questions

Resolved with the user on 2026-12-03:

- Visual direction: modern fintech-game.
- Typography: Inter + Bricolage Grotesque; remove Caveat.
- Navigation: bottom tab bar plus `/play`.
- Copy: professional-friendly refresh.
- Motion: purposeful and springy, with a Settings toggle.
- Scope: next-best-action hero, game cards with stats, badge names, weekly streak strip, dark mode.
- Version: 0.2.0.
- Accessibility: WCAG 2.2 AA.
- Browser coverage: Chromium CI plus manual cross-browser.
- Prototype fidelity: flow and content only; visual direction superseded.
- Evidence: Markdown ledger plus links.
- Brand: keep the coin mark and purple/green/gold family, refined.
- Initial theme: System when no preference is saved.

No blocking open questions remain. Assumptions A1–A10 must be confirmed at the stated gates.
