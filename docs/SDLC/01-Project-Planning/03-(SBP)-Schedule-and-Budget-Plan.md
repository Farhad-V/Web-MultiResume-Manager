# (SBP) Schedule and Budget Plan

**Status:** Evidence-based delivery sequence, not a calendar/budget baseline. Dates, estimates and resource allocation are only commitments once approved by the project owner.

## Activities and dependencies

| Activity | Depends on | Output / gate |
| --- | --- | --- |
| A1 — Clarify scope and acceptance | Product problem and owner priorities | Requirements, bounded work package, traceability |
| A2 — Analyze and design | A1 | Affected code, data/interfaces, risks and appropriate design |
| A3 — Implement reviewed increment | A2, reproducible dev environment | Versioned branch, targeted regression and documented changes |
| A4 — Verify and integrate | A3 | Relevant tests, audits/build, review, green PR and exact-main checks |
| A5 — Assess release readiness | A4 and operational requirements | Release notes, configuration/migration/backup plan, residual risks |
| A6 — Deploy if approved | A5 and owner decision | Actual environment verification, operational runbook and recovery/rollback evidence |
| A7 — Maintain | Delivered increment or actual deployment | Address new defects/dependencies and preserve traceability |

The dependency-critical sequence for a release is A1 → A2 → A3 → A4 → A5 → A6. It is not a calculated CPM critical path: task durations and a resource-loaded calendar have not been estimated. Verification and design can iterate, independent checks may run in parallel, and maintenance is ongoing.

## Resources and roles

One documented project owner/developer, Farhad Valizadegan; no additional staffing commitments are asserted. Review and testing use repository/CI evidence. Local prerequisites are Windows/XAMPP or supported PHP environment, PHP/Composer, Node/npm, database and browser tooling. CI uses isolated Linux/SQLite. Actual production infrastructure, operator capacity and support arrangements must be agreed before release.

## Milestones and timeline

| Checkpoint | Gate / evidence | State |
| --- | --- | --- |
| M-BASE | Published v1.3.0 — [release history](../07-Deployment-Release/Release-History/README.md), published 2026-10-06 | Historical delivery, not a current deployment claim |
| M-DOC | Engineering structure and linked requirements — reviewed docs PRs on 2026-12-31 | Documented and integrated; continue review as source changes |
| M-QUALITY | Representative browser, PDF, access and accessibility checks — [candidate evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md) | Verified at isolated source-specific boundary |
| M-OPS | Coordinated isolated backup/restore demonstration, 2026-12-31 | Rehearsal passed; actual production recovery objectives remain unapproved |
| M-RELEASE | Final approved version/tag, operational acceptance and production decisions | Unscheduled; no new publication or deployment authorized |

No invented historic milestone dates, sprint numbers, future deadlines or new version tag. The original roadmap diagram below is a **historical** view of proposed outcomes from the 2026-10-06 baseline; current status is the table above and the [product backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md).

![Historical roadmap outcomes](Diagrams/roadmap-outcomes.svg)

[Editable PlantUML](Diagrams/roadmap-outcomes.puml).

## Milestone gate evidence and forecast discipline

The canonical source reviewed for this documentation increment is main `6982d23a8c8cf66e1b6043d4e1fd2b6834e4e103`. Its four isolated workflows passed: [Laravel Tests](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424973), [browser](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424990), [recovery](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041425024) and [PDF](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424995). These record a verified repository checkpoint rather than an approved deployment deadline.

Track future estimates per work package: expected work, assumptions, optimistic/most likely/pessimistic duration estimates, dependency readiness, reviewer availability, verification and contingency. Forecast only after actual estimates exist; compare elapsed versus remaining effort at each integration checkpoint and record variances before making a new commitment. Releasing to a running service requires separately authorized maintenance time, backup validation and a rollback window. No dates or costs were solicited or established for that service.

## Cost estimate and budget baseline

| Cost category | Current evidence / estimate status |
| --- | --- |
| Developer time | Real hours and cost rate not recorded; estimate before approving a bounded future increment. |
| Local hardware and development tooling | Existing local environment; no additional purchase is committed. |
| Git hosting and automated CI | Existing repository/CI use; actual account allowances or charges are not documented. |
| Hosting, backups, monitoring and domain | Recurring costs require a specific delivery environment and provider quote; not estimated here. |
| Budget and procurement | No approved monetary budget or procurement request is recorded. Confirm any paid infrastructure or service with the owner before committing. |

No numerical costs, cost baseline, resource hours or critical-path duration are invented. For future estimates, record work packages, hours/rate, infrastructure and storage/backup costs, contingency, forecast and owner approval.

## Delivery workflow

Select a bounded outcome and acceptance from the backlog, inspect relevant source and affected data, make the smallest coherent change, run proportionate checks, review PR, integrate and verify main. Prioritize ownership/privacy risks before broken workflows and presentation improvements. Record decisions and sanitized evidence per increment. Unfinished scope returns to the backlog. A release decision is separate from completing an increment.

Optional iteration planning requires actual agreed dates, participants, goal, backlog/requirement IDs, scope, dependencies, risks, acceptance evidence and closure results. No prospective sprint template is represented as an executed historical sprint.
