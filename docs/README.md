# Engineering documentation

MultiResume Manager is a single Laravel/Blade application for structured resumes, controlled sharing and PDF delivery. Documentation follows eight SDLC areas; each area contains the relevant decisions, deliverables and evidence rather than a fictional sequence of sprints.

| Phase | Main engineering output |
| --- | --- |
| [01 Project planning](SDLC/01-Project-Planning/README.md) | Project charter, scope/WBS, schedule/budget, risk/quality/communication |
| [02 Requirements engineering](SDLC/02-Requirements-Engineering/README.md) | BRS, StRS, SyRS, SRS, RTM and product backlog |
| [03 System analysis](SDLC/03-System-Analysis/README.md) | Feasibility, current system, process/data models and system proposal |
| [04 System design](SDLC/04-System-Design/README.md) | High-level design, low-level design, UX, UI and decisions |
| [05 Implementation](SDLC/05-Implementation/README.md) | Backend foundation/features, UI foundation/frontend features |
| [06 Testing](SDLC/06-Testing/README.md) | Planning/integration, system/acceptance, performance/security, user experience |
| [07 Deployment and release](SDLC/07-Deployment-Release/README.md) | Production preparation, release planning, production release, go-live and handover |
| [08 Maintenance and evolution](SDLC/08-Maintenance-Evolution/README.md) | Monitoring and reliability, corrective/preventive, support/incidents, adaptive improvements |

**Start here:** [SDLC deliverables](SDLC/DELIVERABLES.md) · [Local setup](SDLC/07-Deployment-Release/01-%28PP%29-Production-Preparation.md#local-development) · [Diagram catalogue](diagram-guide.md) · [Interactive prototype](prototype/README.md).

The Laravel code is in `application/` and CI is in `.github/`. Application commands run from `application/`. The demo in `docs/prototype/` uses fictional data and is not the deployed Laravel system.

Requirements describe intended behavior; implementation claims are based on source, and verification claims require recorded checks. Historical reports retain their original source/date and do not imply current production readiness. Keep credentials, actual resumes and private data out of documentation. English is the primary language and German is secondary; other language support is outside the present product scope.
