# PlantUML diagram guide

Start with project context, then system architecture, domain model and public access. Use the workflow diagrams for editing, upgrades and incident investigation. Arrows show direction or relationships; labels explain the operation; cardinalities show how many related records can exist.

SVG previews are committed so GitHub readers can read the models without installing a renderer. The PlantUML source models are re-rendered with PlantUML **1.2026.10** and a coherent high-contrast dark palette. Existing semantic relationships and historic illustration files are retained. The diagrams are embedded immediately below the corresponding explanations in their primary numbered deliverables; other documents link to those views instead of repeating screenshots. Earlier presentation SVGs without a paired source are labeled as illustrations; the editable PlantUML model is authoritative for the modeled design.

| View | Editable source | Rendered preview |
| --- | --- | --- |
| [Project Context Diagram](SDLC/03-System-Analysis/02-%28CSA%29-Current-System-Analysis.md#current-context-and-external-boundaries) | [Source](SDLC/03-System-Analysis/Diagrams/project-context-diagram.puml) | [Diagram](SDLC/03-System-Analysis/Diagrams/project-context-diagram.svg) |
| [Scope Boundary Diagram](SDLC/01-Project-Planning/02-%28SS-WBS%29-Scope-Statement-and-Work-Breakdown-Structure.md#scope-boundary) | [Source](SDLC/01-Project-Planning/Diagrams/scope-boundary-diagram.puml) | [Diagram](SDLC/01-Project-Planning/Diagrams/scope-boundary-diagram.svg) |
| [Data Flow Diagram](SDLC/03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md#data-flow-and-trust-boundaries) | [Source](SDLC/03-System-Analysis/Diagrams/data-flow-diagram.puml) | [Diagram](SDLC/03-System-Analysis/Diagrams/data-flow-diagram.svg) |
| [Domain Model](SDLC/03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md#domain-model-and-erd) | [Source](SDLC/03-System-Analysis/Diagrams/domain-model.puml) | [Diagram](SDLC/03-System-Analysis/Diagrams/domain-model.svg) |
| [Resume State Diagram](SDLC/03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md#activity-and-state-models) | [Source](SDLC/03-System-Analysis/Diagrams/resume-state-diagram.puml) | [Diagram](SDLC/03-System-Analysis/Diagrams/resume-state-diagram.svg) |
| [Component Diagram](SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md#components-and-responsibilities) | [Source](SDLC/04-System-Design/Diagrams/component-diagram.puml) | [Diagram](SDLC/04-System-Design/Diagrams/component-diagram.svg) |
| [Data Model And Erd](SDLC/03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md#domain-model-and-erd) | [Source](SDLC/03-System-Analysis/Diagrams/data-model-and-erd.puml) | [Diagram](SDLC/03-System-Analysis/Diagrams/data-model-and-erd.svg) |
| [Public Access Sequence Diagram](SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#public-access-and-download-sequences) | [Source](SDLC/04-System-Design/Diagrams/public-access-sequence-diagram.puml) | [Diagram](SDLC/04-System-Design/Diagrams/public-access-sequence-diagram.svg) |
| [Resume Update Sequence Diagram](SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#file-storage-and-update-consistency) | [Source](SDLC/04-System-Design/Diagrams/resume-update-sequence-diagram.puml) | [Diagram](SDLC/04-System-Design/Diagrams/resume-update-sequence-diagram.svg) |
| [System Architecture Diagram](SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md#system-and-software-architecture) | [Source](SDLC/04-System-Design/Diagrams/system-architecture-diagram.puml) | [Diagram](SDLC/04-System-Design/Diagrams/system-architecture-diagram.svg) |
| [Deployment Architecture](SDLC/07-Deployment-Release/01-%28PP%29-Production-Preparation.md#deployment-boundaries) | [Source](SDLC/07-Deployment-Release/diagrams/deployment-architecture.puml) | [Diagram](SDLC/07-Deployment-Release/diagrams/deployment-architecture.svg) |
| [Roles and use cases](SDLC/03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md#use-case-model) | [Source](SDLC/03-System-Analysis/Diagrams/roles-and-use-cases.puml) | [Diagram](SDLC/03-System-Analysis/Diagrams/roles-and-use-cases.svg) |
| [Resume editing activity](SDLC/03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md#activity-and-state-models) | [Source](SDLC/03-System-Analysis/Diagrams/resume-editing-activity.puml) | [Diagram](SDLC/03-System-Analysis/Diagrams/resume-editing-activity.svg) |
| [Repository layout](SDLC/05-Implementation/01-%28BFD%29-Backend-Foundation-and-Data.md#repository-boundaries) | [Source](SDLC/04-System-Design/Diagrams/repository-layout.puml) | [Diagram](SDLC/04-System-Design/Diagrams/repository-layout.svg) |
| [Public download decision](SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#public-access-and-download-sequences) | [Source](SDLC/04-System-Design/Diagrams/download-decision.puml) | [Diagram](SDLC/04-System-Design/Diagrams/download-decision.svg) |
| [Change delivery](SDLC/05-Implementation/01-%28BFD%29-Backend-Foundation-and-Data.md#version-control-and-branching) | [Source](SDLC/05-Implementation/Diagrams/change-delivery.puml) | [Diagram](SDLC/05-Implementation/Diagrams/change-delivery.svg) |
| [Verification layers](SDLC/06-Testing/01-%28PI%29-Planning-and-Integration.md#verification-layers) | [Source](SDLC/06-Testing/Diagrams/verification-layers.puml) | [Diagram](SDLC/06-Testing/Diagrams/verification-layers.svg) |
| [Upgrade procedure](SDLC/07-Deployment-Release/03-%28PR%29-Production-Release.md#upgrade-procedure) | [Source](SDLC/07-Deployment-Release/diagrams/upgrade-activity.puml) | [Diagram](SDLC/07-Deployment-Release/diagrams/upgrade-activity.svg) |
| [Incident triage](SDLC/08-Maintenance-Evolution/03-%28SI%29-Support-and-Incidents.md#incident-triage) | [Source](SDLC/08-Maintenance-Evolution/diagrams/incident-triage.puml) | [Diagram](SDLC/08-Maintenance-Evolution/diagrams/incident-triage.svg) |
| [Documentation traceability](SDLC/02-Requirements-Engineering/05-%28RTM%29-Requirements-Traceability-Matrix.md#traceability-model) | [Source](SDLC/02-Requirements-Engineering/Diagrams/documentation-traceability.puml) | [Diagram](SDLC/02-Requirements-Engineering/Diagrams/documentation-traceability.svg) |
| [Protected management-route authorization](SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#authentication-and-access-control) | [Source](SDLC/04-System-Design/Diagrams/authorization-decision-flow.puml) | [Diagram](SDLC/04-System-Design/Diagrams/authorization-decision-flow.svg) |
| [Private-file access sequence](SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#public-access-and-download-sequences) | [Source](SDLC/04-System-Design/Diagrams/private-file-access-sequence.puml) | [Diagram](SDLC/04-System-Design/Diagrams/private-file-access-sequence.svg) |
| [Resume password change and grant invalidation](SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#public-access-and-download-sequences) | [Source](SDLC/04-System-Design/Diagrams/password-change-sequence.puml) | [Diagram](SDLC/04-System-Design/Diagrams/password-change-sequence.svg) |
| [Resume deletion and file cleanup](SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#file-storage-and-update-consistency) | [Source](SDLC/04-System-Design/Diagrams/resume-deletion-sequence.puml) | [Diagram](SDLC/04-System-Design/Diagrams/resume-deletion-sequence.svg) |
| [Coordinated backup and recovery](SDLC/07-Deployment-Release/03-%28PR%29-Production-Release.md#coordinated-backup-and-recovery) | [Source](SDLC/07-Deployment-Release/diagrams/backup-recovery-activity.puml) | [Diagram](SDLC/07-Deployment-Release/diagrams/backup-recovery-activity.svg) |
| [Editor sections, validation and unsaved changes](SDLC/04-System-Design/03-%28UX%29-User-Experience-Design.md#editor-interaction) | [Source](SDLC/04-System-Design/Diagrams/editor-interaction-flow.puml) | [Diagram](SDLC/04-System-Design/Diagrams/editor-interaction-flow.svg) |
| [Roadmap outcomes](SDLC/01-Project-Planning/03-%28SBP%29-Schedule-and-Budget-Plan.md#milestones-and-timeline) | [Source](SDLC/01-Project-Planning/Diagrams/roadmap-outcomes.puml) | [Diagram](SDLC/01-Project-Planning/Diagrams/roadmap-outcomes.svg) |
| [Page navigation sitemap](SDLC/04-System-Design/03-%28UX%29-User-Experience-Design.md#user-journeys-and-navigation) | [Source](SDLC/04-System-Design/Diagrams/site-map.puml) | [Diagram](SDLC/04-System-Design/Diagrams/site-map.svg) |
| [Implementation status and evidence](SDLC/05-Implementation/02-%28BE%29-Backend-Features.md#implementation-status-and-evidence) | [Source](SDLC/05-Implementation/Diagrams/implementation-evidence-map.puml) | [Diagram](SDLC/05-Implementation/Diagrams/implementation-evidence-map.svg) |
| [PDF rendering pipeline](SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#pdf-rendering-and-delivery) | [Source](SDLC/04-System-Design/Diagrams/pdf-rendering-pipeline.puml) | [Diagram](SDLC/04-System-Design/Diagrams/pdf-rendering-pipeline.svg) |

| [Physical product ERD](SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#physical-product-erd) | [Source](SDLC/04-System-Design/Diagrams/physical-product-erd-dark.puml) | [Diagram](SDLC/04-System-Design/Diagrams/physical-product-erd-dark.svg) |
| [Stakeholder acceptance path](SDLC/02-Requirements-Engineering/02-%28StRS%29-Stakeholder-Requirements-Specification.md#stakeholder-task-handoffs) | [Source](SDLC/02-Requirements-Engineering/Diagrams/product-acceptance-path-dark.puml) | [Diagram](SDLC/02-Requirements-Engineering/Diagrams/product-acceptance-path-dark.svg) |
| [Proposed release decision gates](SDLC/07-Deployment-Release/02-%28RP%29-Release-Planning.md#release-readiness-gate) | [Source](SDLC/07-Deployment-Release/diagrams/release-gates-dark.puml) | [Diagram](SDLC/07-Deployment-Release/diagrams/release-gates-dark.svg) |
| [Proposed monitoring/response signals](SDLC/08-Maintenance-Evolution/01-%28MR%29-Monitoring-and-Reliability.md#proposed-monitoring-signal-and-escalation-design) | [Source](SDLC/08-Maintenance-Evolution/diagrams/monitoring-response-dark.puml) | [Diagram](SDLC/08-Maintenance-Evolution/diagrams/monitoring-response-dark.svg) |
| [Formal component UML](SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md#components-and-responsibilities) | [Source](SDLC/04-System-Design/Diagrams/component-uml-dark.puml) | [Diagram](SDLC/04-System-Design/Diagrams/component-uml-dark.svg) |
| [Formal local deployment UML](SDLC/04-System-Design/01-%28HLD%29-High-Level-Design.md#integrations-and-deployment) | [Source](SDLC/04-System-Design/Diagrams/deployment-uml-dark.puml) | [Diagram](SDLC/04-System-Design/Diagrams/deployment-uml-dark.svg) |
| [Formal controlled PDF sequence](SDLC/04-System-Design/02-%28LLD%29-Low-Level-Design.md#public-access-and-download-sequences) | [Source](SDLC/04-System-Design/Diagrams/sequence-uml-dark.puml) | [Diagram](SDLC/04-System-Design/Diagrams/sequence-uml-dark.svg) |

## Regenerate locally

Use Java and the official [PlantUML renderer](https://plantuml.com/download). From the repository root, with your downloaded JAR path:

```powershell
$plantUmlJar = 'C:\tools\plantuml.jar'
$diagrams = Get-ChildItem docs -Recurse -Filter '*.puml'
foreach ($diagram in $diagrams) {
    java -jar $plantUmlJar -checkonly $diagram.FullName
    if ($LASTEXITCODE -ne 0) { throw 'PlantUML syntax check failed.' }
    java -jar $plantUmlJar -tsvg $diagram.FullName
    if ($LASTEXITCODE -ne 0) { throw 'PlantUML rendering failed.' }
}
```

Sources use the built-in Smetana layout where applicable and contain no remote includes. See the official [layout documentation](https://plantuml.com/layout-engines) and [command-line reference](https://plantuml.com/command-line). Update source and rendered SVG together, inspect the visual result and check relative links before committing.
