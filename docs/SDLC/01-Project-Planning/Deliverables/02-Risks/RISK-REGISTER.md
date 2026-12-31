# Planning risk register

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

| Existing risks | Recorded control or action |
| --- | --- |
| RISK-001–004: ownership, private files, password grants and guessing | Ownership/role checks, gated uploads and grant invalidation; regression coverage. Deployment exposure and proxy/session checks remain. |
| RISK-005–008: uploads, links, integrity, administrator continuity | Validation, escaped content, transaction compensation and active-admin safeguards; no malware scanning or production concurrency claim. |
| RISK-009–010: key/backup loss and dependency vulnerability | Recovery procedure and CI audits; actual key access and restore rehearsal pending. |
| RISK-011–012: inactive owner/public exposure and unsupported privacy/recovery claims | Owner policy and evidence pending (SEC-013, OPS-001/002). |

Review after route, authentication, storage or dependency changes. Severity and residual risk acceptance require owner review.

**Sources:** [Authoritative risk register](../../../03-System-Analysis/security-threat-model-and-risk-register.md) · [Backlog](../../../02-Requirements-Engineering/02-Product-Backlog/product-backlog.md).

[Return to deliverables index](../../../DELIVERABLES.md).
