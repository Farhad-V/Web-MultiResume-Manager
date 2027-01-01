# (RTM) Requirements Traceability Matrix

Cross-reference business goals, stakeholder needs, system requirements, software requirement IDs and representative verification evidence. These are engineering mappings, not claims that every requirement has passed an exhaustive test or that all future work is approved.

## Cross-level traceability

| BRS | StRS | SyRS | SRS | Representative validation |
| --- | --- | --- | --- | --- |
| BRS-001 | ST-001 | SYS-002 | FR-002/003/007/012, NFR-004 | Owned CRUD, date/certificate/file consistency regressions |
| BRS-002 | ST-002/003 | SYS-003 | FR-004/005/009, SEC-002/003/007 | Password/grant/public file/PDF checks |
| BRS-003 | ST-002/004 | SYS-001/006 | FR-001/010/011, NFR-001/008, SEC-001/004/005/008/009/010 | Role, ownership, private file, lifecycle and security checks |
| BRS-004 | ST-001/003/006 | SYS-002/003/004 | FR-006/007/008, NFR-003, SEC-006 | Named links, editor, responsive, keyboard and PDF tests |
| BRS-005 | ST-005 | SYS-005/006/007 | NFR-002/004/005/006/007/008, SEC-011/012 | CI, isolated backup recovery, documentation and open operational gates |

Sources: [BRS](01-%28BRS%29-Business-Requirements-Specification.md) · [StRS](02-%28StRS%29-Stakeholder-Requirements-Specification.md) · [SyRS](03-%28SyRS%29-System-Requirements-Specification.md) · [SRS](04-%28SRS%29-Software-Requirements-Specification.md).

## Software requirement coverage

Original code/test mappings from the 2026-10-06 source baseline are retained, with 2026-12-31 evidence qualifications. Paths are relative to the application directory. See the [testing guide](../06-Testing/02-%28SA%29-System-and-Acceptance.md).

| Requirement | Implementation | Evidence / limits |
| --- | --- | --- |
| FR-001 | routes/auth.php; app/Http/Middleware | Auth/AuthenticationTest.php; Admin/AdminUserManagementTest.php; ResumeRegressionTest.php |
| FR-002 | User/ResumeController.php | User/ResumeManagementTest.php; ResumeRegressionTest.php |
| FR-003 | Models; migrations; ResumeFiles service | User section suites; ResumeCertificateUpdateTest.php; ResumeRegressionTest.php |
| FR-004 | Resume::allowsPublicAccess; PublicResumeController | PublicResumeAccessTest.php; ResumeRegressionTest.php |
| FR-005 | PublicResumeController; ResumeFileController | PublicResumeAccessTest.php; ResumeRegressionTest.php |
| FR-006 | ResumeSkill/ResumeProject; forms; public/PDF views | SkillEvidenceLinkTest.php; ProjectLinkLabelTest.php; ProjectDemoLinkTest.php |
| FR-007 | normalizeResumeMonths; date validation; public/PDF views | ResumeDateEditorTest.php; visual date checks still require representative output |
| FR-008 | editor templates; appearance.js; workspace.js | Representative browser/keyboard checks; see dated evidence |
| FR-009 | PublicResumeController view tracking | PublicResumeAccessTest.php and management/regression suites; no unique visitor guarantee |
| NFR-001 | ResumeFiles; private disk; ResumeFileController | PublicResumeAccessTest.php; ResumeRegressionTest.php |
| NFR-002 | .github/workflows/tests.yml; lockfiles | Historical successful CI; inspect each future reviewed commit |
| NFR-003 | labels; native details; error feedback | Partial implementation; comprehensive conformance not claimed |

Test names without a path prefix above are under tests/Feature; section tests are under tests/Feature/User. New work should connect requirement → backlog item → design/code → check → release evidence. Do not mark a planned control verified solely because a document exists.

## Extended requirement coverage

| Requirement | Code boundary | Named evidence |
| --- | --- | --- |
| FR-010 | Admin/UserController; middleware | AdminUserManagementTest; last-administrator regressions |
| FR-011 | ProfileController; auth password controllers | ProfileTest; PasswordUpdateTest; profile-validation/last-admin regressions |
| FR-012 | Certificate synchronization; ResumeFileController | ResumeCertificateTest; ResumeCertificateUpdateTest; foreign certificate regression |
| NFR-004 | ResumeFiles | Failed transactional update / cleanup regressions |
| NFR-005 | This documentation set | Relative links, source inventory and reviewable changes |
| NFR-006 | Backup/recovery runbook | Isolated restore demonstrated; production restore remains separate |
| NFR-007 | Performance requirement | No declared measurement; owner targets pending |
| NFR-008 | Data lifecycle/operations | Privacy/log/retention review pending |

The [threat register](../03-System-Analysis/01-%28FS%29-Feasibility-Study.md#technical-risk-assessment) maps security requirements to scenarios and observed controls. The [security matrix](../06-Testing/03-%28PS%29-Performance-and-Security.md#security-regression-matrix) and [test inventory](../06-Testing/01-%28PI%29-Planning-and-Integration.md#automated-test-inventory) map actual named cases. Future work should reference these IDs instead of creating a competing requirement list.


## Security requirement-to-evidence map

| Existing requirement | Implemented boundary / review evidence |
| --- | --- |
| SEC-001 | [ResumeRegressionTest](../../../application/tests/Feature/ResumeRegressionTest.php); route role gates and controller ownership |
| SEC-002/003/007 | [PublicResumeAccessTest](../../../application/tests/Feature/PublicResumeAccessTest.php) and current grant/throttle rules; public owner-status policy pending independently |
| SEC-004/005 | [ResumeFileController](../../../application/app/Http/Controllers/ResumeFileController.php), [ResumeValidationContractTest](../../../application/tests/Feature/User/ResumeValidationContractTest.php), [ResumeCertificateUpdateTest](../../../application/tests/Feature/User/ResumeCertificateUpdateTest.php) |
| SEC-006 | [SkillEvidenceLinkTest](../../../application/tests/Feature/User/SkillEvidenceLinkTest.php), [ProjectDemoLinkTest](../../../application/tests/Feature/User/ProjectDemoLinkTest.php), [ProjectLinkLabelTest](../../../application/tests/Feature/User/ProjectLinkLabelTest.php) |
| SEC-008/010 | [AdminUserManagementTest](../../../application/tests/Feature/Admin/AdminUserManagementTest.php) and session/deactivation/last-admin regressions |
| SEC-009 | Source hygiene and scoped operating procedure; runtime log and retention configuration not independently verified |
| SEC-011 | Exact [Laravel Tests run](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424973), Composer/npm audit and build |
| SEC-012 | Exact [isolated recovery run](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041425024), original key and restored application validation |

The mapping is not a one-to-one exhaustive test count. New or changed requirements must link to the specific test behavior and evidence; a missing test remains a gap rather than being inferred from aggregate CI success. For each trace row distinguish source exists, a test passed on the pinned source, and environment acceptance separately.

## Traceability model

![Documentation traceability](Diagrams/documentation-traceability.svg)

[Editable PlantUML](Diagrams/documentation-traceability.puml) · [Current candidate evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md). Security controls remain individually traceable through the security matrix; performance, comprehensive accessibility and production gates are not treated as verified.
