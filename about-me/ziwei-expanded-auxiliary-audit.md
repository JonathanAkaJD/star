# Recovered auxiliary-star chart: expanded empty-palace audit

**2026-12-12 | Evidence recovery.** The repository already contains a **twelve-palace auxiliary-star table for both Xu and Hai**: [original-artifacts/ziwei_verified_palaces.csv](../original-artifacts/ziwei_verified_palaces.csv). This is richer than the Phase XLVII branch-adjudication summary, which included only major and selected minor stars. We therefore **do not need to claim that the full auxiliary layer is unavailable**. However, the CSV's provenance and exact iztro full-serialization equivalence are not established by this inspection.

## What was recovered

The CSV includes 12 rows for Xu and 12 for Hai, with columns `hour, branch, palace, major, minor, auxiliary, decade`. It also records selected transformations inline. An older [auxiliary comparison JSON](../original-artifacts/ziwei_auxiliary_comparison.json) explicitly describes its method as a **Python transcription of selected iztro location formulas, not an iztro engine execution**. Do not treat that separate auxiliary comparison as independent natal-engine replication.

## Four empty-major-star palaces with their actual resident auxiliary stars

| Chart | Empty-major-star palace | Resident minor | Resident auxiliary | Opposite palace and major stars |
| --- | --- | --- | --- | --- |
| Xu | Friends 仆役 (寅) | 文曲化科、天钺 | 天喜、天刑、天伤 | Siblings 兄弟 (申): 天同、天梁 |
| Xu | Inner Life 福德 (亥) | None listed | 龙池、旬空、天哭 | Wealth 财帛 (巳): 廉贞、贪狼 |
| Hai | External World 迁移 (寅) | 天钺 | 天喜、恩光、天刑 | Life 命宫 (申): 天同、天梁 |
| Hai | Property 田宅 (亥) | 文昌化忌 | 龙池、旬空、天哭 | Children 子女 (巳): 廉贞、贪狼 |

## Opposite-palace auxiliary and minor stars: Zhongzhou whole-system borrowing reference

The next table expands the *opposite-palace reference system*, without relocating stars in the natal chart.

| Chart | Empty-major-star palace | Opposite minor stars | Opposite auxiliary stars |
| --- | --- | --- | --- |
| Xu | Friends (寅) | 铃星、陀罗 | 红鸾、天巫、天空、孤辰 |
| Xu | Inner Life (亥) | 右弼、天马 | 天贵、天福、空亡 |
| Hai | External World (寅) | 火星、陀罗 | 红鸾、天巫、天空、孤辰 |
| Hai | Property (亥) | 右弼、天马 | 台辅、天福、空亡 |

**火星 warning:** The canonical iztro-derived Hai position is 申, but the separately implemented third source's 火星 rule differs by one branch. That discrepancy remains unresolved as a school convention versus an implementation issue; do not make strong interpretive claims from it.

## Why the expanded data matters

- An “empty” major-star palace may contain multiple **auxiliary** stars as well as minor stars.
- A Zhongzhou-style whole-system borrowing reading references the opposite palace's **minor and auxiliary** stars, not merely its two major stars.
- The source table lists **age-decade ranges**, but those are not interpreted here; doing so would require checking decade direction, age convention and relevant timing overlays.
- The expanded list enables more specific lineage research, but does **not** establish a particular interpretation of each auxiliary star.

## Evidence status and limits

**Recovered and transcribed:** resident and opposite major/minor/auxiliary stars for the four empty-major-star cases, from an existing archived CSV.

**Not newly proven:** that this CSV is a lossless full iztro `palaces` serialization; that every auxiliary star in a chosen Zhongzhou lineage is covered; whether school-specific star dignity and borrowing weights agree; independent reproduction of all auxiliary placements. The project previously established scoped major/minor agreement and some separate auxiliary formula checks, which is not equivalent to full auxiliary equivalence.

**Next verification:** execute the pinned iztro@2.6.5 natal engine for both hour indices, serialize **every** palace's major, minor and adjective/auxiliary star arrays, then compare branch-by-branch with the archived CSV, preserving discrepancies. Also examine the original archived engine-runner source to establish the data's provenance before labeling it canonical.

## Phase XLIX confirmation, 2026-12-12

[GitHub Actions run #48958731713](https://github.com/JonathanAkaJD/star/actions/runs/48958731713) **passed** after fixing the star-name annotation stripping regex. The archived 24-palace major/minor/auxiliary name arrays now match a fresh pinned iztro@2.6.5 execution under the runner's orthographic normalization. This is not independent third-engine auxiliary replication and does not test transformation tags as separate fields.
