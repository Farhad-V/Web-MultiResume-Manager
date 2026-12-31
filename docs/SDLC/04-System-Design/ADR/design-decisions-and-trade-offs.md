# Design Decisions and Trade-offs

Status: Documented current implementation
Reviewed: 2026-10-06 (Europe/Berlin)
Source baseline: 0ca188f. This is documentation evidence, not production certification.

These decisions describe the observed implementation retrospectively; they are not fabricated historical architecture approvals.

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

**DD-008 follow-up:** the repeated create/update rules are now extracted into [ResumeRules](../../../../application/app/Http/Requests/User/ResumeRules.php); the controller still owns request normalization, authorization and validation execution. Operation-specific certificate scoping, password and status rules remain distinct. The change addresses duplication without changing the route, storage or validation contract.

## Technology selection

Retrospective rationale, reviewed 2026-12-31 against main commit `d6bafe9` and its [passing CI](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52900677458). The choices are observed in code; the explanations summarize their fit, not separately recorded historical approvals.

| Implemented technology | Why it fits this application / trade-off | Evidence |
| --- | --- | --- |
| PHP 8.2+, Laravel 12, Blade | One server-rendered deployment and built-in web conventions for forms, validation and access boundaries (DD-001); a separate SPA/API would add coordination. | [Composer manifest](../../../../application/composer.json), [web routes](../../../../application/routes/web.php) |
| JavaScript, Alpine.js, Tailwind CSS, Vite | Responsive layouts and local browser interactions without a separately deployed frontend application; CSS and JavaScript still require an asset build and UI verification. | [npm manifest](../../../../application/package.json), [JS entry](../../../../application/resources/js/app.js), [CSS entry](../../../../application/resources/css/app.css) |
| Eloquent, relational SQL, MySQL (documented development) | One-to-many resume sections map to relational models; migrations support schema evolution and structured persistence. Database/filesystem cleanup remains a separate concern (DD-003). | [Resume model](../../../../application/app/Models/Resume.php), [ERD](../01-High-Level-Design/data-model-and-erd.md), [architecture](../01-High-Level-Design/system-architecture-diagram.md) |
| DOMPDF and separate Blade template | PDF-specific layouts can differ from public HTML (DD-005); both output paths need validation. | [Public resume controller](../../../../application/app/Http/Controllers/PublicResumeController.php), [Composer manifest](../../../../application/composer.json) |
| PHPUnit 11, SQLite in memory, GitHub Actions | Isolated test data makes server-contract regression checks repeatable; CI enforces dependency audits and build/test gates. It does not substitute for MySQL-specific, browser or production testing. | [Test configuration](../../../../application/phpunit.xml), [CI workflow](../../../../.github/workflows/tests.yml), [test strategy](../../05-Implementation/STLC/test-strategy.md) |

Security rationale and ownership boundaries remain in DD-003/DD-004 and the [authorization design](../03-Low-Level-Design/authentication-and-authorization-design.md); lifecycle verification belongs to the [SDLC map](../../../README.md).
