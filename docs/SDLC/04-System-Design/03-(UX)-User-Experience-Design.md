# (UX) User Experience Design

**Purpose:** design user journeys, information architecture, usability and accessible interaction independently of the visual style in [UI](04-%28UI%29-User-Interface-Design.md). Existing implementation and source-derived prototypes are evidence. No formal interview, survey, recruited persona study or unrecorded human usability test is claimed.

## User research and role-based personas

| Role-based persona (illustrative, not research respondent) | Goal / friction |
| --- | --- |
| Resume owner | Maintain several tailored versions, avoid repetitive edits, find appropriate visibility/download controls and recover from input errors. |
| Employer/visitor | Find relevant qualifications quickly and access only a permitted readable version or PDF without needing an account. |
| Administrator | Manage account status/roles and resumes without losing administrator access or exposing private records. |
| Maintainer | Understand errors, reproducibility and operational boundaries. |

These derive from [stakeholder needs](../02-Requirements-Engineering/02-%28StRS%29-Stakeholder-Requirements-Specification.md) and actual workflows. Further research should use consented, representative user tasks and documented findings.

## User journeys and navigation

Owner: sign in → dashboard → resume library → create/edit → choose settings → save/share → view aggregate activity. Visitor: shared link → password when required → readable resume → permitted PDF. Administrator: sign in → admin dashboard → account or platform-resume management. Account profile is shared by authenticated roles; public registration is disabled. Authentication supports reset/verification flows; logout, delete, file serving and submissions are actions, not separate top-level pages.

![Page navigation sitemap](Diagrams/site-map.svg)

[Editable sitemap](Diagrams/site-map.puml). Solid arrows are navigation/redirects, dotted arrows indirect entry; this is not a complete list of every return path. See [route contracts](02-%28LLD%29-Low-Level-Design.md#route-and-request-contracts).

## Information architecture and wireframes

Primary interface groups: authenticated navigation, dashboard, resume library, structured editor, account settings, separate admin workspace, public viewer/password/PDF. Below is a simple source-derived **conceptual wireframe**, not an original dated Figma artifact:

```text
Owner workspace
+------------------------------------------------+
| Brand | Dashboard | My Resumes | Account | Theme |
+------------------------------------------------+
| Resume library [Create resume] [Search/filter]  |
| Name | Status | Share | Edit | Download actions  |
+------------------------------------------------+

Editor
+------------------------------------------------+
| Editor title / return | Save                    |
| Basic Information | Display Settings           |
| Skills | Languages | Interests | Education     |
| Experience | Projects | Certificates           |
| Expand section: labelled fields, row actions    |
+------------------------------------------------+

Public visitor
+------------------------------------------------+
| Portrait / Name / Position / contact info      |
| Section navigation | permitted PDF action      |
| Summary | Skills | Experience | Projects ...   |
+------------------------------------------------+
```

Actual rendered sample views are in the [interactive prototype](../../prototype/README.md) and [UI design](04-%28UI%29-User-Interface-Design.md#screen-layouts). Desktop groups reflow for mobile.

## Prototypes

[Interactive browser prototype](https://farhad-v.github.io/Web-MultiResume-Manager/) · [local HTML](../../prototype/index.html). The source-derived sample uses fictional records, browser-memory state and simulated password/PDF actions; it is not the full Laravel application or live security test.

## Editor interaction

Native disclosures preserve mounted form fields and keyboard semantics, appearance.js navigates section labels and opens destinations, workspace.js associates repeatable labels, tracks dirty edits and opens ancestor disclosures for invalid controls. Collection server errors expose relevant sections; broad Basic Information error mapping is a documented follow-up. Disclosure state does not mark the form dirty; unsaved-change prompts are browser-managed, not autosave or crash recovery. Dirty state resets on submit, which is not proof a network-failed write succeeded.

![Editor interaction flow](Diagrams/editor-interaction-flow.svg)

[Editable flow](Diagrams/editor-interaction-flow.puml) · [editor source](../../../application/resources/views/user/resumes/edit.blade.php) · [workspace JavaScript](../../../application/resources/js/workspace.js).

## Accessibility and usability testing

Use visible associated labels, reachable controls by keyboard, meaningful focus order, error announcement, clear disclosure states, responsive reflow and contrast. Native semantics alone do not prove complete accessibility compliance. Recorded isolated tests covered actual representative Chromium journeys, desktop/mobile sizes, sampled contrast and Orca screen-reader interactions. See [browser acceptance](../06-Testing/04-%28UX%29-User-Experience.md#browser-and-accessibility-evidence) and [candidate evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md). Human usability research, comprehensive AT coverage and production checks remain separate.

## Interaction acceptance and error recovery

| Journey / state | Observable expected behavior | Boundary |
| --- | --- | --- |
| New owner | Dashboard/library establish intended account and list only owned resumes | Actual account created by administrator; no public registration. |
| Editor dirty / invalid submission | Native disclosure values retained; error summary and relevant section exposed; beforeunload confirmation may be browser-dependent | Files need explicit reselection when rejected; do not infer availability from retained old text. |
| Public locked / wrong password | Password form provides visible alert; stale or missing grant cannot disclose resume; correct grant reveals active permitted content | Deactivated resume and disabled PDF remain separate controls. |
| Device/theme change | Layout reflows, focus remains identifiable, reduced motion honored where relevant | Isolated browser/AT observations are representative, not complete accessibility evaluation. |

Use the [actual browser test harness](../../../browser-qa) and [testing evidence](../06-Testing/04-%28UX%29-User-Experience.md) for what has been exercised. The source-derived prototype is useful for a public walkthrough, not proof of authentication, storage or deployed rendering.

## Feedback and iteration

Observed defects (focus/error feedback, field contrast and screen-reader test instrumentation) were recorded and verified through scoped QA changes. Use reproducible journey evidence, stakeholder feedback and requirement IDs before revising behavior. Record unresolved cases and owner decisions in the [product backlog](../02-Requirements-Engineering/06-%28PB%29-Product-Backlog.md); avoid duplicated feature requests and claims of unverified testing.
