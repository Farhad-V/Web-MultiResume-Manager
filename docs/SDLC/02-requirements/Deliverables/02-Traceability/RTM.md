# Requirements traceability matrix (RTM)

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

| Existing IDs | Implementation / representative evidence |
| --- | --- |
| FR-001/010/011 | Auth routes and role middleware; Authentication, AdminUserManagement, Profile and regression suites. |
| FR-002/003/012 | ResumeController, relationships and ResumeFiles; ResumeManagement, section and certificate update suites. |
| FR-004/005/009; SEC-001–004 | PublicResumeController, ResumeFileController and public grant model; [PublicResumeAccessTest](../../../../../application/tests/Feature/PublicResumeAccessTest.php) and [ResumeRegressionTest](../../../../../application/tests/Feature/ResumeRegressionTest.php). |
| FR-006–008 | Link validation, dates and editor templates; named evidence/demo and date-editor tests; UX needs actual browser evidence. |
| NFR-001–008; SEC-005–012 | Security regression matrix, CI, file integrity and operational docs; restore, performance, privacy and comprehensive accessibility remain unverified. |

Use the authoritative matrix for individual mappings and evidence limitations; coverage is not a claim of exhaustive testing.

**Sources:** [Full traceability matrix](../../../../Project-Management/traceability.md) · [Test inventory](../../../06-testing/automated-test-inventory.md) · [Security matrix](../../../06-testing/security-regression-matrix.md).

[Return to deliverables index](../../../DELIVERABLES.md).
