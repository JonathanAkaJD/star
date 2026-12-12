# Historical recovery supplement: material omitted from the first archive

**Recovered:** 2026-12-12. **Status:** Partial reconstruction from available earlier conversation context and file references. This is not a complete transcript or independently validated ephemeris.

## Detailed natal-chart results previously omitted

| Tradition | Recovered working detail | Status / verification needed |
| --- | --- | --- |
| Western tropical natal | Cancer Sun; Libra Moon; Aquarius Ascendant; **Jupiter 17°38′ Leo near Descendant** | Earlier working result; verify chart source, time convention, house system, orb and ephemeris |
| Vedic sidereal | **Virgo Moon, Hasta nakshatra; Capricorn Ascendant** | Earlier working result; verify ayanamsa and calculation |
| Vedic dasha | **Jupiter/Jupiter approximately July 2025–August 2027** | Earlier working result; verify dasha model, start/end and source |
| BaZi/Four Pillars | **辛未 · 乙未 · 丁亥 · 庚戌** | Earlier working result; independently check hour/day/solar terms |
| Nine Star Ki | 9 Fire year; provisional 9 Fire month | Identify original Kushi text/edition/page and method |

## Earlier Zi Wei construction and crosswalk

Earlier work referred to a **You Life Palace / Si Body Palace** configuration and **Fire Six** configuration. The exact natal chart convention and hour assumption behind those labels must be reconciled with the canonical Xu primary (Life Palace index 7) and Hai sensitivity chart (Life Palace index 6). These are earlier working descriptors, **not automatically canonical**.

A recovered **four-layer transformation crosswalk** separately considered:
- Natal **Xin (辛)** transformations;
- Decade **Jia (甲)** transformations;
- Annual **2026 Bing (丙)** transformations;
- Annual **2027 Ding (丁)** transformations.

A historical CSV named `ziwei_four_layers_verified_crosswalk.csv` was reported as matching one record per transformation. The CSV's complete bytes and provenance have **not** been incorporated into this repository. Retrieve and archive the actual artifact before repeating the claim as newly verified.

Earlier comparisons also inspected **auxiliary Zi Wei stars** under Xu vs Hai birth-hour assumptions. A historical `ziwei_auxiliary_comparison.json` indicated that several auxiliary placements change with the hour choice. Full per-star results and source provenance remain to be recovered.

## Earlier verification difficulties, and how they were resolved

A *historical preliminary* Phase XXXII attempt was **INDETERMINATE**: only the 2027-02-06 壬 → Property → 左輔科 control was independently checked, while later steps could not run because npm package retrieval failed with `EAI_AGAIN`. Historical artifacts referred to `ziwei_phase32_candidate_verdicts.csv`, `ziwei_phase32_independent_verification_status.csv`, and `ziwei_phase32_run_instructions.txt`.

**Do not confuse that preliminary failure with the subsequent successful Phase XXXII GitHub audit.** The committed `evidence/phase32-engine-results.json` is the later executed engine verification and records passing candidates. Both facts belong in the chronology: an initial infrastructure-related verification gap, followed by a successfully executed test.

## Missing pre-XXXII historical record

The detailed chronology, hypotheses, calculations, intermediate revisions and evidence of **Phases I–XXXI** have not been recovered in full. Their absence must be stated plainly. Do not invent phase names or claim all earlier experiments are archived.

## Recovery priorities

1. Locate the actual four-layer crosswalk, auxiliary-star comparison and preliminary Phase XXXII CSV/TXT artifacts; preserve their original content and provenance.
2. Recover source calculations for Western natal, Vedic, BaZi and Nine Star Ki results.
3. Reconcile You/Si/Fire Six descriptors against the selected natal hour and palace-index scheme.
4. Reconstruct pre-XXXII decisions from original messages and source artifacts where accessible.
5. Continue to distinguish historical working claims from the reproducible passing GitHub audit.
