# 07 — Deployment and release

The roadmap has two connected tracks: technical deployment (production preparation → production release) and release for users (release planning → go-live and handover). Both converge on maintenance. Testing success and owner release approval are separate prerequisites; source CI does not authorize or certify production deployment.

| Deliverable | Scope |
| --- | --- |
| [01 — Production preparation (PP)](01-%28PP%29-Production-Preparation.md) | Hosting, network/DNS, TLS, database, configuration, CI, backup planning, staging, local setup |
| [02 — Release planning (RP)](02-%28RP%29-Release-Planning.md) | Schedule, responsibilities, rollout, downtime, notes, documentation, training, communication |
| [03 — Production release (PR)](03-%28PR%29-Production-Release.md) | Backup, deployment, migration, smoke/health checks, monitoring, recovery and rollback |
| [04 — Go-live and handover (GLH)](04-%28GLH%29-Go-Live-and-Handover.md) | Go/no-go, access, announcement, support, feedback, issues, handover and review |

[Published release history and candidate evidence](Release-History/README.md) remain separate historical records. The existing diagrams are embedded in their relevant deliverables. The public GitHub Pages prototype is not a deployed Laravel system.

[Testing](../06-Testing/README.md) · [Maintenance](../08-Maintenance-Evolution/README.md) · [SDLC overview](../README.md).
