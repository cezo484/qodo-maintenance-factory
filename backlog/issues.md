# Backlog issues

These local issue drafts are ready to copy into GitHub Issues after the repository is pushed. Each issue keeps the ticket intent visible for implementation and Qodo review.

## Issue 1 — Add a maintenance entry

- Status: Done locally
- Goal: Let a technician record asset, date, technician, type, status, and notes.
- Acceptance criteria:
  - Required fields are validated before saving.
  - Invalid type, status, or date values are rejected.
  - A valid entry appears immediately in the list.
- Evidence: `index.html`, `app.js`, `maintenance-core.js`, validation tests.

## Issue 2 — Track status and overdue work

- Status: Done locally
- Goal: Make open, in-progress, done, and overdue work visible at a glance.
- Acceptance criteria:
  - Status can be changed from each entry card.
  - Summary counts update after every change.
  - Unfinished entries dated before today count as overdue.
- Evidence: summary cards in `index.html`; summary logic and tests in `maintenance-core.js`.

## Issue 3 — Search and filter the log

- Status: Done locally
- Goal: Find entries by asset, technician, type, or note text and by status.
- Acceptance criteria:
  - Search is case-insensitive.
  - Status filtering and text search can be combined.
  - An empty state explains when no entries match.
- Evidence: filter controls in `index.html`; filtering tests.

## Issue 4 — Export JSON and CSV

- Status: Done locally
- Goal: Export the current maintenance log for reporting or backup.
- Acceptance criteria:
  - JSON export contains the full sorted entry list.
  - CSV export uses the documented header order.
  - Commas, quotes, and line breaks in notes are escaped correctly.
- Evidence: export buttons in `app.js`; CSV tests; `skills/verify-maintenance-export/SKILL.md`.

## Issue 5 — Connect Qodo review to the first pull request

- Status: Ready after GitHub push
- Goal: Use Qodo review findings as factory evidence and resolve them through the PR loop.
- Acceptance criteria:
  - The pull request links the relevant issue.
  - Qodo review is run on the pull request.
  - High and medium findings are fixed and retested; low findings receive a recorded human decision.
- Evidence to add online: GitHub issue link, pull-request link, Qodo review result, final test output.

## Issue 6 — Publish the final hackathon entry

- Status: Blocked until the final discussion link is available
- Goal: Submit the judge-accessible repository with a short explanation and evidence index.
- Acceptance criteria:
  - Repository is public and accessible to judges.
  - Final post links the repository and explains how the tool works.
  - Challenge evidence is listed without claiming online steps that did not happen.
- Evidence to add online: GitHub Discussion submission link.
