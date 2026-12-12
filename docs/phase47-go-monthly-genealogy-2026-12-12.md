# Phase XLVII monthly-index source genealogy | 2026-12-12

**Result: candidate Go monthly algorithm is explicitly iztro-aligned, therefore NOT an independent replication witness.** This is a source-code adjudication, not a newly executed full-population comparison.

Repository: `dawang20250107/ziweidoushu`; inspected default-branch tree SHA `947166fc45cd7c8c0849da1bd870f570972a7172`. Read `internal/ziwei/horoscope.go` and `internal/ziwei/sihua.go` through GitHub file API.

## Exact source observations

- `horoscope.go` opening comment explicitly states its fortune-scope convention agrees with **iztro 2.5.8 horoscope()**. Its monthly branch calculation at lines 148–163 is:
  `yearlyIdx := branchToPalaceIndex(yearBranch)`;
  `monthlyIdx := fix12(yearlyIdx - (c.LunarInfo.LunarMonth + birthLeapAdd) + birthHourBranch + (target.LunarMonth + targetLeapAdd))`.
  It then calls `buildScope("流月", palaceIndexToBranch(monthlyIdx), monthStem, monthBranch, true)`.
- The same file explicitly says its placement ordering agrees with `iztro horoscopeStar.js` (line 210). This is affirmative derivation/alignment evidence, not merely a shared output fixture.
- `sihua.go` implements `LiuYueStemIndex(yearStem, month)` using the 五虎遁 rule and `LiuYueSiHua`, but these do not establish independently derived palace traversal.
- `internal/ziwei/testdata/iztro_golden.json.gz` is present. Together with explicit code comments, this disqualifies this candidate as an independent mathematical witness for Phase XLVII, even if a future output comparison agrees exactly.

## Comparison semantics that still need to be proved

Phase XLIII uses `astro.byLunar(...).monthlyList(year,true)` with `index` and `mutagen[2]`, and dates monthly entries through `lunar-lite`. The Go code instead computes `GenerateHoroscope` for a target solar date, uses lunar month plus birth-hour and leap offsets for a branch, and uses `target.Pillars.Month` for its monthly stem. Before any comparison, verify that the two APIs' month boundaries, stem definitions, branch/index coordinate systems, leap policy, and transformation meanings are equivalent. No claim of equivalence is made here.

## Scientific decision

- Go source genealogy for monthly traversal: **DERIVATIVE / EXPLICITLY IZTRO-ALIGNED**.
- TypeScript ZakFong monthly leap convention: **EXPLICITLY REFERENCES IZTRO**, independent derivation unresolved for remaining algorithms.
- Independent full-population monthly replication: **NOT EXECUTED / BLOCKED**.
- Phase XLVII: **OPEN / PARTIAL**.

Next research: locate a genuinely independent traditional monthly Zi Wei palace algorithm with documented primary rules and month-boundary conventions; implement and pin a clean-room engine from that specification, then enumerate the entire 2017–2051 population and publish mismatches, not merely highlighted sequences.
