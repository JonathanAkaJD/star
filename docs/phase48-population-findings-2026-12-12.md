# Phase XLVIII full-population result and unresolved date boundaries

GitHub Actions run: https://github.com/JonathanAkaJD/star/actions/runs/48956092585 — **completed success**. Evidence: `evidence/phase48-independent-traversal.json`. The workflow's success means the research comparison ran and wrote evidence; it does **not** mean full chart equivalence.

## Reproducible findings

The independent traditional-rule implementation generated **446 dated lunar-month / leap-half-month observations** for each birth-hour policy (Xu hour 10 and Hai hour 11) across 2017–2051. The baseline also has 446 per policy.

- **443 / 446 exact matching dates per policy**.
- **0 mismatches** across palace index, monthly stem, or 化科 star on those 443 date matches, per policy.
- **3 unmatched baseline dates and 3 independently generated dates per policy**, corresponding to three one-day offsets with matching stage/index/stem/Ke payloads:

| Baseline (lunar-lite / iztro pipeline) | Independent ICU Chinese calendar | Offset | Palace/stem/Ke |
|---|---|---|---|
| 2018-11-08 | 2018-11-07 | baseline +1 day | same |
| 2027-02-06 | 2027-02-07 | baseline -1 day | same |
| 2030-02-03 | 2030-02-02 | baseline +1 day | same |

The 2027 discrepancy occurs at lunar New Year; independently verify ephemeris and local time zone boundary. **Do not silently normalize dates or declare full date equivalence.**

## What this establishes

The traversal and selected transformation conventions can be generated from independently written textual rules and a separately implemented calendar library with matching stage/index/stem/Ke for the 443 common dates, and with the other three date-displaced rows needing boundary adjudication. This is materially stronger than recounting iztro-generated observations.

It does **not** prove independent historical provenance of the textual rules, that all Zi Wei schools agree, or that ICU and lunar-lite use identical astronomical reference meridians/time-zone rules. Nor does it prove full chart equivalence beyond these tested fields.

## Next gate

Investigate the three date offsets against a third authoritative lunar calendar or astronomical new-moon ephemeris, including UTC+8 date rules and the 2027 New Year boundary. Record a source-by-source decision and then rerun the complete population; preserve raw discrepancies. Phase XLVII independence gate remains open.
