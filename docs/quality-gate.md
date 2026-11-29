# Quality gate

Use this gate before merging any change. The gate is intentionally small enough to run on every pull request.

## Required checks

- [ ] The pull request links a backlog issue and states the ticket intent.
- [ ] `node --test` passes.
- [ ] A manual browser check covers add, status change, filter, delete, reset, JSON export, and CSV export.
- [ ] User-entered text is rendered safely and cannot inject HTML.
- [ ] Dates, statuses, and types still match the documented entry schema.
- [ ] CSV output keeps the header order `id,asset,date,technician,type,status,notes`.
- [ ] The README and evidence index still match the behavior being shipped.

## Review-finding policy

| Severity | Gate decision |
| --- | --- |
| High | Fix, retest, and rerun review before merge. |
| Medium | Fix, retest, and rerun review before merge. |
| Low | A human records accept, defer, or fix in the pull request. |
| Blocked or unclear | Stop the merge and ask for the missing decision or evidence. |

## Approval guards

These paths need explicit human approval because a silent change can corrupt records or exports:

- `maintenance-core.js`
- `data/sample-entries.json`
- Export field order or file format
- Local-storage key or saved-entry schema

## Merge evidence

The pull request must record:

- Issue link
- Test command and result
- Manual check result
- Qodo review result
- How each high or medium finding was resolved
- Human decision for every low finding
