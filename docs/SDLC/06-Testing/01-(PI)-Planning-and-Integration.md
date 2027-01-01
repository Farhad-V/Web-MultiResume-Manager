# (PI) Planning and Integration

Define the shared test strategy, requirement traceability, cases, isolated test environment, data, integration and database checks. Review unit/feature results and dependency/build gates; this Laravel monolith uses HTTP routes rather than a separate public REST API. See [system acceptance evidence](02-%28SA%29-System-and-Acceptance.md) and [performance and security](03-%28PS%29-Performance-and-Security.md).

## Test requirements analysis

**STLC stage 1 — requirement and risk analysis.** Identify testable requirements, risk, acceptance criteria and evidence gaps before planning execution. This is the present documented testing process, not a fictional historical test approval.

**Entry:** agreed product scope, [SRS](../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md), [RTM](../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md), current code and known risks.  
**Exit:** each selected requirement has a testable expected outcome, test level, risk priority and recorded limitation; ambiguous requirements are clarified or explicitly deferred.

| Scope and existing IDs | Risk / test objective | Evidence layer |
| --- | --- | --- |
| FR-001/002/010/011, SEC-001/008/010 | Reject unauthenticated, inactive, wrong-role and cross-owner mutations; retain administrator access | Laravel feature / negative security cases |
| FR-003/007/012, NFR-004, SEC-004/005/012 | Persist validated structured details and retain records/private files on failure; scope certificates and ordered date ranges | Feature/transaction/file regression plus isolated restore |
| FR-004/005/009, SEC-002/003/007 | Password grant, revocation, active state, per-mode downloads and aggregate views | Feature, real browser and file endpoint checks |
| FR-006/008, NFR-003, SEC-006 | Safe named links, editor disclosure, visible errors, responsive/keyboard/accessibility behavior | Feature, real browser, PDF and focused assistive technology |
| NFR-001/002/005/006/007/008, SEC-009/011/012 | Privacy, reproducible build/audit, maintainable evidence, recovery and operational targets | CI, isolated backup exercise, review; performance and production/privacy constraints require separate evidence |

Use the [full traceability mapping](../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md) and [threat assessment](../03-System-Analysis/01-%28FS%29-Feasibility-Study.md#technical-risk-assessment). Open requirements include inactive-owner/public state policy, URL consistency, privacy/retention, production recovery and measurable performance. Do not equate missing requirement details with passed results; record them in the [product backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md).


## Testing principles

Start from requirements and risk, design positive/negative/boundary checks early, and keep each test traceable to expected behavior. Testing demonstrates observed behavior, not absence of defects. Exhaustive combinations are impractical; choose representative and high-risk cases. Fixes need retest and targeted regression, not blanket repeated execution. Use appropriate layers (server, browser, PDF, recovery), with isolated synthetic fixtures and actual evidence. Never claim product-owner acceptance or production compliance merely because a workflow passed.

Next: [Test Planning](01-%28PI%29-Planning-and-Integration.md).

## Test planning and strategy

**STLC stage 2 — test plan and strategy.** Define scope, test levels, environments, responsibilities, schedule dependencies, entry/exit criteria and defect handling for the agreed change.

**Entry:** [requirement and risk analysis](01-%28PI%29-Planning-and-Integration.md) and observable acceptance.  
**Exit:** known scope, selected test approach, fixture/environment needs, acceptance gates, and explicit handling of exclusions. Owner approval is recorded where required; no invented staffing, durations or past sign-off.


## Risk-based test strategy

Use feature tests for request validation, role/ownership, public grants, download mode, nested persistence and file cleanup with isolated database/storage. Pure helper behavior may use unit coverage when meaningful; most current application tests are Laravel Feature tests. Browser checks establish navigation, invalid-field focus, dynamic labels, keyboard/reflow and UI states. PDF rendering verifies output layout/link/image behavior. Recovery exercises establish a specific environment's data/file restoration. Test each layer at its own boundary.

| Level | Planned coverage | Acceptance |
| --- | --- | --- |
| Unit/feature | Request/data rules, auth, persistence, scoped files, password grants and dates | Named cases exercise declared positive/negative behavior |
| Integration/CI | Composer/npm lock, audit, asset build, Laravel suite | Exact reviewed commit, successful required steps |
| Browser | Synthetic user/admin/visitor journeys, desktop/mobile, keyboard, validation, focus, appearance | Representative automation results recorded |
| PDF | Synthetic short/dense renders, links, images, A4 bounds, authorized download | Renderer evidence and visual limitations recorded |
| Security | Ownership, roles, private file boundaries, throttle, password change, invalid inputs | Targeted negative tests; no security certification assumed |
| Recovery | Coordinated isolated SQLite database/private uploads/application key | Restore and validate fixture integrity and access; production separate |
| Assistive technology / manual | Focused actual Orca and browser checks, human/other AT as needed | Record scope and observation; no universal conformance claim |


## Roles, dependencies and entry/exit gates

Project owner Farhad confirms scope and accepts release decisions. Developer/reviewer selects and maintains meaningful tests and evidence; actual production operator/roles must be agreed. Setup follows [environment setup](01-%28PI%29-Planning-and-Integration.md); design cases in [test-case development](01-%28PI%29-Planning-and-Integration.md); run exact-source checks in [execution](02-%28SA%29-System-and-Acceptance.md). Planning is revisited per change, with no numerical schedule or resource commitment invented.

Execution entry requires isolated environment, known source, ready fixture, identified risks and expected checks. Closure needs fresh results, retest of confirmed defects, justified gaps or blocked checks, and exact commit/environment evidence. A failed, pending or skipped check is not success. Production acceptance and release are separate.


## Defect management

Classify source regression, invalid assertion, stale generated assets, dependency problem, CI/environment issue or unresolved requirement. Record reproduction, expected/actual, impact, source/fixture, evidence and owner action. Retest the cause and affected regression; do not quarantine a test to disguise a real defect. Track outcomes in GitHub Issues/Project board rather than a second issue database.


## Verification layers

![Verification layers](Diagrams/verification-layers.svg)

[Editable PlantUML](Diagrams/verification-layers.puml). Layer-specific proof is not interchangeable. [Test requirements](01-%28PI%29-Planning-and-Integration.md) · [Test cases](01-%28PI%29-Planning-and-Integration.md).

## Test case development and coverage

**STLC stage 3 — test design, cases, data and traceability.** Existing named cases and representative manual procedures are mapped to the observed implementation. An inventory does not by itself establish execution.

**Entry:** approved or clearly scoped [test plan](01-%28PI%29-Planning-and-Integration.md), requirement IDs and risks.  
**Exit:** positive/negative/boundary cases, synthetic data and expected results are specified; automated cases and manual/operational gaps can be traced.


## Test case design

Derive scenarios from [SRS](../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md) and [RTM](../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md). Use equivalence/boundary cases for validation (minimum/maximum, unsupported input, missing upload, invalid month), role/state combinations for access, isolated failure injection for transactional consistency, representative browser viewports and synthetic short/dense PDF fixtures. Include both allowed and denied outcomes. Avoid relying on real personal records or production accounts.


## Automated test inventory

Source inspection of main `dcd8e80c11fc1933046466a29a6bf1afe3fd91b6` on 2026-12-31: 148 named test methods across 28 Feature/Unit files; parameterization may produce extra executed examples in other versions. See [test closure](02-%28SA%29-System-and-Acceptance.md) for actual run counts and separate browser/PDF/recovery evidence. The inventory is current source evidence, not a measure of test coverage percentage.

| Test file | Named cases |
| --- | --- |
| [tests/Feature/Admin/AdminUserManagementTest.php](../../../application/tests/Feature/Admin/AdminUserManagementTest.php) | `test_admin_can_create_an_active_user`<br>`test_admin_can_create_an_inactive_user`<br>`test_admin_can_update_a_users_status`<br>`test_admin_can_deactivate_another_user`<br>`test_admin_cannot_deactivate_their_own_account`<br>`test_invalid_user_status_is_rejected` |
| [tests/Feature/Auth/AuthenticationTest.php](../../../application/tests/Feature/Auth/AuthenticationTest.php) | `test_login_screen_can_be_rendered`<br>`test_users_can_authenticate_using_the_login_screen`<br>`test_users_can_not_authenticate_with_invalid_password`<br>`test_users_can_logout` |
| [tests/Feature/Auth/EmailVerificationTest.php](../../../application/tests/Feature/Auth/EmailVerificationTest.php) | `test_email_verification_screen_can_be_rendered`<br>`test_email_can_be_verified`<br>`test_email_is_not_verified_with_invalid_hash` |
| [tests/Feature/Auth/PasswordConfirmationTest.php](../../../application/tests/Feature/Auth/PasswordConfirmationTest.php) | `test_confirm_password_screen_can_be_rendered`<br>`test_password_can_be_confirmed`<br>`test_password_is_not_confirmed_with_invalid_password` |
| [tests/Feature/Auth/PasswordResetTest.php](../../../application/tests/Feature/Auth/PasswordResetTest.php) | `test_reset_password_link_screen_can_be_rendered`<br>`test_reset_password_link_can_be_requested`<br>`test_reset_password_screen_can_be_rendered`<br>`test_password_can_be_reset_with_valid_token` |
| [tests/Feature/Auth/PasswordUpdateTest.php](../../../application/tests/Feature/Auth/PasswordUpdateTest.php) | `test_password_can_be_updated`<br>`test_correct_password_must_be_provided_to_update_password` |
| [tests/Feature/Auth/RegistrationTest.php](../../../application/tests/Feature/Auth/RegistrationTest.php) | `test_registration_screen_is_not_available`<br>`test_new_users_cannot_register_publicly` |
| [tests/Feature/ExampleTest.php](../../../application/tests/Feature/ExampleTest.php) | `test_guest_is_redirected_to_login_from_home_page` |
| [tests/Feature/PdfQualityTest.php](../../../application/tests/Feature/PdfQualityTest.php) | `test_missing_invalid_or_nonportrait_paths_do_not_prevent_pdf_download`<br>`test_download_filenames_are_safe_for_accented_titles_with_path_separators`<br>`test_generated_pdf_matrix_and_private_downloads` |
| [tests/Feature/ProfileTest.php](../../../application/tests/Feature/ProfileTest.php) | `test_profile_page_is_displayed`<br>`test_profile_information_can_be_updated`<br>`test_email_verification_status_is_unchanged_when_the_email_address_is_unchanged`<br>`test_user_can_delete_their_account`<br>`test_correct_password_must_be_provided_to_delete_account` |
| [tests/Feature/PublicResumeAccessTest.php](../../../application/tests/Feature/PublicResumeAccessTest.php) | `test_active_resume_password_page_is_publicly_accessible`<br>`test_inactive_resume_password_page_returns_not_found`<br>`test_resume_password_is_required`<br>`test_resume_without_password_is_accessible`<br>`test_incorrect_resume_password_is_rejected`<br>`test_correct_password_grants_public_resume_access`<br>`test_public_resume_view_requires_verified_session_access`<br>`test_authorized_visitor_can_view_resume_and_view_is_tracked`<br>`test_inactive_resume_view_returns_not_found`<br>`test_generated_pdf_download_requires_verified_access`<br>`test_generated_pdf_download_returns_forbidden_when_disabled`<br>`test_authorized_visitor_can_download_generated_pdf`<br>`test_uploaded_pdf_download_requires_verified_access`<br>`test_uploaded_pdf_download_returns_forbidden_when_disabled`<br>`test_uploaded_pdf_download_returns_not_found_when_file_is_missing`<br>`test_authorized_visitor_can_download_uploaded_pdf` |
| [tests/Feature/ResumeRegressionTest.php](../../../application/tests/Feature/ResumeRegressionTest.php) | `test_inactive_account_cannot_log_in`<br>`test_deactivation_blocks_existing_session_and_profile`<br>`test_password_free_resume_can_be_viewed_without_a_session_grant`<br>`test_public_page_uses_resume_information_instead_of_account_information`<br>`test_changing_password_revokes_previously_granted_access`<br>`test_public_password_attempts_are_limited`<br>`test_profile_validation_failure_does_not_change_account`<br>`test_only_administrator_cannot_remove_their_admin_role`<br>`test_resume_password_confirmation_must_match`<br>`test_failed_form_restores_all_submitted_skill_rows`<br>`test_uploaded_resume_is_private`<br>`test_admin_deletion_removes_resume_files`<br>`test_private_file_access_obeys_password_owner_and_download_settings`<br>`test_certificate_route_cannot_read_a_different_resumes_certificate`<br>`test_user_deletion_cleans_all_resume_files`<br>`test_failed_update_rolls_back_database_and_preserves_original_files`<br>`test_file_migration_preserves_content_and_removes_public_copy`<br>`test_failed_edit_retains_sparse_certificate_ids_and_removed_rows`<br>`test_last_administrator_cannot_delete_their_account` |
| [tests/Feature/User/ProjectDemoLinkTest.php](../../../application/tests/Feature/User/ProjectDemoLinkTest.php) | `test_demo_url_text_is_saved_updated_escaped_and_optional`<br>`test_invalid_project_urls_and_overlong_labels_are_rejected` |
| [tests/Feature/User/ProjectLinkLabelTest.php](../../../application/tests/Feature/User/ProjectLinkLabelTest.php) | `test_project_link_text_is_saved_updated_escaped_and_optional`<br>`test_invalid_project_urls_and_overlong_labels_are_rejected` |
| [tests/Feature/User/ResumeCertificateTest.php](../../../application/tests/Feature/User/ResumeCertificateTest.php) | `test_user_can_create_resume_with_multiple_certificates`<br>`test_certificate_without_title_is_ignored`<br>`test_certificate_can_be_created_with_only_a_title`<br>`test_invalid_certificate_date_and_urls_are_rejected`<br>`test_certificate_string_length_limits_are_enforced`<br>`test_invalid_and_oversized_certificate_files_are_rejected` |
| [tests/Feature/User/ResumeCertificateUpdateTest.php](../../../application/tests/Feature/User/ResumeCertificateUpdateTest.php) | `test_updating_a_resume_retains_an_existing_certificate_and_its_file`<br>`test_replacing_a_certificate_file_deletes_only_the_previous_file`<br>`test_removing_a_certificate_deletes_its_record_and_file`<br>`test_user_cannot_submit_a_certificate_id_from_another_resume`<br>`test_browser_submitted_certificate_file_path_is_not_trusted` |
| [tests/Feature/User/ResumeDateEditorTest.php](../../../application/tests/Feature/User/ResumeDateEditorTest.php) | `test_month_inputs_can_be_saved_and_updated_and_ongoing_work_is_supported`<br>`test_future_employment_and_reversed_month_ranges_are_rejected`<br>`test_education_accepts_expected_end_month_but_rejects_reversed_ranges` |
| [tests/Feature/User/ResumeEducationTest.php](../../../application/tests/Feature/User/ResumeEducationTest.php) | `test_user_can_create_resume_with_multiple_education_records`<br>`test_education_without_institution_name_is_ignored`<br>`test_updating_resume_replaces_existing_education_records`<br>`test_updating_resume_without_education_removes_existing_records` |
| [tests/Feature/User/ResumeExperienceTest.php](../../../application/tests/Feature/User/ResumeExperienceTest.php) | `test_user_can_create_resume_with_multiple_experience_records`<br>`test_experience_without_company_and_job_title_is_ignored`<br>`test_experience_can_be_created_with_only_company_name`<br>`test_experience_can_be_created_with_only_job_title`<br>`test_updating_resume_replaces_existing_experience_records`<br>`test_updating_resume_without_experience_removes_existing_records` |
| [tests/Feature/User/ResumeInterestTest.php](../../../application/tests/Feature/User/ResumeInterestTest.php) | `test_user_can_create_resume_with_multiple_interest_records`<br>`test_interest_without_name_is_ignored`<br>`test_interest_can_be_created_without_description`<br>`test_interest_name_longer_than_255_characters_is_rejected`<br>`test_updating_resume_replaces_existing_interest_records`<br>`test_updating_resume_without_interests_removes_existing_records` |
| [tests/Feature/User/ResumeLanguageTest.php](../../../application/tests/Feature/User/ResumeLanguageTest.php) | `test_user_can_create_resume_with_multiple_language_records`<br>`test_language_without_name_is_ignored`<br>`test_language_can_be_created_without_proficiency_level`<br>`test_language_fields_longer_than_255_characters_are_rejected`<br>`test_updating_resume_replaces_existing_language_records`<br>`test_updating_resume_without_languages_removes_existing_records` |
| [tests/Feature/User/ResumeManagementTest.php](../../../application/tests/Feature/User/ResumeManagementTest.php) | `test_user_can_view_only_their_own_resumes_on_index_page`<br>`test_user_can_view_resume_creation_page`<br>`test_user_can_create_a_core_resume`<br>`test_each_created_resume_receives_a_unique_public_link`<br>`test_user_can_view_their_resume_edit_page`<br>`test_user_can_update_core_resume_settings`<br>`test_invalid_core_resume_settings_are_rejected`<br>`test_user_can_upload_a_resume_pdf_during_creation`<br>`test_replacing_uploaded_resume_deletes_previous_file`<br>`test_user_can_delete_resume_and_its_uploaded_file`<br>`test_user_cannot_manage_another_users_resume` |
| [tests/Feature/User/ResumePersonalInformationTest.php](../../../application/tests/Feature/User/ResumePersonalInformationTest.php) | `test_user_can_create_resume_with_personal_information_and_profile_photo`<br>`test_user_can_update_resume_personal_information`<br>`test_updating_resume_without_new_photo_retains_existing_photo`<br>`test_replacing_profile_photo_deletes_previous_photo`<br>`test_user_can_remove_existing_profile_photo`<br>`test_deleting_resume_deletes_profile_photo`<br>`test_personal_information_urls_and_email_are_validated`<br>`test_invalid_profile_photo_is_rejected`<br>`test_user_cannot_update_another_users_personal_information` |
| [tests/Feature/User/ResumeProjectTest.php](../../../application/tests/Feature/User/ResumeProjectTest.php) | `test_user_can_create_resume_with_multiple_project_records`<br>`test_project_without_title_is_ignored`<br>`test_project_can_be_created_without_description_and_link`<br>`test_invalid_project_link_is_rejected`<br>`test_updating_resume_replaces_existing_project_records`<br>`test_updating_resume_without_projects_removes_existing_records` |
| [tests/Feature/User/ResumeSkillTest.php](../../../application/tests/Feature/User/ResumeSkillTest.php) | `test_user_can_create_resume_with_multiple_skill_records`<br>`test_skill_without_name_is_ignored`<br>`test_skill_can_be_created_without_category_and_level`<br>`test_skill_fields_longer_than_255_characters_are_rejected`<br>`test_updating_resume_replaces_existing_skill_records`<br>`test_updating_resume_without_skills_removes_existing_records` |
| [tests/Feature/User/ResumeValidationContractTest.php](../../../application/tests/Feature/User/ResumeValidationContractTest.php) | `test_create_and_update_keep_their_distinct_validation_contracts`<br>`test_common_section_rules_are_enforced_on_both_create_and_update`<br>`test_update_rejects_repeated_certificate_ids_without_changing_the_record` |
| [tests/Feature/User/SkillEvidenceLinkTest.php](../../../application/tests/Feature/User/SkillEvidenceLinkTest.php) | `test_links_can_be_saved_updated_and_removed`<br>`test_unsafe_or_malformed_links_are_rejected_on_create_and_update`<br>`test_custom_link_text_is_saved_escaped_and_optional`<br>`test_links_are_rendered_in_both_skill_styles_and_pdf_template` |
| [tests/Unit/ExampleTest.php](../../../application/tests/Unit/ExampleTest.php) | `test_that_true_is_true` |


## Test environment setup

**STLC stage 4 — environment and data preparation.** Prepare isolated reproducible test configuration, safe fixtures, required tools and evidence directories.

**Entry:** selected [test cases](01-%28PI%29-Planning-and-Integration.md) and [test plan](01-%28PI%29-Planning-and-Integration.md), known source/lockfile revision, no shared production target.  
**Exit:** dependencies installed, disposable environment preflight passes, synthetic data and exact tool versions identified; environment failures block the affected test, not the product unconditionally.

| Layer | Environment / dependencies | Fixture and cleanup boundary |
| --- | --- | --- |
| Laravel standard CI | PHP 8.2, Composer lock, Node.js 22, npm lock; PHPUnit config uses SQLite in memory, array session/cache/mail, sync queue | Fresh test database/storage collaborators; no real records |
| Browser | Locked standalone [browser harness](../../../browser-qa), Chromium/Playwright and axe, actual built app assets, loopback Laravel server | Runner-only SQLite, synthetic owner/admin/inactive accounts, synthetic PDF. No external requests or production target. |
| PDF | Locked DOMPDF 3.1.6 + CPDF and wrapper 3.1.2; PyMuPDF 1.26.6 for rendered-output checks | Synthetic short/dense/exploratory fixtures, isolated private storage; artifacts not production resume files |
| Recovery | Isolated SQLite, private-file fixture, original application key, Python and Poppler per workflow | Disposable source and restored instances, hashes/tables and access behavior checked, teardown |
| Focused screen reader | Isolated Ubuntu 24.04, Orca 46.1 / Speech Dispatcher and actual locked Chromium per recorded run | Synthetic account, real X11 keyboard/speech; waveform and transcript evidence; not production/manual certification |


## Local preparation and CI entry

From repository checkout use `application/` for PHP/npm commands. Install locked dependencies and run `php artisan test` with test configuration. [phpunit.xml](../../../application/phpunit.xml), [tests.yml](../../../.github/workflows/tests.yml), [browser workflow](../../../.github/workflows/browser-acceptance.yml), [PDF workflow](../../../.github/workflows/pdf-quality.yml), [recovery workflow](../../../.github/workflows/isolated-backup-recovery.yml) and [Orca workflow](../../../.github/workflows/orca-navigation.yml) document the actual steps. See [local setup](../07-Deployment-Release/01-%28PP%29-Production-Preparation.md#local-development) if required.

Use explicit XAMPP PHP executable and GD when testing local images, check required extensions and matching Node/npm versions. Never reset a development/production database, replace a real application key, expose private file paths/credentials, or upload actual resumes as test artifacts. Do not infer MySQL locking or production behavior from SQLite.


## Exact-source verification checkpoint

The integrated main `6982d23a8c8cf66e1b6043d4e1fd2b6834e4e103` is the documentation review input, not a deployment claim.

| Triggered workflow | Result from exact source | Evidence scope |
| --- | --- | --- |
| [Laravel Tests](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424973) | 148 tests / 954 assertions; locked install/audits/build successful | Laravel feature/unit coverage on PHP 8.2 and Node 22; isolated SQLite |
| [Isolated browser acceptance](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424990) | 1 representative Chromium journey passed; synthetic browser evidence retained (artifact 18360654812) | Owner/edit, public/password, theme, input errors, generated/uploaded bytes, cleanup/revocation |
| [Isolated Backup Recovery](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041425024) | 19 tables, 4 referenced uploads and original key restored; authorized post-restore editing | SQLite disposable fixture, not production backup schedule or recovery objective |
| [Synthetic PDF quality](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424995) | 3 PDF tests / 175 assertions and PyMuPDF inspection succeeded | Synthetic samples and representative extraction, annotations, page bounds and rendering |

When reproducing, pin the same commit separately from today's edits; never point test setup at live data. The prior Orca run remains a separately reviewed accessibility checkpoint, not a fresh run for this exact source.

## Evidence handling and teardown

Record commit, OS/runtime/browser/AT versions, DB/storage/session mode, commands, results, screenshots/PDF artifacts and limitations. Use synthetic data only and remove runner-specific test state; artifact retention follows the workflow settings. Inspect exact logs if setup fails. [Test execution](02-%28SA%29-System-and-Acceptance.md).

## Standard automated checks

The [CI workflow](../../../.github/workflows/tests.yml) performs locked Composer/npm install, dependency audits, app asset build and Laravel tests for reviewed PR/main revisions. From application directory, use test-only environment:

```bash
composer validate
composer audit
npm ci
npm audit --audit-level=high
npm run build
php artisan test
```

Local Windows example (XAMPP PHP/GD):

```powershell
C:\xampp\php\php.exe -d extension=gd vendor\phpunit\phpunit\phpunit
npm.cmd run build
C:\xampp\php\php.exe artisan view:cache
git diff --check
```
