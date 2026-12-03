---
id: ADR-0001
applies_to:
  - "src/lib/storage.ts"
  - "src/lib/demo.ts"
  - "src/state/AppContext.tsx"
  - "src/types.ts"
status: Accepted
---

# ADR-0001: Keep Accounts and Progress Local to the Browser

- **Deciders:** CoinQuest maintainers
- **Date:** 2026-12-03

**Technical Story:** The DAT_33501 prototype needed working accounts and saved progress without a backend; the source screens are in `original-reference-material/DAT_33501_Prototype/`.

## Agent Rules

- **MUST:** Store account and progress data in `localStorage` under the versioned, namespaced keys `coinquest:v1:data`, `coinquest:v1:session`, and `coinquest:v1:prefs`.
- **MUST:** Route reads and writes through `src/lib/storage.ts`; pages and components MUST NOT call `localStorage` directly.
- **MUST:** Keep the data payload at `{ version: 1, accounts: Account[] }` and treat any other version as empty until a migration is written.
- **MUST NOT:** Add a backend, remote database, analytics endpoint, or third-party API for accounts or progress.
- **SHOULD:** Keep storage failures non-fatal so the app stays usable when private browsing blocks `localStorage`.

## Verify

- **Check:** `rg -n "coinquest:v1|localStorage" src` and `npm run test:run -- src/lib/storage.test.ts`
- **Expected:** The storage keys appear only in `src/lib/storage.ts` (the session-scoped `coinquest:booted` marker in `src/App.tsx` is separate); the storage tests pass.

## Context and Problem Statement

CoinQuest must remember accounts, sessions, sound preferences, XP, streaks, badges, and budget progress across reloads. How should it persist state when the project has no server, no database, and no operating budget?

## Decision Drivers

- The app is a static GitHub Pages deployment.
- Prototype scope: one learner, one browser, no sync or collaboration requirement.
- Privacy claim: no telemetry and no third-party requests.
- Must work offline after the first visit.
- Must be simple enough to test and reason about without infrastructure.

## Considered Options

- Browser `localStorage` with namespaced, versioned keys.
- IndexedDB with an object store per entity.
- A hosted backend with authentication and a database.

## Decision Outcome

Chosen option: "Browser `localStorage` with namespaced, versioned keys", because it satisfies the static-hosting, privacy, offline, and zero-infrastructure drivers with the least moving parts. The version field leaves a migration path open.

### Positive Consequences

- No server to deploy, secure, monitor, or pay for.
- Data survives reloads and works offline; privacy claims are easy to verify.
- The whole data model fits in one JSON document, which keeps tests and debugging simple.

### Negative Consequences

- Data is tied to one browser profile and is lost when site data is cleared.
- `localStorage` is synchronous and has a small quota; it is unsuitable for large media.
- There is no cross-device sync, backup, or server-side audit trail.
- The `version` field must be honoured when the schema changes.

## Pros and Cons of the Options

### Browser `localStorage`

- Good, because it needs no infrastructure and works with GitHub Pages.
- Good, because the payload is inspectable and easy to test.
- Bad, because the data is per-browser and can be wiped by the user or the browser.

### IndexedDB

- Good, because it has a larger quota and asynchronous access.
- Bad, because the added schema and upgrade machinery buys nothing at this data size.
- Bad, because it complicates the offline/precache story for no user-visible gain.

### Hosted backend

- Good, because it would enable sync, recovery, and real authentication.
- Bad, because it introduces cost, secrets, privacy obligations, and a new attack surface.
- Bad, because it contradicts the current no-network product claim.

## Links

- Implemented by [`src/lib/storage.ts`](../../src/lib/storage.ts), [`src/lib/demo.ts`](../../src/lib/demo.ts), and [`src/state/AppContext.tsx`](../../src/state/AppContext.tsx).
- Related: [ADR-0002](0002-pbkdf2-local-password-hashing.md), [ADR-0004](0004-pwa-prompt-updates.md).
