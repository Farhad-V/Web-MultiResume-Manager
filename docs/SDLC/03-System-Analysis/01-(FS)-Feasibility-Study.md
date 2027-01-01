# (FS) Feasibility Study

**Assessment basis:** MultiResume Manager's implemented Laravel application and documented local/isolated verification, reviewed 2026-12-31. This is a retrospective feasibility assessment, not an original approval or production release decision.

## Technical feasibility

The single Laravel/Blade application, Eloquent models, relational database, private file service and DOMPDF renderer already implement the essential resume workflows. PHP 8.2+, Composer and Node/npm support repeatable development; SQLite is the example/CI database and MySQL is documented for development. Existing [design decisions](../04-System-Design/01-%28HLD%29-High-Level-Design.md#design-decisions-and-trade-offs), [implementation evidence](../05-Implementation/README.md) and [maintenance candidate checks](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md) support feasibility of continued implementation. A production deployment is not demonstrated by those checks.

## Economic feasibility (cost-benefit)

Expected benefits: one managed workspace for multiple tailored resumes, less repeated editing, clearer external evidence, controlled sharing and reproducible maintenance. Costs include developer/review time, testing, local/CI resources and any actual hosting, backup or monitoring services. No measured business ROI, cost rate, monetary budget or commercial demand study is documented; see [schedule and budget](../01-Project-Planning/03-%28SBP%29-Schedule-and-Budget-Plan.md). A modular monolith avoids the deployment overhead of separately hosted services for current scope.

## Operational feasibility

Owner, administrator and public visitor workflows are represented in source and isolated browser/PDF tests. The isolated coordinated recovery exercise restored records, private files and the original key, but it does not demonstrate production backup schedules or service objectives. The production operator, logs/monitoring, retention and recovery targets require approval and environmental evidence. See [current system](02-%28CSA%29-Current-System-Analysis.md).

## Legal and schedule feasibility

Resume information contains personal data. Owner decisions about sharing, access rules, notices, retention, deletion, backups and third-party links require appropriate privacy/legal review before a real production release. The engineering controls are not regulatory compliance certification. License obligations for third-party components remain applicable.

Iterative work can continue in reviewable increments. Actual task durations, staffed calendar, critical-path duration and release date are unapproved; dependencies and checkpoints live in the [schedule and budget plan](../01-Project-Planning/03-%28SBP%29-Schedule-and-Budget-Plan.md).

## Technical risk assessment

Assets include account access, private resume files, personal content, public grants, administrator continuity, application key and recoverable state. Boundaries include browser/web requests, role/owner checks, public/password gate, file storage, database and operator/backups. Relevant adversaries or causes include cross-owner tampering, malformed uploads, hostile links, compromised dependencies and operator mistakes.

| Risk | Scenario | Requirement | Observed control | Residual action |
| --- | --- | --- | --- | --- |
| RISK-001 | Cross-owner read/write | SEC-001 | Ownership/role checks and regressions | Review each new endpoint |
| RISK-002 | Direct private-file disclosure | SEC-004 | Private disk and file-route gate | Audit deployment document roots/static exposure |
| RISK-003 | Old visitor access survives password change | SEC-003 | Password-derived grant token | Keep revocation regression |
| RISK-004 | Password guessing | SEC-007 | Public password throttle | Review actual proxy/session behavior |
| RISK-005 | Upload abuse or misleading content | SEC-005 | Type/size validation | No malware scanning claim; assess need |
| RISK-006 | Untrusted links/content | SEC-006 | Blade escape; evidence/demo scheme restriction | Review remaining URL fields and external navigation |
| RISK-007 | Lost files on partial update | NFR-004 | Transaction plus compensation | Monitor cleanup errors and reconcile orphans |
| RISK-008 | Administrator lockout | SEC-010 | Active-admin lock/check | Review concurrency on production DB |
| RISK-009 | Secret/key/backup loss | SEC-009/012 | Environment configuration; restore runbook | Isolated recovery verified; production backup/key access evidence pending |
| RISK-010 | Dependency vulnerability | SEC-011 | CI audits | Remediate advisories and inspect updates |
| RISK-011 | Inactive-account public exposure ambiguity | FR-001/004 | Account and resume statuses separately enforced | Owner must decide whether account deactivation unpublishes resumes |
| RISK-012 | Unsupported recovery/privacy claim | NFR-006/008 | Explicit documentation limits | Approve retention/recovery targets and exercise them |

Qualitative risk register; no penetration test, deployed control certification or regulatory approval is claimed. Reassess after authentication/storage changes, integrations, dependency alerts or incidents. See the [planning risk, quality and communication plan](../01-Project-Planning/04-%28RQCP%29-Risk-Quality-and-Communication-Plan.md) for escalation and review.

## Feasibility gate matrix

| Feasibility aspect | Current evidence | Before production or new scope |
| --- | --- | --- |
| Technology | Laravel/Blade and local relational persistence already implemented; exact CI verifies locked install/build/tests | Review actual PHP extensions, database engine/version, storage and webroot; check engine-specific concurrency where relevant. |
| Operational recovery | Isolated SQLite snapshot of 19 tables and four referenced uploads recovered with original key | Choose target recovery destination, backup consistency/retention/access and approved actual recovery objectives. |
| User adoption | Source and fictional prototype demonstrate owner/admin/visitor journeys | Verify actual authorized use and collect consented feedback; do not infer hiring or visitor counts. |
| Economic | Single deployment reduces separate-service complexity; no spending/effort baseline | Estimate operations, backups, user support, monitoring and review costs before approving delivery. |
| Legal/privacy | Scoped file access and documented data lifecycle | Verify actual retention, access, contact and logging arrangements with responsible decision maker. |

Feasibility is conditional: current implementation supports bounded core flows, not a guarantee of production capacity or comprehensive regulation compliance. The owner-reported existing service does not establish current deployed version or controls.

## Go / no-go recommendation

**GO** for continued bounded development and isolated verification: the implemented product and recorded tests establish practical feasibility. **HOLD** production release/deployment until scope, operator responsibilities, environment, privacy/retention, recovery objectives and release acceptance are explicitly approved and verified. This is a recommendation, not assumed owner sign-off. See [system proposal](04-%28SP%29-System-Proposal.md).
