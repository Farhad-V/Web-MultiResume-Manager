# System analysis and domain model

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

- The owner operates many resumes; each resume owns personal fields and multiple related collections (skills, languages, education, experience, interests, projects, certificates).
- Administrator and owner routes have distinct authority; public access filters active resume status and evaluates the visitor grant (BR-001–004).
- Private-file access is separate from public page authorization, with scoped certificate lookup and mode checks (BR-005–006).
- View counts are aggregate successes, not unique guests (BR-007).
- Month normalization and date validation apply BR-008/009; at least one active admin is retained (BR-010).
- Database transaction plus compensating file cleanup follows BR-011/012; filesystem operations are not a distributed transaction.

Owner-account deactivation and public-resume status are separate; SEC-013 remains proposed.

**Sources:** [Business rules](../../business-rules-catalog.md) · [Domain model](../../domain-model.md) · [Risk register](../../security-threat-model-and-risk-register.md).

[Return to deliverables index](../../../DELIVERABLES.md).
