# Software requirements specification (SRS)

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

## Product and boundaries

Actors: administrator, authenticated resume owner, public visitor/employer. Inputs are account/resume details, structured sections and permitted uploads; outputs are controlled public HTML, PDFs, and internal view counts.

| Existing IDs | Required behavior |
| --- | --- |
| FR-001, FR-010–011 | Role and active-account protection, authorized provisioning and profile lifecycle. |
| FR-002–003, FR-012 | Owned resume CRUD, related sections and scoped certificate uploads. |
| FR-004–005, FR-009 | Active public links, optional password grant, download mode, and aggregate views. |
| FR-006–008 | Safe named evidence/demo links, month validation, expandable editor and appearance settings. |
| NFR-001–008; SEC-001–012 | Confidentiality, reproducible CI, integrity, usability, maintainability, recovery, performance, privacy and security requirements, with stated evidence limits. |

Public registration is not enabled. Performance targets, restore rehearsal, full accessibility and retention decisions are unresolved requirements, not delivered guarantees.

**Sources:** [Functional requirements](../../functional-requirements.md) · [Non-functional requirements](../../non-functional-requirements.md) · [Security/privacy requirements](../../security-and-privacy-requirements.md).

[Return to deliverables index](../../../DELIVERABLES.md).
