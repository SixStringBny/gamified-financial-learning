# Phase 1 — Design Foundation

[Main plan](README.md) · [Evidence ledger](evidence.md#p1) · Previous: [Phase 0](01-baseline-and-guardrails.md) · Next: [Phase 2](03-shell-auth-home-play.md)

| Field | Value |
|---|---|
| Phase ID | P1 |
| Status | Done (gate signed 2026-12-03) |
| Depends on | P0 |
| Blocks | P2, P3, P4, P5 |
| Requirements | R1, R2, R3, R4, R6, R8, R10 |
| Decisions | D1, D2, D3, D4, D7, D10, D14, D15, D16, D17 |
| Owner | Integrator plus CSS owner |
| Estimated shape | Large: dependency swap, stylesheet foundation, theme plumbing, shell |
| Exit gate | [Gate P1](#exit-gate) |

## Objective

Replace the decorative type system with Inter and Bricolage Grotesque, establish semantic tokens for both themes, and install the responsive shell and primitives that every later phase consumes. After P1 the app will look partially migrated: the foundation and navigation are new, while most screens still use old layout patterns. That is expected.

## Scope

### In scope

- Font dependencies, imports, family tokens and fallbacks.
- Light, dark and system theme tokens, plus the pre-paint theme bootstrap.
- Type scale, spacing, radius, elevation, motion and layout tokens.
- Base element styles and shared primitives.
- Icon additions and normalisation.
- Mobile tab bar, desktop rail, shell layout and skip link.
- A minimal `/play` placeholder route so the Play tab never dead-ends.
- Additive prefs for theme and reduced motion.
- Unit test for legacy prefs loading.

### Out of scope

- Final Home, auth, quiz, budget or settings layouts. Those are P2–P5.
- Copy refresh beyond navigation labels needed by the shell.
- Confetti, count-up and per-component motion choreography. Those are P6.
- Full contrast audit and cross-browser validation. Those are P6/P7.
- Any change to game rules, content or storage schema.

## Preconditions

- [x] P0 gate signed off.
- [x] Baseline commit, font package versions, licence check and subset paths are available.
- [x] The UI inventory lists every file that sets a font family or raw colour.
- [x] D1–D4, D7, D10, D14 and D15 are still accepted.
- [x] Assumptions A1 and A3 are confirmed or amended.

## Work breakdown

### Task P1-1 — Swap the font system

- [x] Add `@fontsource-variable/inter` and `@fontsource-variable/bricolage-grotesque` at the versions verified in P0.
- [x] Remove `@fontsource/baloo-2` and `@fontsource/caveat` from `package.json` and the lockfile.
- [x] Update `src/main.tsx` to import only the latin variable subset files, with normal weights.
- [x] Verify the exact family names exported by the packages (variable packages commonly expose names such as `Inter Variable` and `Bricolage Grotesque Variable`) and use those exact names in tokens. Do not guess.
- [x] Confirm the packaged CSS uses `font-display: swap`, or add a local `@font-face` override that does.
- [x] Define `--font-sans`, `--font-display`, and a numeric fallback stack. Ensure tabular numerals are enabled for money and stats.
- [x] Update `src/components/Coin.tsx` and any remaining inline `fontFamily` usage.
- [x] Update `showcase.config.yaml` font family so generated assets do not reference Baloo 2.
- [x] Remove all Baloo 2 and Caveat references outside historical documentation and plan files.
- [x] Confirm no external font request is made at runtime.

**Covers:** R2, R4, D2, AC-P1-1

### Task P1-2 — Define semantic tokens

Create the token sections at the top of `src/styles/global.css`. Keep the stylesheet single-file and add a table of contents comment so later phases can navigate it.

- [x] Colour roles, light and dark: `canvas`, `surface`, `surface-raised`, `surface-sunken`, `ink`, `ink-muted`, `ink-subtle`, `line`, `line-strong`, `primary`, `primary-hover`, `primary-ink`, `primary-soft`, `mint`, `mint-soft`, `amber`, `amber-soft`, `danger`, `danger-soft`, `focus`, `overlay`, and the hero gradient.
- [x] Retain the purple primary, green/mint support and gold/amber reward accent as a refined family; the rand coin remains the brand anchor (D16).
- [x] Document contrast intent for each text/surface pairing in a comment.
- [x] Type scale: display XL/LG, h1, h2, h3, body LG/body/body SM, label, eyebrow and money LG/MD. Use `clamp()` where the layout is responsive.
- [x] Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 56, 72.
- [x] Radius: control 12, card 16, panel 24, pill 999.
- [x] Elevation: resting, raised, overlay, focus ring.
- [x] Motion: fast 120ms, base 180ms, slow 260ms, celebratory 420ms; standard ease-out, spring, and press easing; distance tokens for lift and slide.
- [x] Layout: mobile content padding, max phone width, desktop rail width, content max width, tab bar height, safe-area handling.
- [x] Z-index: base, header, tab bar, sheet, dialog, toast.
- [x] Set `color-scheme` for each theme.
- [x] Remove legacy tokens only when no later phase still references them; otherwise mark them deprecated with a removal phase.

**Covers:** R1, R2, R8, D1, D3, D10, AC-P1-2

### Task P1-3 — Apply theme and motion preferences

- [x] Extend `Prefs` in `src/lib/storage.ts` with `theme?: 'system' | 'light' | 'dark'` and `reduceMotion?: boolean`.
- [x] Keep the stored value backward compatible: `loadPrefs()` must merge defaults so `{ "sound": true }` still yields a complete object.
- [x] Add `setTheme` and `setReduceMotion` to `AppContext` alongside `setSound`.
- [x] Apply `data-theme` and `data-motion` to `<html>` from a single effect.
- [x] Default to `system` when no valid preference is saved, and keep that default in both the pre-paint script and React.
- [x] Add a small pre-paint inline script in `index.html` that reads the prefs key, sets the attributes before first paint, and falls back safely if storage is unavailable.
- [x] Set `<meta name="theme-color">` for light and dark, and keep it in step with the effective theme, including when the system theme changes while `theme` is `system`.
- [x] Ensure `data-theme="system"` follows `prefers-color-scheme` in CSS without a React re-render; JS is only needed for the meta colour.
- [x] Add or update a unit test for legacy prefs and the new defaults.
- [x] Verify a hard reload in both themes shows no flash of the wrong canvas.

**Covers:** R4, R8, D3, D7, D14, D17, AC-P1-3

### Task P1-4 — Build shared primitives

Implement these in the stylesheet and use them in the shell. Do not restyle every existing screen yet.

- [x] Button: primary gradient, secondary outlined, ghost, danger; block and small variants; loading and disabled states; press depth.
- [x] Icon button: 44×44 minimum, focus ring, tooltip via `aria-label`.
- [x] Field: label above input, helper and error slots, 16px input text, focus ring, disabled state, textarea variant.
- [x] Card and panel: surface, radius, border and elevation variants.
- [x] Chip and status pill: neutral, primary, mint, amber, danger.
- [x] Segmented control: keyboard arrows, `aria-pressed` or radiogroup semantics, selected state.
- [x] Switch: `role="switch"`, checked state, visible focus, label association.
- [x] Divider, skeleton and empty-state primitives.
- [x] Hover states only inside `@media (hover: hover) and (pointer: fine)`.
- [x] Every interactive primitive meets the 44px target and has a visible focus state.
- [x] Add a comment block listing the primitive class names and intended use.

**Covers:** R1, R6, D1, D3, D10, AC-P1-4

### Task P1-5 — Rebuild the shell and navigation

- [x] Create `src/components/TabBar.tsx` with Home (`/`), Play (`/play`), Budget (`/budget`) and Settings (`/settings`).
- [x] Create `src/components/SideRail.tsx` with the same destinations for ≥1024px.
- [x] Rewrite `src/components/ShellLayout.tsx` to render the mobile header, the outlet, the tab bar and the desktop rail.
- [x] Mark the active destination with `aria-current="page"`; do not rely on colour alone.
- [x] Add a skip link to the main content and a visible-on-focus style.
- [x] Keep the profile trigger and level indicator in the mobile header; the menu itself is rewritten in P2.
- [x] Remove `Drawer.tsx` and its usage. Ensure no remaining "Open menu" control.
- [x] Add a minimal `src/pages/PlayPage.tsx` placeholder with an accessible heading and route, wired in `App.tsx`. It is replaced in P2.
- [x] Ensure the tab bar respects `env(safe-area-inset-bottom)` and does not cover page actions.
- [x] Ensure desktop content is centred in a max-width canvas beside the rail.
- [x] Verify browser back, direct hash URLs and the `/play` placeholder route.
- [x] Reduce the legacy `.app-shell` 480px constraint without breaking untouched screens; document temporary layout compromises for P2–P5.

**Covers:** R6, R10, D4, D5, AC-P1-5

### Task P1-6 — Normalise the icon set

- [x] Audit `src/components/Icons.tsx` for inconsistent stroke widths, viewBoxes and fills.
- [x] Add the navigation icons: Home, Play/grid, Budget/wallet, Settings, and the header/profile affordances needed by later phases.
- [x] Add state icons: Flame, ArrowRight, Check, Close, Chevron, Sun, Moon, Monitor.
- [x] Use `currentColor` only; remove hardcoded colours that would break dark mode.
- [x] Keep existing icon exports stable where possible to reduce churn.

**Covers:** R1, R8, D1, D3, AC-P1-4

### Task P1-7 — Quality checks and documentation for the phase

- [x] Run `npm run test:run` and `npm run build`; record results.
- [x] Run a route smoke of `/`, `/play`, `/budget` and `/settings` in the preview build.
- [x] Capture shell screenshots in light and dark at 390×844 and 1280×800.
- [x] Record assumption decisions A1 and A3 in the evidence ledger.
- [x] Do not add a 0.2.0 changelog entry yet; P1 is an intermediate branch state. Note the pending user-visible entry in the phase handoff.
- [x] Update this phase's checkboxes and status.

**Covers:** R11, AC-P1-7, AC-P1-8

## Execution record — 2026-12-03

Captured by the Integrator (OpenCode agent) on `feature/ui-changes`. Implementation commit:
`c45fe75` — `P1: install design foundation, themes and responsive shell`. The work was done on the
integrator working tree, not by sub-agents.

### Outcome

The font system, semantic tokens, theme plumbing, shared primitives, icon set and responsive shell are
in place. Screens other than the shell are intentionally still on their old layout patterns; P2–P5
consume the new foundation.

### P1-1 — Fonts (AC-P1-1)

| Item | Result |
|---|---|
| Packages | `@fontsource-variable/inter@5.3.0`, `@fontsource-variable/bricolage-grotesque@5.3.0`; `@fontsource/baloo-2` and `@fontsource/caveat` removed from `package.json` and the lockfile |
| Family names | `Inter Variable` and `Bricolage Grotesque Variable` (read from the package CSS, not guessed) |
| Import path | `src/styles/fonts.css` declares two local `@font-face` rules pointing at the packaged latin woff2 files; `src/main.tsx` imports `fonts.css` before `global.css` |
| Font assets | Built output ships only `inter-latin-wght-normal` (47.13 KiB) and `bricolage-grotesque-latin-wght-normal` (40.38 KiB) = **87.51 KiB**, down from 155.75 KiB of woff2 |
| Display rule | Bricolage Grotesque is restricted to ≥20px headings; every small legacy label, control and body style that previously used `var(--font-display)` now uses `var(--font-sans)` |
| Inline SVGs | `Coin.tsx` and `StreakCard.tsx` now use Inter |
| Showcase | `showcase.config.yaml` overlay font is Inter |
| Network | Playwright request log on login + demo home: **0 external requests**; `document.fonts` reports both families `loaded` |
| Leftovers | Baloo/Caveat remain only in historical `CHANGELOG.md`, P0 baseline records and plan files; none in application, showcase or README sources |

### P1-2 — Tokens and themes (AC-P1-2, AC-P1-6)

`src/styles/global.css` now opens with a four-part table of contents and a token layer covering colour,
type, spacing, radius, elevation, motion, layout and z-index. Legacy names (`--purple`, `--paper`,
`--white`, `--muted`, …) alias semantic tokens so partially migrated screens follow the theme.

Measured WCAG ratios (sRGB, computed from token values):

| Pair | Light | Dark |
|---|---|---|
| ink on canvas | 16.25:1 | 17.64:1 |
| ink-muted on canvas | 7.00:1 | 10.37:1 |
| ink-subtle on canvas | 4.85:1 | 6.73:1 |
| primary on surface/canvas | 7.10:1 | 7.12:1 |
| primary-ink on primary | 7.10:1 | 6.65:1 |
| mint on surface/canvas | 5.48:1 | 10.07:1 |
| amber on surface/canvas | 5.93:1 | 11.60:1 |
| danger on surface/canvas | 6.57:1 | 7.00:1 |
| focus on canvas | 4.70:1 | 10.74:1 |
| primary on primary-soft | 5.87:1 | 5.59:1 |

`color-scheme` is `light` for the default/light theme and `dark` for dark and system-dark. Reduced motion
is honoured by the OS media query and by `:root[data-motion='reduce']`. The stylesheet includes hover
gating for fine pointers, a 320px reflow guard and tabular numerals for money, XP and timers.

### P1-3 — Theme and motion preferences (AC-P1-3)

- `Prefs` is now `{ sound, theme, reduceMotion }` with `DEFAULT_PREFS = { sound: true, theme: 'system', reduceMotion: false }`.
- `loadPrefs()` merges defaults and rejects unknown theme values, so legacy `{ "sound": true }` still loads.
- `AppContext` exposes `setTheme` and `setReduceMotion`; one effect writes `data-theme` and `data-motion` to `<html>` and keeps `meta[name="theme-color"]` in step (listening to `prefers-color-scheme` while the theme is System).
- `index.html` runs a pre-paint script that reads `coinquest:v1:prefs`, validates it, sets the attributes and the theme colour before first paint, and falls back to System if storage is unavailable.
- Verified: first run is `theme="system"`, `motion="default"`; a dark OS context resolves to `color-scheme: dark` with canvas `rgb(15, 12, 22)` and meta `#0f0c16`; a hard reload in both themes paints the correct canvas.

### P1-4 — Shared primitives (AC-P1-4)

Added and documented: `.btn` variants (primary gradient, secondary, ghost, danger, gold, block, small,
loading/disabled), `.icon-button` (44×44), `.field` with helper/error/disabled, `.card`/`.panel`
variants, `.status-pill`, `.chip` variants, `.segmented`, `.switch`, `.divider`, `.skeleton` and
`.empty-state`. All targets are at least 44px, use token colours and expose a visible focus ring;
hover rules are limited to `@media (hover: hover) and (pointer: fine)`.

### P1-5 — Shell and navigation (AC-P1-5)

- New `TabBar.tsx` (Home, Play, Budget, Settings) below 1024px and `SideRail.tsx` at ≥1024px, both using `NavLink` so the active destination gets `aria-current="page"` and a non-colour indicator.
- `ShellLayout.tsx` renders the skip link, rail, sticky header with brand/profile/level, main outlet and tab bar. The tab bar respects `env(safe-area-inset-bottom)` and the main area reserves its height.
- `Drawer.tsx` and all drawer CSS were deleted; no "Open menu" control remains in the app.
- `/play` is wired to a placeholder `PlayPage` with an accessible heading and direct links to the three games. P2 replaces it with the hub.
- Desktop content is centred in `--content-max` beside the rail; no horizontal overflow at 320, 390, 768, 1024, 1280 or 1440px.
- Route smoke: `/#/`, `/#/play`, `/#/budget`, `/#/settings` all render; browser Back returns to the previous tab destination. Skip link is the first Tab stop and moves focus to `#main-content`.

### P1-6 — Icons

`Icons.tsx` keeps the existing 24×24, 1.9-stroke, round-cap base and adds Home, Play, Wallet, Settings,
Flame, ArrowRight, ChevronRight, ChevronDown, Sun, Moon and Monitor. No icon sets a literal colour; all
use `currentColor` or token-valued props.

### P1-7 — Quality and assets (AC-P1-7, AC-P1-8)

| Check | Result |
|---|---|
| `npm run test:run` | 4 files, **33/33 tests pass** (includes four new legacy/default prefs tests) |
| `npm run build` | exit 0; 69 modules; CSS 43.59 KiB (gzip 9.41 KiB); JS 338.28 KiB (gzip 106.56 KiB) |
| `npm run test:e2e` | **5/5 pass** in 16.4 s |
| `dist` | 13 files / 585.10 KiB (P0: 21 files / 826.04 KiB); PWA precache 568.57 KiB |
| Screenshots | `screenshots/p1-shell-light-390.png`, `p1-shell-dark-390.png` (390×844, DPR 2) and `p1-shell-light-1280.png`, `p1-shell-dark-1280.png` (1280×800) |

The screenshot pass used a temporary Playwright script, deliberately not committing a copy-coupled
screenshot flow; `scripts/screenshots.mjs` remains P2's to rewrite.

### Assumptions confirmed

| ID | Result |
|---|---|
| A1 | **Confirmed** — motion is plain CSS (transitions, keyframes, Web Animations not yet needed); the only new runtime dependency is the two font packages. |
| A3 | **Confirmed** — rail appears at ≥1024px; below that the bottom tab bar is used; 768px was checked with the tab bar. |

### Deviations and notes for the gate

1. **Phase statuses:** P2 is moved to Ready. P3–P5 stay Blocked because their dependency tables require P2; they are *not* advanced early even though this phase's exit-gate wording lists all four. This is deliberate to keep the critical path honest.
2. **README:** the font table and acknowledgement were updated in P1 because AC-P1-1 requires no Baloo/Caveat references outside historical docs. The rest of the README refresh (features, screenshots, styling paragraph) stays in P7.
3. **CHANGELOG:** no entry yet, as P1 is an intermediate branch state. P2 must add the user-visible entry once navigation lands.
4. **P3–P5 leftovers:** raw screen-specific colours and small legacy type sizes remain in the old screen sections of `global.css`; each owning phase replaces them with tokens. They are listed in the handoff below.
5. **Screenshot evidence:** the four PNGs are tracked; raw Playwright traces remain gitignored.

## Sub-agent opportunities

Do not start these automatically.

| Task | Agent type | Parallel with | Owns | Must not touch | Deliverable | Merge order |
|---|---|---|---|---|---|---|
| Font swap and family verification | `general` | P1-2, P1-6 | `package.json`, lockfile, `src/main.tsx`, `Coin.tsx`, `showcase.config.yaml` | `global.css`, `index.html`, pages | Build-ready font diff and proof of no external requests | First; unblocks CSS |
| Token and base-style author | `general` (CSS owner) | P1-1, P1-6 | Token and base sections of `global.css` | All TSX except none; no other CSS writer | Token tables and primitives | Second; single CSS writer |
| Icon normalisation | `general` | P1-1, P1-2 | `src/components/Icons.tsx` | `global.css`, shell files | Icon set and audit | Third |
| Shell and navigation | `general` | P1-1 | `ShellLayout.tsx`, `TabBar.tsx`, `SideRail.tsx`, `PlayPage.tsx`, `App.tsx` | `global.css`, `Icons.tsx` | Working responsive shell | Fourth, after icons and tokens |
| Theme plumbing | `general` | Font and CSS tracks | `storage.ts`, `AppContext.tsx`, `index.html` | `global.css` tokens (consume them), pages | Theme/motion persistence and pre-paint script | Fifth, integrated by the CSS owner |
| Read-only legibility gate | `explore` | — | None | All files | Check that no body text is below 16px and no cursive/display text is used for body | Before gate |

**Conflict rules:** the CSS owner is the only writer to `global.css`. The shell agent must not add ad-hoc colours; it consumes tokens. The theme agent owns `index.html` exclusively in this phase. No agent edits `evidence.md`.

## Acceptance criteria

| ID | Criterion | Verification | Evidence |
|---|---|---|---|
| AC-P1-1 | Inter and Bricolage Grotesque are installed and used; Baloo 2 and Caveat are gone; no runtime font request exists. | `rg` for font names; DevTools network log; build passes. | EV-P1-01 |
| AC-P1-2 | Semantic tokens exist for light and dark, covering colour, type, space, radius, elevation, motion and layout. | Token inventory review; no new raw palette literals in primitives. | EV-P1-02 |
| AC-P1-3 | Theme and reduced-motion prefs persist, apply pre-paint, default to System and remain backward compatible. | Hard reload in light/dark; legacy prefs unit test; meta colour check; first-run default check. | EV-P1-03 |
| AC-P1-4 | Shared primitives support default, hover, press, focus, disabled and dark states at 44px. | Visual and keyboard inspection; class inventory. | EV-P1-04 |
| AC-P1-5 | Mobile tab bar and desktop rail navigate to all four destinations, show active state and never dead-end. | Route smoke, `aria-current` check, browser back. | EV-P1-05 |
| AC-P1-6 | Reduced motion is honoured by base styles; both themes set `color-scheme`. | Attribute matrix check. | EV-P1-02 |
| AC-P1-7 | Unit tests and build pass with the new dependencies. | `npm run test:run`, `npm run build`. | EV-P1-06 |
| AC-P1-8 | Shell screenshots exist in light and dark at mobile and desktop widths. | Screenshot review. | EV-P1-07 |

## Exit gate

- [x] AC-P1-1 to AC-P1-8 pass with evidence.
- [x] The coin mark and purple/green/gold family are retained and refined (D16).
- [x] The first-run theme is System (D17).
- [x] No Baloo 2 or Caveat references remain in application or showcase sources.
- [x] Light and dark canvases render correctly with no theme flash on hard reload.
- [x] Tab bar and rail work at 320, 390, 768, 1024 and 1280px without horizontal scroll.
- [x] Assumptions A1 and A3 are confirmed; any change is reflected in the main plan.
- [x] No game, content or progression file changed.
- [x] P2 is changed from Blocked to **Ready**. P3, P4 and P5 remain **Blocked** by P2 as their dependency tables require (recorded as a deliberate deviation in the execution record).
- [x] Integrator signs EV-P1-GATE.

## Handoff to Phase 2

| Item | Value |
|---|---|
| Fonts | `Inter Variable` and `Bricolage Grotesque Variable`; import `src/styles/fonts.css` from `src/main.tsx`; tokens are `--font-sans` and `--font-display` |
| Tokens | `src/styles/global.css` section 01: semantic colour (light, dark, system), type scale, spacing 4–72, radii, elevation, motion, layout and z-index. Legacy names alias tokens for screens still being migrated. |
| Attribute contract | `<html data-theme="system \| light \| dark" data-motion="default \| reduce">`; prefs key `coinquest:v1:prefs`; shape `{ sound, theme, reduceMotion }`; defaults `{ true, 'system', false }`; pre-paint bootstrap in `index.html` |
| Shell | `ShellLayout` → skip link + `SideRail` (≥1024px) + sticky header (brand, profile trigger `[data-profile-trigger]`, level bar) + `<main id="main-content">` + `TabBar` (<1024px) + `ProfileMenu`. Tab bar reserves `--tab-bar-height` and safe-area inset. |
| Placeholder route | `/play` → `src/pages/PlayPage.tsx`; replace with the real hub and keep `/play` as the TabBar target |
| Navigation | `src/components/nav.ts` is the single destination list (Home, Play, Budget, Settings); `NavLink` supplies `aria-current="page"` |
| Legacy selectors for P2–P5 | P2: `.auth*`, `.home*`, `.badge-strip*`, `.badge-tile*`, `.streak-card*`, `.game-orb*`, `.profile-menu*`, `.toast`, `.refresh-banner`, `.level-bar`; P3: `.question-card*`, `.option*`, `.feedback*`, `.result*`, `.game-intro*`, `.qtc-timer`, `.skip-button`; P4: `.budget-*`, `.stepper`, `.text-back`; P5: `.settings-*`, `.sheet*`, `.dialog*`, `.toggle`, `.chip*`. `.btn--gold` and the `.auth` 480px column are also temporary. |
| Pending changelog entry | P2 should add under `[Unreleased] → Changed`: “Replaced the decorative Baloo 2/Caveat type system with self-hosted Inter and Bricolage Grotesque, added light/dark/system themes, and introduced the responsive bottom-tab and desktop-rail shell.” |
| Screenshot script | `scripts/screenshots.mjs` and `e2e/app.spec.ts` still reference the old drawer/copy; P2 owns both (RISK-05). |

## Risks specific to this phase

- **Wrong family name:** fontsource variable packages may expose suffixed family names. Mitigation: read the package CSS, not blog posts.
- **Token sprawl:** too many roles create inconsistency. Mitigation: role names, not colour names; review the inventory at the gate.
- **CSS conflict:** concurrent writers corrupt the stylesheet. Mitigation: one CSS owner, no exceptions.
- **Temporary layout breakage:** removing the 480px shell affects untouched pages. Mitigation: keep a temporary wrapper and list every page for P2–P5 migration.
- **Pre-paint script drift:** inline script diverges from React logic. Mitigation: centralise key names and cover with the legacy prefs test plus a hard-reload check.
