# Route and relational data design

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

- Laravel web routes provide owner/admin pages and public resume endpoints; these are not a separate REST API.
- Relational entities use user-to-resume and resume-to-detail one-to-many relationships; schema evolution is captured in migrations.
- Public view, password check, generated/uploaded PDF endpoints, and private file responses enforce the relevant authorization boundary.
- Private files are served through scoped routes, not exposed by a public storage URL. Account photo handling is a separate policy.
- Request rules, data model and migration/schema evidence are linked below; do not infer schema uniqueness merely from model relationships.

**Sources:** [Route contracts](route-and-request-contracts.md) · [ERD](../01-High-Level-Design/data-model-and-erd.md) · [Schema reference](schema-reference.md) · [Web routes](../../../../application/routes/web.php).

[Return to deliverables index](../../DELIVERABLES.md).
