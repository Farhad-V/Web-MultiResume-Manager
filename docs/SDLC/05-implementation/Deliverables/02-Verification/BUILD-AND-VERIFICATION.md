# Build and verification procedure

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

From the application directory, the existing CI performs locked Composer installation, Composer audit, environment/key setup, npm ci, npm audit --audit-level=high, Vite build and `php artisan test`.

- Supported CI baseline: PHP 8.2 and Node.js 22.
- Local setup uses SQLite example or a dedicated configured MySQL development database; no destructive test against live data.
- Unit/feature tests use in-memory SQLite and isolated collaborators.
- Main [run #161](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52905157493) completed all steps with zero audit findings and 142 tests / 748 assertions.
- Treat that run as verification of its commit and environment; repeat checks for changes.

**Sources:** [CI workflow](../../../../../.github/workflows/tests.yml) · [Local setup](../../../07-deployment/local-development.md) · [Test guide](../../../06-testing/testing.md).

[Return to deliverables index](../../../DELIVERABLES.md).
