# (UX) User Experience

Verify usability, accessibility, browser compatibility, responsive layouts, visual UI, localization and printable PDF quality using representative synthetic fixtures. English is primary and German secondary; other scripts are out of scope. Human usability studies, broader browser/device/AT combinations and actual deployment installation/upgrade acceptance remain separate; see [deployment runbooks](../07-Deployment-Release/README.md).

## User experience scope

| Roadmap activity | Current evidence / decision |
| --- | --- |
| Usability and accessibility | Representative task completion, keyboard, contrast and recorded Orca checks; no independent user study or broad WCAG certification. |
| Browser and screen size | Locked Chromium desktop/mobile viewport and zoom samples; cross-browser and physical-device tests remain separate. |
| Visual UI | Browser appearance checks and actual PDF raster inspections below. |
| Localization | English primary and German secondary; Latin/German PDF samples verified; no universal localization claim. |
| Installation and upgrade | Isolated test setup and CI builds are evidenced; deployment/upgrade acceptance is not. See [deployment and upgrades](../07-Deployment-Release/03-%28PR%29-Production-Release.md#deployment-upgrades-and-recovery). |
| Feedback and retest | Actual observed failures and scoped fixes/retests below; no invented user feedback. |

## Manual acceptance checklist

Use synthetic data; record exact commit, browser/version, viewport, appearance, DB and result. This checklist describes a procedure, not itself a passed test.

| Check | Expected behavior |
| --- | --- |
| Empty create form | Collapsed sections; required title error reveals/focuses field |
| Repeatable sections | Add/remove rows; values/labels retained on validation failure |
| Edit saved resume | Existing content/files survive unchanged submission |
| Section navigation | Target opens; keyboard can expand/collapse; values remain |
| Unsaved changes | Relevant field edits warn on leaving; successful submit clears warning |
| Appearance | Light/Dark/System persists; focus/text/input contrast readable |
| Narrow viewport | Navigation, long brand, cards and actions remain usable without clipping |
| Public access | Password-free/protected/inactive states match contracts |
| Downloads | generated/uploaded/both enforced even through direct URL |
| Evidence/demo | Correct custom labels, safe navigation and wrapping |
| Month dates | Equal/ongoing/future-education cases; invalid ranges fail |
| PDF short/long fixtures | Readable font, no lost sections, links work, page breaks acceptable |
| Account deactivation | Existing authenticated session blocked; separately record public resume behavior |

For accessibility inspect labels, headings, keyboard reachability, visible focus, error announcement, zoom and contrast. Agree any target standard/level separately; representative observations cannot certify comprehensive conformance. See [execution procedures](02-%28SA%29-System-and-Acceptance.md).

## Browser acceptance and accessibility procedure

This procedure addresses the runnable portion of issues #97 and #99. It does **not** certify a production deployment, WCAG conformance, or an end-to-end screen-reader experience. The repository documents local Laravel topology; there is no authorized deployed URL or designated deployed test account for this run.

The [isolated workflow](../../../.github/workflows/browser-acceptance.yml) installs PHP/Node dependencies, builds actual application assets and creates a fresh runner-only SQLite database. It seeds synthetic owner, administrator and inactive accounts (`example.test`) and generates a synthetic PDF. The separate locked [browser harness](../../../browser-qa) refuses non-disposable targets and external browser requests. Never point it at a real installation. Cleanup explicitly deletes the created resume, and the isolated runner discards all fixture accounts, database, session and upload storage after completion.

### Coverage and limits

- Guest redirect, login/password visibility, user/admin role boundaries, inactive login, desktop/mobile navigation.
- Real owner create, personal information, dynamic section data, upload, update, persistence, search/reset, delete and logout.
- Public access, controlled browser PDF downloads, protected visitor unlock, password rotation/revocation, direct protected file requests and deletion.
- Keyboard Tab order, visible-focus style observations, native validation reveal/focus, real server validation alert, accessibility tree and axe observations in light/dark/system appearance. Axe findings/incomplete checks are preserved, not reclassified as conformance.
- Narrow 390/320 CSS px reflow, touch section navigation, CDP pinch zoom observations. A 320 CSS px viewport is a reflow proxy; actual desktop browser chrome zoom, device hardware and browser matrix remain separate.
- A Chromium accessibility tree is **not** speech output from an actual assistive technology. A human or desktop AT session must still perform NVDA/Firefox or VoiceOver/Safari smoke: traverse sign-in labels/password toggle, dashboard landmarks/navigation, collapsed editor sections and invalid field/error announcement, public resume headings/navigation/download links and protected-password errors; record spoken name, role, state, reading/focus order, and any unannounced updates. Record browser/AT versions and evidence without claiming certification.

The workflow log reports exact checkout revision, browser and dependency versions, named journey steps, structured observations and findings. Review retained artifact with accessibility reports, focus/reflow evidence and synthetic screenshots. The issue's production-environment and live AT criteria remain unresolved until the owner authorizes a real target and suitable assistive-technology test environment. Follow-up findings should be tracked with reproduction, severity and evidence.



The subsequent focused Orca workflow resolved two missing speech observations for the specifically exercised interactions. Human NVDA/VoiceOver, additional devices and production validation remain separate. See [dated browser/AT results](04-%28UX%29-User-Experience.md#browser-and-accessibility-evidence).


## PDF quality procedure

### Scope and reproducibility

This verification exercises the actual password-gated public generated and uploaded PDF endpoints, disposable SQLite fixtures and private-storage fake. The renderer is the repository's locked DOMPDF 3.1.6 + CPDF (barryvdh/laravel-dompdf 3.1.2), A4 portrait. No real resumes, remote images, credentials, production account, deployed application or certificate contents are used. Synthetic PDFs, rasterized pages and exact checked-out Git SHA are retained in the **Synthetic PDF quality** Actions workflow artifact for 30 days. This is reproducible local/CI evidence, not release or production certification.

From `application/`, after installing the locked Composer dependencies and preparing a local test-only `.env`/APP_KEY:

```bash
PDF_QA_ARTIFACTS="$PWD/storage/pdf-quality" php artisan test --filter=PdfQualityTest
python -m pip install PyMuPDF==1.26.6
python tests/pdf-quality/verify.py "$PWD/storage/pdf-quality"
```

The tests create five safe samples: one short, optional-field-free resume; three equivalent dense resumes with `professional_blue`, `dark_modern`, `minimal_light` public theme selection; and an exploratory multilingual sample. The dense fixture includes 24 linked skills, eight jobs (one over 6,000 characters), education, a synthetic private raster portrait and certificate, dates, repository/demo links, and a 208-character unbroken token. Public HTML assertions independently check the theme, full address, dates, credential metadata and project links. PDF output is a common white-page print design across web theme selections; comparing page raster hashes ensures all three inputs use the same PDF layout, not that web theme colors are reproduced.



English is primary, German secondary. Other complex-script exploratory findings remain historical/scope-qualified. See [PDF results](04-%28UX%29-User-Experience.md#synthetic-pdf-quality-evidence).


## Browser and accessibility evidence

The following dated observations and remediation records are preserved from the actual QA investigation. They are historical/source-specific; the later focused #135 result resolves the specifically observed interactions but does not certify broad AT coverage.

### First observed run and scoped remediation

[31 December 2026 initial isolated browser run](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52981160912) tested PR merge revision `1e3de4f7a4f709c62cec767728e5a804cd94c62f`; the real browser journey passed in 16.7 seconds. It measured no horizontal overflow on the four sampled pages at 320/390 CSS px and 2x pinch scale; the role, CRUD, authorization, file delivery and revocation checks passed. It identified dashboard CTA white-on-green at 3.24:1 (all appearance modes, serious), password footer at 1.13:1 (light/system-light, serious), absent explicit alert semantics for visible login/protected-password errors, and absent visible outline/shadow on sampled auth fields and desktop account menu. Reproduction: open each cited route, switch appearance, Tab to controls or submit bad credentials/password.

The narrow follow-up darkens only the observed green CTA, applies theme-aware muted footer text, associates actual error alerts with inputs, and restores a 3px outline on tested auth/menu controls. The harness asserts these regressions directly; fresh candidate evidence is required before claiming they are resolved. Axe incomplete contrast checks and raw small control dimensions require manual visual/spacing review, and desktop AT remains untested. No issue is treated as a WCAG certification.

### Additional genuine AT / control boundary review (2026-12-31)

[Temporary Orca smoke 52985662119](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52985662119) used source `c3d6cbd2065cc7931b0cc3a2b07e565894b1e383`, Ubuntu 24.04, actual Orca 46.1, AT-SPI 2.52, X11/Xvfb headed Chromium 141 and Speech Dispatcher 0.12. [Synthetic speech/debug and audio artifact](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52985662119/artifacts/18338705998) contains 37.08 seconds of independently captured non-silent speech, actual generated speech records and observations. It heard email entry/required, password text, Show password toggle/not pressed → pressed/Hide password, invalid credentials, Dashboard link, Basic Information link (delayed into the next observation), editor expanded state and Resume Title required/focus. The first run failed its full checkpoint assertion: My Resumes next-link speech was not captured; public password/link speech was not captured because the X11 activation helper chose the same titled owner window. The underlying action and DOM evidence are not substitutes for public screen-reader speech. A corrected single-window focused smoke is required before claiming that portion.

Actual native Chromium Ctrl-plus reached 200% and 400% browser zoom (DPR 2 and 4, document width 628/314 CSS px respectively with no page-level horizontal overflow on the login screen). This is separate from the prior pinch/reflow proxy. Sampled 320px touch geometry showed undersize raw Remember (16px), Forgot password (20px) and public Back to top (19px) but approximate 24px spacing circles were clear; spacing/labels/device behavior is an observation, not blanket compliance. Actual rendered input border-to-adjacent ratios were 1.20/1.92 on login and as low as 1.16/1.52 in the editor (light/dark); text and focus contrast were strong, but the field fill did not independently distinguish the boundary. The scoped fix introduces a stronger field-only boundary color, retains existing focus/validation styles and verifies the actual unfocused CSS border against its opaque surrounding surface at >=3:1 in both themes and system appearance. Fresh exact candidate browser checks are required.

#### Corrected genuine Orca smoke and verified field boundary fix

[Corrected run 52986447604](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986447604) used one foreground headed Chromium X11 window (verified actual public document titles) and cleared auth before the visitor journey. Temporary harness head `9be30e03fdc4a879b3afc7ec57b6fcec4a6001f2` had exact parent #134 `a1c641ab5fb05a6519f9bb9eec485ef06dce9ca9`, tree `fd9195f42271629e57f6f7a53bb4d23e4b7e310d`, identical to the subsequently merged main `47b5c928af7bb18b74ee5852c5aa81b03969eb53`. [Retained actual synthetic speech/audio and debug](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986447604/artifacts/18338337681): Ubuntu 24.04, Orca 46.1, AT-SPI 2.52, Speech Dispatcher 0.12, Chromium 141, 62.56s nonzero captured waveform (RMS ~3723). Speech logs, not the Chromium accessibility tree, independently confirm labels, roles and announcements.

| Observed actual reader checkpoints | Result |
| --- | --- |
| Login email entry/required, password text, Show password toggle/not pressed → pressed/Hide password, incorrect credentials | 5 required matches |
| Editor Basic Information link and invalid collapsed-field reveal/Resume Title required entry | 2 required matches |
| Public Resume Password password text, Incorrect password, Download resume PDF link and Skills link | 4 required matches |
| Dashboard physical Tab to My Resumes (DOM focus reached) | Speech not captured in either bounded observation; investigate focus/speech coordination. Dashboard link itself was spoken. |
| Physical Return on editor Basic Information link in browse mode | Corrected run announced Skip to content/main instead of expanding. Initial real attempt spoke expanded/title, permanent browser keyboard test passes; intermittent observation, not confirmed application root cause. |

**11/13 required speech checkpoints matched; corrected workflow failed its full checklist.** These are two concrete unresolved observations, not proof of entire-page failure. Independent reproduction/fix where confirmed is [follow-up #135](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/135); no further speculative retries. Other manual/AT/browser/device combinations remain unverified. No full accessibility certification.

[#134](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/134) addresses independently measured weak unfocused input boundaries with a scoped field-only color, preserving focus/labels and decorative lines. Permanent [exact main browser 52986998117](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986998117), [artifact](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986998117/artifacts/18339546384), source `47b5c928af7bb18b74ee5852c5aa81b03969eb53`, passed the whole real journey and actual unfocused border ratio >=3:1 in light/dark/system appearance: login 3.67/4.76, editor minimum 3.54/3.76. Fill contrast 1.0–1.13 establishes that the boundary matters. Existing focus indicators, labels, error semantics and 20 settled axe checks still pass (incomplete contrast rules remain explicitly manual). Real native Chromium Ctrl-plus zoom at 200% and 400% produced login client/scroll widths 628/628 and 314/314. Sampled 320px login/public geometry found approximate spacing circles clear for undersize Remember, Forgot password and Back to top; this is sampled geometry, not a universal touch-target or physical-device claim.


### Focused screen-reader follow-up: #135

[Exact baseline diagnostic 52990062073](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52990062073) used unchanged source `daa343c1facc95c68efcfcbf8765be2f125a1c3c` and temporary harness head `8a1e96306e408f628e1b09a963adc31877696bcf`. Physical Tab/Return successfully navigated to My Resumes and expanded Basic Information, then physical Tab reached Resume Title. Its online observation failed because Orca's debug file is buffered: the initial Tab at 15:25:22.779574 produced actual `My Resumes link.` at 15:25:22.810708, present in the completed speech transcript but not the live-read interval. Scripted DOM focus in the earlier smoke also did not establish synchronization with Orca's browse caret. Neither observation established an application defect.

The retained [focused Orca workflow](../../../.github/workflows/orca-navigation.yml) and [harness](../../../browser-qa/orca-navigation.cjs) now traverse from a fresh foreground document using physical X11 Tab and Return (no scripted focus on target controls), capture Orca and Speech Dispatcher independently, then match the complete debug transcript by UTC event windows rather than file offsets. The runner must produce a >5-second decoded nonzero actual synthesized waveform. It is an isolated Ubuntu 24.04, SQLite and synthetic-account workflow: run manually when needed or when the harness/workflow changes. Never point it at production.

[Focused run 52990490195](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52990490195) tested PR #137 head `cc6956299bebdeb63c3e70188521b2645e0a03c2` and actual merge checkout `5f8d09d` over `daa343c1`; [actual speech/debug, observation JSON, audio artifact 18340477635](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52990490195/artifacts/18340477635). Ubuntu 24.04, Orca 46.1, AT-SPI 2.52, Speech Dispatcher 0.12 and headed locked Chromium 141. All five required observations passed:

| Physical interaction | Actual observation |
| --- | --- |
| Tab to My Resumes | Orca and dispatcher `My Resumes link.` (15:28:16.244454 UTC); foreground document focused, exact DOM link. |
| Return | Actual route `/user/resumes` opened. |
| Tab to Basic Information on new editor document | Orca Browse mode observed at 15:28:29.809970; `Basic Information link.` at 15:28:31.854609, actual DOM focus and matching dispatcher record. |
| Return | Closed details opened, hash became `#resume-section-basic`; expanded state and Focus mode spoken after activation. |
| Physical Tab into title | Actual #title focus and `Resume Title * entry Example: Data Analyst Resume required.` at 15:28:36.168385; dispatcher record matched. |

Actual independently captured speech was 36.42 seconds, RMS 5252.77. Both previous observations now have successful physical-key and real-speech evidence on the unchanged application; this is a harness correction, not an application code fix or proof that every reader/browser combination works. No authorization, access controls, upload/PDF code, contrast or focus behavior was modified. Earlier 11/13 run remains accurately recorded above, and independent human NVDA/VoiceOver/physical-device/production checks remain outside this scoped result. No WCAG conformance claim.



## Synthetic PDF quality evidence

### Observed baseline vs corrected results

Baseline source `e250b048ac1d63e7a59d1fd68773ad981f4b4413` was rendered with the unchanged PDF template in isolated cloud PHP 8.4.29 and the actual locked renderer. It produced 1 short and 5 dense pages per theme, but the unbroken token exceeded the A4 right edge (~602 pt vs 595 pt page), only 26 URI annotations were present (plain-text contact and credential URLs), city/postal/country and portrait were missing. A valid accented title containing a slash also failed with HTTP 500 because the attachment header rejected path separators.

The bounded PDF changes enable wrapping, keep ordinary cards together while allowing exceptionally long descriptions to flow, make contact and credential URLs clickable, include the same complete location as public HTML, embed only the authorized resume's local bounded raster portrait and normalize both generated and uploaded filenames. The print design stays fixed. Certificate metadata and credential links are included; private certificate attachment contents are deliberately not embedded in the PDF. An invalid, missing, remote or non-portrait path is skipped. Uploaded PDFs are returned byte-for-byte, not re-rendered. Access grants, disabled download mode, password rotation and inactive resume checks remain unchanged.

Local corrected renders were visually inspected page by page (including the multilingual exploratory page) using PDF rasterization, not browser screenshots. The three dense theme inputs had identical five-page raster hashes. All expected Latin (including German **ä/ü/ß**, accented French text) and Cyrillic phrases, date ranges, eight end markers, and the complete unbroken token were extracted; 33 expected URI annotations and exactly one actually drawn portrait appeared per dense PDF; text stayed within the page margins (max x about 560.4 pt). No blank pages, clipped/overlapping text or orphan section titles were observed in the tested matrix; the long entry continues over a page break. A short resume fits one page without empty contact labels. The verifier regenerates per-page PNGs and checks A4 bounds, text, URI targets, actual images and identical print theme rasters; manual review remains necessary for visual defects not captured by these assertions.

### Known limitations and follow-up

- **Confirmed unsupported complex scripts:** in `multilingual.pdf` / `multilingual-01.png`, Persian glyphs become disconnected/reordered and Chinese glyphs display as missing-glyph boxes, even though extraction can return the source characters. Do not claim Persian/RTL or CJK support. Focused follow-up: evaluate a renderer with correct bidirectional shaping and appropriately licensed/embedded fonts, then add multilingual visual and extraction regressions. This requires a deliberate renderer/font decision rather than a speculative template change.
- Visual evidence covers the fixture set, not unlimited input combinations, every Unicode script, every portrait encoding/aspect ratio, viewer-specific `tel:` handling, accessibility/tagged PDF, printer calibration or real-world external link availability. URLs use reserved `example.test`; annotations are checked, not contacted. JPEG/WEBP are permitted bounded raster inputs but this visual matrix uses PNG.
- Protected data is tested only with fake private storage and synthetic sessions. No production authorization or operational deployment claim is made.


**Scope decision:** #133 was closed as not planned after owner clarification: English is primary and German secondary; Persian/RTL and CJK are outside current scope. Historical unsupported-script observations are retained without implying a current renderer-change commitment.

## Exact main browser/PDF follow-up

For the reviewed main commit `6982d23a8c8cf66e1b6043d4e1fd2b6834e4e103`, [browser acceptance](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424990) completed successfully; observed axe samples report zero violations for executed rules but incomplete color-contrast observations in several cases. The separate harness assertions reported visible validation feedback, touch navigation, owner CRUD and grant/session revocation. A Chromium accessibility tree observation found zero unnamed controls for the sampled public-password screen. These do not replace manual/AT review or grant complete WCAG conformance.

The exact [PDF workflow](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/53041424995) completed all three PDF tests (175 assertions) and PyMuPDF inspection. The safe synthetic PDF artifacts were retained for that run. Preserve the earlier Orca and field-boundary evidence as separately dated checkpoints; do not relabel them as measured on the new docs revision. Neither this run nor the fictional demo establishes live-user accessibility or hosted PDF performance.
