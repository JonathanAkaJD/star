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
