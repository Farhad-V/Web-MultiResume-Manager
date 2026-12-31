# Acceptance criteria

**Evidence boundary:** concise retrospective output based on the existing engineering records and main `1b09f92` (2026-12-31). It is not a historical sign-off or new release claim.

| Existing requirement | Acceptance boundary (not a new result) |
| --- | --- |
| FR-001/002 | Wrong role, inactive account and cross-owner edits rejected. |
| FR-003/012 | Structured rows persist; failed submissions preserve input and valid files; foreign certificate ID denied. |
| FR-004/005 | Missing/inactive resume denied, password change invalidates prior grant; permitted download mode enforced independently. |
| FR-006/007 | Evidence/demo links reject unsafe schemes; labels escaped; reversed months/future employment rejected. |
| FR-008/009 | Editor disclosures retain inputs; successful public view updates aggregate count, not unique visitors. |

Input limits and accepted values are in the validation matrix (e.g. photo ≤2048 KB, PDF ≤5120 KB). Browser navigation, keyboard and representative PDF output need distinct manual evidence. Do not equate server-side passing tests with product-owner acceptance.

**Sources:** [Functional requirements](../../functional-requirements.md) · [Validation and acceptance matrix](../../validation-and-acceptance-matrix.md) · [Verification](../../../06-testing/testing.md).

[Return to deliverables index](../../../DELIVERABLES.md).
