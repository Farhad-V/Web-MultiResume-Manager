# Backup and Recovery Runbook

Status: Runbook — no production restore claimed
Reviewed: 2026-10-06 (Europe/Berlin)
Source baseline: 0ca188f. This is documentation evidence, not production certification.

## Backup set

Capture database, storage/app/private, any required account-profile public uploads, deployment version and protected configuration/application key. Database references and files must represent a coherent state; coordinate writes or use a declared consistency mechanism. Keep keys/configuration protected separately from broadly shared artifacts.

## Operator decisions

Approve frequency, retention, access roles, off-host destination, encryption/key handling, restore-point objective and restore-time objective. These values are not specified by the repository and must not be silently guessed. A cloud backup or successful file copy is not restore evidence.

## Isolated rehearsal

1. Choose a synthetic or appropriately protected snapshot and an isolated destination.
2. Restore source version/configuration with the original key and compatible dependencies.
3. Restore database and file set; verify permissions and migration state.
4. Confirm record counts, referenced file contents, representative images/certificates/PDFs and owner/public access gates.
5. Check whether backed-up sessions are intentionally restored or invalidated.
6. Record missing/orphaned files, data window, duration, failures and responsible reviewer.

Do not run a destructive restore against production during documentation work. Delete rehearsal copies only under the approved retention process. After real recovery verify access and document incidents; downloaded visitor copies cannot be recalled through restore.

See [Coordinated backup and recovery](backup-recovery-activity.md) for the corresponding PlantUML view.

## Repeatable disposable SQLite recovery rehearsal (#98)

The [isolated recovery workflow](../../../.github/workflows/isolated-backup-recovery.yml) runs a separate, non-deploying recovery verification using the repository's supported default SQLite configuration, PHP 8.2, Node.js 22, compatible locked application dependencies, real local HTTP routing and synthetic accounts. Run the exact candidate's workflow and inspect every assertion; the workflow definition alone proves nothing. The existing operational decisions above remain necessary before using a production backup.

### Rehearsal scope and provisional engineering targets

- Operator and target: ephemeral GitHub-hosted CI runner; two fresh application/runtime/storage/database copies bound only to loopback.
- Representative backup: the synthetic source's consistent SQLite database snapshot, all uploaded account-profile public images and private resume portraits/certificates/PDFs, a separately restricted original environment configuration/key and encrypted continuity probe. Composer/npm lockfiles and built assets identify the compatible source/runtime.
- For this tiny CI fixture only, fail when backup age at restore start exceeds **300 seconds** or restore plus application verification exceeds **120 seconds**. These are engineering rehearsal thresholds, **not user-approved production recovery objectives**. Record actual observed backup age and duration rather than asserting production RPO or RTO. Actual production target, retention, off-host encryption/key handling, operator, frequency and accepted RPO/RTO still require explicit agreement.
- Suppress external communication: array mail, synchronous queue, local disks, disabled external Turnstile in this separate test environment. Do not copy real environment files, use production credentials, or upload backup artifacts/logs containing confidential contents.

### Reproduction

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

### Follow-up boundaries

This rehearsal does not certify the currently deployed instance, other database engines, production encryption/backup transport, file/object-storage compatibility, a production recovery point, external mail/queue replay, distributed sessions or disaster response. Issue [#97](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/97) tracks deployment/core-journey baseline; [#100](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/100) tracks broader visual/functional PDF checks; [#101](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/101) tracks release decisions. Keep any unperformed or failed criterion distinct from this rehearsal evidence.

### Observed isolated rehearsal, 2026-12-31 (UTC)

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
