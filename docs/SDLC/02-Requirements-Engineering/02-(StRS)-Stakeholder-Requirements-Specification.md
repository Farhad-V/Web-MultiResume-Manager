# (StRS) Stakeholder Requirements Specification

**Purpose:** describe what each stakeholder needs, using the product's actual actors and workflows. This is a documented baseline; no invented interviews, approvals or sign-offs.

| ID | Stakeholder | Need | Validation criterion |
| --- | --- | --- | --- |
| ST-001 | Resume owner | Maintain distinct resumes with structured career information, attachments and optional named evidence links. | Create and edit separate owned resumes and retain the intended data/files. |
| ST-002 | Resume owner | Choose which resume is active, whether public access needs a password, and which PDF mode is permitted. | Active state, access grant and download options govern sharing independently. |
| ST-003 | Employer / public visitor | Read a clear resume and obtain permitted PDFs without an account. | Authorized public access renders readable content and enables only permitted downloads. |
| ST-004 | Administrator | Manage accounts, roles, status and platform resumes safely. | Unauthorized roles are rejected; retain at least one active administrator. |
| ST-005 | Maintainer | Reproduce changes, verify regressions, recover data and understand outstanding risks. | Checks and recovery evidence identify exact sources, environments and limitations. |
| ST-006 | All users | Navigate usable, responsive, accessible interfaces with clear validation feedback. | Representative desktop/mobile, keyboard and screen-reader journeys are checked; broader conformance requires further evidence. |

## Scenarios and priorities

The core journeys are owner sign-in and resume creation/editing, controlled sharing and public access/download, administrator account management, and maintenance/recovery. Privacy, authorization and data integrity are critical; feature and usability changes are prioritized by the product owner.

Full user stories, use cases and diagrams belong in **System Analysis**: [user stories and use cases](../03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md#user-stories-and-use-case-scenarios) · [roles and use-case diagram](../03-System-Analysis/03-%28PDM%29-Process-and-Data-Models.md#use-case-model).

[Business requirements](01-%28BRS%29-Business-Requirements-Specification.md) · [System requirements](03-%28SyRS%29-System-Requirements-Specification.md) · [Traceability](05-%28RTM%29-Requirements-Traceability-Matrix.md).
