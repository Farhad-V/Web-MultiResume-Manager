# (UIF) UI Foundation

**Scope:** actual frontend setup and foundation of the single Laravel/Blade application. This is not a separately deployed React/SPA project or a new visual redesign.

## Front-end project setup

`application/package.json` declares Alpine.js, Tailwind CSS, Vite and Laravel Vite plugin. With locked `npm ci`, run `npm run dev` for local assets or `npm run build` for compiled production assets. Blade and Laravel provide routes and server-rendered views; `resources/js/app.js` imports bootstrap, appearance and workspace modules, then starts Alpine.

[Package manifest](../../../application/package.json) · [JS entry](../../../application/resources/js/app.js) · [CSS](../../../application/resources/css/app.css) · [Local setup](../07-Deployment-Release/01-%28PP%29-Production-Preparation.md#local-development).

## Folder and component structure

| Area | Responsibility |
| --- | --- |
| [resources/views/layouts](../../../application/resources/views/layouts) | app/guest shell, role-aware navigation, theme initialization/switch |
| [resources/views/components](../../../application/resources/views/components) | Reusable form labels, text inputs, errors, primary/secondary/danger buttons, links, modal/dropdown |
| [resources/views/user/resumes](../../../application/resources/views/user/resumes) | Library, create/edit and repeatable sections |
| [resources/views/admin](../../../application/resources/views/admin) | Distinct administration workspace |
| [resources/views/public](../../../application/resources/views/public) | Public resume/password/PDF presentation |
| [resources/js](../../../application/resources/js) | Alpine bootstrap and source-specific appearance/workspace behavior |
| [resources/css](../../../application/resources/css) | Application and public resume styles |

## Design tokens, base layout and reusable components

App CSS defines source theme colors, Segoe UI/system fallback, semantic surface/ink/line/focus/status tokens and reusable control styles. [UI design](../04-System-Design/04-%28UI%29-User-Interface-Design.md) documents the palette, typography, screen layout and style guide. Authenticated and guest layouts use conditional role-aware navigation, shared theme initialization and responsive controls. Native markup and Blade components provide consistent form and navigation behavior; reusable components do not authorize a server operation.

## Routing and navigation

Named Laravel routes render pages and redirect by role. Public registration disabled; owner/admin actions require configured middleware and ownership where appropriate. Public resume visitors enter through unique links. Appearance.js builds editor navigation from actual headings and opens the destination disclosure. [Navigation sitemap](../04-System-Design/03-%28UX%29-User-Experience-Design.md#user-journeys-and-navigation) and [route contracts](../04-System-Design/02-%28LLD%29-Low-Level-Design.md#route-and-request-contracts) describe the paths and access boundaries.

## Responsive behavior

Layout adapts dashboard/library/editor/public content and controls to available width; adjacent action links may wrap. The source-derived static demo provides mobile and dark-mode examples; actual isolated browser checks exercised desktop 1280 and representative 390/320 CSS px samples. Do not generalize to every device or claim production behavior without evidence.

## Frontend dependency and layout contract

The Laravel Vite asset pipeline compiles the browser CSS and JavaScript; Blade templates are rendered server-side and Alpine manages localized interactions rather than a separate client router or state server. The URL and verified account/session remain the source of authority. Validate changed component props, semantic labels, focus and response to old input using the actual Blade entry point; changing Tailwind tokens does not by itself prove DOMPDF output.

| Surface | Dependency | Evidence required after change |
| --- | --- | --- |
| [app.js](../../../application/resources/js/app.js) | Vite entry and Alpine initialization | Locked asset build; actual page initialization and keyboard interaction |
| [app.css](../../../application/resources/css/app.css) | CSS token/appearance/layout rules | Light/Dark/System, narrow viewport and focused-field boundary review |
| [resources/views](../../../application/resources/views) | Laravel web routes and validated Blade data | Route response, escaped output, role-specific actions and form error states |
| [public PDF view](../../../application/resources/views/public/resume-pdf.blade.php) | DOMPDF independent rendering | Representative generated document extraction, bounds and links |

No separate React application, API client deployment or cross-device appearance synchronization is implemented. Keep prototype examples illustrative and aligned with actual source behavior rather than replacing source tests.

## Accessibility basics

Native details/summary, associated labels, keyboard-reachable controls and visible focus, meaningful errors, theme contrast and reduced motion. Workspace JavaScript reveals hidden invalid fields and associates labels with dynamically added fields. Actual sampled contrast, keyboard and Orca screen-reader cases were verified; comprehensive compliance and broad production/manual AT coverage remain distinct. See [UX](../04-System-Design/03-%28UX%29-User-Experience-Design.md) and [Browser acceptance](../06-Testing/04-%28UX%29-User-Experience.md#browser-and-accessibility-evidence).

[Frontend features](04-%28FE%29-Frontend-Features.md).
