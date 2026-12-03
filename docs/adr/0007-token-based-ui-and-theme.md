---
id: ADR-0007
applies_to:
  - "src/styles/global.css"
  - "src/styles/fonts.css"
  - "index.html"
  - "src/state/AppContext.tsx"
  - "src/components/ShellLayout.tsx"
  - "src/components/TabBar.tsx"
  - "src/components/SideRail.tsx"
  - "src/pages/SettingsPage.tsx"
status: Accepted
---

# ADR-0007: Adopt a Token-Based UI, Self-Hosted Type and Light/Dark Themes

- **Deciders:** CoinQuest maintainers
- **Date:** 2026-12-03

**Technical Story:** The 2026-12-03 UI refresh asked for a professional, young-adult interface with legible type, a modern and dynamic feel, dark mode, reduced motion, and responsive navigation. The refresh keeps the DAT_33501 screen flows and learning content but deliberately replaces the prototype's cartoon visual direction.

## Agent Rules

- **MUST:** Build UI from the semantic tokens in `src/styles/global.css` (`--canvas`, `--surface`, `--ink`, `--primary`, `--mint`, `--amber`, spacing, radius, elevation, motion, layout). Components MUST NOT add raw palette values; token definitions and intentional inline-SVG gradients are the only exceptions.
- **MUST:** Use Inter (`--font-sans`) for body, controls, labels and money, and Bricolage Grotesque (`--font-display`) for display text at 20px and above. Never use a decorative or cursive font for body copy.
- **MUST:** Keep light, dark and system themes on `data-theme` plus the pre-paint bootstrap in `index.html`. `system` follows `prefers-color-scheme`; explicit choices must not be overwritten by the OS.
- **MUST:** Respect reduced motion from either `prefers-reduced-motion: reduce` or `data-motion="reduce"`. The app toggle must not cancel the OS preference.
- **MUST:** Use the responsive shell: bottom tab bar below 1024px, left rail at 1024px and above. Keep the `/play` hub and the existing routes.
- **MUST NOT:** Reintroduce the 480px phone column, the hamburger drawer, Baloo 2, Caveat, or an animation library. Motion is CSS and Web Animations only.
- **SHOULD:** Keep one plain-CSS stylesheet rather than adding a CSS framework or CSS Modules layer.

## Verify

- **Check:** `rg -n "Baloo|Caveat" src README.md docs/showcase` and `rg -n "#[0-9a-fA-F]{3,8}" src --glob "*.tsx"`.
- **Expected:** No Baloo/Caveat references in the app or current docs; no raw hex values in TSX except intentional SVG art. The theme bootstrap, both reduced-motion selectors, and the tab-bar/rail breakpoint remain present.
- **Check:** `npm run test:run`, `npm run build`, and `npm run test:e2e`.
- **Expected:** Unit, build and browser suites pass; the e2e suite covers theme persistence and the Reduce motion switch.

## Context and Problem Statement

The 0.1.0 UI was a faithful translation of the DAT_33501 PDFs: Caveat body copy at 21px, Baloo 2 display and labels, a fixed 480px column, a hidden drawer, light-only hardcoded colours, and decorative infinite motion. It read as a school worksheet rather than an adult money product, and the visual language competed with legibility.

The refresh had to improve legibility and engagement without changing XP rules, level curves, badge rules, streaks, quiz content, budget content, storage schema, or the local-first/offline boundary.

## Decision Drivers

- Font legibility is the primary user-visible complaint and requirement.
- The audience is professional young adults; the brand should feel modern and game-like without becoming childish.
- The app is a static, local-first PWA with no backend, telemetry, or runtime network dependency.
- Mobile and desktop both matter; the prototype's phone column wastes desktop space.
- WCAG 2.2 AA is the agreed quality bar, including dark mode and reduced motion.
- Data from 0.1.0 must keep loading without a migration.

## Considered Options

- Keep the prototype's cartoon direction and only enlarge the fonts.
- Adopt a token-based "modern fintech-game" system with Inter and Bricolage Grotesque, semantic light/dark themes, and a responsive shell.
- Introduce a component library and CSS framework to speed up the rewrite.

## Decision Outcome

Chosen option: "Token-based modern fintech-game system", because it directly addresses legibility and adult tone while preserving the local-first boundary and the coin/purple/green/gold brand family. The prototype remains the source of flow and content, but its visual direction is superseded.

The system includes:

- Semantic colour, type, spacing, radius, elevation, motion, layout and z-index tokens, with light, dark and system blocks.
- Self-hosted variable Inter and Bricolage Grotesque via Fontsource, replacing Baloo 2 and Caveat.
- A responsive shell: bottom tab bar on mobile/tablet, left rail at ≥1024px, with `/play` as a real destination.
- A Settings appearance section for System/Light/Dark and a Reduce motion switch, applied before first paint.
- CSS/Web Animations motion with a reduced-motion contract and no animation dependency.

### Positive Consequences

- Body copy is Inter 16px with a comfortable line height; display type has a distinct, deliberate role.
- Dark mode and system-following themes work without a flash of the wrong canvas.
- Desktop uses the available width and navigation is visible instead of hidden in a drawer.
- Tokens make contrast and theme fixes global rather than per-screen.
- No new runtime dependency beyond the two font packages, and the storage schema is unchanged.

### Negative Consequences

- The visual departure means the app no longer matches the DAT_33501 PDFs pixel-for-pixel; only flow and content are traceable to them.
- A token system and two variable fonts add CSS and font weight compared with the old single stylesheet.
- The stylesheet remains large and is maintained by hand, so discipline is required to avoid raw values drifting back in.
- Dark mode requires every new surface and inline SVG to be checked in both themes.

## Pros and Cons of the Options

### Keep the prototype direction and enlarge the fonts

- Good, because it is the smallest change and stays visually faithful to the source PDFs.
- Bad, because Caveat body copy and decorative labels remain hard to read and keep the school-worksheet tone.
- Bad, because light-only hardcoded colours still block dark mode and systematic contrast fixes.

### Token-based modern fintech-game system

- Good, because legibility, themes, responsive navigation and contrast can be solved once in tokens.
- Good, because the brand survives: the rand coin mark and purple/green/gold family are retained and refined.
- Bad, because it requires a broad, phase-by-phase rewrite and screenshot/evidence upkeep.

### Component library and CSS framework

- Good, because it could speed up primitives and accessibility patterns.
- Bad, because it adds a runtime or build dependency and a second styling model to a small app.
- Bad, because the design needed custom game surfaces more than generic components.

## Links

- Implemented in [`src/styles/global.css`](../../src/styles/global.css), [`src/styles/fonts.css`](../../src/styles/fonts.css), [`index.html`](../../index.html), [`src/components/ShellLayout.tsx`](../../src/components/ShellLayout.tsx), and [`src/pages/SettingsPage.tsx`](../../src/pages/SettingsPage.tsx).
- Supersedes the visual direction of the DAT_33501 prototype PDFs in [`original-reference-material/DAT_33501_Prototype`](../../original-reference-material/DAT_33501_Prototype); the prototype still supplies the screen flow and learning content.
- Related: [ADR-0003](0003-static-hosting-hash-router.md), [ADR-0004](0004-pwa-prompt-updates.md), [ADR-0005](0005-centralized-typed-content.md).
- Execution evidence: [`docs/plans/ui-refresh/evidence.md`](../plans/ui-refresh/evidence.md).
