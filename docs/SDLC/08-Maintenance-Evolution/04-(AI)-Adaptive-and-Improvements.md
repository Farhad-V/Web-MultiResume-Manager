# Adaptive maintenance and improvements (AI)

**Status:** evidence-backed improvement and change-management plan. No live analytics collection, production user feedback, assigned deadlines or new release approvals are assumed.

| Roadmap topic | Project-specific procedure |
| --- | --- |
| User feedback | Capture actual feedback only when supplied; minimize personal data and link affected journey, observed result and requested change. |
| Usage analytics | Resume view tracking is an implemented feature; it is not site-wide telemetry or a production usage dataset. Define purpose, privacy, retention and access before broader analytical collection. |
| Change requests | Record business need and expected observable outcome; evaluate requirements, design, data, risk and acceptance with owner. |
| Legal and platform changes | Review relevant privacy, dependency/runtime, browser and PDF platform changes with accountable owner; do not claim regulatory certification or unverified compliance. |
| New features | Use [product backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md), requirement IDs, design and verified incremental implementation; proposed work is not delivered. |
| Performance tuning | Use realistic fixtures and agreed budgets; measure before/after, document environment and regression risk. No production benchmark claimed. |
| Regression testing | Run affected source, browser, access and PDF checks; integrate through exact-head CI and verify main. [Testing](../06-Testing/README.md) owns the details. |
| Release of updates | Prepare truthful notes and reviewed version, ensure compatibility and rollout/rollback readiness. [Release planning](../07-Deployment-Release/02-%28RP%29-Release-Planning.md) and [Go-live and handover](../07-Deployment-Release/04-%28GLH%29-Go-Live-and-Handover.md) own release procedures; production approval remains separate. |

## Continuous improvement loop

Collect real evidence → prioritize by risk and value → refine requirements and design → implement and review a bounded change → test and verify exact source → approve and release only when authorized → observe actual results → update records. Revisit maintenance priorities and targets in light of new evidence.

## Maintenance Guide

Status: Documented baseline
Reviewed: 2026-10-06
Evidence baseline: local commit 0ca188f (merged project rename), with release history through v1.2.1.

Review dependency advisories and automated update pull requests regularly. Refresh stale branches, inspect lockfile changes and rerun current checks. Distinguish code failures from cancelled CI runs or unavailable hosted runners before changing workflow settings.

Review access boundaries whenever routes, files, account status or public-password logic change. Confirm upload cleanup and avoid deleting files needed by existing resumes. Review backup restore evidence, mail delivery, logs and resource usage in the actual deployment environment; avoid logging secrets or private resume contents.

Keep documentation aligned with implementation, update the [backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md), and record release evidence in [Releases](../07-Deployment-Release/Release-History/README.md). Revisit performance/accessibility targets when real usage or defects justify them. Production support contacts, retention periods and recovery objectives need explicit owner decisions and should not be invented in documentation.

## Known limitations and follow-up

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

| Existing backlog ID | Unresolved outcome |
| --- | --- |
| QA-001, UX-001 | Broader responsive/keyboard evidence, section-specific validation disclosure. |
| PDF-001 | Representative short/long resume page layout and readable link evidence. |
| OPS-001, OPS-002 | Coordinated backup/restore rehearsal, privacy/log/access/monitoring decisions. |
| SEC-013, SEC-014 | Inactive-owner public exposure policy and external URL scheme consistency. |
| PERF-001 | Agreed realistic load/latency budgets and measurements. |

These are proposed work items; no fake deadlines, performance targets, malware-scanning assurance, production recovery guarantee or compliance certification. The authoritative backlog determines future scope.

**Sources:** [Backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md) · [Threat register](../03-System-Analysis/01-%28FS%29-Feasibility-Study.md#technical-risk-assessment) · [Evidence boundaries](../05-Implementation/02-%28BE%29-Backend-Features.md#implementation-status-and-evidence).

[Return to deliverables index](../DELIVERABLES.md).

**Current interpretation of the historical limitations table:** QA-001, PDF-001 and OPS-001 have representative isolated verification recorded after the earlier baseline; UX-001, OPS-002, SEC-013/014 and PERF-001 remain proposed. Production-specific coverage and recovery objectives are separate. See the [authoritative backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md) and [dated evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md). No earlier evidence has been erased.

[Back to maintenance overview](README.md).

## Proposed improvement guardrails

For each candidate improvement, identify requirement/backlog ID, affected actor and measurable success criterion before analysis. SEC-013 remains an explicit policy decision on inactive-owner versus active-public resume behavior, not an implemented policy change. SEC-014 is URL scheme inventory and owner-approved policy with affected validation/output tests. PERF-001 requires representative synthetic workload and measured baseline; OPS-002 requires actual environment and privacy/retention decision. If accepted, trace the new decision to source, diagram, regression and release evidence rather than marking it complete during documentation.

The owner-reported live Hetzner service is not an independently measured analytics source. Obtain approved operator access and target-specific evidence before adapting operations; never infer use counts, user satisfaction or compliance from the illustrative prototype or isolated checks. Keep the original traceable records and models where they are.
