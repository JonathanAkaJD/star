# Additional primary-artifact recovery: transformation tables and counterexamples

**Date:** 2026-12-12. **Provenance:** Original CSVs inside the recovered local 52-file ZIP, inspected directly. These are *transcriptions of historical artifacts*, not a new engine verification. See [phase reconstruction](phases-i-xliv-reconstruction.md).

## Full four-layer transformation crosswalk (16 historical rows)

| Layer | 化禄 (Lu) | 化权 (Quan) | 化科 (Ke) | 化忌 (Ji) |
| --- | --- | --- | --- | --- |
| Natal 辛 | 巨门 · 午 · Children | 太阳 · 戌 · Parents | 文曲 · 寅 · Friends/Servants | 文昌 · 子 · Property |
| Decade 甲 | 廉贞 · 巳 · Wealth | 破军 · 丑 · Career | 武曲 · 酉 · Life | 太阳 · 戌 · Parents |
| 2026 丙 | 天同 · 申 · Siblings | 天机 · 子 · Property | 文昌 · 子 · Property | 廉贞 · 巳 · Wealth |
| 2027 丁 | 太阴 · 辰 · Health | 天同 · 申 · Siblings | 天机 · 子 · Property | 巨门 · 午 · Children |

Each source CSV row reported a **match count of 1**. Source: `ziwei_four_layers_verified_crosswalk.csv`. The distinction between natal, decade and annual transformations is important: a repeated star or palace in different layers is not automatically independent corroboration.

## Hour-dependent auxiliary placements (14 historical comparisons)

**Changed between Xu and Hai (10):**
- 文昌: 子 → 亥
- 文曲: 寅 → 卯
- 地空: 丑 → 子
- 地劫: 酉 → 戌
- 火星: 未 → 申
- 鈴星: 申 → 酉
- 台輔: 辰 → 巳
- 封誥: 子 → 丑
- 恩光: 卯 → 寅
- 天貴: 巳 → 午

**Unchanged (4):**
- 左輔: 酉
- 右弼: 巳
- 三台: 丑
- 八座: 丑

Source: `ziwei_auxiliary_comparison.csv`. These 10 changed placements show that the birth-hour sensitivity is broader than a Life Palace index shift.

## Phase XXVII: exact-edge activation details

Source: `ziwei_2027_phase27_circuit_summary.csv`.

- A Wealth→Career monthly indices **2,12**; Career→Children **10**; Children→Wealth **3**; **0** delayed complete traversals.
- B Career→Parents **10**; Parents→Health **7**; Health→Career **1,11**; **0** delayed complete traversals.
- C Life→Siblings **6**; Siblings→Property **5**; Property→Life **9**; **0** delayed complete traversals.
- D Life→Property **6**; Property→Health **2,9,12**; Health→Life **1,11**; **3** delayed complete traversals. Shortest **6→9→11**, spanning 5 monthly steps with 3 intervening months.

This clarifies why Circuit D became the focus: it was the only circuit with completed delayed exact-edge traversals in that original window.

## Phase XXIX: ten-offset baseline details

Source: `ziwei_2027_2028_phase29_normalized_summary.csv`.

| Circuit | Observed count | Observed minimum delay | Baseline delay min–max | Offsets at least as fast | Offsets faster |
| --- | ---: | ---: | --- | ---: | ---: |
| A | 6 | 9 | 9–10 | 10/10 | 3/10 |
| B | 8 | 10 | 9–10 | 3/10 | 0/10 |
| C | 2 | 9 | 9–10 | 10/10 | 3/10 |
| D | 15 | 3 | 3–3 | 10/10 | 0/10 |

**Correction to simplistic rarity narratives:** Circuit D's three-month minimum delay was not unique across the tested offsets; it was present in all ten.

## Early baseline denominators and reconciliation

- Phase XXXI original dated lunar calendar: **62** records, **81** exact-edge activations, **289** traversals from 2027.
- Later Phase XXXII engine audit: **64** monthly records in 2027–2031, including leap-month splits.
- These are different historical counting constructions. A change in record count **must not** be silently interpreted as contradictory until leap-month partitioning and inclusion criteria are reconciled.
- Phase XXXI D had **138** traversals and **3** fully Life-centered; Phase XXXV later used a narrower chronological Ke-stage eligibility definition with **107** triples. They have **different denominators** and should not be compared as if they count the same population.

## Source custody

The recovered ZIP's internal `MANIFEST.json` contains original filenames, byte sizes and SHA-256 digests. Its archive is available as a conversation attachment but not yet committed to GitHub. This markdown document preserves useful row-level detail, **not** the source bytes or their checksums.

## Remaining historical recovery gaps

- Exact original phase labels and test outcomes for I–XXI.
- Original explanatory narrative surrounding the early circuit definitions and why the four circuits were chosen.
- Full original files and independent calculation provenance for the Western, Vedic, BaZi and Nine Star Ki charts.
- Phase XLIV evidence archival/CI reconciliation.

Do not invent missing phase narratives or infer predictions from repeated chart patterns.
