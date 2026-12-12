# Star | Birth-System Research Archive

Star is the **private, version-controlled research record** for a personal investigation that began with a question about Michio Kushi, birthdays, and the calculations used in Nine Star Ki. It expanded into a comparative study of traditional birth-based systems, with a reproducible Zi Wei Dou Shu computational audit.

## Personal findings

**[About Me: profiles, traditional interpretations, and personal discovery log](about-me/README.md)** is the dedicated, readable home for what this research says about the subject. Technical audits and raw evidence remain in their existing locations.

## Start here

- [Research charter and original question](docs/research-charter.md)
- [Canonical birth data and calculation conventions](docs/birth-inputs.md)
- [Nine Star Ki and cross-tradition synthesis](docs/tradition-synthesis.md)
- [Zi Wei Dou Shu evidence and findings](docs/ziwei-findings.md)
- [Research chronology and decisions](docs/research-log.md)
- [Historical recovery: omitted early work](docs/historical-recovery.md)
- [Phase-by-phase reconstruction I–XLIV](docs/phases-i-xliv-reconstruction.md)
- [Recovered original transformation and baseline tables](docs/early-primary-artifact-details.md)
- [Precision reconstruction of pre-XXII computational lineage](docs/precision-pre22-lineage.md)
- [Phase I–XXI original-message provenance search](docs/phase-i-xxi-message-provenance.md)
- [Evidence index, verification and maintenance](docs/evidence-index.md)

## Evidence policy

**Computational verification is not predictive validation.** A PASS means the documented assertions passed for the stated engine, inputs and method. Symbolic interpretations are recorded as interpretations, not empirically established traits or future events. Distinguish source-backed claims, calculations, interpretive hypotheses, and open questions.

## Reproducibility

The GitHub Actions workflow [ziwei-audit.yml](.github/workflows/ziwei-audit.yml) executes the JavaScript audits under [audit/](audit/) and archives passing JSON reports in [evidence/](evidence/). Its trigger includes changes to the workflow and audit scripts; changes to research prose alone do not run the computational suite. Phase evidence must not be described as archived until the file is present on the default branch.

## Scope and stewardship

Keep the repository private. Preserve prior evidence and decisions; record corrections and supersession explicitly rather than silently rewriting the history. Update this documentation whenever the research advances.
