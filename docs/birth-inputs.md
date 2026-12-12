# Birth inputs and canonical conventions

## Supplied inputs

- Civil birth date: **1991-07-16**
- Recorded local clock: **21:43** (9:43 PM)
- Birthplace: **Fayetteville, North Carolina, USA**
- Historical time zone: **America/New_York**, daylight saving time (EDT, UTC−04:00)
- Corresponding UTC: **1991-07-17T01:43:00Z**
- Sex parameter used in the Zi Wei engine: **male**

These are sensitive personal inputs. Do not expand them with unrelated personal data.

## Time convention and sensitivity

- Recorded civil clock: 21:43, **亥 (Hai)** hour, index **11**.
- Standard-time clock after removing DST: 20:43, **戌 (Xu)** hour, index **10**.
- Approximate Fayetteville longitude used: −78.8784°.
- Approximate local mean solar time: 20:27, Xu.
- Approximate equation-of-time adjustment: −5.938 minutes.
- Approximate local apparent solar time: **20:22, Xu**.
- **Primary research convention:** local apparent solar time, Xu index 10.
- **Sensitivity comparison:** civil-clock Hai index 11.

This is a documented research choice, not a claim that every Zi Wei Dou Shu school mandates the same convention.

## Lunar conversion

Chinese lunar date: **1991 lunar month 6, day 5**, represented as `1991-6-5`. Conversion was independently reconciled using lunar-lite and the JavaScript Intl Chinese calendar, including reverse checks.

## Reproducible engine

`iztro@2.6.5`:

- Primary: `astro.byLunar('1991-6-5',10,'male',false,true,'zh-CN')`
- Comparison: `astro.byLunar('1991-6-5',11,'male',false,true,'zh-CN')`

Primary Life Palace index **7**; civil-clock comparison Life Palace index **6**.

## Sources

See [Phase XXXIX](../evidence/phase39-time-conventions.json), [Phase XL](../evidence/phase40-convention.json), and [Phase XLI canonical consolidation](../evidence/phase41-canonical.json).
