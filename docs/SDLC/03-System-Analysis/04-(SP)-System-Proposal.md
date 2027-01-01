# (SP) System Proposal

**Purpose:** recommend a proportionate solution based on the observed system and explicit requirements. This is a retrospective comparison and future direction, not a fabricated historical decision record or authorization to deploy.

## Proposed solution

Continue the existing single Laravel/Blade application for the scoped resume-management product. Persist owner-scoped resume records and detail collections with Eloquent and relational SQL, gate private uploads and public sharing, render generated PDFs with a dedicated template, retain responsive/accessible browser workflows, and use CI plus isolated QA/recovery evidence. This fulfills the central [BRS](../02-Requirements-Engineering/01-%28BRS%29-Business-Requirements-Specification.md), [StRS](../02-Requirements-Engineering/02-%28StRS%29-Stakeholder-Requirements-Specification.md), [SyRS](../02-Requirements-Engineering/03-%28SyRS%29-System-Requirements-Specification.md) and [SRS](../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md) needs without adding unrequested distributed infrastructure.

## Alternatives compared

| Alternative | Benefits | Costs and risks |
| --- | --- | --- |
| Continue manual standalone CV files | Minimal application maintenance, easy one-off editing | Duplicated data, uncontrolled copies and no application-level access control or viewing statistics |
| Improve current Laravel monolith (recommended) | Reuses existing implementation, one deployable application, established routes/model/tests, bounded maintenance | Server-rendered structure and separate PDF templates require regression checks; operational backups/access remain necessary |
| Separate API and SPA/frontend | Independent client evolution and potential API reuse | Added authentication/API contracts, build/deployment coordination and complexity not justified without concrete product demand |
| Managed third-party resume service | Potentially less self-hosted operations | Provider lock-in, subscription/data/privacy and capability constraints; no supplier or cost evaluation was performed |

Cost, benefits and risks are qualitative: developer time, tests, hosting/recovery and operator work versus simpler editing and controlled presentation. No fabricated ROI, cost estimate, vendor selection or delivery date. See [feasibility](01-%28FS%29-Feasibility-Study.md), [planning budget](../01-Project-Planning/03-%28SBP%29-Schedule-and-Budget-Plan.md) and [observed architecture trade-offs](../04-System-Design/01-%28HLD%29-High-Level-Design.md#design-decisions-and-trade-offs).

## Recommendation and implementation outline

1. Preserve ownership/provisioning, sharing, validation and private-file boundaries; track changes via existing requirement IDs and [RTM](../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md).
2. Maintain source/test alignment and representative browser/PDF/accessibility checks; address demonstrated defects with bounded verified changes.
3. Maintain isolated recovery and security/dependency regression evidence; confirm operator roles, actual backup/retention/monitoring, environment and targets before deploying.
4. Review the [product backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md) and release-readiness evidence with the owner, select a bounded release candidate, verify main and obtain approval before tag, publication or production deployment.

**Recommendation:** continue current architecture and keep new features/infrastructure proportional to verified requirements. A real production deployment is a separate decision and is not authorized by this proposal.

## Proposed transition without a system rewrite

The target remains an owner-scoped Laravel application, with the approved structured resume and sharing capabilities. Separate immediate engineering verification from future work. First pin and validate the reviewed source; then evaluate the unresolved account-status/public-link policy and URL scheme consistency. Before any change to a running deployment, confirm actual configuration, security boundary, version and recovery rehearsal. Keep proposed policy and operational changes in the backlog until accepted.

| Alternative | Rationale | Trigger to reconsider |
| --- | --- | --- |
| Continue server-rendered monolith | Existing auth/form/template conventions and shared relational transaction boundaries reduce integration overhead | A concrete separation or integration requirement with measured operational value. |
| Dedicated API / separate frontend | Could enable external clients independent of Blade | Approved public API contracts, versioning, auth, serialization, cost and deployment strategy first. |
| Broad synchronization with external CV platforms | Might reduce manual transfer | User-approved scope, consent, provider contracts and privacy design; currently external links only. |

This proposed evolution deliberately excludes additional services, employer accounts, AI content or collaboration. It does not assert that a production configuration was reviewed.

## Open decisions and next steps

| Topic | Current interpretation | Decision still needed |
| --- | --- | --- |
| Resume vs account identity | Resume fields independent of profile | Whether an explicit copy-from-profile action is desirable |
| Public view metric | Aggregate accesses, not unique visitors | Any new event-level analytics requires privacy review |
| Month storage | First day represents a selected month | Whether legacy day precision should be preserved on unchanged edits |
| Account deactivation | Blocks authenticated use | Whether it must also unpublish active resumes |
| Error disclosure | Collection errors open related sections; Basic Information opens on any error | Section-specific basic error mapping (UX-001) |
| External URLs | Evidence/demo limited to HTTP/HTTPS | Consistent scheme policy for other URL fields |
| PDFs | Separate template, A4 portrait | Sampled PDF evidence recorded; broader viewer acceptance separate |
| Operations | Isolated runbooks and recovery verified | Backup frequency, retention, recovery goals and responsible operator |

Record actual answers with rationale, changed requirements, impacted design/tests and owner approval date. Do not silently implement different policies during documentation work. See [deployment and release](../07-Deployment-Release/README.md) and [maintenance](../08-Maintenance-Evolution/README.md).
