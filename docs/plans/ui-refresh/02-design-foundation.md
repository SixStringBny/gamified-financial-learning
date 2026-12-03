# Phase 1 — Design Foundation

[Main plan](README.md) · [Evidence ledger](evidence.md#p1) · Previous: [Phase 0](01-baseline-and-guardrails.md) · Next: [Phase 2](03-shell-auth-home-play.md)

| Field | Value |
|---|---|
| Phase ID | P1 |
| Status | Blocked by P0 |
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

- [ ] P0 gate signed off.
- [ ] Baseline commit, font package versions, licence check and subset paths are available.
- [ ] The UI inventory lists every file that sets a font family or raw colour.
- [ ] D1–D4, D7, D10, D14 and D15 are still accepted.
- [ ] Assumptions A1 and A3 are confirmed or amended.

## Work breakdown

### Task P1-1 — Swap the font system

- [ ] Add `@fontsource-variable/inter` and `@fontsource-variable/bricolage-grotesque` at the versions verified in P0.
- [ ] Remove `@fontsource/baloo-2` and `@fontsource/caveat` from `package.json` and the lockfile.
- [ ] Update `src/main.tsx` to import only the latin variable subset files, with normal weights.
- [ ] Verify the exact family names exported by the packages (variable packages commonly expose names such as `Inter Variable` and `Bricolage Grotesque Variable`) and use those exact names in tokens. Do not guess.
- [ ] Confirm the packaged CSS uses `font-display: swap`, or add a local `@font-face` override that does.
- [ ] Define `--font-sans`, `--font-display`, and a numeric fallback stack. Ensure tabular numerals are enabled for money and stats.
- [ ] Update `src/components/Coin.tsx` and any remaining inline `fontFamily` usage.
- [ ] Update `showcase.config.yaml` font family so generated assets do not reference Baloo 2.
- [ ] Remove all Baloo 2 and Caveat references outside historical documentation and plan files.
- [ ] Confirm no external font request is made at runtime.

**Covers:** R2, R4, D2, AC-P1-1

### Task P1-2 — Define semantic tokens

Create the token sections at the top of `src/styles/global.css`. Keep the stylesheet single-file and add a table of contents comment so later phases can navigate it.

- [ ] Colour roles, light and dark: `canvas`, `surface`, `surface-raised`, `surface-sunken`, `ink`, `ink-muted`, `ink-subtle`, `line`, `line-strong`, `primary`, `primary-hover`, `primary-ink`, `primary-soft`, `mint`, `mint-soft`, `amber`, `amber-soft`, `danger`, `danger-soft`, `focus`, `overlay`, and the hero gradient.
- [ ] Retain the purple primary, green/mint support and gold/amber reward accent as a refined family; the rand coin remains the brand anchor (D16).
- [ ] Document contrast intent for each text/surface pairing in a comment.
- [ ] Type scale: display XL/LG, h1, h2, h3, body LG/body/body SM, label, eyebrow and money LG/MD. Use `clamp()` where the layout is responsive.
- [ ] Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 56, 72.
- [ ] Radius: control 12, card 16, panel 24, pill 999.
- [ ] Elevation: resting, raised, overlay, focus ring.
- [ ] Motion: fast 120ms, base 180ms, slow 260ms, celebratory 420ms; standard ease-out, spring, and press easing; distance tokens for lift and slide.
- [ ] Layout: mobile content padding, max phone width, desktop rail width, content max width, tab bar height, safe-area handling.
- [ ] Z-index: base, header, tab bar, sheet, dialog, toast.
- [ ] Set `color-scheme` for each theme.
- [ ] Remove legacy tokens only when no later phase still references them; otherwise mark them deprecated with a removal phase.

**Covers:** R1, R2, R8, D1, D3, D10, AC-P1-2

### Task P1-3 — Apply theme and motion preferences

- [ ] Extend `Prefs` in `src/lib/storage.ts` with `theme?: 'system' | 'light' | 'dark'` and `reduceMotion?: boolean`.
- [ ] Keep the stored value backward compatible: `loadPrefs()` must merge defaults so `{ "sound": true }` still yields a complete object.
- [ ] Add `setTheme` and `setReduceMotion` to `AppContext` alongside `setSound`.
- [ ] Apply `data-theme` and `data-motion` to `<html>` from a single effect.
- [ ] Default to `system` when no valid preference is saved, and keep that default in both the pre-paint script and React.
- [ ] Add a small pre-paint inline script in `index.html` that reads the prefs key, sets the attributes before first paint, and falls back safely if storage is unavailable.
- [ ] Set `<meta name="theme-color">` for light and dark, and keep it in step with the effective theme, including when the system theme changes while `theme` is `system`.
- [ ] Ensure `data-theme="system"` follows `prefers-color-scheme` in CSS without a React re-render; JS is only needed for the meta colour.
- [ ] Add or update a unit test for legacy prefs and the new defaults.
- [ ] Verify a hard reload in both themes shows no flash of the wrong canvas.

**Covers:** R4, R8, D3, D7, D14, D17, AC-P1-3

### Task P1-4 — Build shared primitives

Implement these in the stylesheet and use them in the shell. Do not restyle every existing screen yet.

- [ ] Button: primary gradient, secondary outlined, ghost, danger; block and small variants; loading and disabled states; press depth.
- [ ] Icon button: 44×44 minimum, focus ring, tooltip via `aria-label`.
- [ ] Field: label above input, helper and error slots, 16px input text, focus ring, disabled state, textarea variant.
- [ ] Card and panel: surface, radius, border and elevation variants.
- [ ] Chip and status pill: neutral, primary, mint, amber, danger.
- [ ] Segmented control: keyboard arrows, `aria-pressed` or radiogroup semantics, selected state.
- [ ] Switch: `role="switch"`, checked state, visible focus, label association.
- [ ] Divider, skeleton and empty-state primitives.
- [ ] Hover states only inside `@media (hover: hover) and (pointer: fine)`.
- [ ] Every interactive primitive meets the 44px target and has a visible focus state.
- [ ] Add a comment block listing the primitive class names and intended use.

**Covers:** R1, R6, D1, D3, D10, AC-P1-4

### Task P1-5 — Rebuild the shell and navigation

- [ ] Create `src/components/TabBar.tsx` with Home (`/`), Play (`/play`), Budget (`/budget`) and Settings (`/settings`).
- [ ] Create `src/components/SideRail.tsx` with the same destinations for ≥1024px.
- [ ] Rewrite `src/components/ShellLayout.tsx` to render the mobile header, the outlet, the tab bar and the desktop rail.
- [ ] Mark the active destination with `aria-current="page"`; do not rely on colour alone.
- [ ] Add a skip link to the main content and a visible-on-focus style.
- [ ] Keep the profile trigger and level indicator in the mobile header; the menu itself is rewritten in P2.
- [ ] Remove `Drawer.tsx` and its usage. Ensure no remaining "Open menu" control.
- [ ] Add a minimal `src/pages/PlayPage.tsx` placeholder with an accessible heading and route, wired in `App.tsx`. It is replaced in P2.
- [ ] Ensure the tab bar respects `env(safe-area-inset-bottom)` and does not cover page actions.
- [ ] Ensure desktop content is centred in a max-width canvas beside the rail.
- [ ] Verify browser back, direct hash URLs and the `/play` placeholder route.
- [ ] Reduce the legacy `.app-shell` 480px constraint without breaking untouched screens; document temporary layout compromises for P2–P5.

**Covers:** R6, R10, D4, D5, AC-P1-5

### Task P1-6 — Normalise the icon set

- [ ] Audit `src/components/Icons.tsx` for inconsistent stroke widths, viewBoxes and fills.
- [ ] Add the navigation icons: Home, Play/grid, Budget/wallet, Settings, and the header/profile affordances needed by later phases.
- [ ] Add state icons: Flame, ArrowRight, Check, Close, Chevron, Sun, Moon, Monitor.
- [ ] Use `currentColor` only; remove hardcoded colours that would break dark mode.
- [ ] Keep existing icon exports stable where possible to reduce churn.

**Covers:** R1, R8, D1, D3, AC-P1-4

### Task P1-7 — Quality checks and documentation for the phase

- [ ] Run `npm run test:run` and `npm run build`; record results.
- [ ] Run a route smoke of `/`, `/play`, `/budget` and `/settings` in the preview build.
- [ ] Capture shell screenshots in light and dark at 390×844 and 1280×800.
- [ ] Record assumption decisions A1 and A3 in the evidence ledger.
- [ ] Do not add a 0.2.0 changelog entry yet; P1 is an intermediate branch state. Note the pending user-visible entry in the phase handoff.
- [ ] Update this phase's checkboxes and status.

**Covers:** R11, AC-P1-7, AC-P1-8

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

- [ ] AC-P1-1 to AC-P1-8 pass with evidence.
- [ ] The coin mark and purple/green/gold family are retained and refined (D16).
- [ ] The first-run theme is System (D17).
- [ ] No Baloo 2 or Caveat references remain in application or showcase sources.
- [ ] Light and dark canvases render correctly with no theme flash on hard reload.
- [ ] Tab bar and rail work at 320, 390, 768, 1024 and 1280px without horizontal scroll.
- [ ] Assumptions A1 and A3 are confirmed; any change is reflected in the main plan.
- [ ] No game, content or progression file changed.
- [ ] P2, P3, P4 and P5 statuses are changed from Blocked to Ready or In progress.
- [ ] Integrator signs EV-P1-GATE.

## Handoff to Phase 2

Provide:

- The exact font family names and import paths.
- The token table and class inventory.
- The theme/motion attribute contract (`data-theme`, `data-motion`, prefs shape).
- The shell structure and breakpoint decisions.
- The placeholder `/play` route to replace.
- A list of legacy selectors that P2–P5 must migrate or retire.
- The pending changelog entry that P2 must add once navigation is user-facing.

## Risks specific to this phase

- **Wrong family name:** fontsource variable packages may expose suffixed family names. Mitigation: read the package CSS, not blog posts.
- **Token sprawl:** too many roles create inconsistency. Mitigation: role names, not colour names; review the inventory at the gate.
- **CSS conflict:** concurrent writers corrupt the stylesheet. Mitigation: one CSS owner, no exceptions.
- **Temporary layout breakage:** removing the 480px shell affects untouched pages. Mitigation: keep a temporary wrapper and list every page for P2–P5 migration.
- **Pre-paint script drift:** inline script diverges from React logic. Mitigation: centralise key names and cover with the legacy prefs test plus a hard-reload check.
