# Alpine.js

Reviewed [publisher site](https://alpinejs.dev/) and [reference](https://alpinejs.dev/directives/data) on 2026-12-20. Fixtures are original examples of the relevant markup.

The homepage uses x-data with x-show and x-init. Static markup alone misses custom prefixes and isolated x-data.

Icon candidate from the publisher's HTML is [here](https://alpinejs.dev/favicon.png). No asset copied or rights assumed.

## Development trial, 2026-12-20 23:10 UTC

The [installation guide](https://alpinejs.dev/essentials/installation) describes the CDN and module builds. The local alpinejs 3.17.6 module puts _x_dataStack on scope elements. A click using a-on:click with the a- prefix changed the output class and left this binding as the only signal. The initial shorthand click recipe timed out and was corrected before scoring. The binding is private and the sample may skip late components. Vue-like markup and an isolated x-model or x-data are weak evidence. Each isolated directive activated one check below threshold.

The package matcher excludes floating x versions. Exact script and request checks retain the documented jsDelivr 3.x.x minified URL. They describe the same asset. Narrowing the old broad prefix excludes unrelated files but also loses other untested wildcard paths.

Script checks use published dist paths on jsDelivr and unpkg. Timing cases simulate removed loaders. A URL cannot establish successful execution. Package lookalikes, query strings, wrong hosts, unrelated files and fetch initiators stayed negative.

Frozen cases began at 5/5 positives and 0/5 false positives, unchanged. One rule iteration added 4/4 positives and 0/6 false positives, including local Chromium and synthetic timing cases. No regressions or secondary findings. Focused fixtures passed. All development cases covered. Independent coverage remains unknown.
