# (PS) Performance and Security

Test authenticated access, ownership, private file boundaries, vulnerability audits and isolated backup/recovery. The standard dependency audits are described in [planning and integration](01-%28PI%29-Planning-and-Integration.md). No approved workload, response-time targets, load/stress/scalability benchmark or formal penetration test is evidenced; these must be scoped before execution. Targeted access tests are not penetration certification. Recovery thresholds concern an isolated fixture only.

## Performance and security scope

| Roadmap activity | Current evidence / decision |
| --- | --- |
| Performance targets, load, stress and scalability | Not established for a representative operational workload. Define budgets, data size, concurrency and environment before execution; do not infer performance from CI duration. |
| Authentication / access | Targeted positive and negative regression matrix below. |
| Vulnerability scanning | Composer and npm dependency audits on the exact source cited in [closure results](02-%28SA%29-System-and-Acceptance.md#latest-reviewed-source-and-outcome-31-december-2026). These are dependency scans, not complete application scanning. |
| Penetration testing | No formal penetration test performed or claimed. |
| Backup and recovery | Actual isolated rehearsal below; production objectives undecided. |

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

Exact named methods above are traceability; execution evidence is in [closure](02-%28SA%29-System-and-Acceptance.md). Broader deployed headers/cookies, MySQL concurrency and secret/backup controls require environment-specific verification.


## Negative-case review and measurement design

| Threat/control | Exercise | Required result / evidence limit |
| --- | --- | --- |
| Cross-owner authorization | Make valid-looking edit/delete/file request from distinct actor | Reject without mutating target or exposing its private bytes. |
| Current password grant | Grant access, update hash, reuse old browser session | Subsequent guarded public/file request rejects the stale grant. |
| Upload association and format | Use foreign certificate ID, prohibited mode, missing/oversized file | Validation/access rejection; retained records/files remain coherent. |
| Dependency or migration risk | Review exact locks/audit and isolated DB restore | Recorded CI and recovered fixture evidence, not deployed configuration check. |

Proposed performance experiment, not yet executed: define separate owner-edit, public-view and generated-PDF workloads; use small and dense synthetic resumes and representative image sizes, record p50/p95/maximum latency, error counts, storage footprint and peak memory, and repeat under agreed concurrency in a representative isolated environment. Compare before/after on the same configuration. Do not invent an SLA from test duration; production load testing requires separate authorization and protection against interference.

## Isolated recovery procedure

Use the [recovery workflow](../../../.github/workflows/isolated-backup-recovery.yml) and [backup/recovery runbook](../07-Deployment-Release/03-%28PR%29-Production-Release.md#backup-and-recovery-runbook). Create disposable fixture; back up database, private uploads, original test key/config; restore into distinct isolated environment; compare schema/table contents and file hashes; exercise restored authentication, scoped access, edit and PDF behavior; record elapsed time/limitations and discard test environment. Provisional rehearsal limits apply only to the fixture and are not production RPO/RTO.


## Isolated backup recovery evidence

The [dated maintenance candidate evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md) records disposable SQLite recovery through 19 tables and four verified private file hashes, original key, restored login, ownership/role access, edit and PDF behavior. The owner accepted isolated thresholds of backup age <=300s and restore/verification <=120s for this fixture; recorded elapsed time was under 3 seconds. Production workload, live backup schedule, operational RPO/RTO and recovery acceptance remain separate. No real personal data or production restoration is claimed.
