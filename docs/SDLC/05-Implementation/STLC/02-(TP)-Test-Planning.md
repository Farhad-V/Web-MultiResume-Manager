# (TP) Test Planning

**STLC stage 2 — test plan and strategy.** Define scope, test levels, environments, responsibilities, schedule dependencies, entry/exit criteria and defect handling for the agreed change.

**Entry:** [requirement and risk analysis](01-%28TRA%29-Test-Requirements-Analysis.md) and observable acceptance.  
**Exit:** known scope, selected test approach, fixture/environment needs, acceptance gates, and explicit handling of exclusions. Owner approval is recorded where required; no invented staffing, durations or past sign-off.

## Risk-based test strategy

Use feature tests for request validation, role/ownership, public grants, download mode, nested persistence and file cleanup with isolated database/storage. Pure helper behavior may use unit coverage when meaningful; most current application tests are Laravel Feature tests. Browser checks establish navigation, invalid-field focus, dynamic labels, keyboard/reflow and UI states. PDF rendering verifies output layout/link/image behavior. Recovery exercises establish a specific environment's data/file restoration. Test each layer at its own boundary.

| Level | Planned coverage | Acceptance |
| --- | --- | --- |
| Unit/feature | Request/data rules, auth, persistence, scoped files, password grants and dates | Named cases exercise declared positive/negative behavior |
| Integration/CI | Composer/npm lock, audit, asset build, Laravel suite | Exact reviewed commit, successful required steps |
| Browser | Synthetic user/admin/visitor journeys, desktop/mobile, keyboard, validation, focus, appearance | Representative automation results recorded |
| PDF | Synthetic short/dense renders, links, images, A4 bounds, authorized download | Renderer evidence and visual limitations recorded |
| Security | Ownership, roles, private file boundaries, throttle, password change, invalid inputs | Targeted negative tests; no security certification assumed |
| Recovery | Coordinated isolated SQLite database/private uploads/application key | Restore and validate fixture integrity and access; production separate |
| Assistive technology / manual | Focused actual Orca and browser checks, human/other AT as needed | Record scope and observation; no universal conformance claim |

## Roles, dependencies and entry/exit gates

Project owner Farhad confirms scope and accepts release decisions. Developer/reviewer selects and maintains meaningful tests and evidence; actual production operator/roles must be agreed. Setup follows [environment setup](04-%28TES%29-Test-Environment-Setup.md); design cases in [test-case development](03-%28TCD%29-Test-Case-Development.md); run exact-source checks in [execution](05-%28TE%29-Test-Execution.md). Planning is revisited per change, with no numerical schedule or resource commitment invented.

Execution entry requires isolated environment, known source, ready fixture, identified risks and expected checks. Closure needs fresh results, retest of confirmed defects, justified gaps or blocked checks, and exact commit/environment evidence. A failed, pending or skipped check is not success. Production acceptance and release are separate.

## Defect management

Classify source regression, invalid assertion, stale generated assets, dependency problem, CI/environment issue or unresolved requirement. Record reproduction, expected/actual, impact, source/fixture, evidence and owner action. Retest the cause and affected regression; do not quarantine a test to disguise a real defect. Track outcomes in GitHub Issues/Project board rather than a second issue database.

## Verification layers

![Verification layers](Diagrams/verification-layers.svg)

[Editable PlantUML](Diagrams/verification-layers.puml). Layer-specific proof is not interchangeable. [Test requirements](01-%28TRA%29-Test-Requirements-Analysis.md) · [Test cases](03-%28TCD%29-Test-Case-Development.md).
