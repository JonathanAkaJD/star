# Research chronology and decision log

This log summarizes the conversation's documented work, including the purpose and transitions. It is **not** a verbatim transcript; claims not recoverable from existing records are not reconstructed as fact.

1. **Original inquiry:** Michio Kushi's birthday calculations. Identified Nine Star Ki as the relevant tradition.
2. **Comparative expansion:** Explored Nine Star Ki, BaZi/Four Pillars, Western natal astrology (including Moon, Ascendant and Jupiter), Vedic astrology (including nakshatra and dasha), Chinese zodiac, numerology and Zi Wei Dou Shu. Some earlier working results were recovered after the first archive pass and still require source-level verification.
3. **Chart-engine investigation:** Developed a reproducible Zi Wei audit with monthly Ke-stage and palace sequences.
4. **Phases XXXII–XXXVIII:** Verified engine dates; tested convergence, denominator sensitivity, longer windows, alternate birth-hour assumptions and duration thresholds.
5. **Phases XXXIX–XLI:** Reconciled historical time, solar conventions, independent lunar conversion, and established the canonical Xu primary with Hai sensitivity comparison.
6. **Phase XLII:** Distinguished overlapping candidate triples from genuinely date-disjoint traversals.
7. **Phase XLIII:** Tested recurrence through 2051 and showed the 944–945-day durations appear frequently among nonqualifying compact triples.
8. **Phase XLIV:** Added palace-rotation and stem-index constraint tests to investigate whether the target index alignment is mechanically forced.
9. **Return to the original purpose:** Re-centered the research on an intelligible personal synthesis, beginning with the provisional Nine Star Ki 9 Fire / 9 Fire profile and comparisons with other traditions.
10. **Documentation consolidation (2026-12-12):** Created a navigable canonical archive to prevent technical phase expansion from obscuring the original research goal.

## Decision register

- **Primary Zi Wei convention:** Apparent solar Xu, with civil Hai retained explicitly.
- **Evidence standard:** Engine PASS confirms computation, not life-event prediction.
- **Near-duration interpretation:** 944–945 days is a post hoc descriptive interval, not a significance test.
- **Interpretation priority:** Research the person's original question before creating more mathematical phases without a substantive reason.
- **Repository stewardship:** Preserve all technical evidence, source attribution, failed/open questions, and historical decisions in the private repository.

## Corrections and uncertainty

Do not silently rewrite earlier findings. Add dated corrections with old/new claims and evidence. The source-level Nine Star Ki month-star citation and the full early conversation transcript are not yet independently archived; preserve this gap instead of asserting perfect historical completeness.

## Recovery amendment, 2026-12-12

A subsequent historical-context search recovered previously omitted working findings: BaZi 辛未·乙未·丁亥·庚戌; Western Cancer Sun, Libra Moon, Aquarius Ascendant and Jupiter near Descendant; Vedic Virgo/Hasta Moon and Jupiter/Jupiter to approximately August 2027. These were added to the synthesis with explicit unverified status. The complete early conversation transcript, pre-XXXII experiment details and full source provenance are not yet recovered. The archive therefore must not be called exhaustive.

## Second historical recovery amendment, 2026-12-12

Recovered more detailed Western and Vedic chart results, the earlier Zi Wei You/Si/Fire Six descriptors, a four-layer natal/decade/2026/2027 transformation crosswalk, auxiliary-star hour comparisons, and an initially indeterminate Phase XXXII verification attempt caused by npm/DNS failure. The latter was subsequently superseded by successful GitHub engine verification. Full Phase I–XXXI records remain unavailable. See [historical recovery](historical-recovery.md).

## Third recovery amendment, 2026-12-12

Located and directly inspected original project artifacts for Phases XXII–XXXII and foundational unnumbered circuit studies. Reconstructed individual phase purposes, result counts, controls, corrections and artifact names in [the phase-by-phase record](phases-i-xliv-reconstruction.md). The original Phases I–XXI are still not fully recoverable. A separate checksum-manifested ZIP of 52 recovered original artifacts was assembled in the active conversation; it is not yet uploaded to this repository.

## Fourth recovery amendment, 2026-12-12

Transcribed original 16-row four-layer transformation crosswalk, 14 auxiliary-star hour comparisons (10 changed, 4 unchanged), exact-edge circuit activation details and the complete Phase XXIX ten-offset summary. Flagged noncomparable historical denominators (Phase XXXI 62 monthly records vs Phase XXXII 64; Phase XXXI 138 Circuit D traversals vs Phase XXXV 107 eligible triples). See [primary artifact details](early-primary-artifact-details.md).

## Fifth recovery amendment, 2026-12-12

Inspected original nested engine-audit bundle and three result ZIPs, recovering the explicit dependency-installation failure, offline formula source functions, separate JavaScript/Python engine runners and original comparator. Indexed 18 unnumbered foundational datasets by schema, row count and logical dependency, without falsely assigning them to Phases I–XXI. See [precision lineage](precision-pre22-lineage.md).

## Original-message provenance search, 2026-12-12

Searched historical conversation retrieval, current conversation/Library files, and GitHub for verbatim Phase I–XXI labels. No original numbered headings found. Secondary earlier assistant context associates III–VII with natal/decade/annual verification, VIII–XXI with temporal/four-layer network audits, and reports a Phase XXI negative exact four-layer recurrence result. These remain secondary, not exact recovered phase titles. See [provenance report](phase-i-xxi-message-provenance.md).

## Phase XLV independent replication — CLOSED, PASS (2026-12-12)

[Independent Python script](../audit/phase45.py) · [committed evidence](../evidence/phase45-independent-replication.json) · [passing workflow](https://github.com/JonathanAkaJD/star/actions/runs/48953789760). Independently verified byte identity of all **52/52** recovered original artifacts against the uploaded recovery archive and parsed the original configuration-traversal CSV (**1,536 rows**). Recounted the archived 2017–2051 monthly Ke-stage observations with a Python standard-library implementation independent of the Phase XLIII/XLIV JavaScript counters. Both hour conventions produced **30,938** eligible chronological triples and **572** compact eligible triples. Xu: **23** exact, **2** compact exact, **16** stem-restricted exact; Hai: **12** exact, **1** compact exact, **7** stem-restricted exact. Xu's two compact exact traversals are **2027-02-06 → 2028-04-25 → 2029-09-08 (945 days)** and **2035-06-06 → 2036-09-20 → 2038-01-05 (944 days)**. All assertions passed. **Scope limitation:** independent recount of existing engine-derived monthly observations, not independent derivation of the chart/calendar or evidence of predictive significance. Future engine-level replication remains a separate task.

## Phase XLVI dual-implementation chart equivalence — CLOSED, PASS (2026-12-12)

[Passing workflow](https://github.com/JonathanAkaJD/star/actions/runs/48954071675) · [structural evidence](../evidence/phase46-engine-comparison.json) · [recursive shared-field comparison](../evidence/phase46-deep-equivalence.json). Independently executed JavaScript iztro and Rust-backed Python x-iztro natal chart generation for canonical Xu (hour index 10) and comparison Hai (11). Both produced 12 palaces. Recursive comparison found **zero differing shared serialized fields** for either chart, including nested palace content. Each x-iztro chart exposes 226 extra paths; each iztro chart exposes one exclusive path. Unmatched fields were enumerated rather than treated as equal. **Provenance finding:** x-iztro upstream README explicitly identifies its chart mathematics as ported from iztro and intentionally identical. This is cross-language implementation replication, **not independent algorithmic derivation**. The phase's chart equivalence objective is closed; a truly separate school/engine derivation is a future distinct gate. No predictive claims follow.
