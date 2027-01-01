# Support and incidents (SI)

**Status:** documented procedure. No staffed help desk, response-time agreement, production incident history, disaster response drill or notification integration is evidenced.

| Roadmap topic | Procedure |
| --- | --- |
| Help desk and user support | Designate authorized support route and owner; provide role-specific advice for editing, sharing, permissions and PDF delivery. Do not request private résumé contents unnecessarily. |
| Ticket tracking | Record issue ID, affected release, role, minimal reproduction, expected/actual behavior, severity and evidence; use [issue tracker](https://github.com/Farhad-V/Web-MultiResume-Manager/issues) without revealing confidential data. |
| Priorities and response times | Critical: confirmed exposure/data loss or core unavailability; high: broken login, edit, controlled sharing or PDF; lower: nonblocking UX/docs. Assign actual response targets with owner; none are promised. |
| Incident response | Contain confirmed impact, retain sanitized evidence, identify code/config/infrastructure changes and restore with approved runbook; validate core workflows. |
| Disaster recovery | Use a coherent protected database/upload/key set; verify restore in an isolated destination, then follow authorized production recovery steps if required. |
| Root cause analysis | Record timeline, triggering change, root cause supported by evidence, affected boundaries, mitigation, residual risk and preventive regression/backlog item. Distinguish hypothesis from confirmed cause. |
| User access management | Follow actual role/ownership rules and protected-public access; review administrator actions and account status. Unresolved inactive-owner exposure policy remains in backlog. |
| Updating documentation | Update requirement/traceability, support procedure, known limitations and release record with verified facts and exact source. |

See the [Production release runbook](../07-Deployment-Release/03-%28PR%29-Production-Release.md) for rollback/recovery details and [Monitoring and reliability](01-%28MR%29-Monitoring-and-Reliability.md) for signals, backup checks and capacity.

## Monitoring and Incident Response

Status: Operational procedure — integration pending
Reviewed: 2026-10-06 (Europe/Berlin)
Source baseline: 0ca188f. This is documentation evidence, not production certification.

### Signals to review

HTTP/server errors, Laravel exceptions, failed file cleanup, missing referenced uploads, authentication failures, unusual public-password attempts, database/storage capacity, failed backups/restores and security advisories. /up is a framework health endpoint, not proof that every authenticated/PDF/database journey works. No custom alerting service is claimed implemented.

### Incident workflow

Record time, symptoms, affected version and scope. Protect evidence and contain confirmed exposure without deleting needed records/logs. Identify whether access, file migration, application key, dependency or infrastructure changed. Use sanitized logs and a minimal reproduction. Restore service through the reviewed fix/rollback process; validate owner/public/file boundaries after recovery. Record root cause, residual risk and preventive backlog items.

### Privacy and communication

Restrict incident evidence to authorized operators, avoid passwords/private resumes in issues, and distinguish confirmed exposure from suspicion. Notification obligations and contacts must be decided by the responsible owner according to the actual deployment context. This runbook creates no external communication authorization or automatic notification integration.

## Example incident classification (illustrative, not observed live)

- A reported private-file exposure is critical until scope is established: capture minimal route and status metadata, avoid copying resume contents, constrain confirmed exposure through approved operator action, then verify every adjacent access path with synthetic actors.
- A protected-resume link returning password form after the owner changed its password may be expected grant invalidation. Before classifying as defect, compare current hash/token semantics and authorized state; never request a real password in issue comments.
- A missing uploaded PDF while mode allows it points to path/data/files versus permission; preserve related record and recovery evidence, diagnose in an isolated copy and avoid uploading unrelated private documents.
- A failed generated PDF with valid access may be renderer/template-specific; reproduce on synthetic equivalent, compare HTML and generated response, retain sanitized evidence separately.

Use a confirmed timeline, impacted version, requirement, reproduction, observed result and corrective/preventive gate. Hypotheses are not root cause until verified. Support/alert targets require owner agreement.

## Incident triage

Status: Documented view
Source baseline: 0aed931 (2026-10-06). Procedure diagrams describe the documentation workflow; they do not certify completed production actions.

### PlantUML view

Use the maintenance runbooks for concrete commands and escalation decisions. Keep passwords, resume contents and personal details out of incident records.

![Incident triage](diagrams/incident-triage.svg)

[Editable PlantUML source](diagrams/incident-triage.puml) · [Full-size diagram](diagrams/incident-triage.svg)

[Back to maintenance overview](README.md).
