---
id: ADR-0005
applies_to:
  - "src/data/content.ts"
  - "src/types.ts"
  - "src/pages/**"
  - "src/lib/progress.ts"
status: Accepted
---

# ADR-0005: Keep Content and Tuning Constants in One Typed Module

- **Deciders:** CoinQuest maintainers
- **Date:** 2026-12-03

**Technical Story:** The prototype PDFs define questions, budget scenarios, badge copy, and XP rules that a non-developer should be able to edit without touching page components.

## Agent Rules

- **MUST:** Keep question banks, budget levels, badge definitions, reward constants, and the demo credentials in `src/data/content.ts`.
- **MUST:** Preserve existing stable IDs when editing copy: `gk-*`, `qtc-*`, badge IDs such as `getting-started`, and budget level numbers 11–16.
- **MUST NOT:** Hardcode question text, budget figures, badge names, or XP awards inside pages or components.
- **MUST:** Update `src/types.ts` when the shape of a content record changes, so TypeScript catches incomplete edits.
- **SHOULD:** Keep the demo seed in `src/lib/demo.ts` separate from the content bank so resetting one does not disturb the other.

## Verify

- **Check:** `rg -n "GENERAL_KNOWLEDGE_QUESTIONS|QUICK_TIME_CHOICE_QUESTIONS|BUDGET_LEVELS|BADGES" src --glob '!src/data/content.ts'` and `npm run build`
- **Expected:** Other files only import and consume these exports; no literal question or budget arrays appear outside `src/data/content.ts`; type checking passes.

## Context and Problem Statement

Lessons, badge copy, and progression tuning will change more often than the game engine. Where should that content live so edits are safe and do not break saved progress?

## Decision Drivers

- Non-developers should be able to correct a question or badge hint.
- Saved progress references badge and level IDs, so renaming an ID silently breaks a learner's history.
- TypeScript should surface a malformed question or budget level at build time.
- Tests should be able to exercise the real content without duplicating it.

## Considered Options

- One typed `src/data/content.ts` module with stable IDs.
- Content inline in each page.
- Content fetched from a CMS or remote JSON at runtime.
- Per-feature JSON files imported by pages.

## Decision Outcome

Chosen option: "One typed `src/data/content.ts` module with stable IDs", because it keeps editing approachable, lets TypeScript and tests use the real content, and preserves saved progress through stable identifiers.

### Positive Consequences

- One file to edit for questions, budgets, badges, and tuning constants.
- Stable IDs decouple copy changes from stored progress.
- The build fails on a missing or mistyped field.
- Tests and the demo seed can import the same source of truth.

### Negative Consequences

- The file is large and will need splitting if content grows substantially.
- A careless ID rename is still possible; review and tests are the guard.
- Content changes require a rebuild and redeploy, unlike a CMS.

## Pros and Cons of the Options

### Typed `content.ts`

- Good, because it is simple, typed, and testable.
- Good, because stable IDs protect saved progress.
- Bad, because it becomes unwieldy at large content volumes.

### Inline page content

- Good, because a page is self-contained.
- Bad, because content is duplicated and hard to audit or translate.

### Remote CMS or JSON

- Good, because non-developers could publish without a deploy.
- Bad, because it adds a network dependency and contradicts local-only operation.
- Bad, because failure modes and caching would complicate offline use.

### Per-feature JSON

- Good, because it separates concerns.
- Bad, because JSON alone loses compile-time guarantees unless wrapped in validation.

## Links

- Implemented by [`src/data/content.ts`](../../src/data/content.ts) and [`src/types.ts`](../../src/types.ts).
- Editing instructions: [README](../../README.md#editing-content).
- Related: [ADR-0006](0006-pure-progression-engine.md).
