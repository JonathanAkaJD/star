# Phase XLVII candidate-source screening | 2026-12-12

**Gate: PARTIAL / monthly independent replication BLOCKED.** This is a source-inspection checkpoint, not a full execution or a claim of independent mathematical validation.

## Pinned discovery observations

- `ZakFong/f-ziwei-doushu`, default-branch tree SHA `e478393ad6c865ad6270e978a3164d2f2cb5315b`. Inspected `lib/ziwei/algorithm.ts`, `lib/ziwei/sihua.ts`, and `lib/ziwei/yunxian-context.ts` through GitHub's file API.
- `algorithm.ts` explicitly says **"Keep iztro's established split rule"** for leap-month handling (days 1–15 prior month, later days following month). This is affirmative evidence of a documented iztro-derived *convention* in at least one subsystem. It does **not** establish that the entire engine is copied, but prevents treating its leap-month policy as an independent witness.
- `sihua.ts` exposes `getLiuYueStemIndex`, `getEffectiveLiuYueMonth`, and `getLiuYueSiHua`. These are relevant monthly transformation candidates, not yet a proven independently derived **monthly palace traversal** equivalent to Phase XLIII's `monthlyList(year,true)` index and `mutagen[2]` fields.
- `yunxian-context.ts` mentions flow-year/month/day/hour contexts, but a reference to a view/context is not evidence of equivalent monthly index calculations.
- `dawang20250107/ziweidoushu`, default-branch tree SHA `947166fc45cd7c8c0849da1bd870f570972a7172`, contains `internal/ziwei/horoscope.go`, `sihua.go`, and `testdata/iztro_golden.json.gz`. The named iztro golden fixture makes regression agreement potentially circular; source genealogy and any native monthly traversal must be inspected before eligibility.

## Scope and unresolved requirements

No independent monthly population was generated in this checkpoint. The frozen 2017–2051 denominator and Xu/Hai counts remain **inherited Phase XLIII results**, not newly independently replicated. A third engine must emit equivalent dated monthly palace index and transformation observations, with leap-month, boundary, school and provenance rules recorded, before enumerating all chronological stage triples and comparing all 30,938 observations.

**Next:** inspect pinned Go `horoscope.go` and TypeScript monthly palace-index implementation for exact field semantics; trace citations and dependencies; select a genuinely independent rule source, implement executable fixtures and negative controls, then run complete population and archive raw disagreements. Keep Phase XLVII OPEN.
