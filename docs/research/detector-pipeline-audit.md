# Detector pipeline audit

The December 28 audit used `98e8a56` and Node 26.15.0. The experimental Formik candidate was separate at `6564064`.

## What failed

- Two successful Hydrogen freezes of an unchanged draft saved 13 and 15 cases. The smaller snapshot skipped the browser and failed handoff validation. Authors could discover this only after editing.
- Task banners polluted JSON. Page fixture receipts could be mistaken for full evaluation. Reviewers had to reconstruct changes from complete reports.
- Existing experimental corrections had no integration outcome that preserved an independent inconclusive verdict.
- Formik and Zustand each took four implementation rounds, with seven reviews between them. The first Zustand review caught 175 lost builds out of 837. Preserve independent challenges while reducing repeated setup and investigation.

## Changes to test

[Prepare and submit](../detector-handoffs.md) check the freeze and produce separate receipts and a review summary. The [batch protocol](contribution-trial.md#batch-handoffs) tracks application and mechanism diversity separately and records experimental corrections. [Build reuse](../detector-builds.md) avoids redundant installs and scanner builds when inputs match.

## Remaining measurement

Repeat the two assignments on fixed development inputs. Record phase times, cache hits, retries, interventions, model and reported usage. Separate wall time from summed worker time. The earlier trial lacks per-command timings and token costs. Leave unknowns explicit.

Verify worker independence and actual application behavior manually. Distinct role names and separate checkouts under one account cannot guarantee isolation. Exclude disclosed inputs from fresh evidence.
