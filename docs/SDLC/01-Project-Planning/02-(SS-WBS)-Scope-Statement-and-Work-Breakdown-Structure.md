# (SS-WBS) Scope Statement and Work Breakdown Structure

**Status:** Current product scope and retrospective deliverable breakdown. This is not a historical work estimate or acceptance signature.

## Scope

**Included:** administrator-provisioned accounts, login/profile and role/status controls; multiple owned resumes; structured personal information and detail collections; private uploads, active/inactive resumes, optional password-protected sharing; configurable generated/uploaded PDF modes; named skill evidence and project/demo links; month editing, display preferences and aggregate views. Documentation and representative regression evidence are also included.

**Excluded:** public self-registration (disabled), payments, employer accounts, applicant-tracking integrations, collaborative editing, AI content generation, unsupported language commitments and a new production deployment. English is primary, German secondary. External evidence is linked, not managed or verified by the system.

## Work breakdown structure and dictionary

A deliverable-oriented decomposition, not an invented sequence of historical sprints or estimated person-hours.

| WBS | Deliverable / work package | Description and completion boundary | Requirements |
| --- | --- | --- | --- |
| 1.0 | Planning and requirements | Product scope, system boundary, requirements, backlog and traceability agreed or explicitly marked proposed. | [BRS](../02-Requirements-Engineering/01-%28BRS%29-Business-Requirements-Specification.md), [RTM](../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md) |
| 1.1 | Analysis and design | Actors, data flows, rules, domain model, architecture, access and file/PDF design; documented trade-offs. | [System Analysis](../03-System-Analysis/README.md), [System Design](../04-System-Design/README.md) |
| 2.0 | Account and role management | Authenticate provisioned users and administrators; manage roles, profile and status, enforce safeguards. | FR-001/010/011 |
| 2.1 | Resume editor and persistence | Multiple owned resumes, validated structured fields, month dates, linked evidence and upload lifecycle. | FR-002/003/006/007/012 |
| 2.2 | Public sharing and PDF | Active-state and grant enforcement, permitted download modes, readable output, aggregate views. | FR-004/005/009 |
| 2.3 | UI and accessibility | Responsive editor, appearance, keyboard navigation and meaningful errors. | FR-008, NFR-003 |
| 3.0 | Verification and quality | Lockfile/audit/build, automated security and behavior tests, real browser and PDF evidence. | NFR-001–005, SEC-001–011 |
| 3.1 | Recovery and release readiness | Coordinated database/files/key isolated restore, documented install/upgrade and release acceptance. | NFR-006–008, SEC-012 |
| 4.0 | Maintenance | Defect follow-up, dependencies, monitoring/retention decisions and known limitations. | NFR-005/007/008 |

## Work-package completion dictionary

| Package | Inputs | Observable completion / exclusions |
| --- | --- | --- |
| 2.0 | Account credentials, role/status policy | Successful authorized login and management; inactive sessions and invalid roles rejected. No public registration or external identity provider. |
| 2.1 | Owner-scoped resume, validated content and file request | The intended resume and seven collections are persisted; stale/foreign record IDs cannot change another resume; obsolete file cleanup is checked separately. |
| 2.2 | Public link, active flag, optional hash, requested PDF mode | Visitor sees only permitted content/bytes. Generated output is checked separately from original uploaded bytes; a downloaded copy is outside revocation control. |
| 2.3 | Source templates, known responsive/keyboard journeys | Stable form and theme behavior, visible errors, readable sample PDF and bounded browser evidence. |
| 3.0/3.1 | Pinned commit, lockfiles, disposable fixtures | Exact PR/main checks, sanitized browser/PDF artifacts, coherent backup/restore rehearsal; environment-specific production gates remain unresolved. |

Dependencies: authorized identity precedes owner data edits; stored resume policy precedes visitor access; validated database/file state precedes PDF rendering. An operation that crosses these boundaries must not be accepted just because its UI exists. For additional scope, identify WBS/requirement, affected model and test before work starts.

## Acceptance and change control

Owner/role isolation and public grant behavior must pass targeted regressions. Editing/public/PDF workflows require representative successful verification, and the reviewed main commit must pass required CI. Backup and recovery evidence must name environment and scope; no production readiness follows merely from isolated checks. Detailed input rules, acceptance criteria and measurements stay in the [SRS](../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md) and [Testing](../06-Testing/README.md).

Change control: record requested outcome and requirement IDs in the [product backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md); review dependencies, risks, source/data and acceptance implications; obtain owner agreement on scope changes; implement on a branch; verify and review before merge; verify main again. Preserve unrelated work and keep release approval separate from CI success.

## Scope boundary

![Scope boundary](Diagrams/scope-boundary-diagram.svg)

[Editable PlantUML](Diagrams/scope-boundary-diagram.puml). Included and excluded areas are boundaries, not promises of future features.
