# MultiResume Manager

| Resume library | Resume editor |
| --- | --- |
| [![Fictional resume library with active and inactive records](docs/prototype/resume-library.webp)](docs/prototype/resume-library.webp) | [![Illustrative resume editor with basic settings and section navigation](docs/prototype/resume-editor.webp)](docs/prototype/resume-editor.webp) |

![Technology and engineering skills: PHP 8.2+, Laravel 12, Blade, JavaScript, Tailwind CSS, Alpine.js, Eloquent / SQL, MySQL, SQLite (tests), Vite, DOMPDF, PHPUnit, GitHub Actions, Access control, SDLC / STLC](docs/prototype/technology-badges.svg)

MultiResume Manager is a Laravel application for creating tailored resumes, sharing controlled public links and delivering PDFs to employers.

## Interactive Prototype

[![Interactive prototype preview — click to open the live demo](docs/prototype/public-resume.webp)](https://farhad-v.github.io/Web-MultiResume-Manager/)

**[Open the live interactive prototype](https://farhad-v.github.io/Web-MultiResume-Manager/)** · [Local prototype](docs/prototype/index.html) · [Public resume](docs/prototype/public-resume.webp) · [Mobile/dark mode](docs/prototype/mobile-dark.webp)

This public prototype is an intentionally simplified sample of selected user interfaces and workflows, not the full application. It runs in the browser with fictional data and simulated password/PDF actions.

The actual Laravel application goes beyond this preview: it implements authenticated accounts, role-based and ownership-based access control, persistent structured resume data, controlled public sharing, and generated or uploaded PDF workflows. The project is under active development; the prototype is not a production deployment.

## Implemented features

- Manage multiple structured resumes, skills, experience, projects and certificates.
- Share active resumes by unique link with optional hashed password; control generated or uploaded PDF downloads.
- Store resume uploads privately and enforce ownership, role and visitor-access permissions.
- Track views per resume; administer accounts and resumes through separate dashboards.

## Technical design

**Key decisions (retrospective):** Laravel/Blade monolith for one deployment; Tailwind/Alpine for responsive pages and local interactions; Eloquent/relational models for structured resume sections; DOMPDF with a separate template for printable layouts; PHPUnit/SQLite and GitHub Actions for repeatable regression checks.

MySQL is documented for development; CI uses isolated SQLite. [Technology rationale and trade-offs](docs/SDLC/04-design/design-decisions-and-trade-offs.md#technology-selection) · [Architecture diagram](docs/SDLC/04-design/system-architecture-diagram.md) · [Access sequence](docs/SDLC/04-design/public-access-sequence-diagram.md) · [Source](application)

## UML architecture

![UML deployment diagram — local development nodes, execution environments and artifacts](docs/SDLC/04-design/diagrams/deployment-uml-dark.svg)

**Deployment:** local development topology (SQLite default or optional MySQL), not a production deployment claim. [PlantUML](docs/SDLC/04-design/diagrams/deployment-uml-dark.puml) · [Local setup](docs/SDLC/07-deployment/local-development.md)

![UML component diagram — Laravel HTTP interface and component dependencies](docs/SDLC/04-design/diagrams/component-uml-dark.svg)

**Component:** one Laravel application with explicit dependencies. [PlantUML](docs/SDLC/04-design/diagrams/component-uml-dark.puml) · [Component design](docs/SDLC/04-design/component-diagram.md)

![UML sequence diagram — PDF authorization, mode and file validation](docs/SDLC/04-design/diagrams/sequence-uml-dark.svg)

**Sequence:** controlled public PDF download. [PlantUML](docs/SDLC/04-design/diagrams/sequence-uml-dark.puml) · [Public access](docs/SDLC/04-design/public-access-sequence-diagram.md) · [ERD](docs/SDLC/04-design/data-model-and-erd.md)

## Design system

![Source-derived light and dark palette, typography and semantic status states](docs/prototype/design-system.svg)

[UI and accessibility design](docs/SDLC/04-design/ui-and-accessibility-design.md) · [Prototype details](docs/prototype/README.md)

## Verification

**142 tests passed (748 assertions)** on [main CI, 31 December 2026](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52900677458): PHP 8.2, Node.js 22, dependency audits (zero findings), production asset build and Laravel tests. Covers authorization, resume editing, public access and PDF/file behavior; not complete browser or production verification.

## Engineering documentation

- [SDLC deliverables](docs/SDLC/DELIVERABLES.md) · [SDLC map](docs/README.md) · [Requirements/acceptance](docs/SDLC/02-requirements/validation-and-acceptance-matrix.md) · [Implementation status](docs/SDLC/05-implementation/implementation-status.md)
- [STLC/test strategy](docs/SDLC/06-testing/test-strategy.md) · [Security regression matrix](docs/SDLC/06-testing/security-regression-matrix.md)
- [Local setup](docs/SDLC/07-deployment/local-development.md) · [Operations and upgrades](docs/SDLC/07-deployment/deployment.md) · [Releases](docs/Releases/README.md)

**Author:** [Farhad Valizadegan](https://github.com/Farhad-V)

**License:** [MIT](LICENSE) (Copyright © 2026 Farhad Valizadegan) for the project-owned software and documentation. Third-party components retain their own licenses and notices; earlier distributions retain their applicable terms. Personal branding and trademark rights are not granted by the software license.
