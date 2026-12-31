# Software design description (SDD)

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

The implemented architecture is a server-rendered Laravel monolith: browser requests reach routes, middleware and controllers; Eloquent accesses relational data; Blade renders HTML; DOMPDF renders a separate PDF template. Vite builds browser assets.

- DD-001: one deployment and existing web/auth conventions; no separate SPA or service architecture.
- DD-002: independent per-resume data enables tailored versions without silent profile changes.
- DD-003/004: private file replacement compensation and password-derived grants; cleanup and key stability remain important.
- DD-005: separate HTML/PDF templates enable layout-specific rendering, with a risk of presentation drift.

MySQL is documented for development and SQLite is used in CI; deployment topology must be verified separately.

**Sources:** [Architecture](../../system-architecture-diagram.md) · [Components](../../component-diagram.md) · [Decision record](../../design-decisions-and-trade-offs.md).

[Return to deliverables index](../../../DELIVERABLES.md).
