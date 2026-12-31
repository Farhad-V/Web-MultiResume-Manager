# 05 — Implementation

Two coordinated implementation tracks follow the design, with separate foundation and feature documents for each. The actual application is a single Laravel/Blade monolith; no artificial service split or sprint catalogue is introduced.

| Document | Responsibility |
| --- | --- |
| [01 (BFD) — Backend Foundation and Data](01-%28BFD%29-Backend-Foundation-and-Data.md) | Environment, branching, structure, data/migrations, seed data, configuration, authentication and permissions |
| [02 (BE) — Backend Features](02-%28BE%29-Backend-Features.md) | Modules, business logic, HTTP contracts, validation/integrations, logging, testing and reviews |
| [03 (UIF) — UI Foundation](03-%28UIF%29-UI-Foundation.md) | Setup, structure, tokens/layout/components, routing, responsiveness and accessibility |
| [04 (FE) — Frontend Features](04-%28FE%29-Frontend-Features.md) | Pages/forms, backend interaction, state/error behavior, reports, component/browser evidence and reviews |

Supporting diagrams remain in [Diagrams](Diagrams). [Software Testing Lifecycle (STLC)](STLC/README.md) is a separate verification area, not mixed with requirements or fictional sprint records. [SDLC overview](../README.md).
