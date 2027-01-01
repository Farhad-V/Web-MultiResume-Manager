# MultiResume Manager

| Resume library | Resume editor |
| --- | --- |
| [![Fictional resume library with active and inactive records](docs/prototype/resume-library.webp)](https://farhad-v.github.io/Web-MultiResume-Manager/) | [![Illustrative resume editor with basic settings and section navigation](docs/prototype/resume-editor.webp)](https://farhad-v.github.io/Web-MultiResume-Manager/) |

![Technology and engineering skills: PHP 8.2+, Laravel 12, Blade, JavaScript, Tailwind CSS, Alpine.js, Eloquent / SQL, MySQL, SQLite (tests), Vite, DOMPDF, PHPUnit, GitHub Actions, Access control, SDLC / STLC](docs/prototype/technology-badges.svg)

MultiResume Manager is a Laravel application for creating tailored resumes, sharing controlled public links and delivering PDFs to employers.

## Interactive Prototype

[![Interactive prototype preview — click to open the live demo](docs/prototype/public-resume.webp)](https://farhad-v.github.io/Web-MultiResume-Manager/)

**[Open the live interactive prototype](https://farhad-v.github.io/Web-MultiResume-Manager/)** · [Local prototype](docs/prototype/index.html) · [Public resume](docs/prototype/public-resume.webp) · [Mobile/dark mode](docs/prototype/mobile-dark.webp)

The offline interactive prototype starts at sign-in and demonstrates the owner, administrator and public-visitor workflows using fictional accounts, resumes and generated portraits. Authentication, recovery, editing, sharing, and PDF actions are simulated; no real accounts, database, emails or files are involved. [Screen coverage and verification](docs/prototype/README.md).

The actual Laravel application goes beyond this preview: it implements authenticated accounts, role-based and ownership-based access control, persistent structured resume data, controlled public sharing, and generated or uploaded PDF workflows. The project is under active development; the prototype is not a production deployment.

## Implemented features

- Manage multiple structured resumes, skills, experience, projects and certificates.
- Share active resumes by unique link with optional hashed password; control generated or uploaded PDF downloads.
- Store resume uploads privately and enforce ownership, role and visitor-access permissions.
- Track views per resume; administer accounts and resumes through separate dashboards.

## Technical design

**Key decisions (retrospective):** Laravel/Blade monolith for one deployment; Tailwind/Alpine for responsive pages and local interactions; Eloquent/relational models for structured resume sections; DOMPDF with a separate template for printable layouts; PHPUnit/SQLite and GitHub Actions for repeatable regression checks.

MySQL is documented for development; CI uses isolated SQLite. [Technology rationale and trade-offs](docs/SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md#technology-selection) · [Architecture diagram](docs/SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md#system-and-software-architecture) · [Access sequence](docs/SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#public-access-and-download-sequences) · [Source](application)

## UML architecture

[View the UML deployment diagram (HLD)](docs/SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md#integrations-and-deployment)

**Deployment:** local development topology (SQLite default or optional MySQL), not a production deployment claim. [PlantUML](docs/SDLC/04-System-Design/Diagrams/deployment-uml-dark.puml) · [Local setup](docs/SDLC/07-Deployment-Release/01-%28PP%29-Production-Preparation.md#local-development)

[View the UML component diagram (HLD)](docs/SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md#components-and-responsibilities)

**Component:** one Laravel application with explicit dependencies. [PlantUML](docs/SDLC/04-System-Design/Diagrams/component-uml-dark.puml) · [Component design](docs/SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md#components-and-responsibilities)

[View the controlled PDF UML sequence (LLD)](docs/SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#public-access-and-download-sequences)

**Sequence:** controlled public PDF download. [PlantUML](docs/SDLC/04-System-Design/Diagrams/sequence-uml-dark.puml) · [Public access](docs/SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#public-access-and-download-sequences) · [ERD](docs/SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md#logical-data-model)

## Design system

[View the source-derived design system in context](docs/SDLC/04-System-Design/04-%28UI%29-User-Interface-Design.md#colors-and-typography--style-guide)

[UI and accessibility design](docs/SDLC/04-System-Design/04-%28UI%29-User-Interface-Design.md#interactive-states-and-accessibility) · [Prototype details](docs/prototype/README.md)

## Verification

On exact main `6982d23a` (31 December 2026), [Laravel Tests](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424973) passed 148 tests / 954 assertions, locked dependency audits and asset build; [browser acceptance](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424990), [isolated backup recovery](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041425024) and [synthetic PDF quality](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424995) also passed. [Orca screen-reader evidence](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52991481274) is separately recorded on the earlier exact main source. These are isolated source-specific checks, not production deployment or complete accessibility compliance.

## Engineering documentation

- [SDLC deliverables](docs/SDLC/DELIVERABLES.md) · [SDLC map](docs/README.md) · [Requirements/acceptance](docs/SDLC/02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md#validation-and-acceptance-matrix) · [Implementation status](docs/SDLC/05-Implementation/02-%28BE%29-Backend-Features.md#implementation-status-and-evidence)
- [Testing strategy](docs/SDLC/06-Testing/01-%28PI%29-Planning-and-Integration.md#risk-based-test-strategy) · [Security regression matrix](docs/SDLC/06-Testing/03-%28PS%29-Performance-and-Security.md#security-regression-matrix)
- [Local setup](docs/SDLC/07-Deployment-Release/01-%28PP%29-Production-Preparation.md#local-development) · [Operations and upgrades](docs/SDLC/07-Deployment-Release/03-%28PR%29-Production-Release.md#deployment-upgrades-and-recovery) · [Releases](docs/SDLC/07-Deployment-Release/Release-History/README.md)

**Author:** [Farhad Valizadegan](https://github.com/Farhad-V)

**License:** [MIT](LICENSE) (Copyright © 2026 Farhad Valizadegan) for the project-owned software and documentation. Third-party components retain their own licenses and notices; earlier distributions retain their applicable terms. Personal branding and trademark rights are not granted by the software license.
