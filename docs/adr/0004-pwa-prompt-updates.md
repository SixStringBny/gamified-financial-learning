---
id: ADR-0004
applies_to:
  - "vite.config.ts"
  - "src/lib/pwa.ts"
  - "src/components/NeedRefreshBanner.tsx"
  - "src/state/AppContext.tsx"
status: Accepted
---

# ADR-0004: Ship an Installable PWA with Prompt-Based Updates

- **Deciders:** CoinQuest maintainers
- **Date:** 2026-12-03

**Technical Story:** Learners may install CoinQuest and play offline; a forced reload during a game would lose the run.

## Agent Rules

- **MUST:** Keep `registerType: 'prompt'` in the `VitePWA` configuration; the app MUST NOT activate a new service worker and reload without the learner's action.
- **MUST:** Surface an available update through `NeedRefreshBanner` and apply it only through `refreshApp()`.
- **MUST:** Precache the build output via the Workbox `globPatterns` in `vite.config.ts` and keep `navigateFallback: 'index.html'`.
- **MUST NOT:** Add runtime caching of third-party origins or background sync that would contradict the no-network claim.
- **SHOULD:** Verify install and offline behaviour after changing the manifest, icons, or Workbox configuration.

## Verify

- **Check:** `rg -n "registerType|navigateFallback|globPatterns" vite.config.ts`, `npm run build`, and a manual update test.
- **Expected:** The build emits `dist/sw.js` and `dist/manifest.webmanifest`; a deployed change shows the refresh banner instead of reloading the page; the installed app opens offline.

## Context and Problem Statement

The app should be installable and usable offline, but updates must not interrupt a quiz or budget run. How should service-worker updates be delivered?

## Decision Drivers

- Offline use after the first visit is a product promise.
- A reload mid-game would discard an unrecorded run.
- The static hosting setup has no server push channel.
- The update UI must be accessible and dismissible.

## Considered Options

- `vite-plugin-pwa` with `registerType: 'prompt'` and a banner.
- `registerType: 'autoUpdate'`.
- No service worker.

## Decision Outcome

Chosen option: "`vite-plugin-pwa` with `registerType: 'prompt'` and a banner", because it keeps the offline/installable benefits while giving the learner control over when the new version takes over.

### Positive Consequences

- The app works offline and can be installed from the browser.
- Updates never discard an in-progress run.
- One configuration owns the manifest, icons, and precache list.

### Negative Consequences

- Learners who ignore the banner can run an old version indefinitely.
- The team must test the update path; an auto-update assumption would hide mistakes.
- The generated service worker is build output, not hand-authored code.

## Pros and Cons of the Options

### Prompt-based update

- Good, because the learner decides when to reload.
- Good, because it avoids data loss during a game.
- Bad, because stale clients can persist.

### Auto-update

- Good, because everyone converges on the latest build quickly.
- Bad, because it can reload mid-game and lose progress.
- Bad, because it is harder to explain to a learner why the screen changed.

### No service worker

- Good, because there is no cache or update complexity.
- Bad, because the app would not be installable or reliably offline.

## Links

- Implemented by [`vite.config.ts`](../../vite.config.ts), [`src/lib/pwa.ts`](../../src/lib/pwa.ts), and [`src/components/NeedRefreshBanner.tsx`](../../src/components/NeedRefreshBanner.tsx).
- Operational guidance: [administrator guide](../admin-guide.md#upgrades-and-rollback).
