# Alpine.js

Reviewed [publisher site](https://alpinejs.dev/) and [reference](https://alpinejs.dev/directives/data) on 2026-12-20. Fixtures are original examples of the relevant markup.

The homepage uses x-data with x-show and x-init. Static markup alone misses custom prefixes and isolated x-data.

Icon candidate from the publisher's HTML is [here](https://alpinejs.dev/favicon.png). No asset copied or rights assumed.

## Development trial, 2026-12-20 23:10 UTC

The [installation guide](https://alpinejs.dev/essentials/installation) describes the CDN and module builds. The local alpinejs 3.17.6 module puts _x_dataStack on scope elements. A click using a-on:click with the a- prefix changed the output class and left this binding as the only signal. The initial shorthand click recipe timed out and was corrected before scoring. The binding is private and the sample may skip late components. Vue-like markup and an isolated x-model or x-data are weak evidence. Each isolated directive activated one check below threshold.

The package matcher excludes floating x versions. Exact script and request checks retain the documented jsDelivr 3.x.x minified URL. They describe the same asset. Narrowing the old broad prefix excludes unrelated files but also loses other untested wildcard paths.

Script checks use published dist paths on jsDelivr and unpkg. Timing cases simulate removed loaders. A URL cannot establish successful execution. Package lookalikes, query strings, wrong hosts, unrelated files and fetch initiators stayed negative.

Frozen cases began at 5/5 positives and 0/5 false positives, unchanged. One rule iteration added 4/4 positives and 0/6 false positives, including local Chromium and synthetic timing cases. No regressions or secondary findings. Focused fixtures passed. All development cases covered. Independent coverage remains unknown.

## Alpine 2 browser builds, 2026-12-26

Started at 06:24:15 UTC from revision `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. `npm pack alpinejs@2.8.2` lists `dist/alpine.js` and `dist/alpine-ie11.js`. Added those two exact paths to the existing package rule. Scoped plugins, similarly named packages and a generic `dist` prefix supply weak evidence for the core product. [Alpine 2.8.2 distribution](https://unpkg.com/alpinejs@2.8.2/dist/) · [Current installation guide](https://alpinejs.dev/essentials/installation)

A local harness with Node 26.15.0. Both v2 scripts ran from intercepted package URLs in Chromium with other requests blocked. Each initialized an `x-data` scope and changed the displayed count from 0 to 1 on click. Removing the loader left a script timing entry. The element gained own `__x` and the page gained `Alpine`. The compatibility build also added shared polyfill globals. The test exercised that distribution in Chromium only. Petite Vue 0.2.2 updated the same counter using `v-scope` and exposed `PetiteVue`. The existing v3 alternate-prefix recipe still exercises `_x_dataStack`. The short private `__x` key and shared polyfills did not justify a new runtime check. A private v2 bundle with stripped directives and no recognized asset can escape detection.

The frozen evaluation began at 9/9 positives and 0/11 false positives, including rendered fixtures. The original rules missed all 3 new positives with 0/6 new false positives. The misses were missing v2 filenames. One iteration matched 3/3 new positives with 0/6 new false positives and retained all 20 frozen cases. The first reason is the existing published browser-script reason at Confirmed match. Some CDN cases also returned jsDelivr. The scoped plugin and exact file, host, query and initiator controls stayed negative without any new target signal activations. A recognized URL establishes asset evidence and a timing entry can be evicted.

Focused `vp run catalog` passed 5 positive and 6 negative fixtures. The `--compare --json` report confirmed the original levels for all 20 frozen cases.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/alpinedotjs.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 12/12 positives and 0/17 controls. One iteration retained every outcome. Confirmed targets changed from 8 to 9. Identifying evidence now includes `alpinejsMount`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.

## Package CDN review, 27 December 2026

Started at 06:35 UTC from `4276ca5`. The frozen development cases retained 12/12 positives and 0/4 control activations. Final coverage including additional cases was 12/12 with the same controls.

The Alpine 3.x.x script and timing now use the same package check as numeric releases. Scoped plugins belong to different packages. The wildcard declaration and removed script yield the same key. An observed request alone cannot prove execution.

## Frontend review, 27–28 December 2026

[Source](https://alpinejs.dev/) · Started 23:57:09 UTC on `3316a8d`.

Alpine 3.17.6 kept _x_dataStack after start and removal of x-data in the same task. The prefix variation also matched while Vue-like markup stayed clear. Later teardown can remove that binding. No broader directive rule was needed.

One comparison. Fixed positives went from 12/12 to 12/12. Control hits went from 0/4 to 0/4. Added positives matched in 1/1 cases. No fixed regressions. Browser examples use original application code. Counts exclude boolean fixtures.
