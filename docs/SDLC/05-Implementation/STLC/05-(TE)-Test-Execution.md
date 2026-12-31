# (TE) Test Execution

**STLC stage 5 — execute, record, triage and retest.**

**Entry:** ready [test environment](04-%28TES%29-Test-Environment-Setup.md), selected [cases](03-%28TCD%29-Test-Case-Development.md), exact reviewed commit and defined expectations.  
**Exit:** required checks executed with recorded outcomes, defects reproduced/triaged and justified retests completed, residual gaps explained. No unexplained failure or skipped test is treated as green.

## Standard automated checks

The [CI workflow](../../../../.github/workflows/tests.yml) performs locked Composer/npm install, dependency audits, app asset build and Laravel tests for reviewed PR/main revisions. From application directory, use test-only environment:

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

## Browser acceptance and accessibility procedure

This procedure addresses the runnable portion of issues #97 and #99. It does **not** certify a production deployment, WCAG conformance, or an end-to-end screen-reader experience. The repository documents local Laravel topology; there is no authorized deployed URL or designated deployed test account for this run.

The [isolated workflow](../../../../.github/workflows/browser-acceptance.yml) installs PHP/Node dependencies, builds actual application assets and creates a fresh runner-only SQLite database. It seeds synthetic owner, administrator and inactive accounts (`example.test`) and generates a synthetic PDF. The separate locked [browser harness](../../../../browser-qa) refuses non-disposable targets and external browser requests. Never point it at a real installation. Cleanup explicitly deletes the created resume, and the isolated runner discards all fixture accounts, database, session and upload storage after completion.

### Coverage and limits

- Guest redirect, login/password visibility, user/admin role boundaries, inactive login, desktop/mobile navigation.
- Real owner create, personal information, dynamic section data, upload, update, persistence, search/reset, delete and logout.
- Public access, controlled browser PDF downloads, protected visitor unlock, password rotation/revocation, direct protected file requests and deletion.
- Keyboard Tab order, visible-focus style observations, native validation reveal/focus, real server validation alert, accessibility tree and axe observations in light/dark/system appearance. Axe findings/incomplete checks are preserved, not reclassified as conformance.
- Narrow 390/320 CSS px reflow, touch section navigation, CDP pinch zoom observations. A 320 CSS px viewport is a reflow proxy; actual desktop browser chrome zoom, device hardware and browser matrix remain separate.
- A Chromium accessibility tree is **not** speech output from an actual assistive technology. A human or desktop AT session must still perform NVDA/Firefox or VoiceOver/Safari smoke: traverse sign-in labels/password toggle, dashboard landmarks/navigation, collapsed editor sections and invalid field/error announcement, public resume headings/navigation/download links and protected-password errors; record spoken name, role, state, reading/focus order, and any unannounced updates. Record browser/AT versions and evidence without claiming certification.

The workflow log reports exact checkout revision, browser and dependency versions, named journey steps, structured observations and findings. Review retained artifact with accessibility reports, focus/reflow evidence and synthetic screenshots. The issue's production-environment and live AT criteria remain unresolved until the owner authorizes a real target and suitable assistive-technology test environment. Follow-up findings should be tracked with reproduction, severity and evidence.



The subsequent focused Orca workflow resolved two missing speech observations for the specifically exercised interactions. Human NVDA/VoiceOver, additional devices and production validation remain separate. See [dated browser/AT results](06-%28TC%29-Test-Closure-and-Report.md#browser-and-accessibility-evidence).

## PDF quality procedure

### Scope and reproducibility

This verification exercises the actual password-gated public generated and uploaded PDF endpoints, disposable SQLite fixtures and private-storage fake. The renderer is the repository's locked DOMPDF 3.1.6 + CPDF (barryvdh/laravel-dompdf 3.1.2), A4 portrait. No real resumes, remote images, credentials, production account, deployed application or certificate contents are used. Synthetic PDFs, rasterized pages and exact checked-out Git SHA are retained in the **Synthetic PDF quality** Actions workflow artifact for 30 days. This is reproducible local/CI evidence, not release or production certification.

From `application/`, after installing the locked Composer dependencies and preparing a local test-only `.env`/APP_KEY:

```bash
PDF_QA_ARTIFACTS="$PWD/storage/pdf-quality" php artisan test --filter=PdfQualityTest
python -m pip install PyMuPDF==1.26.6
python tests/pdf-quality/verify.py "$PWD/storage/pdf-quality"
```

The tests create five safe samples: one short, optional-field-free resume; three equivalent dense resumes with `professional_blue`, `dark_modern`, `minimal_light` public theme selection; and an exploratory multilingual sample. The dense fixture includes 24 linked skills, eight jobs (one over 6,000 characters), education, a synthetic private raster portrait and certificate, dates, repository/demo links, and a 208-character unbroken token. Public HTML assertions independently check the theme, full address, dates, credential metadata and project links. PDF output is a common white-page print design across web theme selections; comparing page raster hashes ensures all three inputs use the same PDF layout, not that web theme colors are reproduced.



English is primary, German secondary. Other complex-script exploratory findings remain historical/scope-qualified. See [PDF results](06-%28TC%29-Test-Closure-and-Report.md#synthetic-pdf-quality-evidence).

## Isolated recovery procedure

Use the [recovery workflow](../../../../.github/workflows/isolated-backup-recovery.yml) and [backup/recovery runbook](../../06-Deployment-Release/backup-and-recovery-runbook.md). Create disposable fixture; back up database, private uploads, original test key/config; restore into distinct isolated environment; compare schema/table contents and file hashes; exercise restored authentication, scoped access, edit and PDF behavior; record elapsed time/limitations and discard test environment. Provisional rehearsal limits apply only to the fixture and are not production RPO/RTO.

## Defect triage, confirmation retest and regression

Record expected/actual and reproduction; inspect real failing step/test logs. Classify application defect vs invalid test, environment/dependency problem, stale assets or unresolved requirement. Confirm root cause, apply bounded fix only when authorized, rerun meaningful affected behavior and required regression checks. Capture earlier failures and corrected results on their respective exact commits; do not replace them with a green summary. A cancelled prior run is not a failure of a newer source revision.

## Verification record template

| Field | Required content |
| --- | --- |
| Record ID and date | Unique ID and timezone-aware date |
| Scope | Requirement/backlog/PR and reviewed commit |
| Environment | OS, PHP/Node/browser, DB/storage/session, fixture |
| Command or journey | Exact relevant check, sanitized |
| Expected outcome | Acceptance criterion, including negative behavior |
| Actual outcome | Exit status, test counts or visible result |
| Evidence | Log/screenshot/PDF reference with no private data |
| Limitations | Checks omitted, environment differences, residual risks |
| Decision | Pass/fail/blocked and next action |

Evidence is only applicable to its actual source/environment and test boundary. See [test closure report](06-%28TC%29-Test-Closure-and-Report.md).
