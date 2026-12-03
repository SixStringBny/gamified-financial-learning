---
id: ADR-0003
applies_to:
  - "vite.config.ts"
  - "src/App.tsx"
  - "index.html"
  - ".github/workflows/deploy.yml"
status: Accepted
---

# ADR-0003: Serve the SPA from GitHub Pages with a Relative Base and HashRouter

- **Deciders:** CoinQuest maintainers
- **Date:** 2026-12-03

**Technical Story:** The app is published at `https://sixstringbny.github.io/gamified-financial-learning/`, a project subpath with no server-side rewrite rules.

## Agent Rules

- **MUST:** Keep `base: './'` in `vite.config.ts` so built asset URLs are relative to the deployed subpath.
- **MUST:** Keep `HashRouter` in `src/App.tsx`; routes are addressed as `/#/path`.
- **MUST NOT:** Introduce `BrowserRouter`, absolute `/assets/...` paths, or any routing that requires a server rewrite.
- **MUST:** Deploy the `dist/` build with the GitHub Actions Pages workflow in `.github/workflows/deploy.yml`.
- **SHOULD:** Test deep links through the hash form (`/#/settings`, `/#/budget/13`) when changing routing.

## Verify

- **Check:** `npm run build`, then `rg -n "HashRouter" src/App.tsx` and `rg -n "base:" vite.config.ts`
- **Expected:** The build succeeds, `dist/index.html` references `./assets/...`, and `HashRouter` plus `base: './'` are present.

## Context and Problem Statement

CoinQuest is a single-page app published to a GitHub Pages project site. GitHub Pages serves static files and returns 404 for unknown paths, so how should client-side routes resolve without server configuration?

## Decision Drivers

- GitHub Pages cannot run rewrite rules for a project subpath.
- The deployment must work without secrets or a custom domain.
- Links should survive a page reload and be shareable.
- The build must not hardcode the repository name.

## Considered Options

- `HashRouter` with Vite `base: './'`.
- `BrowserRouter` with a `404.html` redirect shim.
- `BrowserRouter` on a host that supports rewrites (Netlify, Vercel, Cloudflare Pages).

## Decision Outcome

Chosen option: "`HashRouter` with Vite `base: './'`", because it works unchanged on GitHub Pages, needs no redirect shim, and keeps the build portable to any static host.

### Positive Consequences

- Reloads on any route work because the server only ever sees `index.html`.
- The same `dist/` can be served from a subpath or a custom domain.
- No deployment-specific rewrite configuration to maintain.

### Negative Consequences

- URLs contain `/#/`, which is less clean for sharing and analytics.
- Hash changes are not sent to the server, so server-side rendering or per-route metadata is impossible.
- Anchor links inside pages must not collide with route hashes.

## Pros and Cons of the Options

### `HashRouter` with relative base

- Good, because it needs no server cooperation and no redirect file.
- Good, because the build is portable across static hosts.
- Bad, because the URL shape is less polished.

### `BrowserRouter` with a 404 shim

- Good, because it produces clean URLs.
- Bad, because the shim is an extra moving part and can flash or lose the path.
- Bad, because it is easy to break when the repository name changes.

### Rewrite-capable host

- Good, because it supports clean URLs natively.
- Bad, because it moves the project off the existing GitHub Pages deployment.

## Links

- Implemented by [`vite.config.ts`](../../vite.config.ts), [`src/App.tsx`](../../src/App.tsx), and [`.github/workflows/deploy.yml`](../../.github/workflows/deploy.yml).
- Operational steps: [administrator guide](../admin-guide.md#installation).
