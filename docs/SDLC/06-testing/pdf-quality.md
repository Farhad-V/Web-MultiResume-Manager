# Synthetic PDF quality verification (#100)

## Scope and reproducibility

This verification exercises the actual password-gated public generated and uploaded PDF endpoints, disposable SQLite fixtures and private-storage fake. The renderer is the repository's locked DOMPDF 3.1.6 + CPDF (barryvdh/laravel-dompdf 3.1.2), A4 portrait. No real resumes, remote images, credentials, production account, deployed application or certificate contents are used. Synthetic PDFs, rasterized pages and exact checked-out Git SHA are retained in the **Synthetic PDF quality** Actions workflow artifact for 30 days. This is reproducible local/CI evidence, not release or production certification.

From `application/`, after installing the locked Composer dependencies and preparing a local test-only `.env`/APP_KEY:

```bash
PDF_QA_ARTIFACTS="$PWD/storage/pdf-quality" php artisan test --filter=PdfQualityTest
python -m pip install PyMuPDF==1.26.6
python tests/pdf-quality/verify.py "$PWD/storage/pdf-quality"
```

The tests create five safe samples: one short, optional-field-free resume; three equivalent dense resumes with `professional_blue`, `dark_modern`, `minimal_light` public theme selection; and an exploratory multilingual sample. The dense fixture includes 24 linked skills, eight jobs (one over 6,000 characters), education, a synthetic private raster portrait and certificate, dates, repository/demo links, and a 208-character unbroken token. Public HTML assertions independently check the theme, full address, dates, credential metadata and project links. PDF output is a common white-page print design across web theme selections; comparing page raster hashes ensures all three inputs use the same PDF layout, not that web theme colors are reproduced.

## Observed baseline vs corrected results

Baseline source `e250b048ac1d63e7a59d1fd68773ad981f4b4413` was rendered with the unchanged PDF template in isolated cloud PHP 8.4.29 and the actual locked renderer. It produced 1 short and 5 dense pages per theme, but the unbroken token exceeded the A4 right edge (~602 pt vs 595 pt page), only 26 URI annotations were present (plain-text contact and credential URLs), city/postal/country and portrait were missing. A valid accented title containing a slash also failed with HTTP 500 because the attachment header rejected path separators.

The bounded PDF changes enable wrapping, keep ordinary cards together while allowing exceptionally long descriptions to flow, make contact and credential URLs clickable, include the same complete location as public HTML, embed only the authorized resume's local bounded raster portrait and normalize both generated and uploaded filenames. The print design stays fixed. Certificate metadata and credential links are included; private certificate attachment contents are deliberately not embedded in the PDF. An invalid, missing, remote or non-portrait path is skipped. Uploaded PDFs are returned byte-for-byte, not re-rendered. Access grants, disabled download mode, password rotation and inactive resume checks remain unchanged.

Local corrected renders were visually inspected page by page (including the multilingual exploratory page) using PDF rasterization, not browser screenshots. The three dense theme inputs had identical five-page raster hashes. All expected Latin (including German **ä/ü/ß**, accented French text) and Cyrillic phrases, date ranges, eight end markers, and the complete unbroken token were extracted; 33 expected URI annotations and exactly one actually drawn portrait appeared per dense PDF; text stayed within the page margins (max x about 560.4 pt). No blank pages, clipped/overlapping text or orphan section titles were observed in the tested matrix; the long entry continues over a page break. A short resume fits one page without empty contact labels. The verifier regenerates per-page PNGs and checks A4 bounds, text, URI targets, actual images and identical print theme rasters; manual review remains necessary for visual defects not captured by these assertions.

## Known limitations and follow-up

- **Confirmed unsupported complex scripts:** in `multilingual.pdf` / `multilingual-01.png`, Persian glyphs become disconnected/reordered and Chinese glyphs display as missing-glyph boxes, even though extraction can return the source characters. Do not claim Persian/RTL or CJK support. Focused follow-up: evaluate a renderer with correct bidirectional shaping and appropriately licensed/embedded fonts, then add multilingual visual and extraction regressions. This requires a deliberate renderer/font decision rather than a speculative template change.
- Visual evidence covers the fixture set, not unlimited input combinations, every Unicode script, every portrait encoding/aspect ratio, viewer-specific `tel:` handling, accessibility/tagged PDF, printer calibration or real-world external link availability. URLs use reserved `example.test`; annotations are checked, not contacted. JPEG/WEBP are permitted bounded raster inputs but this visual matrix uses PNG.
- Protected data is tested only with fake private storage and synthetic sessions. No production authorization or operational deployment claim is made.
