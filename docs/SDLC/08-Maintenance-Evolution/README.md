# 08 — Operation and maintenance

The roadmap distinguishes ongoing operations (monitoring and reliability → support and incidents) and maintenance (corrective and preventive → adaptive and improvements). Both lead to continuous improvement through verified evidence and change control.

| Deliverable | Scope |
| --- | --- |
| [01 — Monitoring and reliability (MR)](01-%28MR%29-Monitoring-and-Reliability.md) | Uptime, performance, logs, alerts, backups, restore, capacity, security |
| [02 — Corrective and preventive (CP)](02-%28CP%29-Corrective-and-Preventive.md) | Bugs, security, dependencies, servers/database, certificates, refactoring, technical debt |
| [03 — Support and incidents (SI)](03-%28SI%29-Support-and-Incidents.md) | Support, tickets, priorities, incident/disaster response, root cause, access, documentation |
| [04 — Adaptive and improvements (AI)](04-%28AI%29-Adaptive-and-Improvements.md) | Feedback, analytics, change requests, legal/platform change, features, tuning, regression, update releases |

Production operations depend on an approved live deployment and designated responsibilities. Source maintenance and isolated CI checks are verified at their recorded boundaries; they are not evidence of live Laravel operations. The underlying [release records](../07-Deployment-Release/Release-History/README.md) and [current backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md) remain authoritative.

[Deployment](../07-Deployment-Release/README.md) · [SDLC overview](../README.md) · [All deliverables](../DELIVERABLES.md).
