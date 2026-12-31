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
