# (CSA) Current System Analysis

**Assessment basis:** observed implementation and existing engineering/test records. Distinguish the original problem (maintaining independent resume documents) from the current functioning Laravel application. No formal stakeholder interview or survey was documented; the findings below derive from repository evidence, observed workflows, and user-defined product scope.

## Current processes

| Actor | Current tasks | Observed process / constraints |
| --- | --- | --- |
| Resume owner | Maintain profile and multiple resumes, edit sections, choose visibility/password/download mode, share links and inspect aggregate views. | Administrator-provisioned account → sign in → owned editing → validation/persistence → share. Per-resume personal data remains separate from account profile. |
| Employer/visitor | Read a selected resume and download permitted generated or uploaded PDF. | Unique public link → active resume → current password grant when needed → readable HTML/PDF. No employer account is required. |
| Administrator | Manage accounts, roles, status and platform resumes. | Separate administrator routes; last-active-administrator safeguards. |
| Maintainer | Review, verify, deliver and recover the application. | Repository/CI, dependency locks, runbooks and isolated recovery evidence; operational decisions remain outstanding. |

The initial problem is repetitive document editing, inconsistencies between independent resume versions, uncontrolled copies and unclear evidence links. The current application addresses these with structured persistence and controlled sharing, not with employer-facing analytics or a hiring guarantee.

### Current context and external boundaries

The current flow has three user-facing roles plus a separately authorized maintainer. The Laravel application owns its relational resume data and private file references. External links to skills, projects and sites navigate outward; package registries and GitHub support delivery, and configured mail is not independently verified as a running provider. The employer receives only a controlled representation, not a separate account or synchronized ATS record.

![Project context](Diagrams/project-context-diagram.svg)

[Editable PlantUML context](Diagrams/project-context-diagram.puml). Treat the repository, database, storage and browser as distinct boundaries; an authorized account does not imply the same authority over every public or file route. The owner-reported hosted service has not been inspected in this documentation revision.

## Existing systems and interfaces

One Laravel/Blade application serves HTTP routes and browser views. The relational database stores account/resume/detail records; private filesystem access is gated for protected uploads, while profile photos follow a separate policy. DOMPDF uses a separate rendering template for generated PDFs. SQLite is the example and isolated CI database; MySQL is documented for development. GitHub handles source history and CI; Composer/npm provide locked dependencies. Configured mail is a dependency, not proof of working live delivery. External professional/evidence/demo/map URLs are user-provided destinations, not integrated providers.

[System architecture](../04-System-Design/01-%28HLD%29-High-Level-Design.md#system-and-software-architecture) · [Process and data models](03-%28PDM%29-Process-and-Data-Models.md).

## Existing documents and data

Product scope and milestones are in [Project Planning](../01-Project-Planning/01-%28PC%29-Project-Charter.md); the four specifications and [RTM](../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md) are the requirements baseline. Model/schema and diagram evidence describe the existing data structures rather than production records. Verification uses synthetic fixtures; real resumes, secrets and personal details are not part of documentation.

## Business rules catalog

| ID | Rule | Source |
| --- | --- | --- |
| BR-001 | User endpoints enforce resume ownership. | User/ResumeController |
| BR-002 | Public access filters active resume status. | PublicResumeController |
| BR-003 | Password-free resumes need no session grant. | Resume::allowsPublicAccess |
| BR-004 | Protected grants derive from password hash and application key. | Resume::publicAccessToken |
| BR-005 | Each download enforces mode separately. | PublicResumeController; ResumeFileController |
| BR-006 | File-route owners/admins bypass visitor gating; certificate lookup stays resume-scoped. | ResumeFileController |
| BR-007 | View count is per successful view, not unique identity. | PublicResumeController::view |
| BR-008 | Month selection is stored as YYYY-MM-01. | normalizeResumeMonths |
| BR-009 | Employment cannot be future; education completion can. | ResumeController validation |
| BR-010 | At least one active administrator is retained. | Admin/UserController; profile deletion safeguards |
| BR-011 | Failed transactional writes remove newly created uploads. | ResumeFiles |
| BR-012 | Cleanup failure is reported; filesystem and database are not a distributed atomic transaction. | ResumeFiles::remove |

The BR identifiers here are *domain business-rule IDs*, distinct from BRS objective IDs BRS-001–005. Inactive owner and inactive resume are distinct; public access currently checks resume status. Changing the account-state policy requires an explicit requirement and regression tests.

## Data classification and lifecycle

| Category | Storage/use | Exposure and lifecycle |
| --- | --- | --- |
| Account identity/password hash | users; authentication | Account/admin paths; never expose hash; deletion governed by safeguards |
| Account profile | profiles and public account photo | Different policy from resume files; clarify chosen public exposure |
| Resume content/contact details | resumes and detail tables | Visible to authorized visitors when active; owner chooses content |
| Resume photos, uploaded PDF, certificate files | storage/app/private | File gate; replacement/deletion cleanup; backups may retain copies |
| Employer password hash | resumes | Hash only; hash change alters grants |
| Visitor grant | Session | Bound to resume/hash; lifetime follows configured session policy |
| Aggregate view count/time | resumes | Internal owner/admin statistics; no event-level visitor identity claimed |
| Logs and backups | Environment-dependent | Sensitive retention/access policy must be established by operator |

Validate before persistence. Related data belongs to its owning resume; file replacement defers obsolete-file deletion until commit and compensates new uploads on failure. Live deletion should clean linked files, but retention of backups requires separate policy. Private storage is access-controlled, not an encryption-at-rest claim. No numeric retention period, consent or deletion SLA is established. External links leave the system boundary.

## Problems, bottlenecks and findings

Existing risks and open decisions include account-deactivation/public exposure, URL scheme consistency, transaction/file cleanup crash windows, private storage and recovery operations, performance budgets and complete accessibility coverage. Earlier layout, error feedback, PDF and recovery issues were checked and improved in the 31 December 2026 isolated QA work; see the [dated evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md). No production load bottleneck, measured latency or live deployment evidence is claimed.

**Interviews and surveys:** no formal interviews/surveys or participant data were supplied. User scope decisions and source/test observations are the documented inputs. Any future elicitation should address the [open decisions](04-%28SP%29-System-Proposal.md#open-decisions-and-next-steps) and record actual evidence.
