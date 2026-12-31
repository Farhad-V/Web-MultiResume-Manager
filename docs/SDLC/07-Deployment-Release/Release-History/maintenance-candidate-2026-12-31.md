# Maintenance candidate after v1.3.0 — release decision pending

**Latest exact-source recommendation:** see the [subsequent accessibility addendum](#subsequent-accessibility-addendum-31-december-2026) below. The original source candidate and evidence are retained as a historical verified checkpoint, not silently rewritten.

**Assessment date:** 2026-12-31 (UTC)
**Originally selected executable source candidate:** `ad635fe9ed4ceca8dfbb7ebd0d29f0970b7971a2` (tree `4e1d5584f69ca58d2840803a53b649a97f98981f`).
**Status:** Reviewed isolated candidate; **not a release, tag, publication decision, deployment approval, or production certification**.
**Recommendation:** v1.3.1, subject to owner approval and the limitations below. No assigned publication date.

## Verified baseline and included change inventory

The latest published [v1.3.0](https://github.com/Farhad-V/Web-MultiResume-Manager/releases/tag/v1.3.0) is neither draft nor prerelease; GitHub records publication 2026-10-06 09:22:35 UTC. Its annotated tag object `16e605025d7a8786dfb518408a4f7cf6ed110e21` peels to commit `cf9f26b2f4d4f395da409fceb2315430c1dd7309`. The release's target field says main, but the peeled tag commit is the immutable comparison baseline. No v1.3.1 tag existed when checked.

[Exact comparison from v1.3.0 to the selected source](https://github.com/Farhad-V/Web-MultiResume-Manager/compare/v1.3.0...ad635fe9ed4ceca8dfbb7ebd0d29f0970b7971a2): 46 commits ahead, 0 behind, 85 changed paths. The selected source includes all of the following; this record is not a second or historical release note.

| Range/PR | Delivered changes and scope |
| --- | --- |
| [#59](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/59), [#60](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/60), [#62](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/62) | Initial maintenance bumps to concurrently, Vite and Sail; cumulative versions below include later updates. |
| [#61](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/61), [#121](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/121) | Intermediate prospective proprietary notice, subsequently superseded by project-owned MIT licensing; third-party rights retained, prior distributions retain applicable terms. |
| Direct `9608c08`, `6063b19`, `6522b19`, `85f9039`; [#115](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/115), [#117](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/117), [#118](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/118), [#119](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/119), [#120](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/120), [#122](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/122), [#124](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/124) | Delivery register and identity links; source-derived fictional prototype/design system, concise recruiter README, technology rationale and badges, SDLC deliverables and formal architecture/UML. Prototype is illustrative, never a live deployment assertion. |
| Direct `d16fab1`, `4101fe4`; [#116](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/116), [#125](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/125), [#126](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/126), [#127](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/127) | Composer validation and audit remediation; follow-redirects and other PHP/npm security upgrades; three reviewed frontend patch proposals; Laravel tooling and Collision + required transitive updates. Exact cumulative lock inventory below. |
| [#123](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/123) | Resume validation separated into focused rules/controller logic; preserved ownership/validation contracts and added regression tests. |
| [#128](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/128), [#131](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/131) | Actual synthetic browser journeys; focused contrast, keyboard focus and error announcement fixes. Theme audit now waits boundedly for genuine finite transitions and verifies stable computed colors, preserving contrast assertions and recording reduced-motion behavior. |
| [#129](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/129) | Non-deploying isolated SQLite/file backup restore verification, original key continuity, role/access/PDF and post-restore edit checks, cleanup. |
| [#130](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/130) | Generated PDF fixes for long token wrapping, contact/credential URI annotations, full location, local portrait, bounded safe filenames incl. accented/slash-containing title; separate verified short/dense/multilingual fixtures. No public-access policy change or private certificate file embedding. |

The full comparison, not this summary, is the authoritative path-by-path diff. No migration paths, deployment secrets, or live infrastructure changes were introduced in the selected comparison. Do not treat an unmerged, closed, or deleted branch as delivered absent its integrated changes.

## Dependency and compatibility review

The application remains a Laravel 12 / PHP 8.2+ Blade monolith with SQLite default and optional configured MySQL; production asset build is Node.js **22.12+** (Vite/Laravel Vite plugin require ^20.19 or >=22.12, concurrently requires >=22, so intersection is >=22.12 on the Node 22 track used here). PHP root constraints and Composer platform override 8.2.12 remain; actual tested PHP is 8.2.37. The app's direct dependency majors remain unchanged. DOMPDF and its wrapper are still locked at DOMPDF 3.1.6 and barryvdh/laravel-dompdf 3.1.2; no changed font assets. Production installs should check the actual PHP extensions and platform rather than relying on the simulated Composer platform. Node native/WASM transitives and the magic-string major change are explicit in the lock delta, not a claim that all platforms were tested.

**Exact application lockfile versions changed**, comparing the published tag commit to the selected candidate (`35` Composer package names and `82` npm lock paths, including platform variant copies/deduplication). Metadata-only lock changes are not presented as version changes. Root manifests reflect changed npm ranges; Composer dependency constraints unchanged. Browser/recovery/PDF test harness packages are separate, not application runtime dependencies: browser harness Playwright 1.56.1, axe-core 4.10.3; PDF evidence runner PyMuPDF 1.26.6; recovery runner Python/Poppler.

### Composer

| Package | v1.3.0 lock | Candidate lock |
| --- | --- | --- |
| `egulias/email-validator` | 4.0.4 | 4.0.6 |
| `filp/whoops` | 2.18.4 | 2.19.3 |
| `guzzlehttp/guzzle` | 7.15.5 | 7.19.1 |
| `guzzlehttp/promises` | 2.5.3 | 2.6.5 |
| `guzzlehttp/psr7` | 2.13.1 | 2.13.8 |
| `laravel/breeze` | v2.4.2 | v2.4.3 |
| `laravel/framework` | v12.69.3 | v12.77.0 |
| `laravel/pail` | v1.2.7 | v1.3.0 |
| `laravel/pint` | v1.30.4 | v1.30.7 |
| `laravel/prompts` | v0.3.24 | v0.3.26 |
| `laravel/sail` | v1.68.0 | v1.72.0 |
| `laravel/tinker` | v3.0.2 | v3.2.0 |
| `league/commonmark` | 2.10.3 | 2.12.0 |
| `league/uri` | 7.8.1 | 7.9.0 |
| `league/uri-interfaces` | 7.8.1 | 7.9.0 |
| `masterminds/html5` | 2.10.1 | 2.13.1 |
| `nesbot/carbon` | 3.14.2 | 3.17.0 |
| `nette/utils` | v4.1.5 | v4.1.7 |
| `nunomaduro/collision` | v8.9.5 | v8.9.6 |
| `nunomaduro/termwind` | v2.4.0 | v2.4.1 |
| `symfony/clock` | v7.4.8 | v7.4.21 |
| `symfony/console` | v7.4.20 | v7.4.23 |
| `symfony/error-handler` | v7.4.20 | v7.4.27 |
| `symfony/http-foundation` | v7.4.20 | v7.4.27 |
| `symfony/http-kernel` | v7.4.20 | v7.4.27 |
| `symfony/mailer` | v7.4.19 | v7.4.27 |
| `symfony/mime` | v7.4.19 | v7.4.27 |
| `symfony/polyfill-time` | — | v1.42.0 |
| `symfony/process` | v7.4.19 | v7.4.21 |
| `symfony/routing` | v7.4.20 | v7.4.27 |
| `symfony/string` | v7.4.19 | v7.4.21 |
| `symfony/uid` | v7.4.20 | v7.4.21 |
| `symfony/var-dumper` | v7.4.18 | v7.4.21 |
| `symfony/yaml` | v7.4.20 | v7.4.23 |
| `vlucas/phpdotenv` | v5.7.0 | v5.8.1 |

### npm (individual records or exact version-equivalent native family groups)

| Package / group | v1.3.0 lock | Candidate lock |
| --- | --- | --- |
| Rolldown native bindings (all existing platform-specific packages) (15 lock records) | 1.2.12 | 1.2.19 |
| Tailwind Oxide native packages (all platform-specific packages and WASM) (12 lock records) | 4.3.3 | 4.3.4 |
| Lightning CSS native platform packages (11 lock records) | 1.32.0 | 1.33.0 |
| Deduplicated Vite-local Lightning CSS and native copies (12 lock records) | 1.33.0 | removed; use root copy |
| `@emnapi/core` | — | 2.0.0-beta.2 |
| `@emnapi/runtime` | — | 2.0.0-beta.2 |
| `@emnapi/wasi-threads` | — | 2.2.0 |
| `@jridgewell/sourcemap-codec` | 1.5.5 | 1.6.0 |
| `@napi-rs/wasm-runtime` | — | 1.2.6 |
| `@oxc-project/types` | 0.152.0 | 0.156.0 |
| `@rolldown/binding-wasm32-wasi` | — | 1.2.19 |
| `@rolldown/pluginutils` | 1.0.1 | 1.1.2 |
| `@tailwindcss/node` | 4.3.3 | 4.3.4 |
| `@tailwindcss/oxide` | 4.3.3 | 4.3.4 |
| `@tailwindcss/oxide-wasm32-wasi/node_modules/@emnapi/core` | 1.11.1 | 1.11.3 |
| `@tailwindcss/oxide-wasm32-wasi/node_modules/@emnapi/runtime` | 1.11.1 | 1.11.3 |
| `@tailwindcss/oxide-wasm32-wasi/node_modules/@emnapi/wasi-threads` | 1.2.2 | 1.2.3 |
| `@tailwindcss/oxide-wasm32-wasi/node_modules/@napi-rs/wasm-runtime` | 1.1.4 | 1.2.2 |
| `@tailwindcss/oxide-wasm32-wasi/node_modules/@tybys/wasm-util` | 0.10.2 | 0.10.3 |
| `@tailwindcss/vite` | 4.3.3 | 4.3.4 |
| `@tybys/wasm-util` | — | 0.10.5 |
| `alpinejs` | 3.17.4 | 3.17.5 |
| `axios` | 1.20.0 | 1.22.0 |
| `concurrently` | 10.0.5 | 10.0.6 |
| `enhanced-resolve` | 5.24.3 | 5.26.1 |
| `follow-redirects` | 1.16.0 | 1.16.2 |
| `laravel-vite-plugin` | 3.2.0 | 3.2.1 |
| `lightningcss` | 1.32.0 | 1.33.0 |
| `magic-string` | 0.30.21 | 1.4.5 |
| `postcss` | 8.5.29 | 8.5.35 |
| `proxy-from-env` | 2.1.0 | removed |
| `rolldown` | 1.2.12 | 1.2.19 |
| `shell-quote` | 1.9.0 | 1.12.0 |
| `source-map-js` | 1.2.2 | 1.3.0 |
| `tailwindcss` | 4.3.3 | 4.3.4 |
| `vite` | 8.3.2 | 8.3.7 |

## Fresh exact-candidate validation (isolated CI)

| Gate | Exact main-push evidence | Observed result |
| --- | --- | --- |
| Standard Laravel / dependency / build | [52983988895](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52983988895) | PHP 8.2.37, Node 22.24.0/npm 10.9.9; locked Composer/npm installs, no Composer security advisories, zero npm vulnerabilities, Vite 8.3.7 production build (66 modules), **148 tests / 954 assertions**. |
| Real browser journeys / sampled accessibility | [52983988952](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52983988952) · [synthetic evidence artifact](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52983988952/artifacts/18338445422) | Ubuntu 24.04, Chromium 141.0.7390.37, Playwright 1.56.1, axe 4.10.3. One complete real scenario passed in 20.0 seconds; 20 settled axe observations had zero reported rule violations; color-contrast incomplete checks preserved. |
| Isolated recovery | [52983988994](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52983988994) | PHP 8.2.37/SQLite, Poppler 26.01.0; 135,168-byte backup, 19 tables and 4 upload hashes/original key verified, restored app behavior and edit pass, cleanup. Backup age 0.570s; restore through validation 2.916s. |
| Synthetic PDF quality | [52983988882](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52983988882) · [synthetic PDF/PNG/metrics artifact](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52983988882/artifacts/18337398893) | PHP 8.2.37, DOMPDF 3.1.6 + CPDF, PyMuPDF 1.26.6: **3 targeted tests / 175 assertions** (included in the full suite, not additive); 5 PDFs, page counts 1/5/5/5/1, 33 expected URI annotations and one local portrait per dense fixture, exact 17 raster hashes reproduced. |

- Browser evidence includes real owner/admin/inactive login and role boundary, public and protected sharing, password rotation/revocation, CRUD with personal and skills data, both authorized generated/uploaded PDF endpoints, direct private file authorization, deletion/logout and cleanup. Actual 1280 desktop and 390/320 CSS px samples had no page-level horizontal overflow on the four sampled journeys, touch navigation and 2x pinch scale; collapsed invalid field revealed/focused and actual server error alert verified. Reduced-motion media matched and all five sampled controls measured 0s transition/animation. Normal theme transitions were measured through settlement rather than suppressed. See [browser procedure](../../06-Testing/04-%28UX%29-User-Experience.md#browser-and-accessibility-evidence); retained artifact expires after 7 days.
- Recovery proved original key continuity, coherent database/file snapshot and source-only later edit excluded; restored auth, owner/role isolation, public/protected and file/PDF access, session invalidation, persisted restored edit and teardown. Timing is for this disposable 19-table fixture and its provisional 300s/120s rehearsal limits only, **not approved production RPO/RTO**.
- PDF quality: short fixture 1 page, three identical dense print layout equivalents 5 pages each, exploratory multilingual 1 page; 33 exact URI targets and one local raster portrait per dense PDF; generated and uploaded delivery preserved, uploaded bytes exact; 208-character token survived within A4 bounds. All 17 final-main raster hashes match the earlier combined PR [PDF run](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52983767459) and prior visual inspection's unchanged rasters, not a claim that every possible resume/viewer has been manually reviewed. See [PDF quality evidence and unsupported-script findings](../../06-Testing/04-%28UX%29-User-Experience.md#synthetic-pdf-quality-evidence). Artifact retains 5 PDFs, 17 PNGs, metrics for 30 days. Persian shaping/order and CJK missing-glyph issues remain known unsupported cases.

Every run in this table is tied to the exact selected **main push** checkout above, not an earlier PR head or a local-only result. Audit reports reflect advisory information at execution time, not perpetual guarantees. Synthetic fixtures, loopback-only browser/API tests and ephemeral CI stores avoid personal data; artifacts are test evidence, not release binaries. Evidence must not be re-used for a different source tree without fresh checks. Earlier failed runs remain visible, including the theme transition timing issue on `8397e4f4ca25f0581ddb5d080a5f9d5bb5563783` ([52981999792](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52981999792)) and its corrected test-only measurement in #131. Its first follow-up failed from short-hex serialization ([52982351309](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52982351309)); its second observed stable dashboard colors/reduced-motion but timed out while awaiting all document transitions in an editor with collapsed sections ([52982668994](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52982668994)). Subsequent exact checks, not these failed attempts, are the acceptance evidence. This doc change comes later; its own PR should rerun configured CI and stay docs-only. If the owner elects to tag a later documentation-integrated main instead, select that exact SHA explicitly and require its own green main-push evidence.

## Draft maintenance release notes (not published)

- Maintenance security/dependency updates: Laravel 12.77.0, compatible Composer tooling and security transitive fixes, Vite 8.3.7, Alpine 3.17.5, Axios 1.22.0, Tailwind compiler/plugin 4.3.4, Laravel Vite plugin 3.2.1, concurrently 10.0.6. See full lock delta above.
- Source/quality: focused resume validation refactor preserving role and ownership contracts; narrow measured accessibility fixes; reproducible browser, recovery and PDF evidence.
- PDF: improved dense wrapping, safe filenames, full location, annotation links, local portrait rendering. Controlled generated and uploaded endpoints retained; certificates are metadata, not embedded copies. Verified Latin/German/French and Cyrillic samples only.
- Documentation: concise engineering and portfolio evidence, editable diagrams, phase deliverables and source-derived fictional prototype, project-owned MIT licensing; historical version/tag content unchanged.
- Upgrade: compatible PHP 8.2+ and Node 22.12+, retain original environment and key, locked installs and fresh asset build. No new schema migration path from v1.3.0. See explicit operator steps below.
- Validation and limitations: exact isolated checks linked above. No production deployment, current live version, production restore objective, cross-browser/AT or full Unicode PDF support claim.

## Upgrade and rollback decision checklist (repeatable for next maintenance candidate)

### Before approving publication or any deployment

- [x] Confirm published baseline tag and exact selected source/compare, review direct/transitive dependency changes, verify lock/install/build/tests, review migration diff and isolated evidence.
- [x] Record known limitations, source tag recommendation and rollback steps in this unapproved candidate.
- [ ] Owner accepts scope, version and exact tag target; resolves or explicitly accepts limitations appropriate to **source publication**. If source/manifest/workflow changes, repeat candidate review and fresh green main-push checks.
- [ ] For deployment separately: identify authorized target URL/host, installed version and runtime/database/extension configuration, designated synthetic test accounts, operator, maintenance window, rollback and stop/go criteria. Confirm operational backup frequency, retention, access/encryption/key handling, off-host destination and agreed RPO/RTO. Do not infer values from tiny CI fixture timing.

### Controlled deployment sequence (operator procedure, not performed)

1. Identify and record last actually deployed source, immutable source/asset/dependency artifact identifiers, database/migration state, storage layout, configuration and original application key. Freeze or coordinate writes. Take verified coherent database + private resume uploads + required public profile uploads snapshot; protect environment/key separately; verify recoverable copy in designated isolated restore target. Do not print or copy credentials to logs.
2. Stage the authorized candidate in a fresh installation. Preserve existing database, files and protected .env/APP_KEY; retain `APP_NAME="MultiResume Manager"`, correct database config, HTTPS and `APP_DEBUG=false`, and document root `application/public/`. Keep public upload link pointed to intended public storage; never expose private storage or regenerate the existing key.
3. From `application/`, install **locked** dependencies rather than updating: e.g. `composer install --no-interaction --prefer-dist --no-dev --optimize-autoloader` for production runtime, `composer check-platform-reqs` on actual host; retain dev dependencies in isolated verification. `npm ci` with build dependencies, `npm run build`; verify build manifest and files. Do not run `npm update`, `composer update` or `migrate:fresh` during release.
4. Inspect `php artisan migrate:status`; no new migration files exist between the v1.3.0 tag and this source, so no migration is expected for an already-current schema. If older/pending migrations appear, stop/review them separately before applying `php artisan migrate --force` in the explicitly intended target. Legacy file migration is not a routine upgrade; follow the existing runbook if needed. Clear stale config/view caches and rebuild as appropriate, restart configured services/workers under operator control.
5. Before traffic, validate target health and real smoke checks: authorized user/admin/inactive, role rejection, representative resume create/edit/delete only in designated safe data, public and protected/revoked access, private upload/download authorization and signatures, generated/uploaded PDF, mobile desktop, deployment logs and asset paths. Do not disturb live user content. Record exact deployed SHA, target, time, authorized test actors, expected/observed results and go/no-go.

### Rollback (recommendation, not executed)

- Abort on failed install/platform/build/security, inaccessible assets, auth/role or password/private-file leakage, PDF delivery/regeneration failure, or unexpected migration/storage state. Keep maintenance mode/writes frozen and preserve incident evidence securely.
- Prefer the immediately previous **verified actually deployed** commit/artifacts and their exact lockfiles; do not assume the published v1.3.0 tag is the current deployed software or an acceptable security baseline. v1.3.0 has earlier dependencies; assess security exposure before any rollback to it.
- A code/assets rollback may suffice if the recorded schema/files remain compatible and no inconsistent writes occurred, but verify this decision. If data or file state is incompatible, restore a coordinated protected database+file snapshot with matching original key into an isolated recovery target first; assess subsequent writes and data loss before approving real restore. Never perform a destructive production restore just because an isolated drill passed.
- Reinstall previous locked runtime/assets, verify configuration/permissions/private upload paths, intentionally invalidate sessions/tokens according to agreed policy, rerun health, ownership, access revocation and PDF checks before reopening traffic. Record outcome, time, lost writes (if any), cause and follow-up. Follow the [release runbook](../03-%28PR%29-Production-Release.md#release-and-upgrade-runbook) and [backup/recovery runbook](../03-%28PR%29-Production-Release.md#backup-and-recovery-runbook) rather than creating duplicate operational authority.

## Residual limitations and decision

| Remaining decision / gap | Status |
| --- | --- |
| [#97](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/97), current deployed target | **Not verified.** No authorized target, deployed version or designated deployed test accounts selected; exact source and disposable runner are verified only. Blocks asserting deployment readiness. |
| [#98](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/98), operations | Isolated SQLite restore demonstrated; actual operator, target engine, encryption/retention/frequency/off-host handling and production RPO/RTO remain undecided. Blocks production recovery guarantee. |
| [#99](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/99), accessibility | Sampled browser/axe/keyboard/reflow and Chromium semantic tree evidence only. Manual incomplete contrast, touch-spacing/control boundary review, real browser/OS zoom/device/browser matrix and genuine AT spoken output remain unresolved. No WCAG conformance claim. Theme switching can expose intermediate animation colors; settled evidence and reduced-motion behavior are separate. |
| [#100](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/100), PDF | Short/dense Latin/Cyrillic and delivery verified; Persian RTL shaping/order and CJK glyph coverage unsupported in the tested font/rendering stack. Do not claim support. Broader PDF acceptance must await a separately scoped renderer/font decision. |
| Other known risks | Performance/load, production monitoring, security/privacy policy and wider cross-platform coverage remain in [known limitations](../../08-Maintenance-Evolution/04-%28AI%29-Adaptive-and-Improvements.md#known-limitations-and-follow-up); absence of observed issues in CI is not certification. |
| [#101](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/101), release decision | **Pending owner decision.** Recommend maintenance **v1.3.1** because tested delivered scope is compatible fixes, same-major direct dependencies, evidence and docs with no new schema/API feature. Proposed tag target is exact `ad635fe9ed4ceca8dfbb7ebd0d29f0970b7971a2`, not moving main. No tag/publication date/new release assigned; if the owner chooses a different source or includes later docs in the release tree, require exact source verification again. |

**Recommendation:** accept this exact source for review as an isolated maintenance candidate. Do not represent it as a production-ready deployment or full accessibility/multilingual PDF release. Owner must decide whether to publish a maintenance source release with explicit known limitations or defer publication until follow-up. No choice or deployment has been made. Preserve the published baseline tag and historical release notes.

## Subsequent accessibility addendum 31 December 2026

The owner still has not assigned a release version, tag or publication decision. The newer exact executable-source recommendation is **`47b5c928af7bb18b74ee5852c5aa81b03969eb53`**, tree `fd9195f42271629e57f6f7a53bb4d23e4b7e310d`, incorporating the release-readiness evidence docs and [#134](https://github.com/Farhad-V/Web-MultiResume-Manager/pull/134) scoped input-boundary contrast regression/fix. The [updated immutable comparison](https://github.com/Farhad-V/Web-MultiResume-Manager/compare/v1.3.0...47b5c928af7bb18b74ee5852c5aa81b03969eb53) is 48 commits ahead/0 behind with 88 changed paths and no migration files. No further application dependency or lock updates occurred; the original cumulative dependency inventory, compatibility, upgrade/rollback plan and known Persian/CJK PDF issue [#133](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/133) remain applicable. If separately approved, v1.3.1 still fits the compatible maintenance scope; recommend this exact newer commit as tag target rather than the earlier `ad635fe9` candidate. This later docs-only evidence addendum does not itself assign a version, tag, publication date or deployment target.

Fresh **main-push** checks on that exact source:

| Gate | Result |
| --- | --- |
| [Standard CI 52986998159](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986998159) | 148 tests / 954 assertions, locked installs, Composer no security advisories, npm 0 vulnerabilities, production build passed. |
| [Browser 52986998117](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986998117) · [synthetic evidence](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986998117/artifacts/18339546384) | Real Chromium journey passed in 20.0s; all 20 sampled axe states zero reported violations, incomplete manual contrast retained. Actual unfocused login field boundary 3.67:1 light/4.76:1 dark, editor minimum 3.54:1 light/3.76:1 dark; same results system variants; all asserted >=3:1. Fill alone stayed about 1.0–1.13, confirming distinct border mattered. |
| [Recovery 52986998148](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986998148) | Coherent 135,168-byte SQLite backup, 19 tables/4 files/key, restored app validation and cleanup passed; 0.416s backup age, 2.286s restore-validation (small isolated fixture, not operational RPO/RTO). |
| [PDF 52986999151](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986999151) · [synthetic PDF artifact](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986999151/artifacts/18339227071) | 3 targeted tests/175 assertions included in full suite; all 17 synthetic raster hashes exactly match original selected-source PDF evidence; same limitations. |

**Actual screen-reader evidence:** [corrected Orca smoke](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986447604) exercised #134 head `a1c641ab5fb05a6519f9bb9eec485ef06dce9ca9`, whose verified source tree is identical to merged `47b5c928...`. It is independent actual speech evidence on equivalent source, not a main-push run. [Synthetic speech/debug/audio artifact](https://github.com/Farhad-V/Web-MultiResume-Manager/actions/runs/52986447604/artifacts/18338337681) contains 62.56s nonzero speech audio (RMS ~3723), Orca 46.1/Speech Dispatcher 0.12/AT-SPI 2.52/headed Chromium 141. **11 of 13 required checkpoints matched** including login, editor label and invalid-field focus, public password/error, PDF and Skills links. Workflow is explicitly partial/failed because two checkpoints remain unresolved: My Resumes next-link speech and editor Basic Information activation in browse mode. [#135](https://github.com/Farhad-V/Web-MultiResume-Manager/issues/135) is the focused independent follow-up; application root cause is not yet confirmed. Actual X11 Chrome 200%/400% login zoom showed no horizontal overflow; sampled 320px touch-target spacing circles were clear, raw small targets and other pages/devices remain bounded observations. See [detailed browser evidence](../../06-Testing/04-%28UX%29-User-Experience.md#browser-and-accessibility-evidence).

Actual deployed target/account configuration, extra manual contrast/target-size/device/browser checks, the remaining AT interactions, production recovery objectives and unsupported PDF scripts remain separate limitations. No full WCAG/production readiness claim, release tag, publication or deployment. Owner decision still pending; exact new production verification requires separately authorized target/operator. The earlier recommendation and evidence remain preserved above.
