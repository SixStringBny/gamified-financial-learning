---
id: ADR-0006
applies_to:
  - "src/lib/progress.ts"
  - "src/lib/progress.test.ts"
  - "src/state/AppContext.tsx"
status: Accepted
---

# ADR-0006: Implement Progression as Pure Functions that Return a Summary

- **Deciders:** CoinQuest maintainers
- **Date:** 2026-12-03

**Technical Story:** XP, streaks, badges, and budget unlocks are the rules most likely to regress; they must be testable without a browser.

## Agent Rules

- **MUST:** Implement XP curves, streak updates, badge evaluation, quiz completion, and budget completion as pure functions in `src/lib/progress.ts`.
- **MUST:** Clone the input account with `structuredClone` before mutating and return both the next account and a summary of XP, level, streak, and new badges.
- **MUST NOT:** Mutate the React state account in place or duplicate progression rules inside pages or components.
- **MUST:** Add or update tests in `src/lib/progress.test.ts` whenever a rule or reward changes.
- **SHOULD:** Keep `AppContext` limited to loading, calling a rule function, and replacing the stored account.

## Verify

- **Check:** `npm run test:run -- src/lib/progress.test.ts` and `rg -n "progress\\.xp \\+=|progress\\.badges\\[" src --glob '!src/lib/progress.ts'`
- **Expected:** The progression tests pass; no page or component mutates XP or badges directly; reward changes are covered by tests.

## Context and Problem Statement

Progression touches XP, levels, streaks, six badges, two quiz games, and six budget levels. How should these rules be structured so they can be tested and changed without breaking the UI?

## Decision Drivers

- The rules are deterministic and date-sensitive, so they are ideal for unit tests.
- The UI needs a rich result summary (XP breakdown, level-up, new badges, streak) to render feedback.
- React state must not be mutated in place.
- Rule changes should require a test change, not a manual browser check.

## Considered Options

- Pure rule functions that return `{ account, summary }`.
- Mutating the account inside `AppContext` callbacks.
- Computing XP and badges inside each page.
- A state-management library with reducers.

## Decision Outcome

Chosen option: "Pure rule functions that return `{ account, summary }`", because it makes the rules testable in Node, keeps React state updates predictable, and gives the result screens exactly the data they need.

### Positive Consequences

- The full rule set is covered by fast Vitest tests.
- Result screens render from a typed summary instead of recomputing rules.
- React state replacement is a single, obvious operation.
- Date and streak logic can be tested with injected dates.

### Negative Consequences

- `structuredClone` copies the account on every completion, which is negligible here but not free.
- Summary and account must be kept in sync when a new rule is added.
- The engine has no knowledge of UI; a page still has to decide how to present a summary.

## Pros and Cons of the Options

### Pure rule functions

- Good, because tests can call the real engine without React.
- Good, because inputs are not mutated.
- Bad, because the return shape must be maintained alongside each rule.

### Mutation inside `AppContext`

- Good, because it is fewer lines initially.
- Bad, because it is hard to test and easy to render stale state.

### Rules inside pages

- Good, because a page owns its whole flow.
- Bad, because shared XP and badge rules would drift between pages.

### Reducer library

- Good, because it centralises transitions.
- Bad, because it adds a dependency without improving testability beyond plain functions.

## Links

- Implemented by [`src/lib/progress.ts`](../../src/lib/progress.ts) and tested by [`src/lib/progress.test.ts`](../../src/lib/progress.test.ts).
- Consumed by [`src/state/AppContext.tsx`](../../src/state/AppContext.tsx).
- Related: [ADR-0005](0005-centralized-typed-content.md).
