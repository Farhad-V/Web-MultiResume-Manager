# (TRA) Test Requirements Analysis

**STLC stage 1 — requirement and risk analysis.** Identify testable requirements, risk, acceptance criteria and evidence gaps before planning execution. This is the present documented testing process, not a fictional historical test approval.

**Entry:** agreed product scope, [SRS](../../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md), [RTM](../../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md), current code and known risks.  
**Exit:** each selected requirement has a testable expected outcome, test level, risk priority and recorded limitation; ambiguous requirements are clarified or explicitly deferred.

| Scope and existing IDs | Risk / test objective | Evidence layer |
| --- | --- | --- |
| FR-001/002/010/011, SEC-001/008/010 | Reject unauthenticated, inactive, wrong-role and cross-owner mutations; retain administrator access | Laravel feature / negative security cases |
| FR-003/007/012, NFR-004, SEC-004/005/012 | Persist validated structured details and retain records/private files on failure; scope certificates and ordered date ranges | Feature/transaction/file regression plus isolated restore |
| FR-004/005/009, SEC-002/003/007 | Password grant, revocation, active state, per-mode downloads and aggregate views | Feature, real browser and file endpoint checks |
| FR-006/008, NFR-003, SEC-006 | Safe named links, editor disclosure, visible errors, responsive/keyboard/accessibility behavior | Feature, real browser, PDF and focused assistive technology |
| NFR-001/002/005/006/007/008, SEC-009/011/012 | Privacy, reproducible build/audit, maintainable evidence, recovery and operational targets | CI, isolated backup exercise, review; performance and production/privacy constraints require separate evidence |

Use the [full traceability mapping](../../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md) and [threat assessment](../../03-System-Analysis/01-%28FS%29-Feasibility-Study.md#technical-risk-assessment). Open requirements include inactive-owner/public state policy, URL consistency, privacy/retention, production recovery and measurable performance. Do not equate missing requirement details with passed results; record them in the [product backlog](../../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md).

## Testing principles

Start from requirements and risk, design positive/negative/boundary checks early, and keep each test traceable to expected behavior. Testing demonstrates observed behavior, not absence of defects. Exhaustive combinations are impractical; choose representative and high-risk cases. Fixes need retest and targeted regression, not blanket repeated execution. Use appropriate layers (server, browser, PDF, recovery), with isolated synthetic fixtures and actual evidence. Never claim product-owner acceptance or production compliance merely because a workflow passed.

Next: [Test Planning](02-%28TP%29-Test-Planning.md).
