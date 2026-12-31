# Deployment and upgrade runbook

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

Proposed execution steps (not run as part of this documentation change):

1. Review exact release scope and migrations; establish operator, window, protected backup and rollback decision.
2. Install selected code with locked Composer/npm dependencies; verify environment and retain existing APP_KEY.
3. Build assets, apply reviewed migrations for the intended environment, clear/rebuild application caches as appropriate.
4. For legacy private-file migration review `resumes:protect-files` and preserve verified backups.
5. Check role/owner/public access, active/inactive states, enabled/disabled downloads, images/certificates and PDF rendering.
6. Record results; rollback code only if compatible, otherwise restore coordinated database/files and key from approved backups.

**Sources:** [Authoritative upgrade runbook](../../release-and-upgrade-runbook.md) · [Deployment guide](../../deployment.md) · [Environment configuration](../../environment-and-configuration.md).

[Return to deliverables index](../../../DELIVERABLES.md).
