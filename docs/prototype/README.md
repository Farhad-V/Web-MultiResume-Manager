# MultiResume Manager interactive concept

This source-derived local prototype illustrates the implemented resume lifecycle without accessing real accounts. It uses exact light/dark palette tokens extracted from `application/resources/css/app.css`. Other layout details follow the existing Blade views and are simplified.

From a checkout, open `docs/prototype/index.html` in a modern browser. No npm build, web server, account, or credentials are required. GitHub renders the README screenshots; it does not execute this HTML as a hosted demo.

- Dashboard and resume library: filter sample records and examine visibility and sharing.
- Editor: basic title, job, status, download and display settings; additional section navigation with illustrative content.
- Visitor: inactive and password-gated sample states (fictional password `demo`), simulated PDF controls. This is not genuine authentication or PDF generation.
- Light/dark/system appearance and responsive layout.

The application implements ownership, authorization and PDF generation separately. The prototype is in-memory only, with fictional records; reload restores initial data. Screenshots are from the prototype, not the live system.

## Verification

Run the browser smoke checks and regenerate the lightweight WebP screenshots:

```sh
python -m pip install playwright pillow
python -m playwright install chromium
python docs/prototype/verify.py
```

Set `CHROMIUM_EXECUTABLE` if using a preinstalled compatible Chromium binary. The suite asserts representative UI flows, observes errors and external requests, and checks narrow widths (320 and 390 CSS pixels). It does not validate production behavior or live security. See the [project README](../../README.md) for authoritative application evidence.
