# (PC) Project Charter

**Project:** MultiResume Manager (repository: Web-MultiResume-Manager)  
**Status:** Retrospective engineering charter, updated 2026-12-31. This is not a claim that formal project approval existed before historical development.

## Purpose and objectives

Applicants need distinct, tailored CVs without creating inconsistent independent copies. A controlled public resume and an allowed PDF make it easier for employers to review the intended version while protecting private content. MultiResume Manager provides an authenticated, structured resume library, role-based administration, controlled publishing, PDF delivery and aggregate view counts.

Objectives: reliable resume editing and data consistency, clear public/PDF presentation, owner isolation, access control, and maintainable delivery. The product does not guarantee hiring outcomes, verify external evidence, count unique visitors or revoke already downloaded copies. See [business requirements](../02-Requirements-Engineering/01-%28BRS%29-Business-Requirements-Specification.md).

## Stakeholders and authority

| Role | Interest and authority |
| --- | --- |
| Farhad Valizadegan — project owner and developer | Owns scope, priority, acceptance and release decisions; reviews technical evidence. No separate formal project-manager appointment is documented. |
| Resume owner/user | Maintains and shares owned resumes and profile, subject to access rules. |
| Administrator | Provisions accounts and manages platform records through separate role-restricted routes; last-active-administrator safeguards apply. |
| Employer/public visitor | Reads active public resumes and downloads enabled files; no employer account is required. |
| Maintainer/reviewer | Reviews changes and verification, maintains operational procedures; production privileges must be separately authorized. |

No fictional stakeholders, staffing or approvals are assumed. See [stakeholder requirements](../02-Requirements-Engineering/02-%28StRS%29-Stakeholder-Requirements-Specification.md).

## High-level budget and milestones

The working environment uses local development, repository and CI facilities, with the application and prototype developed separately. Actual cost, authorized budget, procurement and calendar commitments are not documented. The historical v1.3.0 release and 31 December 2026 isolated QA evidence provide dated checkpoints; future deployment/release requires separate approval. See [schedule and budget plan](03-%28SBP%29-Schedule-and-Budget-Plan.md).

## Assumptions and constraints

| ID | Assumption or constraint | Effect and review trigger |
| --- | --- | --- |
| AC-001 | Existing accounts are provisioned by administrators | Public registration routes remain disabled; changing this needs onboarding/security requirements |
| AC-002 | A resume is owned by one user | No shared editing or organization tenancy is implied |
| AC-003 | Application and database run as one Laravel deployment | Deployment scaling must account for shared sessions, uploads and application key |
| AC-004 | Local development uses Windows/XAMPP; CI uses Linux | Path casing, filesystem behavior and GD configuration need platform-aware checks |
| AC-005 | Dependencies are installed from lockfiles | A version constraint is not the installed version; package updates require lockfile review |
| AC-006 | Some content is intentionally public | Owner chooses content and password policy; public links are not secret-access guarantees |
| AC-007 | Browser and PDF rendering are separate | CSS changes in the web view may not affect generated PDF output |
| AC-008 | Month inputs persist as dates | First-day normalization is a storage convention; original day precision is not preserved by month editing |

Python/CI tooling supports verification; application operating requirements include PHP 8.2+, Laravel 12, database configuration, private writable storage and stable application key. English is primary and German is secondary; other language support is outside current scope. No production service-level, capacity, retention or recovery target is approved. Secrets must remain in environment configuration.

## High-level risks

Unauthorized access and sharing, file/database inconsistency, dependency vulnerability, PDF/usability regressions, key or backup loss, and unsupported operational claims. See [risk, quality and communication plan](04-%28RQCP%29-Risk-Quality-and-Communication-Plan.md) and [System Analysis threat register](../03-System-Analysis/01-%28FS%29-Feasibility-Study.md#technical-risk-assessment).

## Deliverable ownership and completion criteria

The core deliverable is the Laravel application, not the static demonstration. The owner selects release scope and acceptance priorities. A reviewer can independently inspect the source, requirement IDs, test runs and documented limitations without being asked to reproduce development chronology.

| Objective | Evidence required to call it delivered | Decision owner |
| --- | --- | --- |
| Maintain tailored resumes without unintended overlap | Two owned synthetic resumes retain independent personal data and section edits; foreign-owner mutation fails (FR-002/003) | Product owner accepts behavior after the regression |
| Share selected content with an employer | Active public link and current grant govern HTML and selected PDF modes; inactive or denied routes do not leak data (FR-004/005; SEC-001–004) | Product owner accepts the sharing policy |
| Keep administrative control | Provisioned accounts, role/status rules and at least one active administrator verified (FR-001/010) | Administrator policy is approved separately |
| Demonstrate reproducibility | Exact isolated CI, reviewed dependency locks, sanitized evidence and protected recovery procedure (NFR-002/006) | Maintainer reviews checks; owner authorizes release |

A source baseline, prototype demo, published release and running service are four different evidence boundaries. On 2027-01-01 the project owner reported that an existing MultiResume Manager service runs on Hetzner at resumefolio.de. That is a user-reported deployment, not independently verified version, infrastructure, configuration, security, availability or operational acceptance. The documentation revision neither inspected nor changed the service. Establish the exact deployed version and recovery capability before any new operational decision.

## System context

[View the project context diagram in Current System Analysis](../03-System-Analysis/02-%28CSA%29-Current-System-Analysis.md#current-processes).

[Editable PlantUML](../03-System-Analysis/Diagrams/project-context-diagram.puml). GitHub and package registries are delivery dependencies, not runtime identity services. External links lead outside the system, are not synchronized integrations, and may expose information to the destination (e.g. addresses in map links).
