# Evidence and maintenance index

## Canonical technical reports

| Phase | File | Purpose |
| --- | --- | --- |
| XXXII | [phase32](../evidence/phase32-engine-results.json) | Engine dates and traversals |
| XXXIII | [phase33](../evidence/phase33-convergence.json) | Circuit coactivation |
| XXXIV | [phase34](../evidence/phase34-baseline.json) | Baseline population |
| XXXV | [phase35](../evidence/phase35-rarity.json) | Structural rarity |
| XXXVI | [phase36](../evidence/phase36-structure.json) | Definition sensitivity |
| XXXVII | [phase37](../evidence/phase37-robustness.json) | Extended windows and birth-hour robustness |
| XXXVIII | [phase38](../evidence/phase38-duration.json) | Duration-controlled comparison |
| XXXIX | [phase39](../evidence/phase39-time-conventions.json) | Clock/solar convention |
| XL | [phase40](../evidence/phase40-convention.json) | Historical time and independent lunar conversion |
| XLI | [phase41](../evidence/phase41-canonical.json) | Canonical chart and evidence reconciliation |
| XLII | [phase42](../evidence/phase42-independence.json) | Overlap and date-disjointness |
| XLIII | [phase43](../evidence/phase43-periodicity.json) | Recurrence and periodicity |
| XLIV | `evidence/phase44-palace-rotation.json` | Palace-index rotation and stem constraints; **verify file exists before marking archived** |

The script for each phase is `audit/phaseNN.mjs`, and [the workflow](../.github/workflows/ziwei-audit.yml) reruns audits and archives passing results.

## Phase XLIV tracking

The code and workflow were committed on 2026-12-12. One run reported success, but at the documentation inventory the Phase XLIV evidence file was **not present** in the evidence directory. A later run was reported failed. This remains an **open archival/CI reconciliation issue** until the JSON is confirmed present on main and its contents inspected. Do not confuse a green run with a verified committed evidence file.

## Update protocol

For every substantive finding:
1. Commit reproducible code and declared methodology where applicable.
2. Execute CI; inspect its result, not only the status label.
3. Verify that the corresponding `evidence/` report actually exists on the default branch.
4. Update the relevant thematic synthesis, this index, and the dated research log.
5. Distinguish observations, interpretations, assumptions, corrections, and outstanding questions.
6. Preserve the repository's private visibility. Never publish personal birth data or research without explicit authorization.

## Open documentation gaps

- Exact source/page for the Kushi monthly-star table and the proposed 9/9 interpretation.
- Original early-stage discussion and any pre-XXXII artifacts not already captured in Git.
- Full source-level interpretation of the Zi Wei natal chart and the Phase XLIV palace rotation mechanism.
- CI/archival reconciliation for Phase XLIV.

## Original pre-XXXII phase artifacts recovered

Directly inspected original CSVs for Phases XXII–XXXII, plus natal-palace, auxiliary-star, flying-transformation, circuit and calendar files. See [full phase reconstruction](phases-i-xliv-reconstruction.md) for original filenames, row counts, methods, numerical results and uncertainty classifications. A 52-file checksum-manifested archive has been prepared as a conversation download but **its raw bytes are not yet in Git**. The phase reconstruction does not replace the raw evidence.
