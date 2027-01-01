# (RQCP) Risk, Quality and Communication Plan

**Status:** Risk and quality controls, proposed communication arrangements and recorded decisions. The project owner accepts residual risks and release scope; automated results do not replace that decision.

## Risk register

Plan-level view of the existing RISK identifiers; domain-specific details remain in the [threat model and risk register](../03-System-Analysis/01-%28FS%29-Feasibility-Study.md#technical-risk-assessment). Probability/severity and residual-risk sign-off require contextual review.

| Risk | Existing control / response | Residual risk or action |
| --- | --- | --- |
| RISK-001–004 — ownership, private files, password grants and guessing | Ownership/role checks, gated uploads, current grant validation, throttle and negative tests | Review every new route; real deployment/session/proxy boundary separate |
| RISK-005–008 — uploads, links, integrity, administrator continuity | Server validation, escaping, transaction/file compensation and active-admin safeguards | No malware scan or production concurrency claim; review cleanup crash windows and URL policy |
| RISK-009 — operational key/backup loss | Coordinated database/files/key procedure and verified isolated restore | Real backup schedule, storage, key access and production recovery objectives require approval |
| RISK-010 — dependency advisories | Locked dependency review and Composer/npm audits, build and test in CI | Advisories are time-sensitive; repeat checks before release |
| RISK-011 — owner inactive/public resume active | Current public query gates resume state | Decide policy and align view/download/file tests; SEC-013 in backlog |
| RISK-012 — unsupported privacy/recovery claims | Document actual test environment and exact source; separate proposed targets | Production privacy, logging/retention and monitoring review |
| PDF/usability regressions | Representative PDFs, mobile/desktop browser, keyboard and screen-reader evidence | Broad accessibility, performance and production acceptance remain separate |
| Documentation drift | Update requirement IDs, traceability, diagrams and evidence together | Review links and exact-source claims on each relevant change |

Prioritize access/privacy and data-loss risks, then broken functional workflows, then evidence/presentation. Escalate unresolved high-impact risk; do not merge changes that demonstrably break their acceptance criteria or exceed agreed scope.

## Risk evaluation and response evidence

| Risk boundary | Trigger / leading indication | Containment / decision gate |
| --- | --- | --- |
| RISK-001–004 | Owner/administrator boundary changes, unauthorized file access, password changes | Deny before exposing data; reproduce with separate synthetic actors; verify old grants and every relevant route. |
| RISK-005–008 | Replacement upload fails, foreign certificate ID, last-admin change | Reject invalid input, preserve coherent database/files, inspect compensation and administrator continuity. |
| RISK-009 | Backup or key continuity cannot be proven | Do not execute migration/upgrade against valuable data; rehearse restore from a consistent copy. |
| RISK-010 | New dependency advisory or incompatible lockfile | Assess exposure and compatible alternatives; record audit/build/regression outcome. |
| RISK-011/012 | Account deactivation/public policy disagreement or unsupported service assertions | Escalate explicit policy to owner; preserve source evidence and mark unverified operational claims. |

Record severity and likelihood with rationale for the specific change; controls can reduce probability or impact but are not proof of elimination. Proposed mitigation becomes verified only on a reproducible check named by commit and environment. The current eight-phase layout supersedes the historically recorded seven-phase documentation decision DEC-001; preserve historical decision text and its context rather than invent a new historic approval.

## Quality management plan

- Requirements and acceptance: [SRS](../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md), [RTM](../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md); review requirements, design and data impact before implementation.
- Verification: relevant regression tests, CI locked installs/audits, build, PDF output and real browser checks, protected data and isolated backup/recovery. Record exact commit, environment, test scope and limitations in [Testing](../06-Testing/README.md) and [candidate evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md).
- Integration: review complete diff, only merge after required checks pass, verify main again; production release/deployment requires separate owner acceptance and operational evidence.
- Review triggers: authentication/authorization, public sharing, file/transaction changes, dependency upgrades, application key, migration, or PDF/UX changes.
- Defects: record repeatable failure, impact and requirement; verify the fix and regression boundary. No unsupported compliance, latency, availability or recovery guarantees.

## Stakeholder communication and escalation

| Audience | What is communicated | Frequency / trigger |
| --- | --- | --- |
| Project owner | Scope decisions, substantive progress, risks, final acceptance and release recommendations | Proposed: per meaningful PR or checkpoint; promptly if blocked or high-impact risk found |
| Developer/reviewer | Requirement IDs, PR scope, review findings, exact CI and repro steps | Each relevant change and before merge |
| Operator/maintainer | Upgrade, recovery and operational constraints | Before an approved deployment, migration, recovery drill or dependency change |
| Resume owner/visitor | Product help, error/status feedback and release changes relevant to use | On relevant UI action and documented release; no invented external communication schedule |

GitHub Issues/Project board track decisions and work, Pull Requests track review/evidence, and release notes track delivered versions. Contact the project owner promptly if security/privacy, data loss, cost/scope or a material release gate is affected; halt risky integration, outline options and wait for owner acceptance where required. No named additional staff or formal reporting cadence is assumed.

## Decision register

| ID | Topic | Decision and boundary |
| --- | --- | --- |
| DEC-001 | Documentation organization | Earlier OmniDesk-inspired layout superseded by owner-approved seven-phase SDLC and four planning documents; maintain proportional depth. |
| DEC-002 | Naming | Display MultiResume Manager; repo/folder Web-MultiResume-Manager; domains remain separate. |
| DEC-003 | Historical records | Preserve tag and observed test evidence; no invented past sprints, time estimates or approvals. |
| DEC-004 | Account vs public state | Public queries gate resume state, not owner state; product policy decision pending. |
| DEC-005 | Evidence meaning | Implemented, tested and production-ready are different; each verification names exact commit and environment. |

Record new decisions with context, alternatives, outcome, impact, owner approval and evidence. Technical trade-offs remain in [design decisions](../04-System-Design/01-%28HLD%29-High-Level-Design.md#design-decisions-and-trade-offs).
