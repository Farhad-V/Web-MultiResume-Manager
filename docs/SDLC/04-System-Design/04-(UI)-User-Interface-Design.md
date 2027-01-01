# (UI) User Interface Design

**Purpose:** document visual presentation, screen layout, controls, interaction states and style guide from actual Blade/CSS and the source-derived sample. This is not a new redesign or a claim that the static prototype is the full Laravel app.

## Screen layouts

| View | Presentation |
| --- | --- |
| Authentication | Focused form, labelled inputs, visible validation, reset/login workflow. |
| Owner dashboard / library | Navigation, status cards/list records and clear add/edit/share actions. |
| Resume editor | Basic Information and Display Settings, seven detail disclosures, repeatable inputs, section navigation, save action and errors. |
| Public resume | Portrait/information header, section navigation, stacked experiences/projects, wrapping repository/demo links and permitted PDF controls. |
| Administration | Distinct management workspace with account/resume lists and permitted actions. |

[Resume library sample](../../prototype/resume-library.webp) · [Resume editor sample](../../prototype/resume-editor.webp) · [Public resume sample](../../prototype/public-resume.webp). The clickable repository preview is the primary display of these same three screenshots; these links avoid repeating them.

The administration user-management and account-profile views show distinct role and self-service visual boundaries. These fictional screenshots are separate examples from the root repository hero.

![Administration user management sample](../../prototype/admin-users.webp)

![Account profile sample](../../prototype/profile.webp)

These screenshots show fictional source-derived prototype records. See [actual prototype boundary](../../prototype/README.md) and [UX information architecture](03-%28UX%29-User-Experience-Design.md).

## Colors and typography / style guide

Actual application theme tokens come from [app.css](../../../application/resources/css/app.css); the sample [tokens.css](../../prototype/tokens.css) mirrors these source values.

| Semantic token | Light | Dark |
| --- | --- | --- |
| Canvas | #f5f7fb | #0b1220 |
| Surface | #ffffff | #131e30 |
| Soft surface | #f0f3f8 | #1b283d |
| Ink | #172235 | #edf2fa |
| Muted text | #526176 | #b0bfd2 |
| Line | #dce3ed | #34455e |
| Focus | #2563eb | #93c5fd |
| Success foreground | #047857 | #88e0bd |
| Error foreground | #be123c | #fda4af |
| Warning foreground | #92400e | #fcd98a |

Typography: Segoe UI with system sans-serif fallbacks; body line-height 1.6, headings 1.25, controls use readable sizes and weight. Tailwind tokens resolve theme-dependent colors; primary button blue #2563eb with darker hover #1d4ed8. Light/Dark/System is browser-local appearance (`multiresume-manager.appearance`), independent of a resume's template selection (professional_blue, dark_modern, minimal_light).

![Source-derived design system](../../prototype/design-system.svg)

## Buttons, icons and components

Use consistent primary/secondary buttons, status indicators, labelled form controls, disclosure summaries and actions with explicit text/accessible names. Actual CSS specifies minimum 44px for standard form controls and buttons; reusable `.rf-button` classes define spacing, radius, hover and disabled states. Icons must not be the only indication of meaning. Native disclosures maintain input values; errors reveal the relevant section rather than hiding invalid fields.

## Interactive states and accessibility

Focus-visible outline is 3px with 3px offset in theme focus color; maintain observable keyboard focus, readable labels, explicit status text, disabled states, validation summary and inline errors. Do not rely on color alone. Reduced-motion handling and stable theme contrast checks are part of representative browser testing; targeted field-boundary contrast and Orca speech checks were exercised. Existing evidence is scoped, not full WCAG compliance or certification.

## Responsive layouts

Library/editor/public layout adapts to narrow widths, allows project/demo links to wrap, keeps theme controls reachable and uses scroll/reflow rather than clipped content. Representative isolated browser checks used 1280 desktop and 390/320 CSS px samples, plus keyboard and native screen-reader evidence as documented in [candidate evidence](../07-Deployment-Release/Release-History/maintenance-candidate-2026-12-31.md).

![Mobile and dark-mode sample](../../prototype/mobile-dark.webp)

## Component-level review checklist

Inspect rendered form labels and the control they name, visible focus/disabled state, validation summary and inline message, focus when section navigation opens a target, and whether state text is independent of color. Review both Light and Dark plus System preference with an explicitly chosen browser color scheme. A resume template choice affects the content presentation, while browser appearance changes the workspace shell; neither is an account-level cross-device preference.

For responsive review, preserve controls and links at 320/390 CSS pixels as well as a wider reference. Inspect wide content such as certificate URLs or long project names for wrapping/reflow; a visible screenshot is insufficient to establish keyboard, screen-reader or data persistence. The synthetic user and profile images in the public prototype are illustrative fixtures and never authorization credentials or live user data. The source-defined tokens and actual app screenshots from isolated acceptance are separate evidence types.

## Report and form layouts

The public HTML view and A4 portrait generated PDF share resume content but use different template/rendering engines. The PDF layout should preserve hierarchy, A4 bounds, meaningful date/link rendering, readable sections and verified images across representative short/dense fixtures. Uploaded PDFs are returned as original bytes if permitted. See [PDF rendering and delivery](02-%28LLD%29-Low-Level-Design.md#pdf-rendering-and-delivery), [PDF quality checks](../06-Testing/04-%28UX%29-User-Experience.md#synthetic-pdf-quality-evidence) and [public-resume CSS](../../../application/resources/css/public-resume.css).

Maintain source tokens and presentation together, verify both themes and representative responsive output, and do not infer production rendering from fictional screenshots.
