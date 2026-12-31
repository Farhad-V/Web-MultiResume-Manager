# 06 — Testing

Testing is an independent SDLC documentation phase. The four topic-oriented documents apply the Software Testing Life Cycle (STLC) as a shared iterative method, not a second folder or duplicate report. Tests are planned early and run throughout implementation; formal acceptance/release gates remain separate.

| Document | Responsibility |
| --- | --- |
| [01 (PI) — Planning and Integration](01-%28PI%29-Planning-and-Integration.md) | Requirement analysis, plan, cases, environment, data, unit/feature, integration, request/database checks |
| [02 (SA) — System and Acceptance](02-%28SA%29-System-and-Acceptance.md) | Smoke, business rules, end-to-end, automation, defect tracking, retest, regression, acceptance and closure |
| [03 (PS) — Performance and Security](03-%28PS%29-Performance-and-Security.md) | Targets and gaps, load/stress/scalability, access, audits, penetration scope and recovery |
| [04 (UX) — User Experience](04-%28UX%29-User-Experience.md) | Usability, AT, responsive/browser/visual, localization, PDF and feedback/upgrade boundaries |

## Shared lifecycle and evidence

For each test area: derive requirements/risks; plan scope and acceptance; design cases and expected results; prepare isolated environments and synthetic data; execute and record; triage, retest and close with known limitations. Shared strategy, case inventory and setup are maintained once in Planning and Integration; overall closure, verification-record template and release boundary are in System and Acceptance. Each topic retains its specific methods and actual evidence. Never mistake an unexecuted or blocked test for a pass.

[Verification layers](Diagrams/verification-layers.svg) · [SDLC map](../README.md) · [Implementation](../05-Implementation/README.md).
