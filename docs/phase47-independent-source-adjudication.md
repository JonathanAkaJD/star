# Phase XLVII: independent-source adjudication (OPEN)

Date: 2026-12-12. **Current disposition: OPEN / PARTIAL.** Third-source natal execution, comparisons, Mars diagnosis, and provenance-capability audit passed their scoped tests. Independent mathematical derivation remains unproven and dynamic monthly Zi Wei replication remains blocked. Earlier sections below are preserved as dated historical checkpoints, not current status.

## Frozen baseline

Phase XLI: 1991-07-16 21:43 America/New_York, lunar 1991-6-5; primary apparent-solar Xu hour index 10, civil Hai comparison index 11; male chart. Phase XLV independently recounted inherited monthly observations. Phase XLVI compared all shared nested natal-chart fields across JavaScript iztro and Rust-backed x-iztro, finding zero differences for Xu and Hai. x-iztro explicitly states its chart mathematics was ported from iztro; the two are not independent algorithmic witnesses.

## Candidate assessment (discovery, not yet audited execution)

| Candidate | Source | Independence status | Cautions / next evidence |
| --- | --- | --- | --- |
| TheCrazyAnt/bazi-ziwei | https://github.com/TheCrazyAnt/bazi-ziwei | Candidate: dependency-free Python standard-library chart engine; lineage **unverified** | Audit chart.py source, citations, lunar-date conversion, school rules, output scope, hour mapping and ability to generate both frozen birth conventions. |
| ZakFong/f-ziwei-doushu | https://github.com/ZakFong/f-ziwei-doushu | Candidate: independently described Ni Haixia/Tian Ji rule implementation; lineage **unverified** | Audit source for imported iztro code, school differences, leap-month handling, stars, and inputs. |
| dawang20250107/ziweidoushu | https://github.com/dawang20250107/ziweidoushu | **Not independent as validation baseline**: claims self-developed Go chart placement but says its 1,566 golden regression cases are compared with iztro 2.5.8 | May be useful for triangulation, not decisive independent confirmation. |
| Other forks of Ni Haixia engines | various | **Do not count as separate witnesses without source genealogy** | Similar READMEs or derived code can manufacture apparent consensus. |

## Adjudication protocol

1. Freeze third-party repository URL, exact commit SHA, license, relevant source files, transitive dependencies and cited rules. Review actual implementation, not just README marketing.
2. Establish whether formulas or test fixtures were copied from iztro. Record **independent**, **derivative**, or **unresolved** with source evidence.
3. Verify birth calendar and clock conventions before comparing natal charts; normalize Xu/Hai hour labels, leap-month policy, local apparent solar adjustment and gender.
4. Compare life/body palace, twelve palace stems/branches, fourteen major stars, auxiliary stars and birth-year transformations, separately labeling shared and school-specific rules.
5. Run independent calendar/boundary fixtures (solar terms, lunar leap months, late Zi hour) and explicit negative controls. Publish disagreements, not just matches.
6. Only then compare dynamic monthly traversals. A third natal chart match alone does not replicate Phase XLIII's monthly pattern.
7. Interpret Zi Wei within each documented school's symbolic vocabulary, not as verified forecasts; distinguish deterministic recurrences from statistical significance.

**Historical checkpoint (superseded by later sections):** Source discovery and protocol were recorded before the third-engine execution. The subsequent natal execution and comparison are documented below. Phase XLVII remains OPEN for provenance and monthly replication.

## First third-source execution (2026-12-12; historical checkpoint)

[Pinned engine execution evidence](../evidence/phase47-third-source.json) · [passing execution workflow](https://github.com/JonathanAkaJD/star/actions/runs/48954355970). Upstream commit `955ca0b028381212495b666284d2fd0ecb39a922` was checked out and executed as standard-library Python. All three runs produced 12 palaces and lunar 1991-6-5. Explicit apparent-solar clock 20:22 yielded Xu, life palace 丁酉; unadjusted civil clock 21:43 yielded Hai, life palace 丙申. Naively passing North Carolina longitude -78.8784 with civil time 21:43 instead yielded Chen, life palace 辛卯. **Cause located in source:** `four_pillars` applies `(longitude - 120.0)*4 + equation_of_time` minutes, using the China 120°E reference meridian. That is not a North Carolina local-time-zone correction; applying it to EDT produces a ~13-hour shift and an invalid cross-convention comparison. The two explicit clock cases remain valid as controlled hour inputs, but no normalized longitude result has yet been accepted. Source genealogy and full third-engine star-by-star reconciliation remain OPEN. This is an execution PASS, not an independent-algorithm adjudication PASS.

## Branch-indexed third-engine comparison (2026-12-12)

[Reproducible comparison](../audit/phase47-compare.py) · [evidence](../evidence/phase47-palace-adjudication.json) · [workflow](https://github.com/JonathanAkaJD/star/actions/runs/48954492999). Both Xu and Hai match the canonical iztro chart on **life branch**, **body branch**, and **all 12 heavenly stems**. Palace labels agree **11/12** literally for each convention: the sole difference is iztro `仆役` versus third-source `交友`, alternative names for the friends/associates palace. **Zero iztro major-star placements are absent from the third engine's corresponding branch** for either chart. This is strong natal-placement agreement across separately maintained implementations. Remaining work: check all minor-star extras and transformation equivalence, audit third-party source genealogy, and independently test dynamic monthly calculations. The status remains OPEN because natal concordance alone does not establish algorithmic independence or reproduce Phase XLIII's monthly patterns.

## Minor-star, four-transformation and genealogy gate (2026-12-12)

[Detailed evidence](../evidence/phase47-palace-adjudication.json) · [workflow](https://github.com/JonathanAkaJD/star/actions/runs/48954659008).

- **Four birth-year transformations: exact agreement, Xu and Hai.** 辛 year: 巨门禄, 太阳权, 文曲科, 文昌忌. Both engines place the same four transformations on the same named stars.
- **Minor stars: one concrete positional disagreement in each chart.** Iztro places 火星 (Mars) at 未 for Xu and 申 for Hai; the third Python engine places 火星 at 申 for Xu and 酉 for Hai. This is a **one-branch offset** in both cases, not a naming difference. No other canonical minor-star placement is missing from the third engine's star list. The third-source-only 火星 occurrence at the next branch is the corresponding counterpart, not an additional star.
- **Genealogy inspection:** pinned upstream `scripts/chart.py` imports Python standard-library modules only; it contains explicit native formulas for 命宫/身宫, 五虎遁 palace stems, 五行局, 紫微 placement and a ten-stem SIHUA table. There is no `iztro` reference or import in that file. Upstream README says it was checked against professional 文墨天机 software, which is a *validation dependency* and not proof of original derivation. The source's astronomy cites Meeus. Classification: **separately implemented, mathematical derivation independence unresolved**. A source-wide code genealogy and comparison of 火星 placement rules remain necessary.

**Historical checkpoint (subsequently resolved):** At this stage the 火星 offset was outstanding. The later root-cause regression and counterfactual isolated it, and the natal discrepancy subgate subsequently closed. Phase XLVII remains OPEN for algorithm provenance and dynamic monthly replication.

## 火星 root-cause determination (2026-12-12)

**Determined from both actual source formulas.** iztro `src/star/location.ts:getHuoLingIndex` documents `亥卯未人酉戌房` and sets the 亥卯未 group's 火星 starting branch to 酉 (index 9), 铃星 to 戌 (index 10). Pinned third-source `scripts/chart.py:ziwei_chart` sets `huo_start` for 亥/卯/未 to **10** (戌), while its `ling_start` for the same group is also 10. Both use `(start + hour_branch_idx) % 12`. Thus the third source's 火星 placement is one branch later for *every* hour of the 亥卯未 year group, not merely our two charts. The other three birth-year groups' 火星 starts match iztro. The 48-case deterministic regression is in [audit/phase47-mars.py](../audit/phase47-mars.py), with [machine evidence](../evidence/phase47-mars-root-cause.json) generated by the workflow. Classification: **third-engine table defect relative to iztro's explicitly cited traditional mnemonic**, rather than an hour-index mismatch. No evidence of a deliberately different school rule has been found. Preserve raw third-engine results without silently patching them. Phase XLVII can close its *natal discrepancy diagnosis* after regression passes; independent algorithm genealogy and monthly replication are distinct unresolved research gates.

## Controlled Mars counterfactual (2026-12-12)

The [counterfactual audit](../audit/phase47-mars-counterfactual.py) operates on the *preserved* third-source output and changes exactly one placement rule's consequence: move 火星 one branch backward in the 亥卯未 year group. [Evidence](../evidence/phase47-mars-counterfactual.json) shows that for **both Xu and Hai**, all compared major and minor stars then agree (zero missing, zero extra), and all four natal transformations still agree. This establishes that the identified 火星 starting-table discrepancy fully explains the observed differences **within the compared natal-star scope**. The third-party source remains untouched. Source genealogy is still classified as separately implemented but not proven independently derived; no third-source reproduction of monthly traversal patterns has occurred. **Disposition:** Phase XLVII natal-placement discrepancy diagnosis is CLOSED/PASS; broader Phase XLVII independence adjudication remains OPEN until provenance and dynamic-calendar gates are resolved.

## Algorithm provenance and dynamic replication capability gate (2026-12-12)

The pinned third-party `scripts/chart.py` provides native `ziwei_chart`, `ziwei_decades` and `year_month_pillars`. The last routine generates **BaZi solar-term monthly pillars**, not dynamic Zi Wei monthly palace overlays or transformations. Its `build` function returns a static Zi Wei natal chart plus decade context and a separate annual/monthly pillar listing. It cannot reproduce the Phase XLIII full-population exact monthly traversal by itself. [Executable AST/source audit](../audit/phase47-provenance-dynamic.py) and [generated evidence](../evidence/phase47-provenance-dynamic-gate.json) distinguish these capabilities. No iztro import is present, but algorithmic derivation and source-table lineage remain unproven. **Gate result: natal implementation independently executable; algorithm provenance UNRESOLVED; dynamic Zi Wei replication BLOCKED by missing functionality.** Next source must supply explicit monthly Zi Wei palace and transformation rules (or an independently derived implementation with cited rules) and must reproduce the complete 2017–2051 denominator, not just the three selected triples. Phase XLVII stays OPEN.
