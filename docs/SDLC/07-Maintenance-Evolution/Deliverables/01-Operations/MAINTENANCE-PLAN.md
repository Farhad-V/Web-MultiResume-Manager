# Maintenance plan

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

- Review dependency advisories and Dependabot updates; inspect locks, keep security gates enabled and rerun checks.
- Recheck role/owner/public grants whenever routes, passwords, accounts or file access change.
- Review upload cleanup and orphan reconciliation; preserve files needed for active resumes.
- In the actual deployment review protected backups/restore, mail, resource usage and logs without exposing personal data or secrets.
- Record changes, defects and coverage in the backlog, decision records and release history.
- Agree support responsibilities, retention and recovery targets with the owner before promising service levels.

**Sources:** [Maintenance guide](../../maintenance.md) · [Backlog](../../../02-Requirements-Engineering/02-Product-Backlog/product-backlog.md) · [Release history](../../../06-Deployment-Release/Release-History/README.md). These are maintenance obligations, not evidence that production drills occurred.

[Return to deliverables index](../../../DELIVERABLES.md).
