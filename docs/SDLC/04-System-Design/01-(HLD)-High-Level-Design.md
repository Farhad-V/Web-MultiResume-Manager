# (HLD) High-Level Design

**Scope:** observed technical design of the MultiResume Manager Laravel monolith and its verified local/isolated engineering baseline. Requirements and analysis drive the design; operational deployment, service-level expectations and production approval are separate.

## System and software architecture

Browser routes and web middleware lead to Laravel controllers; Eloquent persists structured relational data; Blade renders HTML; DOMPDF renders a separate printable template; Vite builds browser assets. There is one deployable application, not a separately deployed SPA, REST microservice or provider platform. Public sharing and private downloads have explicit authorization boundaries.

![PlantUML system architecture](Diagrams/system-architecture-diagram.svg)

[Earlier system illustration](Diagrams/system-architecture-dark.svg) · [Earlier software illustration](Diagrams/software-architecture-dark.svg). These illustrations remain available for historical presentation; the editable model is the primary view.

[System architecture diagram / editable PlantUML](Diagrams/system-architecture-diagram.puml) · [rendered SVG](Diagrams/system-architecture-diagram.svg).

## Components and responsibilities

| Component | Responsibility |
| --- | --- |
| Browser, Blade, Tailwind/Alpine | Render owner/admin/visitor pages and local interactions; no client-only authorization. |
| Web routes and middleware | Session, CSRF, account activity and route-role gates. |
| User/admin controllers | Manage owned resumes, accounts/profile and separate admin actions. |
| PublicResumeController / ResumeFileController | Active resume, grant, mode and scoped private-file access; public HTML/PDF paths distinct. |
| ResumeRules / ResumeFiles | Shared validation contract and transactional file compensation. |
| Eloquent models, database, private storage | Structured persistent data and controlled files. |
| DOMPDF / Blade PDF template | Render generated resume output independently of browser CSS. |

![UML component diagram](Diagrams/component-uml-dark.svg)

[Editable UML component](Diagrams/component-uml-dark.puml) · [Component overview SVG](Diagrams/component-diagram.svg) · [editable component overview](Diagrams/component-diagram.puml).

## Logical data model

Each user owns multiple resumes; each resume owns its independent content and related skill, language, interest, education, experience, project and certificate collections. Account Profile is separate and conceptually optional; physical uniqueness rules come from migrations. Framework session/cache/job tables are infrastructure. See [process and data models](../03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md), [ERD](../03-System-Analysis/Diagrams/data-model-and-erd.svg) and [physical schema reference](02-%28LLD%29-Low-Level-Design.md#migration-and-schema-reference).

## Integrations and deployment

The development topology uses PHP and SQLite or configured MySQL; tests use isolated SQLite. GitHub and Composer/npm are delivery dependencies, and external evidence/profile/map URLs are links, not managed sync integrations. Configured mail is a capability, not a demonstrated production service.

![Local deployment UML](Diagrams/deployment-uml-dark.svg)

[Editable deployment UML](Diagrams/deployment-uml-dark.puml) · [Repository layout](Diagrams/repository-layout.svg) · [editable layout](Diagrams/repository-layout.puml). Laravel commands run in `application/`; a web server must expose only `application/public/`. Consult [deployment boundaries](../07-Deployment-Release/README.md); this is not a production inventory.

## Architectural responsibility and failure isolation

Authenticated owner/admin requests and public visitor requests reuse the same storage and model boundaries but enter through distinct routes. Session middleware, role check and controller-specific ownership precede mutation; the visitor path rechecks public access on each independent request. Blade's public page and DOMPDF's separate template share validated stored data but not the same rendering engine. Consequently, a CSS or template improvement needs checks on its actual output, not merely a successful frontend build.

The storage service coordinates a SQL transaction and filesystem compensation, not a cross-resource distributed transaction. If a cleanup operation fails after committed database changes, preserve existing record references and investigate the orphan or missing file with bounded diagnostics. File access is authenticated owner/admin or the specific public gate; never infer that a web server may expose the private storage directory directly. Keep the application key stable across compatible deployment/recovery. Scale decisions require measured workload and shared key, storage and session arrangements, with one reviewed deployment retained as the current design direction.

## Security approach

Server-side role/ownership and active-account checks, current public access grant, mode enforcement, controlled private storage and input validation, CSRF/session configuration and audit discipline. Access decisions, token behavior and upload limits are detailed in [LLD](02-%28LLD%29-Low-Level-Design.md). Stable application key is required; external URLs and profile photo policy are distinct trust boundaries. See [threats](../03-System-Analysis/01-%28FS%29-Feasibility-Study.md#technical-risk-assessment).

## Backup and recovery

Coordinate database, private uploads and original application key; validate restore before claiming recovery. Isolated recovery was exercised and evidence recorded; operational RPO/RTO, backup retention and production restores need separate decisions. [Recovery runbook](../07-Deployment-Release/03-%28PR%29-Production-Release.md#backup-and-recovery-runbook).

## Performance, scalability and monitoring

Single deployment is proportionate to current scope. Avoid multiple app instances unless shared session/storage/key and database capacity requirements justify them. Define workload, response-latency and PDF-generation budgets and collect representative measurements before capacity/scalability claims. Configure health/error logging, backup alerts and retention/access policy in the actual deployment environment; no production monitoring integration or availability SLO is asserted. [Maintenance](../08-Maintenance-Evolution/README.md).

## Design decisions and trade-offs

Retrospective decision IDs are retained without invented historical approval. New decisions should name context, alternative, consequence, approval and evidence.

| ID | Choice | Benefit | Cost / review trigger |
| --- | --- | --- | --- |
| DD-001 | Laravel server-rendered monolith | One deployment and existing Blade/auth conventions | Separate API/frontend only if a real requirement justifies complexity |
| DD-002 | Independent personal data per resume | Tailored versions do not silently inherit changed profile data | Duplication; optional explicit copy flow would require UX design |
| DD-003 | Private upload service with compensation | Coordinates file replacements and rollback behavior | Crash/cleanup failures can leave orphans; reconciliation needed |
| DD-004 | Password-hash-derived grants | Old grants fail after hash change without enumerating sessions | APP_KEY stability essential; downloaded copies cannot be revoked |
| DD-005 | Separate public/PDF templates | Renderer-specific layout control | Presentation drift; both need validation |
| DD-006 | Month-to-first-day normalization | Fits date columns and simplifies month editing | Changes day precision on month submission |
| DD-007 | Native details editor sections | Keyboard semantics and values retained without remounting | Error mapping/navigation need explicit behavior |
| DD-008 | Inline controller request rules | Local, visible validation | Store/update duplication can drift; refactor only with behavior evidence |
| DD-009 | Browser-local appearance | No schema change, responsive to system setting | Per-browser preference, not cross-device account setting |

New decisions should record context, alternatives, selected choice, consequences, source/test references and approval date. Keep future options explicitly proposed.

**DD-008 follow-up:** the repeated create/update rules are now extracted into [ResumeRules](../../../application/app/Http/Requests/User/ResumeRules.php); the controller still owns request normalization, authorization and validation execution. Operation-specific certificate scoping, password and status rules remain distinct. The change addresses duplication without changing the route, storage or validation contract.

## Technology selection

Retrospective rationale, reviewed 2026-12-31 against main commit `d6bafe9` and its [passing CI](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52900677458). The choices are observed in code; the explanations summarize their fit, not separately recorded historical approvals.

| Implemented technology | Why it fits this application / trade-off | Evidence |
| --- | --- | --- |
| PHP 8.2+, Laravel 12, Blade | One server-rendered deployment and built-in web conventions for forms, validation and access boundaries (DD-001); a separate SPA/API would add coordination. | [Composer manifest](../../../application/composer.json), [web routes](../../../application/routes/web.php) |
| JavaScript, Alpine.js, Tailwind CSS, Vite | Responsive layouts and local browser interactions without a separately deployed frontend application; CSS and JavaScript still require an asset build and UI verification. | [npm manifest](../../../application/package.json), [JS entry](../../../application/resources/js/app.js), [CSS entry](../../../application/resources/css/app.css) |
| Eloquent, relational SQL, MySQL (documented development) | One-to-many resume sections map to relational models; migrations support schema evolution and structured persistence. Database/filesystem cleanup remains a separate concern (DD-003). | [Resume model](../../../application/app/Models/Resume.php), [ERD](01-%28HLD%29-High-Level-Design.md#logical-data-model), [architecture](01-%28HLD%29-High-Level-Design.md#system-and-software-architecture) |
| DOMPDF and separate Blade template | PDF-specific layouts can differ from public HTML (DD-005); both output paths need validation. | [Public resume controller](../../../application/app/Http/Controllers/PublicResumeController.php), [Composer manifest](../../../application/composer.json) |
| PHPUnit 11, SQLite in memory, GitHub Actions | Isolated test data makes server-contract regression checks repeatable; CI enforces dependency audits and build/test gates. It does not substitute for MySQL-specific, browser or production testing. | [Test configuration](../../../application/phpunit.xml), [CI workflow](../../../.github/workflows/tests.yml), [test strategy](../06-Testing/01-%28PI%29-Planning-and-Integration.md#risk-based-test-strategy) |




[Requirements](../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md) · [Traceability](../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md) · [Low-level design](02-%28LLD%29-Low-Level-Design.md) · [UX](03-%28UX%29-User-Experience-Design.md) · [UI](04-%28UI%29-User-Interface-Design.md).
