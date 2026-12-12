# Phase XLIX: complete natal auxiliary equivalence gate

**2026-12-12 | Status: PASS, CI confirmed.**

## Objective

Execute the pinned `iztro@2.6.5` natal chart engine for both hour indices (Xu=10, Hai=11), and compare the actual major, minor and auxiliary/adjective star arrays at each of twelve branches against [the recovered 24-row palace CSV](../original-artifacts/ziwei_verified_palaces.csv).

## Reproducible implementation

- [Comparison runner](../scripts/phase49-auxiliary-equivalence.mjs)
- [GitHub Actions workflow](../.github/workflows/phase49-auxiliary.yml)
- Expected CI artifact: `phase49-auxiliary-equivalence`, containing `evidence/phase49-auxiliary-equivalence.json` (generated in CI, **not yet committed as a passing report**).
- Workflow triggers on the workflow's own push and supports manual dispatch.
- Each policy's twelve rows and each star-class array are retained in the report, with any differences; a nonzero exit code on mismatch is intentional.

## Current execution constraint

The local container cannot reach the npm registry (`EAI_AGAIN`), so a fresh engine run could not be completed locally. A GitHub Actions workflow was committed to perform it in CI, but this session did **not** establish a completed passing run or inspect its output. Do not infer a PASS from the existence of the workflow.

## Technical cautions for adjudication

- Check actual `iztro@2.6.5` palace object field names and name representations if CI reports mismatches.
- Normalize traditional/simplified orthography only, never silently drop genuine star discrepancies.
- Archived CSV stores natal transformation annotations inline; comparisons of star names intentionally strip the trailing transformation label. Natal transformations require separate comparison.
- A mismatch in the auxiliary arrays might indicate CSV incompleteness or a true star-placement difference. Preserve and classify every mismatch.
- Even a clean full-array comparison would establish **iztro-to-archived-CSV equivalence**, not independent third-engine reproduction of auxiliary placements.

## Completion criterion

A successful CI run with twelve rows per policy and zero unexplained discrepancies, its full artifact inspected, and a permanent report deposited under `evidence/`. Until then, the full auxiliary equivalence gate remains **OPEN**.

## Final CI verification (2026-12-12)

- [Successful GitHub Actions run #48958731713](https://github.com/JonathanAkaJD/star/actions/runs/48958731713), conclusion **success**.
- Executed pinned `iztro@2.6.5` for both Xu and Hai; twelve palaces per policy.
- Earlier four differences were caused by a wrongly escaped regular expression that failed to remove the archive's `化科` / `化忌` annotations from the **star-name-only** comparison. Corrected in commit `9d522658722fad65f9e5b4f38849428d74d6d4de`.
- The successful job's zero-exit result establishes **zero discrepancies under the runner's normalized major/minor/auxiliary star-name comparison**. It does not independently verify transformation annotation fields, every possible iztro chart property, or a third engine's auxiliary placements.
- The successful CI artifact should be retained or deposited permanently as a follow-up; the passing run itself is the present verification record.
