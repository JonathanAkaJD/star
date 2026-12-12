# Phase XLVIII: Official lunar-boundary adjudication (2026-12-12)

## Authority and decision

Primary authoritative source: **Hong Kong Observatory (HKO)** Gregorian–Lunar Calendar Conversion Tables, official government astronomy/calendar authority.

- 2018 lunar month 10 day 1: **2018-11-08**. HKO 2018 conversion table: https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2018e.pdf . Its November row has 24,25,26,27,28,29,30 on November 1–7 and 10th Lunar Month on November 8.
- 2027 lunar month 1 day 1: **2027-02-06**. HKO 2027 conversion table: https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2027e.pdf . Also official monthly astronomical almanac https://www.weather.gov.hk/en/gts/astron2027/files/2027cal02.pdf gives new moon February 6 **23:56 Hong Kong time**.
- 2030 lunar month 1 day 1: **2030-02-03**. HKO 2030 conversion table: https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2030e.pdf . The February row places 29 on Feb 1, 30 on Feb 2, and 1st Lunar Month on Feb 3. HKO's published lunar-new-year analysis also gives new moon Feb 3 **00:08 Hong Kong time**: https://www.weather.gov.hk/en/Observatorys-Blog/109092/No-Lunar-New-Year%E2%80%99s-Eve-on-the-30th-Day-for-Five-Consecutive-Years .

**Decision: HKO agrees with Star's frozen baseline on all three disputed dates.** The ICU Chinese calendar as evaluated in the Phase XLVIII independent runner differs by one day in those cases. Do not treat the ICU disagreement as a proof of wrong astronomy without examining ICU implementation, calendar settings and timezone; this decision selects the official HKO convention for Star.

## Execution protocol

`audit/phase48-independent.mjs` first generates **raw ICU** independent rows, and compares them unchanged to the frozen Phase XLIII baseline. It then creates a **separate HKO-adjudicated copy** of the generated rows, applying only the three source-anchored calendar date substitutions above; month/year/leap/day identity is asserted. It compares the entire 2017–2051 population again for both hour policies. The evidence JSON contains both raw and HKO-adjudicated comparisons, and the dedicated workflow fails if either HKO comparison is not exact.

The HKO reconciliation changes dates only, **never** the independently generated palace indices, month stems, or Ke transformations. This is authoritative-calendar normalization, not a claim that the raw ICU date engine is fully equivalent.

## Gate

A passing HKO-adjusted comparison demonstrates 446/446 dated **index/stem/Ke** agreement for each hour policy under the HKO calendar, but not full-chart or all-star equivalence, nor source-genealogy independence of every textual tradition. Phase XLVII remains open for those broader claims.
