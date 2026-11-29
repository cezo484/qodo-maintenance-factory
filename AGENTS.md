# AGENTS.md

## Project

Maintenance Factory Log is a static maintenance-logging web tool. It records equipment maintenance entries, tracks status and overdue work, and exports JSON or CSV. The repository also documents the Qodo Hackathon factory loop used to build and review it.

## Setup

No package installation is required. Use Node.js for tests and Python 3 or another static server for local browsing.

## Verify

Run before every commit:

```sh
node --test
```

For a manual browser check:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`, add one entry, change its status, filter the list, and export both JSON and CSV.

## Project rules

1. Keep the tool static and dependency-free. Do not add CDNs, trackers, accounts, or network calls without an approved issue.
2. Treat `maintenance-core.js`, `data/sample-entries.json`, and export formats as guarded data-layer paths. Changes there need explicit human approval and matching tests.
3. Render user text with DOM text APIs, never by injecting unescaped HTML.
4. Every behavior change needs a backlog issue reference, an automated test where practical, and a short verification note in the pull request.
5. Stop when a high or medium review finding is unresolved. Low findings need a human decision recorded in the pull request.
