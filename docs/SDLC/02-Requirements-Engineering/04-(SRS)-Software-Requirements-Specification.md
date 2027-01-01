# (SRS) Software Requirements Specification

**Purpose:** authoritative software requirements, acceptance boundaries and constraints. The identifiers below are retained from the inspected 2026-10-06 baseline; the 2026-12-31 evidence is linked separately. This does not claim historical sign-off, full accessibility compliance or production deployment.

## Scope

Administrator-provisioned accounts, owned structured resumes, permitted uploads, controlled public sharing, PDF generation/uploaded delivery, aggregate views and appearance. Public self-registration is disabled. English is primary; German is secondary. Other languages are not current scope. See [BRS](01-%28BRS%29-Business-Requirements-Specification.md), [StRS](02-%28StRS%29-Stakeholder-Requirements-Specification.md) and [SyRS](03-%28SyRS%29-System-Requirements-Specification.md).

## Functional requirements

| ID | Capability | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-001 | Role and account access | Protected admin/user areas enforce roles and active authenticated accounts. | Wrong role rejected; deactivation invalidates continuing authenticated use. |
| FR-002 | Owned resume management | Create, list, update and delete multiple owned resumes. | Other owners cannot edit/delete records through user endpoints. |
| FR-003 | Structured sections and uploads | Maintain personal information and seven related detail collections. | Repeatable rows persist correctly; failed submissions retain entered text and valid file references. |
| FR-004 | Public resume access | Serve active resumes with optional password grants. | Inactive/missing resumes fail; password change invalidates the previous grant. |
| FR-005 | Download modes | Support generated, uploaded and both. | Each public download enforces active state, grant and selected mode. |
| FR-006 | Named external links | Save optional skill evidence and separate project/demo labels/URLs. | HTTP/HTTPS evidence/demo validation; labels escaped; HTML/PDF render valid content. |
| FR-007 | Month editing and date display | Normalize month inputs; display abbreviated month/year. | Reject reversed month ranges and future employment dates; permit expected graduation. |
| FR-008 | Compact editor and appearance | Native expandable sections and Light/Dark/System. | Fields survive closing; navigation opens destination; invalid fields are revealed. |
| FR-009 | Aggregate view statistics | Increment public view count and record latest view timestamp. | Authorized public viewing updates values; no unique-visitor claim. |
| FR-010 | Administrator provisioning | Create/update account roles/status and manage platform resumes. | Valid unique email and password required; invalid role/status rejected; self/last-admin safeguards enforced. |
| FR-011 | Account profile lifecycle | Update profile, password and permitted account deletion. | Validation errors do not change existing values; deletion safeguards and file cleanup remain effective. |
| FR-012 | Certificate attachments | Maintain certificate content and optional file/link fields. | A certificate file route cannot retrieve a certificate belonging to a different resume. |

Public owner-account deactivation semantics remain an open policy question: public queries filter resume status, not the owner's status. Rendered browser/PDF acceptance needs representative output evidence in addition to persistence tests.

## Non-functional requirements

| ID | Attribute | Requirement and acceptance evidence | Current qualification |
| --- | --- | --- | --- |
| NFR-001 | Confidentiality | Private resume uploads must cross authorization checks | Implemented; route regressions exist |
| NFR-002 | Reproducibility | Locked install, audits, build and tests on reviewed commit | CI configured; inspect each run |
| NFR-003 | Usability/accessibility | Labels, keyboard controls, errors and responsive layout | Representative browser and Orca evidence; full conformance unverified |
| NFR-004 | Integrity | Failed writes preserve old records/files; obsolete files cleaned | ResumeFiles plus regression coverage; cleanup failures reported |
| NFR-005 | Maintainability | Source, requirements, decisions and evidence remain traceable | Documentation and traceability maintained; review with each change |
| NFR-006 | Recoverability | Restore database/files/configuration consistently | Isolated recovery verified; production restore not executed |
| NFR-007 | Performance | Establish budgets for editing/public/PDF generation using realistic fixtures | Proposed; no latency or capacity guarantees |
| NFR-008 | Privacy | Avoid leaking credentials or unnecessary personal data in logs/docs | Engineering expectation; deployed logging/retention review pending |

Proposed performance budgets and operational privacy/retention decisions remain unapproved. Agree targets, test environment and representative fixtures before making pass/fail or production service-level claims.

## Security and privacy requirements

| ID | Required behavior | Source/evidence boundary |
| --- | --- | --- |
| SEC-001 | Enforce ownership and role access on every protected operation | Routes, middleware and controller checks; negative tests |
| SEC-002 | Check active resume and current public grant on visitor content/files | Public controller/model and file controller |
| SEC-003 | Hash access passwords; invalidate prior grants on password change | Hash API and password-derived HMAC token |
| SEC-004 | Keep resume uploads outside public storage and prevent certificate cross-link access | Private disk, scoped certificate lookup, migration/regression tests |
| SEC-005 | Validate uploads, lengths, dates and allowed values server-side | ResumeController validation; request limits also depend on deployment |
| SEC-006 | Escape rendered user content and reject unsafe evidence/demo URL schemes | Blade escaping and url:http,https rules; no blanket claim for all URL fields |
| SEC-007 | Throttle public resume password attempts | Explicit throttle:10,1 route; regression test |
| SEC-008 | Preserve CSRF/session and inactive-account protections | Web middleware and auth flows; deployed cookie configuration still requires review |
| SEC-009 | Keep secrets and private uploads out of source/docs/log examples | Repository hygiene; runtime secret/log policy needs operational evidence |
| SEC-010 | Preserve at least one active administrator | Admin transaction/locking safeguards and regression tests |
| SEC-011 | Review dependency advisories before release | Composer audit and npm audit high threshold in CI |
| SEC-012 | Restore without replacing an existing application key | Isolated recovery preserves key; operational backup/key policy pending |

These are engineering requirements, not a declaration of regulatory compliance. See [data lifecycle](../03-System-Analysis/02-%28CSA%29-Current-System-Analysis.md#data-classification-and-lifecycle) for unresolved retention decisions.

## Validation and acceptance matrix

| Input/setting | Server rule at baseline | Boundary cases |
| --- | --- | --- |
| Resume title | Required string, max 255 | Missing, whitespace handling, max/over-max |
| Personal contact email | Optional valid email, max 255 | Empty, invalid syntax, long value |
| Resume photo | Image JPG/JPEG/PNG/WebP, max 2048 KB | Disguised non-image, limit, replacement |
| Uploaded resume | PDF, max 5120 KB | Missing when required; mode switch; corrupt/disguised file |
| Certificate file | PDF/JPG/JPEG/PNG/WebP, max 4096 KB | Replacement, removal, foreign certificate ID |
| Download mode | generated / uploaded / both | Unknown value; absent uploaded PDF |
| Skill style | compact / cards | Unknown/absent value |
| Resume theme | professional_blue / dark_modern / minimal_light | Unknown/absent value |
| Evidence/demo URL | Optional HTTP/HTTPS URL, max 2048 | Unsafe scheme, malformed URL, absent label |
| Project URL | Optional HTTP/HTTPS URL, max 255 | Overlength; label absent |
| Link labels | Optional string, max 100 | HTML-like content escaped; overlength |
| Employment dates | Optional dates, no future, month order | Invalid month; equal month; ongoing entry |
| Education dates | Optional dates, month order | Future completion allowed; reversed range fails |
| Certificate issue date | Optional date | Remains a date input, not month editor |

Website/social/certificate URL fields use their own URL rules; do not generalize evidence/demo scheme restrictions. HTTP upload ceilings also depend on PHP/web-server settings.

## Requirement-driven scenario catalog

In each scenario, use disposable records with distinct roles, not an existing personal resume. Initial conditions are as important as a successful response.

| Scenario | Requirements | Initial action and expected result |
| --- | --- | --- |
| AC-SW-01 | FR-001/010/011; SEC-001/008/010 | Admin creates account, owner signs in; deactivate fixture owner and make another authenticated request. Session no longer permits protected use. Reject last-admin removal or downgrade. |
| AC-SW-02 | FR-002/003/012; SEC-001/004/005 | Owner creates two resumes with different sections; submit a foreign resume/certificate ID. Reject cross-owner or foreign association; verify referenced data/file hashes unchanged. |
| AC-SW-03 | FR-004/005; SEC-002/003/007 | Password-protected active resume; unauthenticated visitor submits incorrect then correct password. Only current grant allows configured modes; password rotation revokes previous grant on next request. |
| AC-SW-04 | FR-006/007; SEC-006 | Submit named evidence/demo links and month fields; reject unsafe schemes/invalid intervals, render accepted labels in public and PDF views. |
| AC-SW-05 | FR-008/009; NFR-003 | Navigate owner/editor/public at narrow and desktop sizes and inspect disclosure/error states. Authorized public view changes aggregate count and timestamp; do not identify the visitor. |
| AC-SW-06 | NFR-002/004/006; SEC-011/012 | Locked dependencies, audits/build and synthetic regression suite; restore a coherent SQLite/file/key snapshot and replay authorized workflows. |

These scenario IDs are documentation acceptance aids, not additional product requirements or individually asserted executed tests. The exact mapped automated evidence is in RTM and STLC; the 2026-12-31 exact main Laravel test run contains 148 passed tests and 954 assertions, but not every proposed live-environment criterion is proven.

## Acceptance and verification

Record requirement ID, sample, expected and actual result, commit, environment and verifier. Backend assertions demonstrate their exercised boundary; representative browser, keyboard, accessibility and PDF checks are distinct from production acceptance. The [traceability matrix](05-%28RTM%29-Requirements-Traceability-Matrix.md) maps required behavior to implementation/tests; the [Testing](../06-Testing/README.md) contains procedures and [dated candidate evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md) records actual runs and unresolved operational gates. Full use-case narratives and diagrams are in [System Analysis](../03-System-Analysis/README.md).
