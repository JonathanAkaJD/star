# Phase XLVIII: Traditional-rule monthly traversal, independent implementation

**Status: IMPLEMENTED; comparison required; not a claim of independent historical source provenance.**

## Non-code rule sources

1. The *Zi Wei Dou Shu Quan Shu* Dou Jun mnemonic as reproduced at https://zhizhou.app/method/ziwei-doujun and traditional instruction at https://www.ziweicn.com/s/ziweidoushujingcheng/091.html: start at annual Tai Sui, reverse-count birth lunar month, forward-count birth hour to Dou Jun; each subsequent lunar month advances one palace.
2. Historical teaching notes at https://cc.cust.edu.tw/~wtcbee/index.files/teaching/98-1/Geomancy2/lesson/21 : same backward-month / forward-hour procedure, worked example.
3. https://www.ziweicn.com/ziweirumen/ziweijichu/3085.html : month-stem via Five Tiger Rule; leap-month first half prior, second half following; notes competing all-next-month convention.
4. https://www.ziweicn.com/yiyuxinshu/baijiazatan/4060.html : ten-stem four-transformation table, including Ren -> 左辅 化科; other schools differ, notably Geng.

## Implementation separation

`audit/phase48-independent.mjs` generates every Chinese-calendar lunar-month start for 2017–2051 with the JavaScript runtime's ICU Chinese calendar, **not** lunar-lite, iztro or x-iztro. It also generates leap-month day-16 transition records under the half-split school rule. It computes monthly palace via direct counting from the traditional mnemonic, month stem from the Five Tiger rule, and Ke star from an explicit ten-stem table. Only after all independent rows are produced does it load the frozen `evidence/phase43-periodicity.json` to compare every dated index/stem/Ke record for Xu and Hai.

The baseline may have date disagreements at lunar-year boundaries, including 2027-02-06 (ICU identifies it as the final day of lunar 2026, not the first day of lunar 2027). **Retain and publish discrepancies**, do not patch independent calendar output to fit baseline. ICU calendar itself is an independent library implementation, not independent historical proof of an astronomical ephemeris.

## Open adjudication

- Full date-by-date comparison and reproducible CI results.
- Explain every date and field mismatch, especially leap-month transitions and 2027 boundary.
- Validate month-stem definition against both solar-term month pillars and lunar Five Tiger month stems; they are not automatically identical.
- Confirm primary-source genealogy of the traditional mnemonic and contested leap rules. Independent derivation of code is narrower than independently verified textual provenance.
- Phase XLVII independence gate remains **OPEN** until source genealogy and population comparisons are adjudicated.
