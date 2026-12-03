# Repository Guidance

CoinQuest is a local-first React/Vite financial-learning PWA. These rules keep its documentation in step with the code.

<!-- BEGIN: documentation-maintenance -->
## Documentation Maintenance

Update the documentation in the same change as the behavior it describes, or state in the change why no update is needed.

- `README.md` — keep the Getting Started commands runnable, the links resolving, and the feature list current. Link to the guides instead of repeating their content.
- `CHANGELOG.md` — add an entry under the unreleased section for every user-visible change, using the existing headings instead of inventing categories.
- `docs/releases/` — add release notes for each version, and correct them when shipped behavior changes after publication.
- `docs/user-guide.md` — update workflows, visible states, and recovery steps when user-facing behavior changes.
- `docs/admin-guide.md` — update prerequisites, configuration, operations, and troubleshooting when deployment or configuration changes.
- `docs/adr/NNNN-kebab-title.md` — record a new decision when a durable architectural choice changes, and supersede the old record instead of rewriting it.
- `docs/adr/index.md` — add or update the row for every record you add, supersede, or re-date, in identifier order.
<!-- END: documentation-maintenance -->
