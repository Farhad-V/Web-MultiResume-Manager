# Corrective and preventive maintenance (CP)

**Status:** source maintenance procedures with recorded regression and dependency work. No live patching, certificate renewal, database maintenance window or infrastructure operation is claimed.

| Roadmap topic | Project-specific procedure |
| --- | --- |
| Bug fixes | Reproduce and scope behavior (edit, public access, validation, PDF or UI), connect requirement/issue, add targeted regression and verify before merge. |
| Security patches | Review relevant advisory and affected version; prioritize exposed access and data-loss risks, apply compatible fix, rerun locked audits, security tests and relevant browser flow. |
| Dependency updates | Evaluate Composer/npm release impact and lockfile, synchronize with latest main, rebuild, test and audit. Preserve security gates. |
| Server and database updates | Review runtime, engine and extension compatibility; test upgrade/rollback in an isolated representative environment, obtain approved maintenance window before operating on production. |
| Certificate and domain renewal | Identify actual domain and certificate owner, expiry and renewal process only after infrastructure is selected. Verify TLS endpoint after approved renewal; none claimed. |
| Database maintenance | Confirm backup integrity, migration state, capacity, indexes/query behavior and coherent file references. Never perform destructive maintenance without approved, target-specific recovery plan. |
| Code refactoring | Preserve external behavior and traceability; use test-backed small changes, verify the entry point, record trade-offs. |
| Technical debt reduction | Track reproducible debt, risk, acceptance criteria and priority in [product backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md); avoid speculative work. |

## Recorded evidence

The [maintenance candidate](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md) records exact-source QA and fixes; [release history](../07-Deployment-Release/Release-History/README.md) distinguishes published versions from an unapproved candidate. The [Testing documentation](../06-Testing/README.md) owns test coverage and limitations. The procedure does not certify vulnerability-free software or production patch deployment.

## Dependency and Change Management

Status: Documented current implementation
Reviewed: 2026-10-06 (Europe/Berlin)
Source baseline: 0ca188f. This is documentation evidence, not production certification.

Inspect Dependabot or manual update scope, package release impact and lockfile changes. Refresh branches against current main; resolve conflicts by preserving integrated requirements, not by choosing an obsolete lockfile wholesale. Install locked dependencies, audit, build and run affected tests. Verify the final integrated main commit before release.

CI uses composer audit and npm audit --audit-level=high; these are the actual gates, not a promise that every severity/policy is blocked identically. A package being a development dependency does not make its build/runtime impact irrelevant. Never hide advisories by weakening the audit gate solely to merge.

The repository rename changes remote URLs and setup paths; keep app display naming centralized. Compatibility-sensitive identifiers such as legacy browser preference keys may remain deliberately for migration. Database names, domains and historical tags do not automatically follow a product rename.

Review triggers include new auth/file endpoints, schema/data migrations, template/PDF changes, runtime upgrades, concurrency behavior, deployment topology and retention rules. Update requirements/decisions/traceability together with code and mark checks needing new evidence.

[Back to maintenance overview](README.md).

## Change and patch acceptance matrix

| Change | Before edit | Verification and rollback |
| --- | --- | --- |
| Source bug | Pin revision, reproduce with synthetic minimal actor and requirement | Scoped regression, exact CI, verify final main; release separately authorized. |
| Dependency advisory | Identify affected locked package/runtime path and compatibility | Inspect lock diff and audit/build/test; keep current viable baseline if upgrade regresses. |
| Storage/schema/key change | Review migration and integrity/authorization boundaries | Isolated recovery and affected route/file tests; use approved coherent restoration if necessary. |
| UI/PDF rendering | Identify affected Blade or PDF template and representative fixture | Browser/theme/keyboard plus generated PDF quality separately; preserve rollback source and evidence. |

The reported running service is not independently inventoried in this document. Do not rotate credentials, apply patches or operate database maintenance without target-specific authorization and recovery plan. Documentation-only fixes do not imply a deployed patch.
