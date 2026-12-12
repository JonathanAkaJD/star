# Phase XLVII: independent-source adjudication (OPEN)

Date: 2026-12-12. This phase is **not** yet a verified third-engine PASS.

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

**Status:** Source discovery and protocol recorded. No third-engine chart outputs have been run or accepted. Phase XLVII remains OPEN.
