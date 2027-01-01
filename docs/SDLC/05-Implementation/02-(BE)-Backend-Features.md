# (BE) Backend Features

**Scope:** implemented server-side behavior and source entry points. Routes and service responsibilities are observed in the Laravel monolith; this is not a claim of a separate public REST API or unverified production integrations.

## Modules, classes and methods

| Entry point | Implemented responsibility |
| --- | --- |
| [User ResumeController](../../../application/app/Http/Controllers/User/ResumeController.php) | Create/list/update/delete owned resumes; normalized month inputs, related collections and certificate sync. |
| [ResumeRules](../../../application/app/Http/Requests/User/ResumeRules.php) | Shared rule groups for create/update; operation-specific password/status/certificate scoping. |
| [ResumeFiles](../../../application/app/Services/ResumeFiles.php) | transaction/store/delete track new and obsolete paths, compensate failures and report cleanup errors. |
| [PublicResumeController](../../../application/app/Http/Controllers/PublicResumeController.php) | Public entry/password, rendered public content, permitted generated/uploaded PDF and aggregate views. |
| [ResumeFileController](../../../application/app/Http/Controllers/ResumeFileController.php) | Authorizes private resume/photo/certificate/uploaded PDF responses. |
| [Resume model](../../../application/app/Models/Resume.php), [models](../../../application/app/Models) | Owned relationships, active state, password-derived grant and lifecycle hooks. |
| [Admin UserController](../../../application/app/Http/Controllers/Admin/UserController.php) | Manage provisioned users and roles/status under administrator safeguards. |
| [ProfileController](../../../application/app/Http/Controllers/ProfileController.php) | Account profile/password-related lifecycle and authorized deletion boundary. |

## Business logic

- Store multiple distinct owned resumes with scoped structured records, optional evidence/demo labels, month date normalization and display preferences.
- Enforce role and ownership server-side; active-account and active-resume states are separate.
- Permit only active public resumes, with current session password grant when protected. A hash change invalidates prior grants, not previously downloaded copies.
- Recheck generated/uploaded/both mode and private-file authorization independently for each request. Preserve uploaded PDF bytes; render generated PDF using its A4 Blade template.
- Coordinate database changes and filesystem compensation, including scoped certificate identity and deferred cleanup; no distributed atomicity guarantee.
- View count is aggregate access, not unique employers.

Business rules and scenarios: [Current System Analysis](../03-System-Analysis/02-%28CSA%29-Current-System-Analysis.md#business-rules-catalog) and [detailed design](../04-System-Design/02-%28LLD%29-Low-Level-Design.md).

## Feature execution and invariant checks

| Source seam | Request or operation | Mutation / verification boundary |
| --- | --- | --- |
| [ResumeRules](../../../application/app/Http/Requests/User/ResumeRules.php) | Validate create versus update | Shared groups preserve distinct operation contract and nested certificate checks; see ResumeValidationContractTest. |
| [ResumeFiles](../../../application/app/Services/ResumeFiles.php) | Coordinate DB and file operations | New paths compensated after error; obsolete paths removed after commit. |
| [Resume](../../../application/app/Models/Resume.php) | Calculate public grant and manage relation graph | Hash-derived token and scope; relation-specific file deletion hooks. |
| [Admin UserController](../../../application/app/Http/Controllers/Admin/UserController.php) | Provision/update/deactivate/delete | Unique email/role/status validation; active admin-set lock for competing role/status changes. |
| [Public controller](../../../application/app/Http/Controllers/PublicResumeController.php) | Authorized HTML/PDF | HTML increments aggregate count, PDF validates mode and current grant independently. |

Changes in one seam do not imply correctness of the others. Test actual entry points including invalid requests and reloads. Source presence, API enablement and successful execution are separate claims; public registration code is not an enabled public route.

## HTTP endpoints and integration contract

Browser-oriented Laravel [web routes](../../../application/routes/web.php) and [auth routes](../../../application/routes/auth.php) expose user/admin workspace forms, profile, public resume entry/view/password and generated/uploaded PDF/file routes. The front end submits normal Laravel form requests, with method override/CSRF as applicable; controllers return rendered pages, redirects and errors. No separately versioned public REST API or independent SPA is part of this implementation. See [route contracts](../04-System-Design/02-%28LLD%29-Low-Level-Design.md#route-and-request-contracts).

## Data validation

Use ResumeRules and controller normalization on the server. Validate required titles, nullable contacts, arrays and nested bounds, named HTTP(S) evidence/demo URLs, allowed modes, status/theme, upload MIME and max size, month ordering and no future employment dates. Scope certificate IDs through the selected resume. See [SRS validation matrix](../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md#validation-and-acceptance-matrix). Front-end checks improve feedback, not authority.

## External integrations

DOMPDF is a library integration for generated document rendering; the file gate covers uploaded PDF delivery. External demo/profile/evidence/map links are visitor navigation; they are not synchronization or external API calls by the backend. Composer/npm and GitHub are development/delivery dependencies. Mail/queue configuration exists, but live mail/provider operations are not confirmed.

## Error handling and logging

Laravel validation returns errors and old text input; invalid access may produce 403 or 404 as documented; public password grant failure returns an error/redirect, direct private files can return 403. Transaction failure rolls back database updates and compensates new files; failed cleanup is reported. The actual deployment must manage confidential logs, exception exposure, alerting and retention. See [LLD response contracts](../04-System-Design/02-%28LLD%29-Low-Level-Design.md#error-handling-and-logging).

## Unit tests, feature tests and code reviews

Feature regression evidence is the main existing coverage, not comprehensive unit-test coverage. Target rule grouping, month normalization, password-grant invalidation, owner/certificate scoping and failed transaction boundaries. Relevant tests: [ResumeValidationContractTest](../../../application/tests/Feature/User/ResumeValidationContractTest.php), [ResumeRegressionTest](../../../application/tests/Feature/ResumeRegressionTest.php), [PublicResumeAccessTest](../../../application/tests/Feature/PublicResumeAccessTest.php) and [PdfQualityTest](../../../application/tests/Feature/PdfQualityTest.php).

Review full PR diff, schema changes, access negative cases, units/features and regression results. CI and user acceptance are separate gates; see [Testing](../06-Testing/README.md) and [delivery workflow](01-%28BFD%29-Backend-Foundation-and-Data.md#version-control-and-branching).

## Implementation status and evidence

![Implementation evidence map](Diagrams/implementation-evidence-map.svg)

[Editable PlantUML](Diagrams/implementation-evidence-map.puml). The existing diagram distinguishes source, conditional capability and verification; it is a historical scope map, not a completion percentage. Current source includes administrator/user workspaces, owned structured resumes, gated uploads/public access, PDF and view statistics. Representative isolated browser, PDF, recovery and accessibility tests are recorded in [candidate evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md). No production restore, load benchmark, comprehensive accessibility audit, malware scanning, monitoring integration or regulatory certification is claimed.
