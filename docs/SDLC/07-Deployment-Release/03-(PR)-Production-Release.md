# Production release (PR)

**Status:** runbook, not an execution log. No production deployment is approved or claimed. Perform the following only against an approved target with an exact reviewed release, controlled access, protected backups and an approved rollback decision.

| Roadmap step | Operator checkpoint |
| --- | --- |
| 1. Back up existing data | Capture coordinated database, uploads, required application key and configuration. Verify recovery set. |
| 2. Deploy application | Install exact reviewed source and compatible locked dependencies; build assets; restrict web root and permissions. |
| 3. Run database migrations | Review migration plan and backup consistency before running the intended migration against the approved target. |
| 4. Import or migrate data | Only if required by version/scope; confirm record counts, file references and data compatibility without exposing personal data. |
| 5. Smoke tests | Login, ownership, admin/visitor behavior, inactive/active and protected links, images and both PDF download paths. |
| 6. Health checks | Check runtime/database availability, assets, migration status and sanitized errors. Actual production target remains unverified. |
| 7. Monitoring and alerts | Define responsible operator and environment-specific health/error/alert thresholds; see [Maintenance](../08-Maintenance-Evolution/README.md). |
| 8. Rollback if needed | Stop rollout on failed gate; choose code-only rollback only when compatible, else restore coherent data/files/key from verified backup and repeat verification. |

The upgrade and recovery procedures below preserve earlier source-specific rehearsals and limitations.

## Release and Upgrade Runbook

Status: Runbook — deployment execution pending
Reviewed: 2026-10-06 (Europe/Berlin)
Source baseline: 0ca188f. This is documentation evidence, not production certification.

### Preconditions

Choose the exact reviewed commit/tag; ensure release scope and required checks are accepted. Review migrations, file migrations, dependency changes and compatibility. Identify the operator, maintenance window, backup set and rollback decision. Verify that retained APP_KEY/configuration are recoverable.

### Installation steps

For a controlled environment: back up database/private uploads/configuration consistently; place the selected source; install Composer from lock with deployment-appropriate flags; install npm dependencies with npm ci; build assets; apply pending migrations; clear compiled views/configuration; rebuild caches as appropriate for the environment. Use php artisan migrate --force only in the intended production deployment after reviewing migrations. Do not run migrate:fresh as an upgrade.

For installations predating private files, review resumes:protect-files, preserve backups and confirm moved content before removing any legacy exposure. For v1.2.0 schema changes, include evidence/demo-label migrations. v1.2.1 adds no further migrations. The post-v1.2.1 rename changes branding/configuration/docs rather than release history.

### Post-upgrade gate

Verify login, owner edit, another-user rejection, public password-free/protected access, inactive resume, enabled/disabled downloads, images/certificates and representative PDF output. Inspect operator logs without exposing personal data. Record version, commands/results, migrations, health observations and remaining issues.

### Rollback

Use the agreed compatibility decision. Code rollback is insufficient if schema or file migration is incompatible. Restore database and files from the same protected set when necessary; retain the correct application key. Validate restore separately before returning traffic. No restore timing guarantee is asserted without a measured rehearsal.

## Deployment, Upgrades and Recovery

Status: Documented baseline
Reviewed: 2026-10-06
Evidence baseline: local commit 0ca188f (merged project rename), with release history through v1.2.1.

The [local development guide](01-%28PP%29-Production-Preparation.md#local-development) owns initial setup instructions. Use PHP 8.2+, Composer, compatible Node/npm, a configured database and required PHP extensions. Production should serve only public/, use HTTPS and APP_DEBUG=false, and protect .env and storage.

### Upgrade sequence

Back up database, private uploads and configuration before changing a live installation. Review the target release and migrations. Install the release, run composer install and npm ci, then apply php artisan migrate, npm run build and php artisan view:clear. Clear stale configuration after changing environment values. Do not regenerate the application key on an existing installation.

Legacy installations predating private resume uploads should review and run php artisan resumes:protect-files. Protect the database and uploaded files as a coordinated backup set. This command is a file migration; it is not needed on every request.

Set APP_NAME="MultiResume Manager" for existing installations after the rename. The local folder/repository is Web-MultiResume-Manager. A folder rename may require updating web-server document roots and restarting development servers. It does not rename the database or purchase/configure a domain.

### Verification and recovery

Check login, owner editing, public/password access, images/certificates, enabled downloads and PDF rendering after deployment. Before a release agree whether rollback is code-only or needs data restoration. New fields/migrations may make simply switching an old tag unsafe. Restore exercises, infrastructure configuration and production monitoring are environment-specific and are not claimed verified by this repository baseline.

## Deployment and upgrade runbook

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

Proposed execution steps (not run as part of this documentation change):

1. Review exact release scope and migrations; establish operator, window, protected backup and rollback decision.
2. Install selected code with locked Composer/npm dependencies; verify environment and retain existing APP_KEY.
3. Build assets, apply reviewed migrations for the intended environment, clear/rebuild application caches as appropriate.
4. For legacy private-file migration review `resumes:protect-files` and preserve verified backups.
5. Check role/owner/public access, active/inactive states, enabled/disabled downloads, images/certificates and PDF rendering.
6. Record results; rollback code only if compatible, otherwise restore coordinated database/files and key from approved backups.

**Sources:** [Authoritative upgrade runbook](03-%28PR%29-Production-Release.md#release-and-upgrade-runbook) · [Deployment guide](03-%28PR%29-Production-Release.md#deployment-upgrades-and-recovery) · [Environment configuration](01-%28PP%29-Production-Preparation.md#environment-and-configuration).

[Return to deliverables index](../DELIVERABLES.md).

## Upgrade procedure

Status: Documented view
Source baseline: 0aed931 (2026-10-06). Procedure diagrams describe the documentation workflow; they do not certify completed production actions.

### PlantUML view

This illustrates the deployment runbook. Migration rollback and database/file restoration require release-specific decisions; changing code alone may not restore schema or uploads.

![Upgrade procedure](diagrams/upgrade-activity.svg)

[Editable PlantUML source](diagrams/upgrade-activity.puml) · [Full-size diagram](diagrams/upgrade-activity.svg)

## Reproducible verification and operational stop conditions

Use the repository's isolated test entry points to check a candidate without affecting the reported existing live service. The exact [recovery workflow](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041425024) on the reviewed source captured a coherent 135168-byte SQLite backup, restored 19 table snapshots and four uploaded files against original hashes, preserved key continuity, and excluded a source-only post-backup change. It then exercised restored authentication, role/owner isolation, session invalidation, public/protected routes, file integrity, PDF responses and editing. Measured backup age at restore start was 0.479 s and application validation completed at 3.396 s (fixture thresholds 300 s/120 s). These are isolated measurements, not real RPO/RTO commitments.

If actual target/version, backup integrity, migration compatibility, operator approval or ability to restore is uncertain, halt before touching a running system. In approved operations, capture evidence and stop conflicting writes before recovery; do not restore only database rows while losing referenced files or replacing the key indiscriminately. If a migration makes prior code incompatible, choose the reviewed coordinated restoration strategy instead of blindly rolling code backward. Validate owner/admin and public mode gates plus sample file bytes before reopening access.

## Backup and Recovery Runbook

Status: Runbook — no production restore claimed
Reviewed: 2026-10-06 (Europe/Berlin)
Source baseline: 0ca188f. This is documentation evidence, not production certification.

### Backup set

Capture database, storage/app/private, any required account-profile public uploads, deployment version and protected configuration/application key. Database references and files must represent a coherent state; coordinate writes or use a declared consistency mechanism. Keep keys/configuration protected separately from broadly shared artifacts.

### Operator decisions

Approve frequency, retention, access roles, off-host destination, encryption/key handling, restore-point objective and restore-time objective. These values are not specified by the repository and must not be silently guessed. A cloud backup or successful file copy is not restore evidence.

### Isolated rehearsal

1. Choose a synthetic or appropriately protected snapshot and an isolated destination.
2. Restore source version/configuration with the original key and compatible dependencies.
3. Restore database and file set; verify permissions and migration state.
4. Confirm record counts, referenced file contents, representative images/certificates/PDFs and owner/public access gates.
5. Check whether backed-up sessions are intentionally restored or invalidated.
6. Record missing/orphaned files, data window, duration, failures and responsible reviewer.

Do not run a destructive restore against production during documentation work. Delete rehearsal copies only under the approved retention process. After real recovery verify access and document incidents; downloaded visitor copies cannot be recalled through restore.

See [Coordinated backup and recovery](03-%28PR%29-Production-Release.md#coordinated-backup-and-recovery) for the corresponding PlantUML view.

### Repeatable disposable SQLite recovery rehearsal (#98)

The [isolated recovery workflow](../../../.github/workflows/isolated-backup-recovery.yml) runs a separate, non-deploying recovery verification using the repository's supported default SQLite configuration, PHP 8.2, Node.js 22, compatible locked application dependencies, real local HTTP routing and synthetic accounts. Run the exact candidate's workflow and inspect every assertion; the workflow definition alone proves nothing. The existing operational decisions above remain necessary before using a production backup.

#### Rehearsal scope and provisional engineering targets

- Operator and target: ephemeral GitHub-hosted CI runner; two fresh application/runtime/storage/database copies bound only to loopback.
- Representative backup: the synthetic source's consistent SQLite database snapshot, all uploaded account-profile public images and private resume portraits/certificates/PDFs, a separately restricted original environment configuration/key and encrypted continuity probe. Composer/npm lockfiles and built assets identify the compatible source/runtime.
- For this tiny CI fixture only, fail when backup age at restore start exceeds **300 seconds** or restore plus application verification exceeds **120 seconds**. These are engineering rehearsal thresholds, **not user-approved production recovery objectives**. Record actual observed backup age and duration rather than asserting production RPO or RTO. Actual production target, retention, off-host encryption/key handling, operator, frequency and accepted RPO/RTO still require explicit agreement.
- Suppress external communication: array mail, synchronous queue, local disks, disabled external Turnstile in this separate test environment. Do not copy real environment files, use production credentials, or upload backup artifacts/logs containing confidential contents.

#### Reproduction

From an independent, fresh checkout with PHP 8.2 + SQLite/GD/DOM, Composer, Node.js 22, Python 3 and Poppler's `pdftotext` installed, run the commands below from `application/`. Do not point the harness at an existing installation; it creates and requires fresh, private disposable directories and never restores into the source checkout.

```sh
composer install --no-interaction --prefer-dist --no-progress
npm ci
npm run build
php -l tests/Recovery/rehearsal-fixtures.php
python3 tests/Recovery/rehearse.py
```

The [rehearsal harness](../../../application/tests/Recovery/rehearse.py) and [fixture setup](../../../application/tests/Recovery/rehearsal-fixtures.php) execute and record these checkpoints:

1. Generate a fresh synthetic configuration/key, migrate an empty SQLite source, and create role-specific fixture accounts; use real HTTP authentication and upload forms to create a public account photo, protected resume with private portrait/certificate/uploaded PDF and password-free resume.
2. Stop the source HTTP server to quiesce writes. Capture each SQLite table's record count and canonical row digest, verify database integrity/foreign keys, and hash the expected public/private uploads. Use SQLite's backup API for a consistent database snapshot, copy both upload roots and keep the original configuration/key and encrypted probe separately with restricted permissions.
3. Restart the isolated source and commit a later synthetic edit after capture; the recovered copy must exclude that newer source-only change. Select the verified earlier backup and restore into a **different**, initially empty runtime/database/storage destination, never overwrite the source or a live installation.
4. Compare all table counts/digests, foreign-key/integrity results and complete file-set hashes before any restored HTTP operation; confirm no missing/orphaned uploads, the earlier recovered state and that the preserved application key can decrypt the original synthetic probe. Change only runtime-specific database path and local base URL. After exact comparison, intentionally invalidate backed-up sessions and password-reset tokens in the disposable restored database; verify old access no longer works and new login/authorization succeeds.
5. Exercise owner/admin/outsider/inactive account paths, protected and password-free sharing, private file denials and authorized content, public account photo, uploaded PDF bytes/filename, generated PDF signature/filename and recovered text using Poppler. Perform a real owner edit and verify stored personal/section data and retained uploads.
6. Record candidate SHA from `git rev-parse HEAD`, timestamp/run link, PHP version, backup size/age, restore-and-verification duration, each failed/passed checkpoint and teardown. No configuration keys, credentials, dump bytes, tokens, or upload contents are output or uploaded. Process shutdown and private temporary-directory removal run even when an assertion fails; success requires verification that the temporary restored data was removed.

#### Follow-up boundaries

This rehearsal does not certify the currently deployed instance, other database engines, production encryption/backup transport, file/object-storage compatibility, a production recovery point, external mail/queue replay, distributed sessions or disaster response. Issue [#97](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/97) tracks deployment/core-journey baseline; [#100](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/100) tracks broader visual/functional PDF checks; [#101](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/101) tracks release decisions. Keep any unperformed or failed criterion distinct from this rehearsal evidence.

#### Observed isolated rehearsal, 2026-12-31 (UTC)

[Recovery CI 52981525377](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52981525377) passed for candidate `cee87038ea71b6103332344144c31e3c0b08d42d` (runner checkout `fd68fee44c440787f59fd294bac515c8c8b0376f`), PHP 8.2.37, SQLite and Poppler 26.01.0. The associated [ordinary Laravel CI](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52981525338) also passed. This is a historical observation tied to that source, not a result for subsequent candidates.

| Checkpoint | Observed result |
| --- | --- |
| Coherent backup | 135,168-byte SQLite snapshot, 19 tables, four referenced uploads. |
| Restore integrity | All 19 table snapshots and four file hashes matched; preserved original key passed continuity probe; later source-only edit excluded. |
| Application | Authentication, role/owner isolation, session invalidation, public/protected routes, public/private file integrity and both PDF download paths passed; post-restore owner edit persisted and preserved upload hashes. |
| Backup age at restore start | 0.402 s, below provisional 300 s threshold. |
| Restore through application verification | 1.986 s, below provisional 120 s threshold. |
| Teardown | Temporary code/runtime, database, upload, configuration and backup directories removed. |

The initial [recovery run 52981281460](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52981281460) successfully compared the restore but failed a test expecting unsigned private storage access to return 404. The actual signed local-disk route denied the request with 403; corrected coverage requires 403 and verifies no private PDF bytes are disclosed. The complete subsequent run above passed. None of these synthetic measurements establish production RPO/RTO, a selected live deployment recovery process or other unresolved operational decisions.

## Coordinated backup and recovery

Status: Documented implementation or operating procedure
Reviewed: 2026-10-06
Source baseline: 0175b95. A procedure diagram is not production certification.

This is a visual guide to the backup/recovery runbook, not evidence that a production restore drill has passed. A database snapshot and file set must belong to the same recovery point. Preserve the required application key through secure secret handling. Owners must determine retention, access, recovery-time and recovery-point objectives for their deployment.

![Coordinated backup and recovery](diagrams/backup-recovery-activity.svg)

[Editable PlantUML source](diagrams/backup-recovery-activity.puml) · [Full-size diagram](diagrams/backup-recovery-activity.svg)

### Evidence and related explanation

- [backup-and-recovery-runbook.md](03-%28PR%29-Production-Release.md#backup-and-recovery-runbook)

See [the detailed explanation](03-%28PR%29-Production-Release.md#backup-and-recovery-runbook).

[Back to deployment overview](README.md).
