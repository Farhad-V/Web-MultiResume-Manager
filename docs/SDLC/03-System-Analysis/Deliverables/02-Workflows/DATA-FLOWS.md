# Data flows and use boundaries

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

| Flow | Analysis output |
| --- | --- |
| Owner edit | Authenticated request → role and ownership check → validation → transactional model updates → file compensation as needed. |
| Public viewing | Unique link → active resume → password grant if required → HTML presentation → aggregate view update. |
| Downloads | Public access and per-mode check → generated PDF or authorized private upload response. |
| Administration | Admin-gated account/resume management, with last-active-admin safeguards. |

The browser, authorized routes, database, private storage and operator/backups are separate trust boundaries. Public HTML access never bypasses file gates. Existing data-flow and state diagrams remain authoritative.

**Sources:** [Data flow diagram](../../data-flow-diagram.md) · [Resume states](../../resume-state-diagram.md) · [Editor activity](../../resume-editing-activity.md) · [Authorization design](../../../04-System-Design/03-Low-Level-Design/authentication-and-authorization-design.md).

[Return to deliverables index](../../../DELIVERABLES.md).
