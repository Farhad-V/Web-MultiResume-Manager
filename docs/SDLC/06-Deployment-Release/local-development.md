# Local development

Run application commands from `application/`; the server document root must be `application/public/`. This is a local setup procedure, not verification of a production installation.

## Requirements

- PHP 8.2+ with Laravel-required extensions (including mbstring, DOM, fileinfo, a PDO database driver and GD for image tests)
- Composer; Node.js 22.12+ and npm (see Vite's engine constraint)
- SQLite for the example environment, or a separately configured MySQL development database

## First installation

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

In a second terminal, run `npm run dev`. Open the URL printed by Artisan. Public registration is disabled; administrator and user accounts are managed through the application's role-specific workflows. See [configuration](environment-and-configuration.md) before changing an existing installation. Do not regenerate an existing installation's key.

## Build and verification

```bash
composer validate
composer audit
npm audit --audit-level=high
npm run build
php artisan test
```

Tests use isolated configuration; never reset a real user database to run them. The [test guide](../05-Implementation/STLC/05-%28TE%29-Test-Execution.md) explains test boundaries and Windows/GD configuration.

## Windows and XAMPP

From your checkout in PowerShell, use `Copy-Item .env.example .env` instead of `cp`. Create a missing SQLite file with `New-Item -ItemType File database/database.sqlite`. If another PHP installation has been selected, invoke the intended PHP executable directly, for example:

```powershell
C:\xampp\php\php.exe artisan migrate
C:\xampp\php\php.exe -d extension=gd artisan test
C:\xampp\php\php.exe artisan serve
npm.cmd run dev
```

If using Apache/XAMPP, configure a local virtual host pointing to the project's `application/public` directory and add its local hostname to the hosts file as required. Do not expose `.env`, the application root or private uploads through the document root.

## Production and upgrades

See [deployment, upgrades and recovery](deployment.md) and [release runbook](release-and-upgrade-runbook.md) for private-file migration, backups, environment handling and release verification. Keep deployment credentials and production data outside source control.
