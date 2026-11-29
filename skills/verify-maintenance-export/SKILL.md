---
name: verify-maintenance-export
description: Verify Maintenance Factory Log JSON and CSV exports before a pull request or release is accepted.
---

# Verify maintenance export

Use this skill when a change touches entry fields, local storage, JSON export, CSV export, sample data, or `maintenance-core.js`.

## Inputs

- Current entry list or sample entries
- Exported JSON file
- Exported CSV file
- Pull-request diff and linked issue

## Checks

1. Run `node --test` and confirm the export tests pass.
2. Confirm every JSON entry has `id`, `asset`, `date`, `technician`, `type`, `status`, and `notes`.
3. Confirm dates use `YYYY-MM-DD`, types use the documented set, and statuses use `open`, `in-progress`, or `done`.
4. Confirm the CSV header is exactly `id,asset,date,technician,type,status,notes`.
5. Confirm commas, quotes, and line breaks inside notes are escaped in CSV.
6. Confirm JSON and CSV contain the same entry IDs in the same sorted order.
7. Record the test result and any mismatch in the pull request.

## Evidence

- Test command output
- Export file names checked
- Entry count and ID list
- Mismatches found and how they were resolved

## Stop conditions

Stop and escalate when an entry is missing, a field changes meaning, CSV escaping is unsafe, the export order changes without approval, or the JSON and CSV ID sets differ.
