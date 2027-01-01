# Go-live and handover (GLH)

**Status:** proposed operational acceptance and handover procedure; no approved production host, go-live decision, user launch, support training or operational handover has been evidenced.

| Roadmap step | Decision / evidence to record |
| --- | --- |
| 1. Go or no-go | Owner reviews exact release, protected backup/recovery, production smoke/health, migration compatibility, security/access and accepted risks. No-go on critical failure or missing essential acceptance evidence. |
| 2. Open access to users | Only an authorized operator opens traffic after the go decision; confirm public, protected and authenticated access from the intended environment. |
| 3. Announce release | Use approved notes, affected user groups, timing, maintenance impact and support route. No external announcement is implied by these instructions. |
| 4. Support during launch | Identify escalation contacts, availability and response responsibilities; monitor failures without logging sensitive résumé content. |
| 5. Collect user feedback | Record actual feedback with consent and minimum personal data; capture role, affected workflow and reproducible issue. No user feedback is invented. |
| 6. Track reported issues | Record severity, reproducible steps, affected release and owner; prioritize failed access, loss and leakage; link to the [product backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md). |
| 7. Hand over to operations | Transfer approved runbooks, version, config inventory without secret values, verified recovery evidence, access ownership, monitoring and incident procedures. |
| 8. Release review | Document actual launch metrics, incidents, deviations, rollback if any, remaining accepted risks and follow-up changes. Do not equate source CI with live availability. |

## Go/no-go and handover record

Populate at actual release, not retrospectively: exact tag and SHA; target and operator; date/window; required CI and production-specific evidence links; backup/restore ID and accepted objectives; approval or rejection with reasons; user notice and support owner; monitoring and rollback status; unresolved issues and compensating controls. All production fields remain pending unless supported by evidence and approval.

## Handover acceptance checklist (to be completed by authorized operator)

| Record | Current status / required future evidence |
| --- | --- |
| Running service | Owner reports existing Hetzner service at resumefolio.de; deployed version, configuration and health not checked here. |
| Candidate and release decision | Pin reviewed source/tag, approved scope, operator and actual maintenance window; no release was authorized by this doc revision. |
| Configuration/security | Sanitize runtime/db/webroot/secret ownership, TLS and storage settings; do not include secret values. |
| Backup/restore | Keep coherent DB, referenced uploads and configuration/key identifier; demonstrate appropriate target-compatible restore and agree recovery objectives. |
| Smoke and acceptance | Test entitled owner/admin and controlled public routes, generated/uploaded delivery, recovery and intended monitoring; record actual results. |
| Support and monitoring | Name authorized support route, escalation and alert recipients; record actual feedback only with consent. |

A failed mandatory gate is a stop/rollback condition, not an invitation to overlook uncertainty. The main repository/prototype and operational production service are distinct. Source review and published demonstration do not constitute a go-live or operator handover.

## Transition to operations

Continue in [Maintenance and evolution](../08-Maintenance-Evolution/README.md). [Production release](03-%28PR%29-Production-Release.md) owns the deployment and recovery steps; [Release planning](02-%28RP%29-Release-Planning.md) owns release scheduling, readiness and communications planning. [Release history](Release-History/README.md) preserves published versions separately from the unapproved maintenance candidate.

[Back to deployment overview](README.md).
