# htmx

Reviewed [publisher site](https://htmx.org/) and [reference](https://htmx.org/attributes/hx-get/) on 2026-12-20. Fixtures are original examples of the relevant markup.

The homepage pairs hx-boost with hx-ext. A single swap target can be a fragment without the library present.

Icon candidate from the publisher's HTML is [here](https://htmx.org/favicon.svg). No asset copied or rights assumed.

## Development trial, 2026-12-20 23:10 UTC

The [documentation](https://htmx.org/docs/) and local htmx.org 2.0.11 distribution supply CDN and module variants. A processed hx-on:click button gained its active class with no request attribute. The only evidence was the element's htmx-internal-data property. This private name could change and sampled nodes may miss the processed widget. Isolated boost and target controls each activated a weak check. The disclosed minified jsDelivr script miss was a missing resource rule.

Script checks use published dist paths on jsDelivr and unpkg. Timing cases simulate removed loaders. A URL cannot establish successful execution. Package lookalikes, query strings, wrong hosts, unrelated files and fetch initiators stayed negative.

Frozen cases began at 5/6 positives and 0/5 false positives, now 6/6 and 0/5. One rule iteration added 3/3 positives and 0/6 false positives, including local Chromium and synthetic timing cases. No regressions or secondary findings. Focused fixtures passed. All development cases covered. Independent coverage remains unknown.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/htmx.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Versioned cdnjs distribution coverage, 2026-12-26

Started at 06:35:38 UTC at revision fc173a1dfd0428b7bd09b0d9ad0cc2575983982f and catalog 9bc4d1197d82b37b. The fixed development set scored 9/9 positives and 0/11 false positives with Chromium enabled. The original rule scored 1/10 on added positives with 0/13 false positives. The nine misses were missing cdnjs paths.

The new rules match four exact paths under cdnjs.cloudflare.com/ajax/libs/htmx/{version}/. The 1.9.12 listing establishes the earlier full and minified classic scripts. The 2.0.4 listing establishes those variants and the two ESM files for browsers. The older explicit unpkg dist path also passed with the existing npm CDN rule. CommonJS, AMD, source maps, extensions, and the Intercooler predecessor supply insufficient evidence for this browser distribution rule. The documented bare npm package endpoint is outside the existing package CDN matcher. A generic local basename is copyable and gave no resource match even when the real asset executed at that path. Existing htmx directives and processed-node bindings can still identify a private deployment. [cdnjs 1.9.12](https://cdnjs.com/libraries/htmx/1.9.12) · [cdnjs 2.0.4](https://cdnjs.com/libraries/htmx/2.0.4) · [htmx 1 installation](https://v1.htmx.org/docs/) · [htmx installation](https://htmx.org/docs/)

Replayed htmx.org 1.9.12 and 2.0.4 npm archive assets under their cdnjs URLs in Chromium with unrelated network requests blocked. The 2.0.4 minified ESM variant used the published cdnjs file. Classic loaders were removed after execution. Dynamic imports had no external script tag. Chromium recorded script initiators for both and a fetch initiator for inspection. The captured requests were saved as evaluation inputs. The existing rendered hx-on:click case exercises a processed element without an authored request directive. Exact path checks use the shared hostname-based script tag matcher and version token. Prerelease and partial version paths fall outside the token. The shared matcher now skips inert script types. Declared or observed URLs establish asset evidence, and the timing buffer can be cleared or evicted.

One rule iteration retained all 20 frozen classifications and confidence levels. The draft matched 10/10 added positives and 0/13 added controls, for 19/19 positives and 0/24 false positives overall. The integrated detector reports the new cdnjs paths as Probable because a reference alone cannot prove execution. The focused catalog check and all 23 inert Chromium markup fixtures passed. Live resource-only replay also passed. JSON review showed cdnjs and jsDelivr as separate findings when their respective asset references were present. The original htmx supporting signals on isolated boost and target controls stayed below threshold.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 19/19 positives and 0/24 controls. One iteration retained every outcome. Confirmed targets changed from 8 to 9. Identifying evidence now includes `htmxMount`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.
