# Isolated browser acceptance and accessibility observations

This procedure addresses the runnable portion of issues #97 and #99. It does **not** certify a production deployment, WCAG conformance, or an end-to-end screen-reader experience. The repository documents local Laravel topology; there is no authorized deployed URL or designated deployed test account for this run.

The [isolated workflow](../../../.github/workflows/browser-acceptance.yml) installs PHP/Node dependencies, builds actual application assets and creates a fresh runner-only SQLite database. It seeds synthetic owner, administrator and inactive accounts (`example.test`) and generates a synthetic PDF. The separate locked [browser harness](../../../browser-qa/) refuses non-disposable targets and external browser requests. Never point it at a real installation. Cleanup explicitly deletes the created resume, and the isolated runner discards all fixture accounts, database, session and upload storage after completion.

## Coverage and limits

- Guest redirect, login/password visibility, user/admin role boundaries, inactive login, desktop/mobile navigation.
- Real owner create, personal information, dynamic section data, upload, update, persistence, search/reset, delete and logout.
- Public access, controlled browser PDF downloads, protected visitor unlock, password rotation/revocation, direct protected file requests and deletion.
- Keyboard Tab order, visible-focus style observations, native validation reveal/focus, real server validation alert, accessibility tree and axe observations in light/dark/system appearance. Axe findings/incomplete checks are preserved, not reclassified as conformance.
- Narrow 390/320 CSS px reflow, touch section navigation, CDP pinch zoom observations. A 320 CSS px viewport is a reflow proxy; actual desktop browser chrome zoom, device hardware and browser matrix remain separate.
- A Chromium accessibility tree is **not** speech output from an actual assistive technology. A human or desktop AT session must still perform NVDA/Firefox or VoiceOver/Safari smoke: traverse sign-in labels/password toggle, dashboard landmarks/navigation, collapsed editor sections and invalid field/error announcement, public resume headings/navigation/download links and protected-password errors; record spoken name, role, state, reading/focus order, and any unannounced updates. Record browser/AT versions and evidence without claiming certification.

The workflow log reports exact checkout revision, browser and dependency versions, named journey steps, structured observations and findings. Review retained artifact with accessibility reports, focus/reflow evidence and synthetic screenshots. The issue's production-environment and live AT criteria remain unresolved until the owner authorizes a real target and suitable assistive-technology test environment. Follow-up findings should be tracked with reproduction, severity and evidence.

## First observed run and scoped remediation

[31 December 2026 initial isolated browser run](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52981160912) tested PR merge revision `1e3de4f7a4f709c62cec767728e5a804cd94c62f`; the real browser journey passed in 16.7 seconds. It measured no horizontal overflow on the four sampled pages at 320/390 CSS px and 2x pinch scale; the role, CRUD, authorization, file delivery and revocation checks passed. It identified dashboard CTA white-on-green at 3.24:1 (all appearance modes, serious), password footer at 1.13:1 (light/system-light, serious), absent explicit alert semantics for visible login/protected-password errors, and absent visible outline/shadow on sampled auth fields and desktop account menu. Reproduction: open each cited route, switch appearance, Tab to controls or submit bad credentials/password.

The narrow follow-up darkens only the observed green CTA, applies theme-aware muted footer text, associates actual error alerts with inputs, and restores a 3px outline on tested auth/menu controls. The harness asserts these regressions directly; fresh candidate evidence is required before claiming they are resolved. Axe incomplete contrast checks and raw small control dimensions require manual visual/spacing review, and desktop AT remains untested. No issue is treated as a WCAG certification.
