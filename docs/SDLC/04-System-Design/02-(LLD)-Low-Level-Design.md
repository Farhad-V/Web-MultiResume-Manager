# (LLD) Low-Level Design

**Scope:** implementation-level software interfaces, classes, methods, algorithms, relational schema, errors, validation and test approach. This describes existing Laravel source rather than a new public API or architecture rewrite.

## Modules, classes and methods

| Module / class | Main contract |
| --- | --- |
| [User ResumeController](../../../application/app/Http/Controllers/User/ResumeController.php) | Authorizes owned records, normalizes date inputs, executes create/edit/update/delete and related collection sync. |
| [ResumeRules](../../../application/app/Http/Requests/User/ResumeRules.php) | forCreate/forUpdate share profile/presentation/section/certificate rule groups; operation-specific differences preserved. |
| [ResumeFiles](../../../application/app/Services/ResumeFiles.php) | transaction/store/delete coordinate database mutation with created/obsolete files and reported cleanup failures. |
| [Resume](../../../application/app/Models/Resume.php) | Owned relationships, public grant/token logic, controlled resume data and delete hooks. |
| [PublicResumeController](../../../application/app/Http/Controllers/PublicResumeController.php) | Public entry/password, HTML view, generated/uploaded PDF results and view-count handling. |
| [ResumeFileController](../../../application/app/Http/Controllers/ResumeFileController.php) | Scoped file response; owner/admin or independent visitor gates, certificate lookup through resume. |
| [Admin UserController](../../../application/app/Http/Controllers/Admin/UserController.php) | Provision/manage roles and active status with active-admin safeguards. |

## Route and request contracts

These are browser-oriented Laravel web routes, not a separately versioned JSON/REST API. [routes/web.php](../../../application/routes/web.php) and [routes/auth.php](../../../application/routes/auth.php) are authoritative.

| Route family | Contract | Gate / result |
| --- | --- | --- |
| /user/resumes | GET list/create; POST create; PUT update; DELETE delete | auth, verified, user; controller ownership |
| /user/resumes/{resume}/password | GET form; PUT confirmed password | owner and user route gate |
| /admin/users and /admin/resumes | Provision/manage users; inspect/delete platform resumes | auth, verified, admin; self/last-admin safeguards |
| /profile | GET/PATCH/DELETE | auth plus global active-account middleware; deletion safeguards |
| /resume/{publicLink} | GET password form; POST password | active resume; POST throttle:10,1; validation/session grant |
| /resume/{publicLink}/view | GET HTML | active; protected visitors redirected; records view |
| /resume/{publicLink}/download-generated-pdf | GET generated PDF | active, grant, generated/both mode |
| /resume/{publicLink}/download-uploaded-pdf | GET uploaded PDF | active, grant, uploaded/both mode and existing file |
| /resume-files/{resume}/{type}/{certificate?} | GET photo/uploaded/certificate | owner/admin or visitor gate; certificate scoped to resume |

Invalid form data returns validation errors and previous text inputs; missing/inactive public resume 404, disabled mode 403, missing grant redirects in public view/PDF but 403 on direct-file route. Future external API work requires deliberate version, authentication, rate-limit, serialization and compatibility decisions.

## Authentication and access control

Laravel web sessions/CSRF and Breeze-derived authentication; public registration disabled. EnsureAccountIsActive invalidates inactive sessions, AdminMiddleware/UserMiddleware enforce roles, user controllers additionally verify ownership. The verification middleware delegates to Laravel; do not infer every account implements email-verification contract.

| Operation | Owner | Admin | Other user / guest |
| --- | --- | --- | --- |
| User resume edit/delete | Owned records via user routes | Admin-specific management differs; do not imply user-route access | Denied |
| Admin user/resume management | Denied to ordinary user | Admin route permissions and safeguards | Denied |
| Public HTML/PDF endpoints | Visitor gates still apply | Visitor gates still apply | Active state and current grant; PDF mode |
| Private file route | Ownership permits file | Role permits file | Active resume, grant, uploaded-mode gate as applicable |

File-owner/admin bypass applies specifically to the file controller, not to public HTML/PDF routes. The certificate ID is scoped to the selected resume. Inactive-account vs active-resume public access remains an unresolved policy question.

![Management-route authorization](Diagrams/authorization-decision-flow.svg)

[Editable decision flow](Diagrams/authorization-decision-flow.puml).

## Public access and download sequences

Resume::publicAccessToken computes a password-hash/application-key HMAC. Correct public password establishes a resume-specific session grant; password-free resumes need no grant. A subsequent comparison rejects prior grants when the stored hash changes. APP_KEY stability is essential; previously downloaded documents cannot be revoked. Separate public and file requests recheck gates; incorrect passwords never create a grant.

![Public access sequence](Diagrams/public-access-sequence-diagram.svg)

[Editable public access](Diagrams/public-access-sequence-diagram.puml).

| Design view | Diagram | Editable source |
| --- | --- | --- |
| Password replacement and grant invalidation | [SVG](Diagrams/password-change-sequence.svg) | [PlantUML](Diagrams/password-change-sequence.puml) |
| Private-file access | [SVG](Diagrams/private-file-access-sequence.svg) | [PlantUML](Diagrams/private-file-access-sequence.puml) |
| Download mode decision | [SVG](Diagrams/download-decision.svg) | [PlantUML](Diagrams/download-decision.puml) |
| Controlled PDF delivery UML | [SVG](Diagrams/sequence-uml-dark.svg) | [PlantUML](Diagrams/sequence-uml-dark.puml) |

### Password change and direct file request

A password update computes a new stored hash. Existing session grants derive a token from the old hash and application key, so the next guarded public request fails until the visitor presents the current password.

![Password change and grant invalidation](Diagrams/password-change-sequence.svg)

[Editable sequence source](Diagrams/password-change-sequence.puml).

File requests take a different path: an authenticated owner or administrator may obtain the intended private file; a public visitor must pass active state, current grant and uploaded-mode gate where applicable. A foreign certificate ID is resolved through the selected resume relation, not from an unscoped uploaded path.

![Private-file access sequence](Diagrams/private-file-access-sequence.svg)

[Editable sequence source](Diagrams/private-file-access-sequence.puml).

The separate download decision evaluates current access, then permitted mode, then generation or actual private-file existence. These outcomes are independent of whether the public page displays a button.

![Download mode decision](Diagrams/download-decision.svg)

[Editable decision flow](Diagrams/download-decision.puml). The formal controlled PDF sequence below emphasizes the authorization boundary and the two different response paths.

![Formal UML sequence — controlled public PDF delivery](Diagrams/sequence-uml-dark.svg)

[Editable formal sequence](Diagrams/sequence-uml-dark.puml).

## File storage and update consistency

Private disk roots at `storage/app/private`, public disk at `storage/app/public` (profile photo policy distinct). File responses include nosniff. ResumeFiles::transaction tracks created/obsolete paths around DB::transaction; store records new paths; delete queues obsolete paths. On error, DB rolls back and new files are removed. After successful commit, obsolete files are removed. Nested calls reuse tracker. Cleanup failure is reported; crash windows/orphans can require reconciliation. This is not a distributed atomic transaction.

Most replaceable details are deleted/recreated from validated rows; certificates use identity-aware synchronization so retained files and explicit removals behave correctly. Sparse indexes/foreign IDs need coverage. Model deletion hooks queue file cleanup and database FK cascades remove child records; account deletion is a distinct workflow. Legacy file migration via `resumes:protect-files` requires backup and upgrade review.

![Resume update sequence](Diagrams/resume-update-sequence-diagram.svg)

[Editable update](Diagrams/resume-update-sequence-diagram.puml) · [Resume deletion sequence](Diagrams/resume-deletion-sequence.svg) · [editable deletion](Diagrams/resume-deletion-sequence.puml).

### Resume deletion

The authorized deletion path queues resume and certificate files, deletes the row and uses database cascades for dependent section rows. Only successful DB commit permits the normal obsolete-file cleanup. If the operation fails, existing references must remain intact; any physical cleanup error is an operator reconciliation signal, not automatic retry authorization.

![Resume deletion sequence](Diagrams/resume-deletion-sequence.svg)

[Editable deletion sequence](Diagrams/resume-deletion-sequence.puml).

## PDF rendering and delivery

The public controller independently checks active state, current grant and requested mode. Generated PDF uses `resources/views/public/resume-pdf.blade.php` through DOMPDF, A4 portrait. Uploaded delivery returns original private PDF bytes. Current rendering evidence covers representative English/German or Latin content, image/link/page layout and safe download filenames; other scripts are out of scope. PDF CSS and browser CSS differ, and both must be checked. No universal PDF accessibility or remote-resource safety guarantee.

![PDF rendering pipeline](Diagrams/pdf-rendering-pipeline.svg)

[Editable pipeline](Diagrams/pdf-rendering-pipeline.puml) · [PDF template](../../../application/resources/views/public/resume-pdf.blade.php).

## Data validation and business logic

ResumeRules validates title, nullable contacts, arrays and nested rows, optional named link labels/HTTP(S) URLs, upload MIME/size constraints, dates/month order, presentation mode/theme and operation-specific password/status/certificate conditions. Employment dates cannot be future; expected education graduation may be. Month selections normalize to first day; certificate issue date stays a date. Upload/both mode needs the appropriate PDF. Server validation and authorization remain authoritative, not JavaScript.

Use [SRS validation and acceptance matrix](../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md#validation-and-acceptance-matrix), [business rules](../03-System-Analysis/02-%28CSA%29-Current-System-Analysis.md#business-rules-catalog) and [ResumeRules source](../../../application/app/Http/Requests/User/ResumeRules.php) for exact contract. PHP/web-server request ceilings are separate from validator limits.

## Error handling and logging

| Failure | Current handling | User/operator implication |
| --- | --- | --- |
| Invalid form fields | Validation errors and old input | Text rows restored; files cannot be recreated from browser old input |
| Foreign owner operation | 403 | No mutation; do not leak private content |
| Missing/inactive public resume | 404 | Avoid claiming it exists to visitors |
| Missing current grant | Public controller redirect; file route 403 | Different contracts are intentional at baseline |
| Wrong public password | Return with error | No grant; throttle limits attempts |
| Missing enabled uploaded PDF | 404 | Owner/operator must reconcile path/file |
| Disabled download mode | 403 | Mode is an access rule, not merely hidden UI |
| Failed transactional update | Database rollback and new-file compensation | Preserve original record/files; investigate exception |
| Obsolete-file cleanup failure | Exception reported | Operator reconciliation; no silent claim of full cleanup |
| Hosted CI queued/cancelled | Infrastructure/run status | Inspect actual steps before diagnosing a code defect |

Production should suppress stack traces to visitors and restrict operator diagnostics; log redaction, alert delivery and retention require environment-specific review.

## Unit test design and regression boundaries

Focus tests on deterministic rule groups and token invalidation, date normalization, invalid modes, owner/certificate scoping and transaction/cleanup failure behavior. These are unit-level design candidates; the meaningful existing coverage is mostly Laravel **Feature** tests, not a claimed comprehensive unit-test suite. Representative existing tests: [ResumeValidationContractTest](../../../application/tests/Feature/User/ResumeValidationContractTest.php), [ResumeDateEditorTest](../../../application/tests/Feature/User/ResumeDateEditorTest.php), [PublicResumeAccessTest](../../../application/tests/Feature/PublicResumeAccessTest.php), [ResumeRegressionTest](../../../application/tests/Feature/ResumeRegressionTest.php), [ResumeCertificateUpdateTest](../../../application/tests/Feature/User/ResumeCertificateUpdateTest.php), and [PdfQualityTest](../../../application/tests/Feature/PdfQualityTest.php). See [Testing](../06-Testing/README.md) for CI/browser/recovery/PDF evidence.

## Database tables, keys and indexes

Users, resumes and resume detail tables use relational identifiers and foreign key relationships; unique user email and unique resume public link are database-level rules. Active status, session and framework indexes live in migration definitions. A conceptual Profile relationship is not proof of a database unique constraint; inspect final migrations. The [ERD](../03-System-Analysis/Diagrams/data-model-and-erd.svg) and [data dictionary](../03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md#data-dictionary) explain logical entities. The appendix preserves the original 2026-10-06 migration-operation source excerpts; later alterations supersede earlier definitions and actual source migrations govern the schema.

### Physical product ERD

The actual migration sequence defines the following selected product keys, foreign keys and cardinality. The profile model can be treated as one account profile at Eloquent level, but the schema allows more than one profile row for the same user_id because that FK is not unique. Do not equate ORM conventions with database guarantees. Unique email and public link are database-level uniqueness rules. Resume detail foreign keys cascade with resume deletion; infrastructure tables and the full remaining column inventory are in the subsequent migration reference.

![Physical product ERD (actual migration keys and associations)](Diagrams/physical-product-erd-dark.svg)

[Editable PlantUML source](Diagrams/physical-product-erd-dark.puml). The logical model in System Analysis remains useful for business concepts and is not substituted for this physical view. No new schema migration is introduced by this document.

The actual PHP dispatch and storage contracts are browser-oriented: full HTTP method/path definitions remain in `routes/web.php` and `routes/auth.php`. Representative states include guest redirect to login; validated POST/PUT with subsequent navigation; 403 for denied access/mode; 404 for absent/inactive resume or file. The browser does not consume an externally stable JSON API contract. Review any future API requirement through separate versioning, security and migration acceptance.

## Migration and schema reference

The following operations are source evidence, not a database introspection dump. Earlier create operations and later alterations must be read in sequence; down methods excluded. Never infer a fully normalized final schema from an excerpt alone.

### 0001_01_01_000000_create_users_table.php

[Source](../../../application/database/migrations/0001_01_01_000000_create_users_table.php)

```php
Schema::create('users', function (Blueprint $table) {
$table->id();
$table->string('name');
$table->string('email')->unique();
$table->timestamp('email_verified_at')->nullable();
$table->string('password');
$table->rememberToken();
$table->timestamps();
Schema::create('password_reset_tokens', function (Blueprint $table) {
$table->string('email')->primary();
$table->string('token');
$table->timestamp('created_at')->nullable();
Schema::create('sessions', function (Blueprint $table) {
$table->string('id')->primary();
$table->foreignId('user_id')->nullable()->index();
$table->string('ip_address', 45)->nullable();
$table->text('user_agent')->nullable();
$table->longText('payload');
$table->integer('last_activity')->index();
```

### 0001_01_01_000001_create_cache_table.php

[Source](../../../application/database/migrations/0001_01_01_000001_create_cache_table.php)

```php
Schema::create('cache', function (Blueprint $table) {
$table->string('key')->primary();
$table->mediumText('value');
$table->integer('expiration');
Schema::create('cache_locks', function (Blueprint $table) {
$table->string('key')->primary();
$table->string('owner');
$table->integer('expiration');
```

### 0001_01_01_000002_create_jobs_table.php

[Source](../../../application/database/migrations/0001_01_01_000002_create_jobs_table.php)

```php
Schema::create('jobs', function (Blueprint $table) {
$table->id();
$table->string('queue')->index();
$table->longText('payload');
$table->unsignedTinyInteger('attempts');
$table->unsignedInteger('reserved_at')->nullable();
$table->unsignedInteger('available_at');
$table->unsignedInteger('created_at');
Schema::create('job_batches', function (Blueprint $table) {
$table->string('id')->primary();
$table->string('name');
$table->integer('total_jobs');
$table->integer('pending_jobs');
$table->integer('failed_jobs');
$table->longText('failed_job_ids');
$table->mediumText('options')->nullable();
$table->integer('cancelled_at')->nullable();
$table->integer('created_at');
$table->integer('finished_at')->nullable();
Schema::create('failed_jobs', function (Blueprint $table) {
$table->id();
$table->string('uuid')->unique();
$table->text('connection');
$table->text('queue');
$table->longText('payload');
$table->longText('exception');
$table->timestamp('failed_at')->useCurrent();
```

### 2026_06_04_184920_add_role_and_status_to_users_table.php

[Source](../../../application/database/migrations/2026_06_04_184920_add_role_and_status_to_users_table.php)

```php
Schema::table('users', function (Blueprint $table) {
$table->string('role')->default('user')->after('password');
$table->string('status')->default('active')->after('role');
```

### 2026_06_04_203810_create_profiles_table.php

[Source](../../../application/database/migrations/2026_06_04_203810_create_profiles_table.php)

```php
Schema::create('profiles', function (Blueprint $table) {
$table->id();
$table->foreignId('user_id')->constrained()->cascadeOnDelete();
$table->string('phone')->nullable();
$table->string('address')->nullable();
$table->text('bio')->nullable();
$table->string('website')->nullable();
$table->timestamps();
```

### 2026_06_04_203811_create_resumes_table.php

[Source](../../../application/database/migrations/2026_06_04_203811_create_resumes_table.php)

```php
Schema::create('resumes', function (Blueprint $table) {
$table->id();
$table->foreignId('user_id')->constrained()->cascadeOnDelete();
$table->string('title');
$table->string('job_position')->nullable();
$table->string('public_link')->unique();
$table->string('resume_password_hash')->nullable();
$table->string('status')->default('active');
$table->timestamps();
```

### 2026_06_04_203812_create_resume_skills_table.php

[Source](../../../application/database/migrations/2026_06_04_203812_create_resume_skills_table.php)

```php
Schema::create('resume_skills', function (Blueprint $table) {
$table->id();
$table->foreignId('resume_id')->constrained()->cascadeOnDelete();
$table->string('skill_name');
$table->string('skill_level')->nullable();
$table->timestamps();
```

### 2026_06_04_203813_create_resume_experiences_table.php

[Source](../../../application/database/migrations/2026_06_04_203813_create_resume_experiences_table.php)

```php
Schema::create('resume_experiences', function (Blueprint $table) {
$table->id();
$table->foreignId('resume_id')->constrained()->cascadeOnDelete();
$table->string('company_name');
$table->string('job_title');
$table->date('start_date')->nullable();
$table->date('end_date')->nullable();
$table->text('description')->nullable();
$table->timestamps();
```

### 2026_06_04_203814_create_resume_educations_table.php

[Source](../../../application/database/migrations/2026_06_04_203814_create_resume_educations_table.php)

```php
Schema::create('resume_educations', function (Blueprint $table) {
$table->id();
$table->foreignId('resume_id')->constrained()->cascadeOnDelete();
$table->string('institution_name');
$table->string('degree')->nullable();
$table->string('field_of_study')->nullable();
$table->date('start_date')->nullable();
$table->date('end_date')->nullable();
$table->timestamps();
```

### 2026_06_04_203815_create_resume_projects_table.php

[Source](../../../application/database/migrations/2026_06_04_203815_create_resume_projects_table.php)

```php
Schema::create('resume_projects', function (Blueprint $table) {
$table->id();
$table->foreignId('resume_id')->constrained()->cascadeOnDelete();
$table->string('project_title');
$table->text('project_description')->nullable();
$table->string('project_link')->nullable();
$table->timestamps();
```

### 2026_06_04_222046_add_resume_password_to_resumes_table.php

[Source](../../../application/database/migrations/2026_06_04_222046_add_resume_password_to_resumes_table.php)

```php
Schema::table('resumes', function (Blueprint $table) {
$table->string('resume_password')->nullable()->after('public_link');
```

### 2026_06_05_111947_create_resume_certificates_table.php

[Source](../../../application/database/migrations/2026_06_05_111947_create_resume_certificates_table.php)

```php
Schema::create('resume_certificates', function (Blueprint $table) {
$table->id();
$table->foreignId('resume_id')
$table->string('certificate_title');
$table->string('issuer')->nullable();
$table->date('issue_date')->nullable();
$table->string('credential_id')->nullable();
$table->string('credential_url')->nullable();
$table->text('description')->nullable();
$table->string('related_project_title')->nullable();
$table->string('related_project_link')->nullable();
$table->timestamps();
```

### 2026_06_05_114211_add_certificate_file_to_resume_certificates_table.php

[Source](../../../application/database/migrations/2026_06_05_114211_add_certificate_file_to_resume_certificates_table.php)

```php
Schema::table('resume_certificates', function (Blueprint $table) {
$table->string('certificate_file')->nullable()->after('credential_url');
```

### 2026_06_05_132955_add_skill_category_to_resume_skills_table.php

[Source](../../../application/database/migrations/2026_06_05_132955_add_skill_category_to_resume_skills_table.php)

```php
Schema::table('resume_skills', function (Blueprint $table) {
$table->string('skill_category')->nullable()->after('resume_id');
```

### 2026_06_05_135026_create_resume_languages_table.php

[Source](../../../application/database/migrations/2026_06_05_135026_create_resume_languages_table.php)

```php
Schema::create('resume_languages', function (Blueprint $table) {
$table->id();
$table->foreignId('resume_id')
$table->string('language_name');
$table->string('proficiency_level')->nullable();
$table->timestamps();
```

### 2026_06_05_142617_create_resume_interests_table.php

[Source](../../../application/database/migrations/2026_06_05_142617_create_resume_interests_table.php)

```php
Schema::create('resume_interests', function (Blueprint $table) {
$table->id();
$table->foreignId('resume_id')
$table->string('interest_name');
$table->text('description')->nullable();
$table->timestamps();
```

### 2026_06_06_063730_add_description_to_resume_educations_table.php

[Source](../../../application/database/migrations/2026_06_06_063730_add_description_to_resume_educations_table.php)

```php
Schema::table('resume_educations', function (Blueprint $table) {
$table->text('description')->nullable()->after('end_date');
```

### 2026_06_06_094442_add_profile_photo_to_profiles_table.php

[Source](../../../application/database/migrations/2026_06_06_094442_add_profile_photo_to_profiles_table.php)

```php
Schema::table('profiles', function (Blueprint $table) {
$table->string('profile_photo')->nullable()->after('website');
```

### 2026_06_06_112447_add_social_links_to_profiles_table.php

[Source](../../../application/database/migrations/2026_06_06_112447_add_social_links_to_profiles_table.php)

```php
Schema::table('profiles', function (Blueprint $table) {
$table->string('linkedin')->nullable()->after('website');
$table->string('github')->nullable()->after('linkedin');
$table->string('portfolio')->nullable()->after('github');
$table->string('xing')->nullable()->after('portfolio');
```

### 2026_06_06_124823_add_download_options_to_resumes_table.php

[Source](../../../application/database/migrations/2026_06_06_124823_add_download_options_to_resumes_table.php)

```php
Schema::table('resumes', function (Blueprint $table) {
$table->string('uploaded_resume_file')->nullable()->after('resume_password_hash');
$table->enum('download_resume_type', [
```

### 2026_06_06_132633_add_view_tracking_to_resumes_table.php

[Source](../../../application/database/migrations/2026_06_06_132633_add_view_tracking_to_resumes_table.php)

```php
Schema::table('resumes', function (Blueprint $table) {
$table->unsignedInteger('view_count')->default(0)->after('download_resume_type');
$table->timestamp('last_viewed_at')->nullable()->after('view_count');
```

### 2026_07_03_183545_remove_resume_password_from_resumes_table.php

[Source](../../../application/database/migrations/2026_07_03_183545_remove_resume_password_from_resumes_table.php)

```php
Schema::table('resumes', function (Blueprint $table) {
$table->dropColumn('resume_password');
```

### 2026_07_04_121948_add_skill_display_style_to_resumes_table.php

[Source](../../../application/database/migrations/2026_07_04_121948_add_skill_display_style_to_resumes_table.php)

```php
Schema::table('resumes', function (Blueprint $table) {
$table->string('skill_display_style')
```

### 2026_07_06_153015_add_theme_to_resumes_table.php

[Source](../../../application/database/migrations/2026_07_06_153015_add_theme_to_resumes_table.php)

```php
Schema::table('resumes', function (Blueprint $table) {
$table->string('theme')
```

### 2026_07_25_193808_add_personal_information_to_resumes_table.php

[Source](../../../application/database/migrations/2026_07_25_193808_add_personal_information_to_resumes_table.php)

```php
Schema::table('resumes', function (Blueprint $table) {
$table->string('full_name')->nullable()->after('job_position');
$table->string('email')->nullable()->after('full_name');
$table->string('phone', 50)->nullable()->after('email');
$table->text('address')->nullable()->after('phone');
$table->string('postal_code', 30)->nullable()->after('address');
$table->string('city')->nullable()->after('postal_code');
$table->string('country')->nullable()->after('city');
$table->string('website', 2048)->nullable()->after('country');
$table->string('linkedin', 2048)->nullable()->after('website');
$table->string('github', 2048)->nullable()->after('linkedin');
$table->string('profile_photo')->nullable()->after('github');
$table->text('professional_summary')->nullable()->after('profile_photo');
```

### 2026_10_06_000001_add_evidence_url_to_resume_skills_table.php

[Source](../../../application/database/migrations/2026_10_06_000001_add_evidence_url_to_resume_skills_table.php)

```php
Schema::table('resume_skills', function (Blueprint $table) {
$table->string('evidence_url', 2048)->nullable();
```

### 2026_10_06_000002_add_evidence_label_to_resume_skills_table.php

[Source](../../../application/database/migrations/2026_10_06_000002_add_evidence_label_to_resume_skills_table.php)

```php
Schema::table('resume_skills', function (Blueprint $table) {
$table->string('evidence_label', 100)->nullable();
```

### 2026_10_06_000003_add_project_link_label_to_resume_projects_table.php

[Source](../../../application/database/migrations/2026_10_06_000003_add_project_link_label_to_resume_projects_table.php)

```php
Schema::table('resume_projects', function (Blueprint $table) {
$table->string('project_link_label', 100)->nullable();
```

### 2026_10_06_000004_add_demo_link_to_resume_projects_table.php

[Source](../../../application/database/migrations/2026_10_06_000004_add_demo_link_to_resume_projects_table.php)

```php
Schema::table('resume_projects', function (Blueprint $table) {
$table->string('demo_label', 100)->nullable();
$table->string('demo_url', 2048)->nullable();
```

