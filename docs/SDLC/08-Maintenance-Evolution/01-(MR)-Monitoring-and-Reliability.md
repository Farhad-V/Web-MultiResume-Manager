# Monitoring and reliability (MR)

**Status:** operational planning and isolated verification only. No live Laravel production installation, active uptime service, alerts or production metrics are evidenced. The interactive GitHub Pages demo uses fictional data. The owner must designate actual monitoring and recovery responsibilities after an approved production launch.

| Roadmap topic | Operating check and current evidence |
| --- | --- |
| Uptime monitoring | Check Laravel `/up` and intended public/authenticated core journeys; a health endpoint alone is not proof of service availability. Production uptime targets and external probes remain unapproved. |
| Performance monitoring | Measure request/PDF duration and errors against agreed representative fixtures, environment and budget. No production latency or throughput measurements are claimed. |
| Log review | Check server/Laravel exceptions, file cleanup, missing uploads and authentication failures; sanitize private résumé contents, passwords and secrets. |
| Alerts | Define threshold, severity, delivery route, owner and test of signal/response. No custom alerting service or notifications verified. |
| Backup checks | Confirm coherent database, referenced uploads and protected configuration/key, integrity and retention. Actual schedule, off-host destination and access roles remain pending. |
| Restore tests | Isolated SQLite CI rehearsal verifies table counts/digests, file hashes, key continuity, access and PDF behavior. Real recovery objectives, target and other engine compatibility remain unresolved. |
| Capacity planning | Review database/storage size, memory, CPU, PDF workload and growth using actual measurements from the chosen environment; no invented targets. |
| Security monitoring | Review access denials, unusual protected-resume password attempts, dependency advisories and file-access behavior; triage confirmed incidents using [Support and incidents](03-%28SI%29-Support-and-Incidents.md). |

## Proposed monitoring signal and escalation design

Define the signals, measurements, thresholds and owner for the actual service before enabling alerts. The owner reported an existing Hetzner application, but its uptime, version, database engine, telemetry and backup configuration were not independently examined. Avoid real resume contents in log data and synthetic checks; require authorized scope for maintenance or load tests.

![Proposed monitoring and incident signals](diagrams/monitoring-response-dark.svg)

[Editable PlantUML monitoring view](diagrams/monitoring-response-dark.puml). For each signal retain timestamp/environment, expected versus observed value, severity, authorized responder, next action and closure check. A health endpoint only signals a bounded runtime condition; add synthetic controlled journeys and recovery checks for the capabilities the owner actually relies on. Proposed thresholds require measured workload and accountable owner decisions.

## Actual verification boundary

The ordinary source checks, browser tests, isolated backup and synthetic PDF checks are evidence for their exact source and fixture. The [Production release recovery runbook](../07-Deployment-Release/03-%28PR%29-Production-Release.md#backup-and-recovery-runbook) preserves the measured isolated rehearsal. The [Testing strategy](../06-Testing/01-%28PI%29-Planning-and-Integration.md) and [performance and security evidence](../06-Testing/03-%28PS%29-Performance-and-Security.md) give the test scope. Do not equate any of these with production SLA, RPO/RTO, a production recovery drill or live telemetry.

## Maintenance plan

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

- Review dependency advisories and Dependabot updates; inspect locks, keep security gates enabled and rerun checks.
- Recheck role/owner/public grants whenever routes, passwords, accounts or file access change.
- Review upload cleanup and orphan reconciliation; preserve files needed for active resumes.
- In the actual deployment review protected backups/restore, mail, resource usage and logs without exposing personal data or secrets.
- Record changes, defects and coverage in the backlog, decision records and release history.
- Agree support responsibilities, retention and recovery targets with the owner before promising service levels.

**Sources:** [Maintenance guide](04-%28AI%29-Adaptive-and-Improvements.md#maintenance-guide) · [Backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md) · [Release history](../07-Deployment-Release/Release-History/README.md). These are maintenance obligations, not evidence that production drills occurred.

[Return to deliverables index](../DELIVERABLES.md).

[Back to maintenance overview](README.md).
