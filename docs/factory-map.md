# Factory map

Maintenance Factory Log is built through a short review loop. Each step produces evidence that can be checked by a human or by Qodo.

```text
Backlog issue
  -> Codebase Wisdom / project context
  -> Implementation branch
  -> Automated tests + manual check
  -> Qodo local or pull-request review
  -> Review Resolver loop
  -> Quality gate decision
  -> Merge
  -> Evidence index update
```

## Step-by-step

| Step | Input | Output | Evidence |
| --- | --- | --- | --- |
| Intake | Maintenance problem or hackathon challenge | Backlog issue with acceptance criteria | `backlog/issues.md` |
| Context | Repository rules and existing code | Implementation plan tied to ticket intent | `AGENTS.md`, issue link in PR |
| Build | Approved issue | Small static-tool change | Branch diff |
| Verify | Changed behavior | Test and manual-check results | `node --test`, PR verification note |
| Review | Pull request diff + ticket intent | Qodo findings | Qodo review result |
| Resolve | Review findings | Fixes or recorded human decisions | Updated diff and PR comments |
| Gate | Tests, review, approvals | Merge or stop decision | `docs/quality-gate.md` |
| Publish | Merged repository | Judge-accessible evidence trail | README evidence index |

## Escalation rules

- High or medium findings return to implementation and must be retested.
- Low findings need a human decision before merge.
- Data-layer changes stop at the approval guard until a human approves them.
- Missing ticket intent, failing tests, or unclear review results block the merge.

## Current local state

The local repository contains the tool, tests, backlog, rules, gate, reviewer focus, export skill, and this map. The online factory steps still pending are GitHub Issues, Qodo connection/review, pull-request resolution, public repository access, and the final GitHub Discussion submission.
