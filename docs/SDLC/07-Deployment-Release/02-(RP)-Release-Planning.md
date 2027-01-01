# Release planning (RP)

**Status:** the last published release is v1.3.0; the dated maintenance candidate recommendation is not a new tag or release approval. A successful CI run is an integration gate, not authority to deploy. Exact documentation baseline: `3be85ebe3cbae7987371a358b18c15a621afcd0d`.

| Roadmap topic | Plan / decision |
| --- | --- |
| Release schedule | Select an owner-approved date/window only after the release gate; not assigned. |
| Roles and responsibilities | Project owner approves scope, accepted risks and go/no-go. Designated operator runs and records deployment; support and escalation owners must be assigned, not assumed. |
| Rollout strategy | Select/rehearse the target topology; keep existing traffic protected until smoke tests and go/no-go pass. |
| Downtime plan | Assess migration and file-change compatibility, agree maintenance window and user notice, rollback triggers and recovery objectives. |
| Release notes | Record actual scope, compatibility, migration requirements, exact tag/commit and verification; use [release history](Release-History/README.md). |
| User documentation | Prepare factual installation and user workflow guidance (including password access and PDF download); use the [design and implementation docs](../README.md) and verified behavior. |
| User/support training | Arrange role-specific walkthrough and escalation instructions only after operator/owner decisions; no training completion claimed. |
| Communication to users | Prepare audience-specific notice, approved date, impact, support route and rollback status; no communications or real launch have been authorized. |

The current source-specific checks for the merged Testing organization are [Laravel](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53034990192), [browser acceptance](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53034990255), [isolated backup recovery](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53034990257), and [synthetic PDF quality](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53034990180), all passed on that exact commit. See [candidate evidence](Release-History/maintenance-candidate-2026-12-31.md) for the separately qualified executable candidate.

## Release Pipeline

Status: Documented current implementation
Reviewed: 2026-10-06 (Europe/Berlin)
Source baseline: 0ca188f. This is documentation evidence, not production certification.

1. Confirm intended scope and acceptance criteria.
2. Review/integrate the change without unrelated work.
3. Run required tests, dependency audits and production asset build on the selected revision.
4. Check relevant manual/PDF/accessibility and migration/operational evidence.
5. Resolve blockers or explicitly defer non-blocking issues with owner acceptance.
6. Prepare factual release notes, upgrade steps and rollback decision.
7. Verify the final main commit, choose a version and tag that exact commit.
8. Record release URL, target hash and validation evidence; verify deployed environment separately.

A green pull-request run does not necessarily prove a later merge commit; a queued/cancelled runner is not a passed test. Do not retarget old tags to include later fixes. A repository/name change does not change earlier tagged source. Documentation structure alone does not authorize a new release.

## Release readiness gate

For a candidate release, separately record source acceptance, target operations and owner decision. Pinned dependencies, tests and audits establish the candidate's exercised source behavior. Operations readiness requires a coherent tested backup point, actual runtime and storage inventory, approved maintenance and rollback window, and authenticated/visitor smoke checks on the intended target. A pending owner decision or unresolved data/authorization regression is a hold condition regardless of green CI.

![Proposed release gate and rollback decision](diagrams/release-gates-dark.svg)

[Editable PlantUML decision flow](diagrams/release-gates-dark.puml). This is a proposed future decision path. The current change is documentation only, and the reported existing service has not been independently examined. No version/tag, release notice, migration or deployment is initiated.

## Versioning Strategy

Status: Documented current implementation
Reviewed: 2026-10-06 (Europe/Berlin)
Source baseline: 0ca188f. This is documentation evidence, not production certification.

Existing release history uses vMAJOR.MINOR.PATCH. Apply version choice to actual compatibility and user-visible scope: patch for compatible fixes, minor for compatible capability additions, major for intentional breaking contracts. Schema compatibility, installation/upgrade steps and public routes need explicit consideration; counting commits does not determine a version.

Tags identify exact delivered source and remain immutable in normal release management. Document target hash and validation evidence. Public/PDF/editor changes are part of behavior, not only internal implementation. A renamed repository preserves historical tags, commits, issues and PR references rather than reconstructing history under a new version.

Choose the next version only when scope is accepted and release gates pass. The historical rename/documentation changes followed v1.2.1. The current published release is v1.3.0; this procedure does not assign the later candidate a release number.

## Release readiness record

**Current maintenance assessment:** [Dated exact-source candidate and release decision checklist](Release-History/maintenance-candidate-2026-12-31.md). This is the current evidence and recommendation; the earlier retrospective summary below is preserved as historical context. No release or deployment is approved by either record.

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

| Gate | Recorded boundary |
| --- | --- |
| Source and dependency checks | Main `1b09f92` [CI #161](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52905157493): locked installs, audits, build and suite passed. |
| Change review and scope | Historical tags and published release notes remain authoritative; current main does not imply a new version/tag. |
| Migration and backup review | Required for actual installation/upgrade; coordinated protected database, files and key backup. |
| Operational/manual acceptance | Actual login, editing, public and PDF checks on deployment, rollback/recovery evidence and owner approval remain separate. |

This is a release-readiness evidence summary, **not deployment approval or execution**.

**Sources:** [Release index](Release-History/README.md) · [Release runbook](03-%28PR%29-Production-Release.md#release-and-upgrade-runbook) · [Backup/restore runbook](03-%28PR%29-Production-Release.md#backup-and-recovery-runbook).

[Return to deliverables index](../DELIVERABLES.md).

[Back to deployment overview](README.md).
