# Precision recovery: pre-Phase XXII computational lineage

**Recovery:** 2026-12-12. **Status:** Primary artifacts inspected from the recovered 52-file ZIP and its nested archives. This is a provenance reconstruction, **not** an assertion that the original phases I–XXI can be numbered from the available evidence.

## Recovery method

1. Inspect original file names, CSV headers, record counts, and nested ZIP member names.
2. Identify data dependencies and the progression from natal chart to monthly overlays, transformation graphs, circuits, and delayed traversals.
3. Distinguish the original engine-execution blockage from later passing GitHub Actions.
4. Avoid assigning precise phase numbers to unnumbered files or converting file counts into claims of independent verification.
5. Retain original filenames as recovery anchors.

## Original computational lineage, recovered from unnumbered artifacts

| Logical layer | Original artifact | Data rows | What it records |
| --- | --- | ---: | --- |
| Natal palace foundations | `ziwei_verified_palaces.csv` | 24 | Xu/Hai natal palace mapping and major/minor/auxiliary stars |
| Hour sensitivity | `ziwei_auxiliary_comparison.csv` | 14 | Xu/Hai branch placements and changed/unchanged status |
| Four transformation layers | `ziwei_four_layers_verified_crosswalk.csv` | 16 | Natal, decade, annual transformation star/palace associations |
| Annual overlay | `ziwei_annual_palace_overlays_2026_2027.csv` | 24 | Annual-to-natal palace overlay |
| Monthly calendar | `ziwei_monthly_2026_2027_verified.csv` | 24 | Monthly stems, branches and Life-palace mapping |
| Dated monthly calendar | `ziwei_dated_monthly_calendar_2026_2027.csv` | 24 | Start/end dates and palace assignment |
| Palace flying transformations | `ziwei_2027_palace_flying_transformations.csv` | 94 | Monthly flying transformations across palaces |
| Integrated palace geometry | `ziwei_2027_san_fang_si_zheng_integrated.csv` | 94 | Three-directions/four-orthogonals integration |
| Reciprocity | `ziwei_2027_reciprocity_verified.csv` | 14 | Bidirectional palace relationships |
| Closed circuits | `ziwei_2027_closed_circuits.csv` | 282 | Circuit length, path, transformations, palace nodes |
| Transformation-specific circuits | `ziwei_2027_transformation_specific_circuits.csv` | 282 | Pure transformation types, Ji-free/Ji-required classification |
| Temporal circuit activation | `ziwei_2027_temporal_pure_circuit_activation.csv` | 48 | Circuit/month activation |
| Four-layer interaction | `ziwei_2027_four_layer_interaction_matrix.csv` | 12 | Natal, decade, annual and monthly interaction per month |
| Life-centered activation | `ziwei_2027_four_layer_life_centered_activation.csv` | 12 | Life-centered circuit and layer matches |
| Temporal ranking | `ziwei_2027_life_centered_temporal_ranking.csv` | 12 | Ranked Life-centered monthly indicators |
| Directional network audit | `ziwei_2027_directional_network_audit.csv` | 12 | Inbound/outbound edge counts |
| Monthly circuit map | `ziwei_2027_monthly_circuit_transformation_map.csv` | 12 | Circuit transformations and Ji-free status |
| Monthly circuit summary | `ziwei_2027_circuit_monthly_summary.csv` | 12 | Three-/four-palace circuit participation |

**Interpretation:** These artifacts support a coherent *logical dependency sequence* before Phase XXII, but **do not prove** which specific historical numbered phase produced each file or the exact order of their creation. The earliest fully attributable numbered artifact in the recovered bundle is Phase XXII.

## Recovered nested archives

- `ziwei-results.zip`: 4 files, `iztro-xu.json`, `iztro-hai.json`, `x-iztro-xu.json`, `x-iztro-hai.json`.
- `ziwei-monthly-results.zip`: 6 files, the four chart files plus `monthly-2026.json` and `monthly-2027.json`.
- `ziwei-dated-results.zip`: 6 files, the same named chart and monthly output categories.
- `ziwei_engine_audit_bundle.zip`: 6 members including directory entry, `README.md`, `run_iztro.mjs`, `run_x_iztro.py`, `verify_source_formulas.py`, and `compare_outputs.py`.

These archive members may overlap in content; **do not sum member counts as unique research results** without hashing and deduplication.

## Original independent verification failure: precise reconstruction

The original engine-audit README records:

- Node 22 was available in the initial execution environment.
- DNS lookup for `registry.npmjs.org`, `github.com`, and `cdn.jsdelivr.net` failed with `gaierror [Errno -3] Temporary failure in name resolution`.
- Neither `iztro` nor `x-iztro` was installed there.
- The GitHub source connector could read source text but could not install runtime dependencies.
- The immediate obstacle was **package delivery**, not a demonstrated mathematical or chart discrepancy.
- An offline Python transcription of selected auxiliary-star location formulas was available; it explicitly **did not** constitute a complete engine execution.
- The source reference was `SylarLong/iztro` `src/star/location.ts` with functions `getChangQuIndex`, `getKongJieIndex`, `getHuoLingIndex`, `getTimelyStarIndex`, `getDailyStarIndex`.
- The offline spot checks asserted Xu/Hai differences for 火星, 鈴星 and 文昌.
- The original README warned that `x-iztro` derives from `iztro`, so agreement between them **does not establish independent validation of classical rules**.

The later GitHub Actions workflow did execute the actual engines and archived the Phase XXXII passing report. That later success resolves the execution blockage **for the engine verification it ran**, but does not retroactively make the initial offline formula transcription a full engine audit.

## Verification lineage

**Preliminary:** CSV generation and source-formula checks → **inconclusive full-engine execution** because dependencies could not be installed.

**Subsequent:** GitHub-hosted Node/Python dependency installation → chart serialization → monthly enumeration → passing Phase XXXII–XLIII computational evidence → Phase XLIV script and archival issue requiring separate reconciliation.

## Unresolved provenance questions

1. Which original messages or files explicitly name and define Phases I–XXI?
2. Which precise rule versions and engine outputs generated each early CSV?
3. Are the identically named files inside the three result ZIPs byte-identical?
4. Do any earlier phase scripts or narrative reports exist outside the 52-file recovered bundle?
5. What is the correct original citation and calculation method for the Nine Star Ki monthly character star?

The evidence permits a strong reconstruction of the **computational architecture**, but not an exact reconstruction of every missing numbered phase. Never replace that distinction with invented certainty.
