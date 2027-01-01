# (BFD) Backend Foundation and Data

**Scope:** source-derived implementation foundation for the existing MultiResume Manager Laravel monolith. This is a practical development map, not a fictional sprint history or production deployment claim.

## Development environment

Operate from `application/` using PHP 8.2+, Composer and a configured relational database; Laravel 12 is the application framework. Windows/XAMPP with a virtual host pointing only to `application/public/` is documented; Bash/Linux with Artisan's development server is another local option. The example uses SQLite; MySQL can be configured for development. CI runs PHP 8.2, Node.js 22 and disposable SQLite. Match PHP extensions and supported Node/npm versions.

[Local development procedure](../07-Deployment-Release/01-%28PP%29-Production-Preparation.md#local-development) · [Composer manifest](../../../application/composer.json) · [CI workflow](../../../.github/workflows/tests.yml).

## Version control and branching

1. Inspect the starting branch/commit, working tree and relevant source. Preserve unrelated work.
2. Connect requested outcome and observable acceptance to the [backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md) and [SRS](../02-Requirements-Engineering/04-%28SRS%29-Software-Requirements-Specification.md).
3. Review routes, validation, data and affected templates; implement the smallest coherent change on an isolated feature/fix branch.
4. Add or run relevant negative/positive regressions and build checks; inspect complete diff, dependency lockfiles and migrations.
5. Update documentation and record exact-source evidence, review the PR, merge only when appropriate checks pass, and verify integrated main. Release/tag decisions are separate from CI.

![Change delivery workflow](Diagrams/change-delivery.svg)

[Editable PlantUML](Diagrams/change-delivery.puml). Procedure is not an automatic merge authorization or a claimed sprint ceremony.

## Project structure

| Source area | Responsibility |
| --- | --- |
| [routes](../../../application/routes) | Web/auth/admin/user/public request routing |
| [app/Http](../../../application/app/Http) | Middleware, controllers, validation contracts |
| [app/Models](../../../application/app/Models) | Eloquent domain entities and relationships |
| [app/Services](../../../application/app/Services) | Coordinated private file lifecycle |
| [database/migrations](../../../application/database/migrations) | Incremental application and framework schema evolution |
| [database/seeders](../../../application/database/seeders), [factories](../../../application/database/factories) | Development/testing data only |
| [resources](../../../application/resources), [public](../../../application/public) | Server-rendered templates, assets and web document root |
| [tests](../../../application/tests) | Feature/unit, isolated recovery and PDF verification |
| [GitHub workflows](../../../.github/workflows) | Repository-root CI checks |

See the [repository layout diagram](../04-System-Design/Diagrams/repository-layout.svg). Product branding uses `config('app.name')`.

### Repository boundaries

The authoritative application sits under `application/`; docs are a separate tree and browser acceptance is under `browser-qa/`. Run Laravel/Composer/npm application commands from the correct application directory. Workflow scripts pin the execution platform and build/test scope. Do not point a web server at the repository root or treat the documentation prototype as a Laravel deployment.

![Repository layout](../04-System-Design/Diagrams/repository-layout.svg)

[Editable repository diagram](../04-System-Design/Diagrams/repository-layout.puml).

## Database tables and relations

Users own multiple resumes through `user_id`; each resume owns detail rows via `resume_id` for skills, languages, education, experience, interests, projects and certificates. Personal information lives independently on each resume. The account profile is separate; framework session/cache/job tables are infrastructure, not additional business entities. The [ERD](../03-System-Analysis/Diagrams/data-model-and-erd.svg) and [physical migration schema](../04-System-Design/02-%28LLD%29-Low-Level-Design.md#migration-and-schema-reference) document tables, keys, constraints and relationships.

## Migrations and seed data

Use `php artisan migrate` with an environment-specific database and review migration/rollback effects before changes. Avoid destructive reset or refresh of a live or development database for routine features; test migrations in an isolated database. Existing [DatabaseSeeder](../../../application/database/seeders/DatabaseSeeder.php) creates a fictional test user through the factory. It is not a production account provisioning process; do not seed real data or default test credentials on a live database. Browser/PDF/recovery tests use disposable synthetic fixtures.

## Configuration and secrets

Environment configuration holds APP_KEY, database credentials and mail/session settings. Use `.env.example` for setup, not real secrets; never regenerate an existing installation key as a routine change. Keep private uploads and actual resumes outside the repository. The web document root is `application/public/`. Back up database, private uploads and the key coherently; preserve original key on restore. Mail and queue configuration indicates framework capability, not a proven operational provider.

## Authentication and roles

Laravel web sessions, CSRF, Breeze-derived sign-in and recovery controllers support protected forms. Public registration is disabled. Active-account middleware and admin/user route-role gates apply; owner controllers enforce resume ownership. Admin provisioning and last-active-admin safeguards prevent unsafe account lifecycle operations. Public visitor access uses a unique link and optional current password grant, independent of protected account routes. See [backend features](02-%28BE%29-Backend-Features.md) and [LLD access control](../04-System-Design/02-%28LLD%29-Low-Level-Design.md#authentication-and-access-control).

## Locked dependency baseline

Lockfile inventory reviewed 2026-12-31 at source `0669d11`; unchanged application dependency files in later documentation-only commits. Runtime, constraints and installed version are different; use lockfiles for reproducible checks, not online latest-version suggestions.

| Dependency | Locked version / runtime contract | Source |
| --- | --- | --- |
| PHP | >=8.2 requirement; CI 8.2 | composer.json / workflow |
| laravel/framework | v12.77.0 | composer.lock |
| laravel/breeze | v2.4.3 | composer.lock |
| barryvdh/laravel-dompdf | v3.1.2 | composer.lock |
| phpunit/phpunit | 11.5.56 | composer.lock |
| laravel/pint | v1.30.7 | composer.lock |
| laravel/sail | v1.72.0 | composer.lock |
| mockery/mockery | 1.6.15 | composer.lock |
| @tailwindcss/forms | 0.5.11 | package-lock.json |
| @tailwindcss/vite | 4.3.4 | package-lock.json |
| alpinejs | 3.17.5 | package-lock.json |
| axios | 1.22.0 | package-lock.json |
| concurrently | 10.0.6 | package-lock.json |
| laravel-vite-plugin | 3.2.1 | package-lock.json |
| tailwindcss | 4.3.4 | package-lock.json |
| vite | 8.3.7 | package-lock.json |

## Build and verification

From `application/`, run locked `composer install`, `composer validate`, `composer audit`, `npm ci`, `npm audit --audit-level=high`, `npm run build` and `php artisan test` with isolated configuration and required PHP extensions. Do not execute test resets against real data. GitHub CI supplies exact-source evidence; the [Testing](../06-Testing/README.md) records procedures and [dated candidate results](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md). Use browser/PDF/access/recovery validation as applicable; SQLite does not prove MySQL-specific concurrency or production behavior.

[UI foundation](03-%28UIF%29-UI-Foundation.md) · [backend features](02-%28BE%29-Backend-Features.md).
