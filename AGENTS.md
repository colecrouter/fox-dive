# Detector contributions

Prioritize trustworthy detection. A miss is preferable to a wrong attribution. Useful partial coverage is welcome. Choose the simplest reliable evidence, including reference fingerprints when appropriate. Match complexity to the value of the improvement.

Follow the [author path](CONTRIBUTING.md#catalog-changes), [profiles](docs/research/profiles.md) and [catalog format](catalog/README.md).

- Detect presence, including distinctive declarations before initialization. Verify ownership against plausible lookalikes and shared dependencies.
- Preserve source attribution, licensing and existing behavior unless intentionally correcting it. Add meaningful regression examples. Inspect reasons and secondary findings and report failed checks.
- When further work has diminishing returns, keep reliable gains and leave a short TODO describing the missed case and likely next step.
- Respect signing instructions and commit only on request.

Use [category expansion](.agents/skills/fox-dive-batch/SKILL.md) for ordinary batches. For [independent audits](.agents/skills/fox-dive-audit/SKILL.md), protect private inputs and scoring. Never tune labels or thresholds to pass or count disclosed failures as fresh evidence.

# Extension UI

[theme.css](apps/extension/ui/theme.css) defines the colours, text sizes, corners and spacing, with a note on what each is for. Use those values and the shared `.badge`. Do not add new tones, colours or sizes. If nothing fits, stop and show options before choosing one. Mention any visual change in the handoff.
