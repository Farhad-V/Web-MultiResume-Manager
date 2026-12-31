# (FE) Frontend Features

**Scope:** server-rendered frontend behavior and browser-local interactions. Real persistence and authorization belong to the backend; the static prototype is an intentionally simplified fictional sample.

## Screens and pages

Authenticated owner dashboard/library, create/edit forms with structured detail sections, profile and account controls; separate administrator user/resume management; public resume view/password challenge and permitted PDF actions. [UX sitemap](../04-System-Design/03-%28UX%29-User-Experience-Design.md#user-journeys-and-navigation) and [UI screen layouts](../04-System-Design/04-%28UI%29-User-Interface-Design.md#screen-layouts) document actual navigation and presentation.

## Forms and input validation

The Blade editor includes Basic Information, Display Settings and seven related detail collections. Repeatable field rows preserve mounted values when disclosures close; labels are associated for initial and dynamically added controls. Browser invalid-event handling opens hidden ancestor sections; Laravel validation returns errors and previous text inputs. Files cannot be recreated from browser old input. Frontend hints do not replace server-side [validation](02-%28BE%29-Backend-Features.md#data-validation).

## Connecting to backend routes

Forms and links use named Laravel HTTP routes, CSRF-protected requests and server-rendered responses rather than calling a separate public API. The AJAX/HTTP tooling dependency exists, but no invented independent REST service integration is claimed. View/download/file links must still pass authorization on the server. See [route contracts](../04-System-Design/02-%28LLD%29-Low-Level-Design.md#route-and-request-contracts).

## State management

[appearance.js](../../../application/resources/js/appearance.js) initializes Light/Dark/System, reacts to OS appearance and stores browser-local preference using `multiresume-manager.appearance`. Resume theme remains a separately persisted server field. [workspace.js](../../../application/resources/js/workspace.js) handles clipboard success/fallback, reset filters, dynamic field labels, dirty form warnings and invalid disclosure reveal. Alpine supports local UI interactions. Server database state remains authoritative; no assumed SPA state store, autosave, sync or network-failure recovery.

## Loading and error states

Native form submission/navigation and server validation responses are the current pattern, with field errors, old text, visibility/error hints, clipboard success/fallback and empty library filter states. Unsaved-change warnings are not autosave; submission does not prove the server persisted data, and network failure needs verification. No universal asynchronous loading spinner or optimistic-save system is asserted.

## Reports and tables

Dashboard/library and administrator views expose role-scoped counts, resume status and aggregate viewing activity; public visitor receives formatted resume and permitted PDF, not private analytics. PDF uses a distinct print template; uploaded content is delivered without regeneration. See [PDF rendering](../04-System-Design/02-%28LLD%29-Low-Level-Design.md#pdf-rendering-and-delivery), [prototype screenshots](../../prototype/README.md) and [UI report/form layout](../04-System-Design/04-%28UI%29-User-Interface-Design.md#report-and-form-layouts).

## Component tests and code reviews

Existing frontend evidence is mainly representative browser tests and isolated static prototype smoke checks, with Laravel Feature tests for backend contracts; no standalone comprehensive component/unit test suite is claimed. For UI changes verify create/edit parity, repeatable labels, keyboard and focus, both themes, responsive widths and visible errors. For public/PDF presentation changes check HTML and actual generated PDF output separately.

Review source diffs, actual visual states and accessibility observations, avoid unrelated lockfile or generated-file churn, and review required CI before merge. [Testing](../06-Testing/README.md) holds test plan, browser/PDF/security/recovery procedures and evidence. [Delivery workflow](01-%28BFD%29-Backend-Foundation-and-Data.md#version-control-and-branching).

## Testing handoff

The implementation map and frontend/backend behavior guide reproducible testing. Representative browser and Orca results plus PDF/recovery runs are recorded in the [dated evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md). The [interactive prototype](https://farhad-v.github.io/Web-MultiResume-Manager/) is a fictional sample; browser smoke tests of it do not prove authenticated persistence or secure PDF delivery.
