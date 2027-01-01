# (PB) Product Backlog

This is a product-level reference for follow-up decisions, not a second live task tracker. Use the [GitHub issue list](https://github.com/Farhad-V/Web-MultiResume-Manager/issues) and project board for the current actionable queue. The original IDs preserve the relationship to the existing engineering baseline; dated verification is linked rather than inferred from documentation alone.

| ID | Proposed outcome | Priority | Acceptance evidence | Status |
| --- | --- | --- | --- | --- |
| DOC-001 | Establish current engineering documentation | Current | Map, requirements, architecture, traceability and release records; internal links pass validation | Documentation reorganization merged; maintain with changes |
| QA-001 | Record responsive and keyboard checks | High | Create/edit/public journeys checked in both appearances at agreed viewports; issues recorded | Representative journeys verified (#97, #99, #135); production/manual coverage separate |
| PDF-001 | Verify and refine generated PDF layout | High | Representative short/long resumes render with readable sections, working links and acceptable page breaks | Verified sampled PDF output (#100); out-of-scope scripts closed #133 |
| OPS-001 | Demonstrate coordinated backup/restore | High | Isolated restore reproduces records and private files; steps and recovery expectations recorded | Isolated recovery verified (#98); production objectives separate |
| UX-001 | Improve section-specific error disclosure | Medium | Only sections with relevant validation errors open; Basic Information does not open solely for unrelated errors | Proposed |
| DOC-002 | Expand historical release evidence | Medium | Older tag diffs and published notes reconciled; evidence gaps explicitly marked | Proposed |

UX-001 reflects current template behavior: Basic Information opens for any server validation error, while collection sections use their own error keys. This is documented as a follow-up rather than silently changing application code.

## Additional decisions discovered during detailed analysis

| ID | Outcome | Acceptance evidence | Status |
| --- | --- | --- | --- |
| SEC-013 | Decide inactive-owner effect on active public resumes | Owner-approved policy; requirement and view/download/file tests aligned | Proposed |
| SEC-014 | Review external URL scheme consistency | Inventory all URL rules; agree policy; negative tests for chosen behavior | Proposed |
| OPS-002 | Define operational privacy/monitoring controls | Approved retention/access/alerting decisions and environment evidence | Proposed |
| PERF-001 | Agree performance budgets | Declared fixtures/load/environment and measured results | Proposed |

These items record gaps honestly. This documentation request does not authorize implementation of new policies or operation of a production drill.


The 2026-12-31 QA work is documented in the [maintenance candidate evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md). Remaining policy decisions, performance budgets and operational approval are not automatically new committed work.

## Prioritization and definition of ready / done

Prioritize SEC-013/014 and OPS-002 according to actual exposure and owner policy, not speculative severity scores. PERF-001 starts by defining representative input size and target environment; no performance improvement can be accepted before a measured baseline. UX-001 must retain all values and focus behavior, while DOC-002 needs immutable release provenance rather than fabricated historic activities.

A ready backlog entry has a bounded observable outcome, requirement references, reproduction or target behavior, negative cases, data/privacy constraints, dependency review, and a named acceptance gate. A done entry has the reviewed source/PR, verified check on the exact candidate and final main, updated references, and a residual-risk note. Approval to merge a documentation or code increment is not authorization to release a new version, operate a server, or close a live issue. The current documentation pass leaves all existing product policy statuses unchanged.

## Refinement

Each proposed item needs a problem, expected observable outcome, requirement references, scope/exclusions, risk, affected source, acceptance checks, evidence and dependencies. Split independently reviewable outcomes. Owner decides priority and commitment; no estimates or dates without agreement. Close delivered items with code/PR and specific checks, and keep unresolved work explicit.
