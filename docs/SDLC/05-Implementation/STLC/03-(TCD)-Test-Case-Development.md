# (TCD) Test Case Development and Coverage

**STLC stage 3 — test design, cases, data and traceability.** Existing named cases and representative manual procedures are mapped to the observed implementation. An inventory does not by itself establish execution.

**Entry:** approved or clearly scoped [test plan](02-%28TP%29-Test-Planning.md), requirement IDs and risks.  
**Exit:** positive/negative/boundary cases, synthetic data and expected results are specified; automated cases and manual/operational gaps can be traced.

## Test case design

Derive scenarios from [SRS](../../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md) and [RTM](../../02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md). Use equivalence/boundary cases for validation (minimum/maximum, unsupported input, missing upload, invalid month), role/state combinations for access, isolated failure injection for transactional consistency, representative browser viewports and synthetic short/dense PDF fixtures. Include both allowed and denied outcomes. Avoid relying on real personal records or production accounts.

## Automated test inventory

Source inspection of main `dcd8e80c11fc1933046466a29a6bf1afe3fd91b6` on 2026-12-31: 148 named test methods across 28 Feature/Unit files; parameterization may produce extra executed examples in other versions. See [test closure](06-%28TC%29-Test-Closure-and-Report.md) for actual run counts and separate browser/PDF/recovery evidence. The inventory is current source evidence, not a measure of test coverage percentage.

| Test file | Named cases |
| --- | --- |
| [tests/Feature/Admin/AdminUserManagementTest.php](../../../../application/tests/Feature/Admin/AdminUserManagementTest.php) | `test_admin_can_create_an_active_user`<br>`test_admin_can_create_an_inactive_user`<br>`test_admin_can_update_a_users_status`<br>`test_admin_can_deactivate_another_user`<br>`test_admin_cannot_deactivate_their_own_account`<br>`test_invalid_user_status_is_rejected` |
| [tests/Feature/Auth/AuthenticationTest.php](../../../../application/tests/Feature/Auth/AuthenticationTest.php) | `test_login_screen_can_be_rendered`<br>`test_users_can_authenticate_using_the_login_screen`<br>`test_users_can_not_authenticate_with_invalid_password`<br>`test_users_can_logout` |
| [tests/Feature/Auth/EmailVerificationTest.php](../../../../application/tests/Feature/Auth/EmailVerificationTest.php) | `test_email_verification_screen_can_be_rendered`<br>`test_email_can_be_verified`<br>`test_email_is_not_verified_with_invalid_hash` |
| [tests/Feature/Auth/PasswordConfirmationTest.php](../../../../application/tests/Feature/Auth/PasswordConfirmationTest.php) | `test_confirm_password_screen_can_be_rendered`<br>`test_password_can_be_confirmed`<br>`test_password_is_not_confirmed_with_invalid_password` |
| [tests/Feature/Auth/PasswordResetTest.php](../../../../application/tests/Feature/Auth/PasswordResetTest.php) | `test_reset_password_link_screen_can_be_rendered`<br>`test_reset_password_link_can_be_requested`<br>`test_reset_password_screen_can_be_rendered`<br>`test_password_can_be_reset_with_valid_token` |
| [tests/Feature/Auth/PasswordUpdateTest.php](../../../../application/tests/Feature/Auth/PasswordUpdateTest.php) | `test_password_can_be_updated`<br>`test_correct_password_must_be_provided_to_update_password` |
| [tests/Feature/Auth/RegistrationTest.php](../../../../application/tests/Feature/Auth/RegistrationTest.php) | `test_registration_screen_is_not_available`<br>`test_new_users_cannot_register_publicly` |
| [tests/Feature/ExampleTest.php](../../../../application/tests/Feature/ExampleTest.php) | `test_guest_is_redirected_to_login_from_home_page` |
| [tests/Feature/PdfQualityTest.php](../../../../application/tests/Feature/PdfQualityTest.php) | `test_missing_invalid_or_nonportrait_paths_do_not_prevent_pdf_download`<br>`test_download_filenames_are_safe_for_accented_titles_with_path_separators`<br>`test_generated_pdf_matrix_and_private_downloads` |
| [tests/Feature/ProfileTest.php](../../../../application/tests/Feature/ProfileTest.php) | `test_profile_page_is_displayed`<br>`test_profile_information_can_be_updated`<br>`test_email_verification_status_is_unchanged_when_the_email_address_is_unchanged`<br>`test_user_can_delete_their_account`<br>`test_correct_password_must_be_provided_to_delete_account` |
| [tests/Feature/PublicResumeAccessTest.php](../../../../application/tests/Feature/PublicResumeAccessTest.php) | `test_active_resume_password_page_is_publicly_accessible`<br>`test_inactive_resume_password_page_returns_not_found`<br>`test_resume_password_is_required`<br>`test_resume_without_password_is_accessible`<br>`test_incorrect_resume_password_is_rejected`<br>`test_correct_password_grants_public_resume_access`<br>`test_public_resume_view_requires_verified_session_access`<br>`test_authorized_visitor_can_view_resume_and_view_is_tracked`<br>`test_inactive_resume_view_returns_not_found`<br>`test_generated_pdf_download_requires_verified_access`<br>`test_generated_pdf_download_returns_forbidden_when_disabled`<br>`test_authorized_visitor_can_download_generated_pdf`<br>`test_uploaded_pdf_download_requires_verified_access`<br>`test_uploaded_pdf_download_returns_forbidden_when_disabled`<br>`test_uploaded_pdf_download_returns_not_found_when_file_is_missing`<br>`test_authorized_visitor_can_download_uploaded_pdf` |
| [tests/Feature/ResumeRegressionTest.php](../../../../application/tests/Feature/ResumeRegressionTest.php) | `test_inactive_account_cannot_log_in`<br>`test_deactivation_blocks_existing_session_and_profile`<br>`test_password_free_resume_can_be_viewed_without_a_session_grant`<br>`test_public_page_uses_resume_information_instead_of_account_information`<br>`test_changing_password_revokes_previously_granted_access`<br>`test_public_password_attempts_are_limited`<br>`test_profile_validation_failure_does_not_change_account`<br>`test_only_administrator_cannot_remove_their_admin_role`<br>`test_resume_password_confirmation_must_match`<br>`test_failed_form_restores_all_submitted_skill_rows`<br>`test_uploaded_resume_is_private`<br>`test_admin_deletion_removes_resume_files`<br>`test_private_file_access_obeys_password_owner_and_download_settings`<br>`test_certificate_route_cannot_read_a_different_resumes_certificate`<br>`test_user_deletion_cleans_all_resume_files`<br>`test_failed_update_rolls_back_database_and_preserves_original_files`<br>`test_file_migration_preserves_content_and_removes_public_copy`<br>`test_failed_edit_retains_sparse_certificate_ids_and_removed_rows`<br>`test_last_administrator_cannot_delete_their_account` |
| [tests/Feature/User/ProjectDemoLinkTest.php](../../../../application/tests/Feature/User/ProjectDemoLinkTest.php) | `test_demo_url_text_is_saved_updated_escaped_and_optional`<br>`test_invalid_project_urls_and_overlong_labels_are_rejected` |
| [tests/Feature/User/ProjectLinkLabelTest.php](../../../../application/tests/Feature/User/ProjectLinkLabelTest.php) | `test_project_link_text_is_saved_updated_escaped_and_optional`<br>`test_invalid_project_urls_and_overlong_labels_are_rejected` |
| [tests/Feature/User/ResumeCertificateTest.php](../../../../application/tests/Feature/User/ResumeCertificateTest.php) | `test_user_can_create_resume_with_multiple_certificates`<br>`test_certificate_without_title_is_ignored`<br>`test_certificate_can_be_created_with_only_a_title`<br>`test_invalid_certificate_date_and_urls_are_rejected`<br>`test_certificate_string_length_limits_are_enforced`<br>`test_invalid_and_oversized_certificate_files_are_rejected` |
| [tests/Feature/User/ResumeCertificateUpdateTest.php](../../../../application/tests/Feature/User/ResumeCertificateUpdateTest.php) | `test_updating_a_resume_retains_an_existing_certificate_and_its_file`<br>`test_replacing_a_certificate_file_deletes_only_the_previous_file`<br>`test_removing_a_certificate_deletes_its_record_and_file`<br>`test_user_cannot_submit_a_certificate_id_from_another_resume`<br>`test_browser_submitted_certificate_file_path_is_not_trusted` |
| [tests/Feature/User/ResumeDateEditorTest.php](../../../../application/tests/Feature/User/ResumeDateEditorTest.php) | `test_month_inputs_can_be_saved_and_updated_and_ongoing_work_is_supported`<br>`test_future_employment_and_reversed_month_ranges_are_rejected`<br>`test_education_accepts_expected_end_month_but_rejects_reversed_ranges` |
| [tests/Feature/User/ResumeEducationTest.php](../../../../application/tests/Feature/User/ResumeEducationTest.php) | `test_user_can_create_resume_with_multiple_education_records`<br>`test_education_without_institution_name_is_ignored`<br>`test_updating_resume_replaces_existing_education_records`<br>`test_updating_resume_without_education_removes_existing_records` |
| [tests/Feature/User/ResumeExperienceTest.php](../../../../application/tests/Feature/User/ResumeExperienceTest.php) | `test_user_can_create_resume_with_multiple_experience_records`<br>`test_experience_without_company_and_job_title_is_ignored`<br>`test_experience_can_be_created_with_only_company_name`<br>`test_experience_can_be_created_with_only_job_title`<br>`test_updating_resume_replaces_existing_experience_records`<br>`test_updating_resume_without_experience_removes_existing_records` |
| [tests/Feature/User/ResumeInterestTest.php](../../../../application/tests/Feature/User/ResumeInterestTest.php) | `test_user_can_create_resume_with_multiple_interest_records`<br>`test_interest_without_name_is_ignored`<br>`test_interest_can_be_created_without_description`<br>`test_interest_name_longer_than_255_characters_is_rejected`<br>`test_updating_resume_replaces_existing_interest_records`<br>`test_updating_resume_without_interests_removes_existing_records` |
| [tests/Feature/User/ResumeLanguageTest.php](../../../../application/tests/Feature/User/ResumeLanguageTest.php) | `test_user_can_create_resume_with_multiple_language_records`<br>`test_language_without_name_is_ignored`<br>`test_language_can_be_created_without_proficiency_level`<br>`test_language_fields_longer_than_255_characters_are_rejected`<br>`test_updating_resume_replaces_existing_language_records`<br>`test_updating_resume_without_languages_removes_existing_records` |
| [tests/Feature/User/ResumeManagementTest.php](../../../../application/tests/Feature/User/ResumeManagementTest.php) | `test_user_can_view_only_their_own_resumes_on_index_page`<br>`test_user_can_view_resume_creation_page`<br>`test_user_can_create_a_core_resume`<br>`test_each_created_resume_receives_a_unique_public_link`<br>`test_user_can_view_their_resume_edit_page`<br>`test_user_can_update_core_resume_settings`<br>`test_invalid_core_resume_settings_are_rejected`<br>`test_user_can_upload_a_resume_pdf_during_creation`<br>`test_replacing_uploaded_resume_deletes_previous_file`<br>`test_user_can_delete_resume_and_its_uploaded_file`<br>`test_user_cannot_manage_another_users_resume` |
| [tests/Feature/User/ResumePersonalInformationTest.php](../../../../application/tests/Feature/User/ResumePersonalInformationTest.php) | `test_user_can_create_resume_with_personal_information_and_profile_photo`<br>`test_user_can_update_resume_personal_information`<br>`test_updating_resume_without_new_photo_retains_existing_photo`<br>`test_replacing_profile_photo_deletes_previous_photo`<br>`test_user_can_remove_existing_profile_photo`<br>`test_deleting_resume_deletes_profile_photo`<br>`test_personal_information_urls_and_email_are_validated`<br>`test_invalid_profile_photo_is_rejected`<br>`test_user_cannot_update_another_users_personal_information` |
| [tests/Feature/User/ResumeProjectTest.php](../../../../application/tests/Feature/User/ResumeProjectTest.php) | `test_user_can_create_resume_with_multiple_project_records`<br>`test_project_without_title_is_ignored`<br>`test_project_can_be_created_without_description_and_link`<br>`test_invalid_project_link_is_rejected`<br>`test_updating_resume_replaces_existing_project_records`<br>`test_updating_resume_without_projects_removes_existing_records` |
| [tests/Feature/User/ResumeSkillTest.php](../../../../application/tests/Feature/User/ResumeSkillTest.php) | `test_user_can_create_resume_with_multiple_skill_records`<br>`test_skill_without_name_is_ignored`<br>`test_skill_can_be_created_without_category_and_level`<br>`test_skill_fields_longer_than_255_characters_are_rejected`<br>`test_updating_resume_replaces_existing_skill_records`<br>`test_updating_resume_without_skills_removes_existing_records` |
| [tests/Feature/User/ResumeValidationContractTest.php](../../../../application/tests/Feature/User/ResumeValidationContractTest.php) | `test_create_and_update_keep_their_distinct_validation_contracts`<br>`test_common_section_rules_are_enforced_on_both_create_and_update`<br>`test_update_rejects_repeated_certificate_ids_without_changing_the_record` |
| [tests/Feature/User/SkillEvidenceLinkTest.php](../../../../application/tests/Feature/User/SkillEvidenceLinkTest.php) | `test_links_can_be_saved_updated_and_removed`<br>`test_unsafe_or_malformed_links_are_rejected_on_create_and_update`<br>`test_custom_link_text_is_saved_escaped_and_optional`<br>`test_links_are_rendered_in_both_skill_styles_and_pdf_template` |
| [tests/Unit/ExampleTest.php](../../../../application/tests/Unit/ExampleTest.php) | `test_that_true_is_true` |

## Security regression matrix

| Boundary | Positive check | Negative check | Evidence source |
| --- | --- | --- | --- |
| Login/status | Active account signs in | Inactive login/existing session blocked | ResumeRegressionTest |
| Ownership | Owner edits owned resume | Other user forbidden | ResumeManagementTest and section suites |
| Public grant | Correct password permits view | Wrong/no/stale grant fails | PublicResumeAccessTest; ResumeRegressionTest |
| Throttle | Ordinary attempt supported | Excess attempts limited | public_password_attempts_are_limited |
| Files | Owner/admin or authorized visitor reads permitted file | Grant/mode/active gate fails | private_file_access_obeys_password_owner_and_download_settings |
| Certificates | Own resume-scoped certificate reads | Foreign resume certificate ID fails | certificate_route_cannot_read_a_different_resumes_certificate |
| Deletion | Authorized delete cleans files | Last-admin/self safeguards retain access | AdminUserManagementTest; ResumeRegressionTest |
| Transaction failure | Successful replacement commits | Injected failure retains original state/files | failed_update_rolls_back_database_and_preserves_original_files |
| Migration | Legacy file content retained | Public duplicate removed | file_migration_preserves_content_and_removes_public_copy |
| External links | HTTP/HTTPS evidence saves | Invalid scheme rejected | SkillEvidenceLinkTest; ProjectDemoLinkTest |

Exact named methods above are traceability; execution evidence is in [closure](06-%28TC%29-Test-Closure-and-Report.md). Broader deployed headers/cookies, MySQL concurrency and secret/backup controls require environment-specific verification.

## Manual acceptance checklist

Use synthetic data; record exact commit, browser/version, viewport, appearance, DB and result. This checklist describes a procedure, not itself a passed test.

| Check | Expected behavior |
| --- | --- |
| Empty create form | Collapsed sections; required title error reveals/focuses field |
| Repeatable sections | Add/remove rows; values/labels retained on validation failure |
| Edit saved resume | Existing content/files survive unchanged submission |
| Section navigation | Target opens; keyboard can expand/collapse; values remain |
| Unsaved changes | Relevant field edits warn on leaving; successful submit clears warning |
| Appearance | Light/Dark/System persists; focus/text/input contrast readable |
| Narrow viewport | Navigation, long brand, cards and actions remain usable without clipping |
| Public access | Password-free/protected/inactive states match contracts |
| Downloads | generated/uploaded/both enforced even through direct URL |
| Evidence/demo | Correct custom labels, safe navigation and wrapping |
| Month dates | Equal/ongoing/future-education cases; invalid ranges fail |
| PDF short/long fixtures | Readable font, no lost sections, links work, page breaks acceptable |
| Account deactivation | Existing authenticated session blocked; separately record public resume behavior |

For accessibility inspect labels, headings, keyboard reachability, visible focus, error announcement, zoom and contrast. Agree any target standard/level separately; representative observations cannot certify comprehensive conformance. See [execution procedures](05-%28TE%29-Test-Execution.md).
