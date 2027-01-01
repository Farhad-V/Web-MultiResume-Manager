# (PDM) Process and Data Models

**Purpose:** show as-is workflow, actors, information structures, data movement and lifecycle from repository models and existing editable diagrams. These are conceptual/implementation evidence; framework infrastructure and later migration changes belong in the [schema reference](../04-System-Design/02-%28LLD%29-Low-Level-Design.md#migration-and-schema-reference).

## Context and interfaces

[View the context diagram in Current System Analysis](02-%28CSA%29-Current-System-Analysis.md#current-context-and-external-boundaries).

[Editable PlantUML](Diagrams/project-context-diagram.puml). The system boundary includes the application, relational storage and private uploads. Owner/admin/visitor are roles; GitHub and package registries are delivery dependencies, and external evidence/map links are navigation, not provider integrations.

## Data flow and trust boundaries

| Flow | Analysis |
| --- | --- |
| Owner edit | Authenticated request → role/ownership check → validation → transactional model updates → file compensation as needed. |
| Public viewing | Unique link → active resume → current grant if protected → HTML presentation → aggregate views. |
| Download | Public access and independent mode check → generated PDF or authorized private upload. |
| Administration | Admin-gated account/resume management, last-active-admin safeguards. |

![Data flow diagram](Diagrams/data-flow-diagram.svg)

[Editable PlantUML](Diagrams/data-flow-diagram.puml). Public HTML access never bypasses file routes; browser, authorized routes, database, private storage and operator/backups are separate trust boundaries.

## Domain model and ERD

One user owns many resumes; each resume owns independent contact/profile fields and related skill, language, interest, education, experience, project and certificate collections. Account Profile is conceptually optional; inspect schema uniqueness rather than infer a physical one-to-one constraint.

![Domain model](Diagrams/domain-model.svg)

[Editable domain model](Diagrams/domain-model.puml).

![Entity-relationship diagram](Diagrams/data-model-and-erd.svg)

[Editable ERD](Diagrams/data-model-and-erd.puml) · [Physical schema/migration reference](../04-System-Design/02-%28LLD%29-Low-Level-Design.md#migration-and-schema-reference). The diagram focuses on product entities, not every framework table; migration operations must be read in sequence.

## Data dictionary

Business-level dictionary based on current Eloquent fillable fields and schema reference. IDs, FK relations, nullable/default and exact lengths are authoritative in the actual migrations and validation rules; these examples are field groups, not an exhaustive physical schema dump.

| Entity / data group | Representative fields | Meaning / boundary |
| --- | --- | --- |
| users | id, name, email, password, role, status | Account identity, unique login email, hashed password, user/admin and active/inactive status |
| profiles | user_id, phone, address, bio, website, linkedin, github, portfolio, xing, profile_photo | Account profile, separate from tailored resume; photo policy distinct |
| resumes | user_id, title, job_position, full_name, email, address, postal_code, city, country, professional_summary | Owner-linked independent resume content |
| Resume sharing | public_link, resume_password_hash, status, download_resume_type, uploaded_resume_file | Unique public identifier, optional password hash, active/inactive state, allowed generated/uploaded/both and private path |
| Resume display/metrics | theme, skill_display_style, view_count, last_viewed_at | Presentation preferences and aggregate activity, not unique visitors |
| resume_skills | resume_id, skill_category, skill_name, skill_level, evidence_url, evidence_label | Skill records and optional named evidence |
| resume_experiences | resume_id, company_name, job_title, start_date, end_date, description | Employment history; month validation and no future employment dates |
| resume_educations | resume_id, institution_name, degree, field_of_study, start_date, end_date, description | Education; future graduation may be valid |
| resume_languages | resume_id, language_name, proficiency_level | Resume language skills (not application translation capability) |
| resume_interests | resume_id, interest_name, description | Personal interests |
| resume_projects | resume_id, project_title, project_description, project_link, project_link_label, demo_label, demo_url | Portfolio/project evidence and demo links |
| resume_certificates | resume_id, certificate_title, issuer, issue_date, credential_id, credential_url, certificate_file, related_project_title, related_project_link | Certificate details, optional private file and linked project |
| Session/grant and framework tables | sessions, password_reset_tokens, cache/cache_locks, jobs/job_batches/failed_jobs | Authentication state and framework infrastructure; queue/mail configuration is not proof of operational services |
| Private file storage | resume photo, uploaded PDF and certificate file paths | Protected by authorized routes; database backup alone is insufficient to recover files |

See [SRS validation matrix](../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md#validation-and-acceptance-matrix), [Resume model](../../../application/app/Models/Resume.php), [User model](../../../application/app/Models/User.php), and [data classification](02-%28CSA%29-Current-System-Analysis.md#data-classification-and-lifecycle). Personal data, credentials and real resume records are not included.

## Use case model

![Roles and use cases](Diagrams/roles-and-use-cases.svg)

[Editable PlantUML](Diagrams/roles-and-use-cases.puml). Role capabilities do not imply permission to every route.

## User stories and use-case scenarios

### User stories

US-001: As an owner, I want several resumes so I can tailor each version to an opportunity (FR-002/003). US-002: As a visitor, I want a readable resume and permitted PDF without needing an account (FR-004/005). US-003: As an owner, I want separate named repository/demo links so evidence is understandable (FR-006). US-004: As an owner, I want month-based dates and compact sections so editing is manageable (FR-007/008). US-005: As an administrator, I want controlled provisioning while retaining administrator access (FR-010). US-006: As a maintainer, I want reproducible checks and recovery procedures (NFR-002/006).

### UC-001 — Create a resume

Precondition: active authenticated user with required route access. Enter title, content, display/download settings and optional files/password. Validate data and normalize month fields. Store uploads and related records through the transaction wrapper. Success redirects with confirmation and a generated public link. Invalid inputs return errors/old text; failed transactions remove newly created files. Uploaded/both mode requires a PDF. No claim that a cancelled browser upload preserves its bytes.

### UC-002 — Update an existing resume

Precondition: ownership. Load current details, edit repeatable rows, select retained/replaced files and submit. Validate before replacing records. Certificates have identity-sensitive synchronization rather than indiscriminate replacement. Success retains intended data; validation/write failures preserve prior records and files. See synchronization design for the distinction.

### UC-003 — Read/download a protected public resume

Find active resume by public link. If protected and no current grant, redirect to password form. Correct password establishes a session grant; wrong/limited attempts do not. Rendering records a view. Downloads separately recheck grant and mode; missing upload is 404, disabled mode is 403. Direct file routes return 403 for absent grant rather than password redirect.

### UC-004 — Change public password

Precondition: owner. The dedicated password form requires a confirmed password of at least six characters. New hash changes the expected token and revokes grants bound to the old hash. This does not invalidate copies already downloaded. Initial create/update validation is distinct from the dedicated confirmed-password flow.

### UC-005 — Remove account or resume

Precondition: authorized actor and administrator safeguards. Model hooks coordinate resume-related file cleanup with deletion. Verify database/file effects, including certificates. Cascading schema deletion is not by itself proof of filesystem cleanup. Failures must be observable to the operator.

### UC-006 — Use appearance and editor disclosure

Choose Light, Dark or System; reload and confirm preference. Open section by summary or navigation, add/change a row, collapse/reopen and verify values. Trigger validation in a hidden field and verify focus/reveal. This browser journey complements backend tests and must be recorded with viewport/browser details.


## Invariants across process and data models

| Invariant | Scope of enforcement | Observable failure |
| --- | --- | --- |
| Resume ownership | Resume user_id and protected user-controller ownership checks | Cross-owner edit/delete rejected. |
| Child association | Detail records belong to one selected resume; certificate lookup is scoped | Foreign certificate ID cannot transfer file association. |
| Public state and current grant | Public link and active status plus current password-derived session grant | Inactive/missing resume yields not found; stale grant prevents view and downloads. |
| Mode | Configured generated/uploaded/both and existence of uploaded file | Disabled mode fails; missing permitted uploaded file fails not found. |
| File/database consistency | DB transaction and created/obsolete file tracking | Rollback preserves old referenced record/files; cleanup failures reported for reconciliation. |

The logical ERD above is a conceptual view, not a physical one-to-one profile guarantee. See the [migration-backed physical product ERD](../04-System-Design/02-%28LLD%29-Low-Level-Design.md#database-tables-keys-and-indexes) for the actual FK and uniqueness constraints. Public views are counts of successful views, not identified individuals or unique sessions.

## Activity and state models

![Resume editing activity](Diagrams/resume-editing-activity.svg)

[Editable activity diagram](Diagrams/resume-editing-activity.puml). Validation errors return the user to the form with previous input; database/file handling follows the transaction and compensation design.

![Resume and access state diagram](Diagrams/resume-state-diagram.svg)

[Editable state diagram](Diagrams/resume-state-diagram.puml). Visitor grants are session data, not a persistent Resume lifecycle state. Download mode and owner account status are independent dimensions, and the diagram does not promise a dedicated password-removal operation.
