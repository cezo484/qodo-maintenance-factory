# Qodo reviewer instructions

Use these instructions when configuring Qodo review for this repository.

## Prioritize

- Data loss or silent corruption in maintenance entries
- Unsafe rendering of user-entered text
- Broken validation for asset, technician, type, status, or date
- Incorrect overdue calculations
- JSON or CSV export mismatches, unsafe CSV escaping, or field-order changes
- Local-storage schema changes without migration or approval
- Missing tests for behavior changes

## Treat as low severity

- Naming preferences that do not affect behavior
- Formatting-only suggestions
- Extra abstraction requests for this intentionally small static tool

## Review against ticket intent

Check the pull-request diff against the linked backlog issue. Flag work that changes behavior outside the issue, removes acceptance criteria, or claims verification that is not recorded in the pull request.
