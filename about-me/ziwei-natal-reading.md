# My full Zi Wei natal chart: two birth-hour conventions

**Research snapshot:** 2026-12-12. This is the first **full twelve-palace personal index**, instead of interpreting only the three monthly transformation markers.

## Why two charts?

Birth recorded as 1991-07-16 21:43 EDT, Fayetteville, NC. The project-selected **apparent solar time 20:22** yields **戌 Xu**, while unadjusted civil time yields **亥 Hai**. These are *alternative calculation conventions for the same birth*, not two simultaneous natal charts. The Life Palace shifts from 酉 (Xu chart) to 申 (Hai chart). [Canonical birth evidence](../evidence/phase41-canonical.json).

## Primary: apparent-solar Xu (戌) chart

| Branch | Palace | Major stars | Selected minor stars |
| --- | --- | --- | --- |
| 子 | 田宅 | 天机 | 文昌 |
| 丑 | 官禄 | 紫微、破军 | 地空 |
| 寅 | 仆役 | — | 文曲、天钺 |
| 卯 | 迁移 | 天府 | — |
| 辰 | 疾厄 | 太阴 | — |
| 巳 | 财帛 | 廉贞、贪狼 | 右弼、天马 |
| 午 | 子女 | 巨门 | 天魁 |
| 未 | 夫妻 | 天相 | 火星 |
| 申 | 兄弟 | 天同、天梁 | 铃星、陀罗 |
| 酉 | 命宫 | 武曲、七杀 | 左辅、禄存、地劫 |
| 戌 | 父母 | 太阳 | 擎羊 |
| 亥 | 福德 | — | — |

## Sensitivity: civil-time Hai (亥) chart

| Branch | Palace | Major stars | Selected minor stars |
| --- | --- | --- | --- |
| 子 | 官禄 | 天机 | 地空 |
| 丑 | 仆役 | 紫微、破军 | — |
| 寅 | 迁移 | — | 天钺 |
| 卯 | 疾厄 | 天府 | 文曲 |
| 辰 | 财帛 | 太阴 | — |
| 巳 | 子女 | 廉贞、贪狼 | 右弼、天马 |
| 午 | 夫妻 | 巨门 | 天魁 |
| 未 | 兄弟 | 天相 | — |
| 申 | 命宫 | 天同、天梁 | 火星、陀罗 |
| 酉 | 父母 | 武曲、七杀 | 左辅、禄存、铃星 |
| 戌 | 福德 | 太阳 | 地劫、擎羊 |
| 亥 | 田宅 | — | 文昌 |

The table is transcribed from [Phase XLVII branch-indexed adjudication](../evidence/phase47-palace-adjudication.json), which compared iztro with a separately implemented Python engine. **One unresolved school/implementation placement difference remains for 火星 (Mars)**: the listed minor-star locations follow the canonical iztro chart, not a claim that the two engines agree on that star. See [Mars root cause](../evidence/phase47-mars-root-cause.json). The tables do not include every ancillary star, annual cycle, or interpretation layer.

## How the natal reading changes with birth-hour policy

### Identity / Life Palace (命宫)

- **Xu primary:** 武曲 (Wu Qu) and 七杀 (Qi Sha), with 左辅 (Zuo Fu), 禄存 (Lu Cun), 地劫 (Di Jie). In common Zi Wei symbolism, Wu Qu is associated with practical resolve, management and resources; Qi Sha with decisive change, independence and risk. This suggests an **action-and-responsibility** reading, moderated by support/resource symbolism. It is a traditional reading, **not a measured personal trait**.
- **Hai sensitivity:** 天同 (Tian Tong) and 天梁 (Tian Liang), with 火星 and 陀罗 in the canonical engine. Tian Tong is commonly read through comfort, goodwill and adaptation; Tian Liang through protection, principle and guardianship. This produces a **care-and-principle** emphasis instead. Because 火星 placement differs between engines, do not lean on its location for a definitive character conclusion.

### Career / Work Palace (官禄)

- **Xu:** 紫微 (Zi Wei) and 破军 (Po Jun). A conventional contrast between **leadership/organization** and **restructuring or disruption**.
- **Hai:** 天机 (Tian Ji). A conventional focus on **planning, intelligence, adaptation and problem solving**.

### Property / Foundations Palace (田宅)

- **Xu:** 天机 (Tian Ji), 文昌 (Wen Chang). Symbolically, planning and study associated with home, property and foundations.
- **Hai:** no major star in the limited compared list, with 文昌. An empty major-star list does **not** mean an empty or negative palace; traditional readings use additional relationships and opposing palaces.

### Wellbeing / Health Palace (疾厄)

- **Xu:** 太阴 (Tai Yin). Traditionally linked with inwardness, cycles, receptivity and reflection; **not a medical assessment**.
- **Hai:** 天府 (Tian Fu), commonly associated with stewardship and preservation.

## What is actually established

**Calculated:** birth-policy-specific palace names, major-star placements and selected minor-star placements under the named canonical engine, compared with a third-source engine as documented.  
**Interpreted:** the symbolic associations above, which still need systematic, school-specific source citations.  
**Not established:** empirical accuracy of the personality readings, medical conclusions, future events, or independence of every historical formula.

## Comparison with Kushi's 9–9 Fire

Kushi's 9 Fire year and 9 Fire month describe **visibility, expression and illumination** in his symbolic framework. The **Xu** Zi Wei Life/Career reading emphasizes **decisiveness and restructuring**, which is a *different kind of claim*, though both can be narrated as outward agency. The **Hai** Life/Career reading emphasizes **protection and planning**, which overlaps differently with Kushi's interpretive vocabulary. Neither overlap validates the other system.

**Important:** Do not choose Xu or Hai because its description sounds more flattering or recognizable. The project selects Xu by its explicit apparent-solar convention; Hai remains the transparent sensitivity check.

## Birth-year transformation layer

The [1991 辛 four-transformations reading](ziwei-birth-transformations.md) maps 巨门化禄, 太阳化权, 文曲化科 and 文昌化忌 into both charts. The **文昌化忌 Property Palace** placement persists under both birth-hour conventions.

## Life Palace network: 三方四正

The [four-palace Life/Career/Wealth/External World comparison](ziwei-life-trines-opposition.md) derives the Xu and Hai trines and opposite palace from the natal evidence, with separate symbolic interpretations.

## Next research steps

1. Add primary school-specific references for each star/palace interpretation, including how opposing palaces and four transformations modify the reading.
2. Extend the now-mapped birth-year four transformations with sourced lineage-specific interpretations.
3. Keep natal interpretations separate from the monthly 2027–2029 and 2035–2038 markers.
