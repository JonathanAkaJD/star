# Original artifact preservation ledger

**2026-12-12. Recovery mode: evidence-first.**

## Physical archive verified

A local ZIP was inspected in the active conversation container at `/mnt/data/star_recovered_original_phase_artifacts.zip`. It contains **53 entries: 52 original research artifacts and `MANIFEST.json`**.

- **ZIP SHA-256:** `1a506eb03c12a3d876af0b0c002f93d208f420acf4758bd369491a768fb59d83`
- ZIP size: approximately 103 KiB compressed.
- `MANIFEST.json` contains per-artifact original filenames, byte lengths and SHA-256 digests.
- Original archive includes CSV, JSON, Python, JavaScript, TXT and nested ZIP files covering early Zi Wei research and Phase XXII–XXXII.
- The recovered ZIP itself has **not been uploaded to this GitHub repository**. Its existence as a ChatGPT conversation download is not equivalent to durable GitHub custody.

## Preservation policy

1. Preserve original bytes and filenames without editing or overwriting.
2. Store original artifacts under a dedicated immutable-source prefix, with manifest and checksums.
3. Maintain a separate interpretive reconstruction, never modify originals to make them agree with later findings.
4. Deduplicate only by cryptographic hash and preserve the relationship between duplicate filenames and archive sources.
5. After uploading, fetch back and hash-check every file against the manifest before declaring GitHub custody complete.
6. Keep repository private; do not publish or release original artifacts.

## Status

**Local recovery verified; GitHub raw-file upload pending.** Existing `docs/` and `evidence/` records are not a substitute for this missing original-byte deposit.

The archive may be downloaded from the ChatGPT conversation and the per-file checksums are retained inside it. Until a GitHub upload and fetch-back verification succeeds, do not describe the 52 originals as committed to GitHub.

## Upload progress, 2026-12-12

**11 of 52 original artifact files deposited and Git blob SHA checked against original ZIP bytes; 41 pending.** Files uploaded so far:

- `ziwei_phase31_summary.csv`
- `ziwei_2027_phase25_complete_traversals.csv`
- `ziwei_phase32_candidate_verdicts.csv`
- `ziwei_2027_2028_phase29_normalized_summary.csv`
- `ziwei_2027_circuit_monthly_summary.csv`
- `ziwei_2027_phase27_circuit_summary.csv`
- `ziwei_2028_phase28_cross_year_summary.csv`
- `ziwei_2027_phase26_traversal_filters.csv`
- `ziwei_2027_phase22_edge_activations.csv`
- `ziwei_2027_phase22_monthly_summary.csv`
- `ziwei_2027_phase24_consecutive_transitions.csv`

Two initial transfers introduced CRLF differences; these were corrected in GitHub and their Git blob SHAs rechecked against the original ZIP. Original nested ZIP binaries and larger CSVs remain to be deposited. No original files have been intentionally edited as research data.

## Continued preservation pass, 2026-12-12

**17 of 52 original files committed with matching Git blob SHA-1; 35 still pending.** This pass added:

- `ziwei_2027_2028_phase29_phase_offset_baseline.csv`
- `ziwei_2027_directional_network_audit.csv`
- `ziwei_2027_monthly_circuit_transformation_map.csv`
- `ziwei_2027_phase25_directional_transitions.csv`
- `ziwei_2027_phase27_exact_delayed_traversals.csv`
- `ziwei_2027_reciprocity_verified.csv`

The six final Git blob hashes were independently calculated from ZIP entry bytes and compared with GitHub's fetched blob SHAs. Three files required restoration of original CRLF line endings before their hashes matched. This is an incremental checkpoint, not completion of full archive custody.

## Foundational artifact deposit, 2026-12-12

**21 of 52 original artifacts now committed and Git blob hash-verified; 31 pending.** Four additional original-byte deposits: `ziwei_four_layers_verified_crosswalk.csv`, `ziwei_auxiliary_comparison.csv`, `ziwei_annual_palace_overlays_2026_2027.csv`, and `ziwei_auxiliary_audit.py`. The original Python source was preserved unchanged, including its historical assumptions and output paths. All four GitHub blob SHA-1 hashes match the recovered ZIP entries.

## Recovery deposit checkpoint, 2026-12-12

**25/52 original files now uploaded and checked against recovered ZIP Git blob SHA-1; 27 pending.** Newly deposited: `ziwei_phase32_run_instructions.txt`, `ziwei_phase32_independent_verification_status.csv`, `ziwei_2027_life_centered_temporal_ranking.csv`, and `ziwei_2027_phase26_transition_filters.csv`. The latter two required line-ending correction to match the original bytes. Phase XXXII's historical UNVERIFIED statuses are preserved as-is, not rewritten to reflect subsequent engine verification.

## Source-code preservation checkpoint, 2026-12-12

**27 of 52 ZIP members are now present in `original-artifacts/` with matching Git blob SHA-1; 25 remain pending.** Newly deposited original JavaScript runners: `ziwei_phase32_engine_runner.mjs` (Git SHA `cd8eeaa270b8bca1ba2f434572052efdbb41bb4d`) and `ziwei_phase32_verified_runner.mjs` (Git SHA `450ce6af2d9708bd40cc4f591c7f3d3d9b07b97f`). Their GitHub fetched hashes were checked against the original ZIP entries. The outstanding set includes original engine ZIP binaries and larger CSV datasets. No release or repository visibility change.

## Next original-file deposit, 2026-12-12

**30/52 original artifacts are now committed and verified by comparison of GitHub blob SHA-1 with the original ZIP entry's Git blob SHA-1; 22 remain pending.** This pass added `ziwei_2028_phase28_exact_edge_calendar.csv`, `ziwei_2027_phase23_exact_edge_four_layer.csv`, and `ziwei_auxiliary_comparison.json`. The JSON trailing newline was removed to match the original bytes. These are verified raw-source deposits, not reconstructed results.

## Verified calendar and matrix deposits, 2026-12-12

**33 of 52 original ZIP members now deposited and byte-verified by Git blob SHA-1; 19 remain.** Added: `ziwei_phase31_dated_lunar_calendar_2027_2031.csv` (`74bcfb6ffcba9106cf2be2e4bb2c5e0d495d2b9a`), `ziwei_dated_monthly_calendar_2026_2027.csv` (`929b4018ab25c9cbebd4110fb144c10a67df4965`), and `ziwei_2027_four_layer_interaction_matrix.csv` (`d203d1bccee7884735d86a50c15bf18d5cd2afcd`). One attempted deposit of `ziwei_phase30_60_configuration_baseline.csv` produced a different Git hash and was immediately deleted rather than retained as an original. The genuine ZIP member remains in the recovered archive, awaiting byte-faithful transfer. No repository visibility changes or releases.

## Original edge datasets checkpoint, 2026-12-12

**35/52 recovered original files have now been committed with verified matching Git blob SHA-1; 17 remain.** This pass added `ziwei_2027_phase24_full_edge_timeline.csv` (blob `5f09aaf90181d418f2467c4b72f4de42c4b0320e`) and `ziwei_phase31_exact_edge_activations.csv` (blob `d5072ff7bbaa70c68cf465d66d79cc216ceaf1df`). For both, the file-reader's synthetic index column was removed and the original CRLF bytes restored; the resulting GitHub blob hashes match the archived originals.

## Flying-transformation source checkpoint, 2026-12-12

**36 of 52 original artifacts deposited with matching Git blob SHA-1; 16 pending.** Added `ziwei_2027_palace_flying_transformations.csv`, verified as Git blob `23a8ada6daf2e55a21eeb3a35fda4251a73c44e5`. Attempts to transfer `ziwei_2027_four_layer_life_centered_activation.csv` through the parsed file reader failed byte-identity checks for both LF and CRLF reconstructions; both attempted GitHub files were deleted. Its original remains in the ZIP archive and is not counted as preserved in GitHub.

## Cross-year and verification audit checkpoint, 2026-12-12

**39/52 original ZIP files deposited and verified by exact Git blob SHA-1; 13 remain.** Added `ziwei_2028_phase28_cross_year_exact_traversals.csv` (`18702d88832e8998cf1c18dea30dfc0604aa6b18`), `ziwei_monthly_2026_2027_verified.csv` (`59eba4a4192717f238d8e8a0bd7d850a44bc7458`), and `ziwei_phase32_execution_audit.csv` (`8bcddb84e3b8a3561c14f2f294dbf8cb7e13ad76`). The last is preserved with its historical blocked-engine audit state, not retrospectively altered. A retry of `ziwei_phase30_60_configuration_baseline.csv` failed exact hash verification and its attempted upload was removed; it remains pending. Repository privacy and release status unchanged.

## Recovered original circuit-state values, 2026-12-12

**40/52 originals now committed with matching Git blob SHA-1; 12 remain.** `ziwei_2027_four_layer_life_centered_activation.csv` was recovered byte-for-byte (`6bdab88ef05f0836bd39b58b9626841adfadb439`). The parsed spreadsheet had silently replaced original literal `None` circuit-state values with empty cells. Restoring those values and CRLF endings yielded the exact archived blob hash. The original was uploaded and fetched for verification; no mismatching copy remains.

## Phase XXXI traversal original preserved, 2026-12-12

**41/52 original files preserved and verified; 11 remain.** Uploaded `ziwei_phase31_traversals_from_2027.csv` with exact original Git blob `075f4188930b9983de77cca6c4971920283dffc4` and verified it after GitHub fetch. A separate attempted transfer of `ziwei_2027_san_fang_si_zheng_integrated.csv` did not match the archived blob and was deleted; that file remains pending. The recovered ZIP continues to be the source of truth.

## San Fang Si Zheng exact recovery, 2026-12-12

**42/52 recovered original artifacts now preserved with exact Git blob SHA-1; 10 remain.** Added `ziwei_2027_san_fang_si_zheng_integrated.csv`, verified SHA `49d19b2f5e89cd711b43ce21b964ecf7d64ef028`. The original uses LF line endings, unlike many other archived CSVs using CRLF. Preserving LF produced the exact source hash. Phase XXX configuration baseline still requires exact-byte recovery.

## Temporal pure-circuit recovery, 2026-12-12

**43/52 originals preserved and verified; 9 remain.** Added `ziwei_2027_temporal_pure_circuit_activation.csv`, matching original Git blob `3e447aff04307c72220a70bec0bb434d8bbf0b24` exactly after restoring original CRLF line endings. No original source was overwritten.

## Original verified-palaces source, 2026-12-12

**44/52 original recovered files preserved with exact blob verification; 8 pending.** Added `ziwei_verified_palaces.csv` with exact SHA `7ee6e7d6b9d3de137561a68dc83e8495a0f154cb`, preserving the original Xu/Hai chart comparison data.

## Phase XXX configuration baseline exact recovery, 2026-12-12

**45/52 original files preserved with verified exact Git blob SHA-1; 7 pending.** Added `ziwei_phase30_60_configuration_baseline.csv` with SHA `eb5b07ccac52b7d4b6f26743a58f0bc688d8f215`. Earlier reconstruction failures were due to spreadsheet parser coercion of integer-valued delay cells (e.g., `15` to `15.0`); restoring source integer formatting and CRLF yielded byte identity.

## Large 2027 circuit datasets preserved, 2026-12-12

**47/52 recovered originals now deposited and byte-verified; 5 pending.** Added `ziwei_2027_closed_circuits.csv` (Git blob `184463b550b77f7ee019b7d0f65cb54edc88cb9c`) and `ziwei_2027_transformation_specific_circuits.csv` (Git blob `849a85f933c024c3fe5e45e87ccd3f16b81cc74b`). Both were verified against original ZIP source hashes after GitHub fetch. Outstanding are the large Phase XXX configuration traversal CSV and four binary ZIP archives. The parsed file reader only returned a partial Phase XXX traversal dataset; no incomplete upload was made.

## Remaining-five source integrity manifest, 2026-12-12

The 47/52 verified count is unchanged. The five outstanding original files have been independently read from the recovered ZIP, with exact byte lengths, SHA-256 checksums and expected Git blob SHA-1 values recorded below. These entries are **not** claims that the files have been uploaded.

| Outstanding original | Bytes | SHA-256 | Expected Git blob SHA-1 |
|---|---:|---|---|
| `ziwei-dated-results.zip` | 15357 | `09a8dd361f51168b787d90871f082f15744ea7d4506eafe6b5993f73be63abbe` | `b9d174dcaeffd669f04d8b05e07217c0fe968514` |
| `ziwei-monthly-results.zip` | 15095 | `8dcf0e51810bee24f5b037d6026eb642974fbfb541d0953ba7339b0b11c5a7cd` | `126d0807ebccbd7af13d4ca8c618106d4c316491` |
| `ziwei-results.zip` | 13339 | `98b54ac872ccb79e4ea6e21210589595d427f7b21e6902ad0c20344595bd2ca1` | `904746e0210eec47670cd9a7ec1dec43e19e4f63` |
| `ziwei_engine_audit_bundle.zip` | 4787 | `cc46a771864ce1e1332d8d9577672e121365c981a5f40928f1aeca7227b7ec39` | `ed151416d1fc1457a54ccfe4e85e91ede74881fd` |
| `ziwei_phase30_60_configuration_traversals.csv` | 139331 | `8867f3346e12c8cc00f26bad1cff0cc1561818121aa91e24144f994620ad6ef1` | `e07810eb7b387c5c55253834ec7624a4f7ccf0cd` |

The CSV contains 1537 physical lines including header, while the indexed file reader exposes only the first 1000 data rows. GitHub's low-level create_blob operation accepts base64 for binary data, but a verified end-to-end transfer of these original bytes is still pending. Do not substitute partial or reserialized contents.

## Binary-safe completion utility, 2026-12-12

Preservation count **remains 47/52**. Added `scripts/restore-original-artifacts.py`, a GitHub Git-objects API uploader that reads the original recovery ZIP without reserializing, checks existing files by exact Git blob SHA, uploads missing binary/CSV entries using base64 blobs, creates one non-force commit, and verifies the resulting tree. It requires an authorized GitHub token and access to the recovered ZIP at execution time; **the utility has been committed but has not yet been executed against GitHub**. No claim of 52/52 preservation is made. Do not expose GitHub tokens in chat or repository files.

## Recovery completed: 52/52 originals verified (2026-12-12)

**COMPLETE.** GitHub Actions run [48953166860](https://github.com/JonathanAkaJD/star/actions/runs/48953166860) finished successfully. The workflow extracted `star_recovered_original_phase_artifacts.zip` from the user-uploaded `star_recovery_finish_bundle.zip`, checked every existing original for byte equality, restored the five missing originals, and independently verified all **52/52** resulting files against the recovered source archive. A subsequent GitHub Contents API inspection confirmed exactly 52 files in `original-artifacts/`; all five previously outstanding entries match their expected original Git blob SHA-1 hashes and byte sizes. No original was overwritten with divergent content.

**Visibility notice:** During this verification, GitHub's API reported repository `JonathanAkaJD/star` as `private: false` (public). The recovery process did not change visibility. The repository owner should review its visibility settings promptly if private custody is intended.
