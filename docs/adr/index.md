# Architecture Decision Records

*The durable architectural decisions for this project, one decision per record. Each record states the options considered, the choice, and the consequences accepted. This index is linked from the project README and kept accurate as records are added or superseded.*

| ADR | Title | Status | Date |
|---|---|---|---|
| [ADR-0001](0001-local-first-browser-storage.md) | [Keep Accounts and Progress Local to the Browser](0001-local-first-browser-storage.md) | Accepted | 2026-12-03 |
| [ADR-0002](0002-pbkdf2-local-password-hashing.md) | [Hash Local Passwords with PBKDF2 and Label the Auth Prototype-Only](0002-pbkdf2-local-password-hashing.md) | Accepted | 2026-12-03 |
| [ADR-0003](0003-static-hosting-hash-router.md) | [Serve the SPA from GitHub Pages with a Relative Base and HashRouter](0003-static-hosting-hash-router.md) | Accepted | 2026-12-03 |
| [ADR-0004](0004-pwa-prompt-updates.md) | [Ship an Installable PWA with Prompt-Based Updates](0004-pwa-prompt-updates.md) | Accepted | 2026-12-03 |
| [ADR-0005](0005-centralized-typed-content.md) | [Keep Content and Tuning Constants in One Typed Module](0005-centralized-typed-content.md) | Accepted | 2026-12-03 |
| [ADR-0006](0006-pure-progression-engine.md) | [Implement Progression as Pure Functions that Return a Summary](0006-pure-progression-engine.md) | Accepted | 2026-12-03 |
| [ADR-0007](0007-token-based-ui-and-theme.md) | [Adopt a Token-Based UI, Self-Hosted Type and Light/Dark Themes](0007-token-based-ui-and-theme.md) | Accepted | 2026-12-03 |

## Rules

- One row per record, in identifier order, with no gaps in numbering.
- Keep each row's status and date in step with the record they point at.
- When a record is superseded, update its row to `Superseded by ADR-NNNN` and link the replacement in the same row rather than deleting the entry.
- Fill a row from the record itself rather than from memory; the index is a directory, not a summary.
