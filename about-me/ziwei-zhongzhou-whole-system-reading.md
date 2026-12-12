# Phase L: Zhongzhou full-system reading and separate verification gates

**2026-12-12 | Status:** interpretive synthesis completed from Phase XLIX verified star names; transformation and star-strength independent checks remain open.

## Evidence policy

[Phase XLIX successful CI](https://github.com/JonathanAkaJD/star/actions/runs/48958731713) verifies normalized major, minor, auxiliary names against pinned iztro 2.6.5 for both birth-hour policies, twelve palaces each. It does **not** establish a Zhongzhou-specific dignity table or independently test birth-year transformation metadata. This reading uses [archived chart rows](../original-artifacts/ziwei_verified_palaces.csv), [birth-year transformation evidence](ziwei-birth-transformations.md) and the [lineage comparison](ziwei-borrowing-lineage-comparison.md). A Wang Tingzhi online transcription is not authenticated to original print; therefore descriptions below are explicitly **Zhongzhou-inspired whole-system applications**, not certified quotations of Wang's interpretation of these combinations.

## Xu (apparent solar-time primary)

### Friends / associates 仆役 寅

Resident: **文曲化科、天钺**, auxiliary **天喜、天刑、天伤**. Opposite Siblings 兄弟 申: **天同·天梁**, minor **铃星、陀罗**, auxiliary **红鸾、天巫、天空、孤辰**.

A simple major-star reading emphasizes care, accommodation and protective principles. The fuller reading adds **learning and reputation** (resident 文曲化科), assistance/opportunity (天钺), connection (天喜、红鸾), and an opposing vocabulary of friction, delays and solitude (铃星、陀罗、孤辰). Interpretive synthesis: *collaboration with a strong need for discernment, explicit expectations and thoughtful boundaries*. 天刑、天伤 should not be literalized as injury or legal outcomes. Opposite stars remain in 申; they are borrowed interpretive context only.

### Inner resources 福德 亥

Resident auxiliary: **龙池、旬空、天哭**, no resident major/minor stars in the verified CSV. Opposite Wealth 财帛 巳: **廉贞·贪狼**, minor **右弼、天马**, auxiliary **天贵、天福、空亡**.

The simple reading invokes desire, complexity and engagement; the fuller system adds assistance, movement and resource motifs (右弼、天马、天贵、天福) together with incompleteness or emotional sensitivity motifs (旬空、空亡、天哭). Interpretive synthesis: *a lively inner appetite for meaning and creation, coupled with periods of reassessment*. This is not a clinical or event prediction.

## Hai (civil-time sensitivity chart)

### External World 迁移 寅

Resident **天钺**, auxiliary **天喜、恩光、天刑**. Opposite Life 命宫 申: **天同·天梁**, minor **火星、陀罗**, auxiliary **红鸾、天巫、天空、孤辰**.

The opposite major pair evokes protective and principled engagement; resident 天钺、恩光 add assistance/recognition motifs, while 陀罗 and potentially 火星 complicate movement and transitions. Interpretive synthesis: *external opportunities shaped by support networks, with patience and careful timing as recurring motifs*. **火星 placement differs in the independent third-source engine**, so it must not anchor a strong conclusion.

### Property / foundations 田宅 亥

Resident **文昌化忌**, auxiliary **龙池、旬空、天哭**. Opposite Children / creative output 子女 巳: **廉贞·贪狼**, minor **右弼、天马**, auxiliary **台辅、天福、空亡**.

The opposite system supplies creativity, movement and assistance motifs. Resident 文昌化忌 points, within the project's Xin-year convention, to recurring attention around documentation, planning and foundations. Interpretive synthesis: *the tension between imaginative expansion and the work of maintaining clear structures*. This is not a property-loss prediction. Notably, **文昌化忌 remains in the Property Palace in both hour conventions**, even though its branch differs.

## Separate gate A: transformation annotations

**Already supported by earlier evidence, but not independently checked in Phase XLIX:** Xin-year mnemonic 巨门禄、太阳权、文曲科、文昌忌. The archived CSV labels only 文曲化科 and 文昌化忌 in the minor-star field; 巨门化禄 and 太阳化权 are **not annotated in its major-star column**. Consequently **the CSV alone is not a complete transformation metadata source**. Test all four natal stars' engine `mutagen` values separately, including both major and minor arrays, and cross-check the project's Xin-year mapping. Preserve discrepancies, especially differing school conventions. Do not treat month-specific transformations as natal.

## Separate gate B: star strength / dignity

The archived CSV has **no brightness, dignity, temple, or star-strength column**. Phase XLIX compares star **names only**, so it cannot validate `brightness` values or the Zhongzhou-specific rules for interpreting them. Extract engine `brightness` per star, preserve raw values and provenance, and research an authenticated Zhongzhou source for the exact dignity rules. Do **not** invent 旺/廟/陷 ratings, borrow strength multipliers, or infer that a star's location automatically establishes its dignity.

## Scope of confidence

1. **High within the tested engine:** 24-palace normalized major/minor/auxiliary star-name agreement.
2. **Established earlier under project convention:** Xin-year transformation star-to-palace assignments, pending separate metadata test.
3. **Interpretive, lineage-scoped:** whole-opposite-system reading of the four empty-major-star palaces.
4. **Open:** original-edition Zhongzhou verification, dignity/brightness equivalence, transformation metadata CI, independent auxiliary replication, 火星 school discrepancy.

Next: run dedicated transformation and brightness extraction in CI and retain full raw outputs, rather than assuming the Phase XLIX pass covers them.

## Phase L CI result and transformation adjudication, 2026-12-12

[Successful extraction run #48958882981](https://github.com/JonathanAkaJD/star/actions/runs/48958882981) ran pinned iztro@2.6.5 and emitted **66 stars per policy** with raw `mutagen` and `brightness` fields. Review of the job's JSON console output confirms the following **eight actual transformation metadata matches** (this is stronger than a mere successful extraction, although the workflow itself is not yet assertion-gated):

| Star | Expected | Xu palace / engine mutagen / brightness | Hai palace / engine mutagen / brightness |
|---|---|---|---|
| 巨门 | 禄 | 子女 / 禄 / 旺 | 夫妻 / 禄 / 旺 |
| 太阳 | 权 | 父母 / 权 / 不 | 福德 / 权 / 不 |
| 文曲 | 科 | 仆役 / 科 / 平 | 疾厄 / 科 / 旺 |
| 文昌 | 忌 | 田宅 / 忌 / 得 | 田宅 / 忌 / 利 |

**Interpretation:** All four Xin-year natal `mutagen` assignments agree with expected values in both birth-hour policies, and the Property-palace 文昌化忌 invariant is confirmed in the engine's own metadata. `brightness` is an **engine-reported value** and has not been checked against a primary Zhongzhou dignity table; the single-character value `不` is preserved literally rather than guessed into a longer traditional term. No lineage strength conclusion follows from the green extraction run.
