# CSS validation protocol

Freeze the production build, collector, page scorer and known development input digests before selecting new cases. Keep the original thresholds and labels throughout. Record package name, version, path and expected identity before running the collector. Exclude missing files, exact development repeats and exact repeats within the sample in input order. Report exclusions separately.

- Run Chromium on a blank page with one local stylesheet at a neutral URL. Block other traffic. No vendor scripts, class-bearing markup or vendor URL clues.
- Compare the same loaded CSSOM with the pattern index disabled and enabled. Also run with only the new CSS fingerprints. Preserve all findings and record incomplete CSS access.
- A target counts as detected at Probable or Confirmed match. Report full distributions separately from partial builds. Count known partial builds as positive for their source library even if a relevant component is absent. Score neither target on unrelated controls as a correct abstention. Flag any additional target on positive cases.
- One artifact is one case. Releases and variants are correlated. Inspect overlap of matched pattern sets separately from byte-level duplication. Do not treat this sample as a population estimate or use it to tune rules.

## Prespecified release sample

This run uses a fixed selection by the implementer. No independent author is claimed. Select Element Plus minor releases at four-minor intervals beginning at 2.0.0 and ending at 2.12.0. Use the complete theme and every published theme-chalk/el-*.css component file in those releases. Bootstrap spans 3.4.1 and the first stable releases of 4.0, 4.5, 5.0 and 5.2. Include the full minified file and both grid and reboot minified variants where published. Select the external controls in controls.json before scoring. Retain every eligible partial build even if its component is known to be outside the fingerprint set.
