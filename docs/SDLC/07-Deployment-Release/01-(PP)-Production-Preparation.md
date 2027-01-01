# Production preparation (PP)

**Status:** local and isolated CI environments documented and exercised. The production host, domain, DNS, TLS, database/backup policy, credentials and staging acceptance have not been approved or evidenced. The GitHub Pages prototype is fictional and is not the Laravel production system.

| Roadmap topic | Preparation and evidence |
| --- | --- |
| Hosting and server setup | Select host/operator and establish PHP runtime, web root and deployment access; local topology below is the current reference. |
| Network, domain and DNS | Choose hostname and DNS ownership; confirm routing and intended public/private boundaries; pending. |
| SSL/TLS certificates | Establish certificate issuance/renewal and HTTPS; verify actual endpoint before opening traffic. |
| Production database | Select reviewed engine, schema and least-privilege runtime identity; SQLite is the local/CI default, MySQL is documented for development. |
| Configuration and secrets | Retain application key on upgrades, restrict environment file, storage access, logs and permissions; do not commit secrets. |
| CI/CD pipeline | Four existing non-deploying checks give source-level evidence. They are not an automatic production deployment pipeline. See [Testing](../06-Testing/README.md). |
| Backup and rollback plan | Review the coordinated database/file/key backup procedure and restore acceptance in [Production release](03-%28PR%29-Production-Release.md#backup-and-recovery-runbook). Define the real retention/RPO/RTO first. |
| Staging rehearsal | Recreate the selected topology with synthetic data; execute migration, smoke, restore and rollback checks; isolated CI rehearsals have passed, production-like staging remains unverified. |

See [System design](../04-System-Design/README.md) for architectural models; no duplicate model is needed here.

## Environment and Configuration

Status: Documented current implementation
Reviewed: 2026-10-06 (Europe/Berlin)
Source baseline: 0ca188f. This is documentation evidence, not production certification.

### Environment boundaries

Development uses Windows/XAMPP and the folder Web-MultiResume-Manager. CI uses PHP 8.2/Node.js 22 on a hosted Ubuntu runner. Production topology is not inferred from development or README examples. Requirements and installed versions are recorded in [dependency baseline](../05-Implementation/01-%28BFD%29-Backend-Foundation-and-Data.md#locked-dependency-baseline).

### Configuration inventory

APP_NAME sets visible branding to MultiResume Manager. APP_URL defines links; APP_KEY must be retained on upgrades/restores. Database, session/cache, filesystem and mail values must match the deployment. APP_ENV/APP_DEBUG, session cookie security and proxy trust need operator review. Private disk points at storage/app/private; public link targets storage/app/public.

Keep .env outside source control and outside the web-server document root. Serve only public/. Restrict storage/bootstrap cache write access to the needed runtime identity. Configure TLS and upload/resource limits in the actual web server and PHP runtime. Avoid copying production credentials into commands or screenshots.

Initial key generation belongs to a new installation. Re-generating a key on an existing system can invalidate sessions/grants and encrypted application data. Source display-name changes also require existing deployments to set APP_NAME and clear stale configuration; changing a folder/repository name does not rename MySQL data or domains.

## Deployment Boundaries

Status: Documented current implementation
Reviewed: 2026-10-06 (Europe/Berlin)
Source baseline: 0ca188f. This is documentation evidence, not production certification.

This is a deployment design boundary, not an assertion that a particular production machine has these controls configured. TLS, runtime/storage permissions, session persistence, mail and protected recovery must be verified in the chosen environment.

### PlantUML view

The diagram summarizes the documented view. The explanation above provides its context and limitations.

![Deployment Architecture](diagrams/deployment-architecture.svg)

[Editable PlantUML source](diagrams/deployment-architecture.puml) · [Full-size diagram](diagrams/deployment-architecture.svg)

## Existing service versus documented prerequisites

On 2027-01-01 the owner reported an existing MultiResume Manager service on Hetzner at resumefolio.de. This documentation pass has not accessed it, checked DNS/TLS/host configuration, verified its version/commit, database engine or data, or performed a deployment. Thus the architecture above is a target configuration view and the local installation below remains reproducible source guidance, not instructions to execute on the running service.

Before an authorized release or operational check, record a sanitized target inventory: approved operator, exact deployed commit/tag, PHP runtime/extensions, DB engine/version, webroot, private and public profile storage boundaries, key continuity, session/mail behavior, backup identifier/restore plan and maintenance window. Do not copy secret values into records. Verify against pinned candidate and use an isolated staging copy for migration/recovery. Do not run first-install key generation, destructive seeding or migration commands against a live database merely because they appear in the local setup.

## Local development

Run application commands from `application/`; the server document root must be `application/public/`. This is a local setup procedure, not verification of a production installation.

### Requirements

- PHP 8.2+ with Laravel-required extensions (including mbstring, DOM, fileinfo, a PDO database driver and GD for image tests)
- Composer; Node.js 22.12+ and npm (see Vite's engine constraint)
- SQLite for the example environment, or a separately configured MySQL development database

### First installation

```bash
git clone https://github.com/Farhad-V/Web-MultiResume-Manager.git
cd Web-MultiResume-Manager/application
composer install
npm ci
cp .env.example .env
php artisan key:generate
```

The example environment uses SQLite. Create `database/database.sqlite` if missing (`touch database/database.sqlite` in Bash). For MySQL, create a dedicated local database and configure `DB_CONNECTION=mysql`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME` and `DB_PASSWORD` in the local `.env`. Use a database user with only the required permissions.

```bash
php artisan migrate
php artisan storage:link
php artisan serve
```

In a second terminal, run `npm run dev`. Open the URL printed by Artisan. Public registration is disabled; administrator and user accounts are managed through the application's role-specific workflows. See [configuration](01-%28PP%29-Production-Preparation.md#environment-and-configuration) before changing an existing installation. Do not regenerate an existing installation's key.

### Build and verification

```bash
composer validate
composer audit
npm audit --audit-level=high
npm run build
php artisan test
```

Tests use isolated configuration; never reset a real user database to run them. The [test guide](../06-Testing/02-%28SA%29-System-and-Acceptance.md) explains test boundaries and Windows/GD configuration.

### Windows and XAMPP

From your checkout in PowerShell, use `Copy-Item .env.example .env` instead of `cp`. Create a missing SQLite file with `New-Item -ItemType File database/database.sqlite`. If another PHP installation has been selected, invoke the intended PHP executable directly, for example:

```powershell
C:\xampp\php\php.exe artisan migrate
C:\xampp\php\php.exe -d extension=gd artisan test
C:\xampp\php\php.exe artisan serve
npm.cmd run dev
```

If using Apache/XAMPP, configure a local virtual host pointing to the project's `application/public` directory and add its local hostname to the hosts file as required. Do not expose `.env`, the application root or private uploads through the document root.

### Production and upgrades

See [deployment, upgrades and recovery](03-%28PR%29-Production-Release.md#deployment-upgrades-and-recovery) and [release runbook](03-%28PR%29-Production-Release.md#release-and-upgrade-runbook) for private-file migration, backups, environment handling and release verification. Keep deployment credentials and production data outside source control.

[Back to deployment overview](README.md).
