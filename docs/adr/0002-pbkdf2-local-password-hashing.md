---
id: ADR-0002
applies_to:
  - "src/lib/crypto.ts"
  - "src/lib/storage.ts"
  - "src/state/AppContext.tsx"
  - "src/pages/LoginPage.tsx"
  - "src/pages/SignupPage.tsx"
  - "src/pages/SettingsPage.tsx"
status: Accepted
---

# ADR-0002: Hash Local Passwords with PBKDF2 and Label the Auth Prototype-Only

- **Deciders:** CoinQuest maintainers
- **Date:** 2026-12-03

**Technical Story:** Local accounts need a password check without a server; the reference login and signup screens are in `original-reference-material/DAT_33501_Prototype/`.

## Agent Rules

- **MUST:** Hash passwords with PBKDF2-SHA-256, 120,000 iterations, a random 16-byte per-account salt, and a 256-bit derived key via Web Crypto.
- **MUST:** Compare candidate hashes in constant time and re-salt whenever a password changes.
- **MUST NOT:** Store or log plaintext passwords, reuse a salt across accounts, or add a "remember me" plaintext fallback.
- **MUST:** Keep the prototype-only warning visible on the signup screen and in Settings.
- **MUST NOT:** Describe local accounts as production security in code, UI copy, or documentation.

## Verify

- **Check:** `npm run test:run -- src/lib/crypto.test.ts src/lib/storage.test.ts` and `rg -n "ITERATIONS|PBKDF2|SHA-256" src/lib/crypto.ts`
- **Expected:** All crypto and storage tests pass; the hash parameters match this record; review confirms no plaintext password is persisted.

## Context and Problem Statement

The app offers signup, login, password change, and account deletion entirely in the browser. Without a server, how should it verify passwords while avoiding the worst storage practice of saving them in plaintext?

## Decision Drivers

- Accounts and hashes live in `localStorage`, which any script on the origin can read.
- The app must keep the "everything stays on this device" promise.
- The prototype should teach good habits rather than model a secure identity system.
- Web Crypto is available in all supported browsers.

## Considered Options

- PBKDF2-SHA-256 with per-account salt via Web Crypto.
- Store passwords in plaintext or lightly encoded.
- Skip passwords and use profile-only local accounts.
- Add a hosted identity provider.

## Decision Outcome

Chosen option: "PBKDF2-SHA-256 with per-account salt via Web Crypto", because it avoids plaintext storage and uses a standard primitive already available in the browser, while the product copy makes clear that local authentication is not a security boundary.

### Positive Consequences

- Passwords are not stored in readable form.
- Per-account salts prevent one rainbow table from covering every account.
- The same code path supports signup, login, and password change.

### Negative Consequences

- Anyone with access to the browser profile can still read or modify stored data; hashing does not make local accounts secure.
- PBKDF2 at 120,000 iterations adds a short delay to login and password change.
- There is no server-side rate limiting, lockout, or recovery.
- The prototype warning must be maintained, or users may over-trust the login.

## Pros and Cons of the Options

### PBKDF2-SHA-256 in the browser

- Good, because it removes plaintext passwords and uses a vetted KDF.
- Good, because it needs no new dependency or service.
- Bad, because client-side hashing cannot protect data from a local attacker.

### Plaintext or encoded passwords

- Good, because it is trivial to implement.
- Bad, because it normalises a dangerous practice and would be copied by learners.

### Profile-only accounts

- Good, because it avoids pretending to be authentication.
- Bad, because the reference design includes login, password change, and account deletion flows.

### Hosted identity provider

- Good, because it would provide real authentication and recovery.
- Bad, because it breaks the local-first, no-network constraint and adds cost and secrets.

## Links

- Implemented by [`src/lib/crypto.ts`](../../src/lib/crypto.ts), [`src/lib/storage.ts`](../../src/lib/storage.ts), and [`src/state/AppContext.tsx`](../../src/state/AppContext.tsx).
- Related: [ADR-0001](0001-local-first-browser-storage.md).
- User-facing warning: [user guide](../user-guide.md#privacy-and-data-handling).
