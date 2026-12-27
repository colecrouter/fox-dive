# Bitrix

The detector identifies Bitrix Framework core used by 1C-Bitrix Site Management and self-hosted Bitrix24. It cannot distinguish the products or establish a version or active license. Independent signals are the declared or timed `/bitrix/js/main/core/core.min.js` or `core.js` path, script and stylesheet references under `/bitrix/cache/js/` or `/bitrix/cache/css/`, and the own function `BX.bitrix_sessid`.

The [vendor trial distribution](https://www.1c-bitrix.ru/download/files/start_encode.tar.gz), main module 26.150.0, defines the helper and cache paths. The [older international distribution](https://www.bitrixsoft.com/download/files/start_encode.tar.gz), main module 25.100.300, has the helper too. The [JS library introduction](https://dev.1c-bitrix.ru/api_help/js_lib/introduction.php) and [BX.message page](https://training.bitrix24.com/api_help/js_lib/kernel/bx_message.php) declared the core path. The [helper documentation](https://training.bitrix24.com/api_help/js_lib/kernel/bx_bitrix_sessid.php) describes the function. The [main.core documentation](https://docs.1c-bitrix.ru/pages/ui/main-core.html) and [extension guide](https://bitrix-tools.github.io/chef/en/guide/extension.html) were negative controls.

At 2026-12-26T06:55Z, revision fc173a1, the first evaluation returned unknown ID. The 06:59Z frozen core-only baseline had 3/5 positives and 0/9 control activations. One iteration added cache and runtime checks, reaching 5/5 and 0/9. A later runtime pair and four browser recipes were separate, with one positive and three controls as expected.

Offline Chromium 161 ran real core from both releases with a small message stub. Declared and removed scripts, a subdirectory and a cache path retained path and helper signals. A renamed core retained only the helper. A handwritten BX stub had neither. The cache replay served core at a cache path and did not test an installed combiner.

Generic BX names, inline strings, embed attributes and hotlinkable directories were rejected. CSS, bundle fingerprints, Server Timing and headers were untested. Embedded widgets may load core into another CMS, and hotlinks may match. Removed cache scripts, offline runtime, rewritten paths, headless pages and pages without core can be missed. Composite, administration and pre-2025 releases were not run.

Cache directory checks also include preload links. They establish a resource reference even when no script ran. The core filename rule requires a script declaration or a script-initiated request.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 6/6 positives and 0/12 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 1. Identifying evidence now includes `bitrixSessid`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.
