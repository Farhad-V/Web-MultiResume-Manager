# (TES) Test Environment Setup

**STLC stage 4 — environment and data preparation.** Prepare isolated reproducible test configuration, safe fixtures, required tools and evidence directories.

**Entry:** selected [test cases](03-%28TCD%29-Test-Case-Development.md) and [test plan](02-%28TP%29-Test-Planning.md), known source/lockfile revision, no shared production target.  
**Exit:** dependencies installed, disposable environment preflight passes, synthetic data and exact tool versions identified; environment failures block the affected test, not the product unconditionally.

| Layer | Environment / dependencies | Fixture and cleanup boundary |
| --- | --- | --- |
| Laravel standard CI | PHP 8.2, Composer lock, Node.js 22, npm lock; PHPUnit config uses SQLite in memory, array session/cache/mail, sync queue | Fresh test database/storage collaborators; no real records |
| Browser | Locked standalone [browser harness](../../../../browser-qa/), Chromium/Playwright and axe, actual built app assets, loopback Laravel server | Runner-only SQLite, synthetic owner/admin/inactive accounts, synthetic PDF. No external requests or production target. |
| PDF | Locked DOMPDF 3.1.6 + CPDF and wrapper 3.1.2; PyMuPDF 1.26.6 for rendered-output checks | Synthetic short/dense/exploratory fixtures, isolated private storage; artifacts not production resume files |
| Recovery | Isolated SQLite, private-file fixture, original application key, Python and Poppler per workflow | Disposable source and restored instances, hashes/tables and access behavior checked, teardown |
| Focused screen reader | Isolated Ubuntu 24.04, Orca 46.1 / Speech Dispatcher and actual locked Chromium per recorded run | Synthetic account, real X11 keyboard/speech; waveform and transcript evidence; not production/manual certification |

## Local preparation and CI entry

From repository checkout use `application/` for PHP/npm commands. Install locked dependencies and run `php artisan test` with test configuration. [phpunit.xml](../../../../application/phpunit.xml), [tests.yml](../../../../.github/workflows/tests.yml), [browser workflow](../../../../.github/workflows/browser-acceptance.yml), [PDF workflow](../../../../.github/workflows/pdf-quality.yml), [recovery workflow](../../../../.github/workflows/isolated-backup-recovery.yml) and [Orca workflow](../../../../.github/workflows/orca-navigation.yml) document the actual steps. See [local setup](../../06-Deployment-Release/local-development.md) if required.

Use explicit XAMPP PHP executable and GD when testing local images, check required extensions and matching Node/npm versions. Never reset a development/production database, replace a real application key, expose private file paths/credentials, or upload actual resumes as test artifacts. Do not infer MySQL locking or production behavior from SQLite.

## Evidence handling and teardown

Record commit, OS/runtime/browser/AT versions, DB/storage/session mode, commands, results, screenshots/PDF artifacts and limitations. Use synthetic data only and remove runner-specific test state; artifact retention follows the workflow settings. Inspect exact logs if setup fails. [Test execution](05-%28TE%29-Test-Execution.md).
