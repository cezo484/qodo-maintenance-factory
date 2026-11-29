# Maintenance Factory Log

Maintenance Factory Log is a small static web tool for recording equipment maintenance work. It lets a technician add maintenance entries, update their status, search the log, see overdue work, and export the records as JSON or CSV.

The project was built for the Qodo Hackathon as a compact “software factory” example: the tool is intentionally small, while the repository keeps the working evidence around it — backlog issues, agent rules, a quality gate, a reusable verification skill, and a factory map.

## Run locally

Serve the folder with any static file server:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Verify

Run the local test suite:

```sh
node --test
```

The tests cover entry validation, filtering, overdue summaries, CSV escaping, sorting, and the sample-data schema.

## How it works

- `index.html` defines the page structure and accessible form controls.
- `app.js` handles browser state, rendering, local storage, and downloads.
- `maintenance-core.js` contains the shared data rules: validation, normalization, filtering, summaries, sorting, and CSV export.
- `data/sample-entries.json` provides demo records for first load and reset.
- `tests/maintenance-core.test.mjs` verifies the data rules without a browser.

Entries stay in the browser through `localStorage`. No account, server, tracking, or external network call is required by the tool itself.

## Factory evidence

| Evidence | Artifact | Local status |
| --- | --- | --- |
| Project rules for coding agents | `AGENTS.md` | Prepared |
| Backlog with acceptance criteria | `backlog/issues.md` | Prepared for GitHub Issues |
| Saved quality gate | `docs/quality-gate.md` | Prepared |
| Factory workflow map | `docs/factory-map.md` | Prepared |
| Reusable export-verification skill | `skills/verify-maintenance-export/SKILL.md` | Prepared |
| Qodo reviewer focus | `docs/qodo-reviewer-instructions.md` | Prepared |
| Pull-request evidence template | `.github/pull_request_template.md` | Prepared |
| Automated checks | `tests/maintenance-core.test.mjs` | Passing locally after verification |

GitHub Issues, Qodo review comments, pull requests, and the final GitHub Discussion submission still need the online steps after this local repository is pushed and connected.

## Final submission draft

Maintenance Factory Log is a static maintenance-logging tool built through a documented review factory. The repository contains the working tool, automated tests, backlog issues, agent rules, a quality gate with approval guards for the data layer, a factory map, and a reusable skill for verifying exported maintenance records. The final entry should link this repository and summarize how the backlog → implementation → test → Qodo review → fix → merge loop was used.
