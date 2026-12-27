# Google Tag Manager

Google Tag Manager script on www.googletagmanager.com at /gtm.js. A gtag.js load alone does not identify a Tag Manager container.

Evidence checked 2026-12-20 against [source 1](https://developers.google.com/tag-platform/gtagjs). Fixtures are original minimal examples.

[Candidate favicon](https://www.gstatic.com/marketing-cms/assets/images/83/74/d103304f46b0916f801440c8f226/favicon-gmp.png) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Development review, 2026-12-20

Started 16:37:53 CST with 1/3 positives and 0/6 false positives. Both legacy misses were missing rules. [Google's protocol-relative installation](https://developers.google.com/tag-platform/tag-manager/protocol-relative-url) shows the start marker, container endpoint and fallback frame. Tested an inline loader using a custom layer plus protocol-relative and HTTPS iframe variants. A dataLayer alone is shared, and both gtag.js controls correctly yielded only Google Analytics.

Iteration 1 covered 6/6 positives with 0/9 false positives, including simulated script timing after removal and a link initiator control. Stopped at development coverage. Inline source and frame declarations are probable because comments and fallback markup may be inactive. A noscript body can become text with scripting enabled. A declared or requested loader independently identifies the endpoint, even if both observations refer to one load. Timing may expire and cannot prove delivery. Consent gating, first-party proxies and dynamically constructed URLs can hide the integration. No live execution tested.

Focused fixtures passed by 16:39:10 CST during the shared three-entry run (77 seconds elapsed). Counts include development regressions and author cases only.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/googletagmanager.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Closing regression review, 27 December 2026

[Container installation](https://developers.google.com/tag-platform/tag-manager/protocol-relative-url) includes an iframe fallback. Chromium with scripting enabled preserves it as raw text. Require the iframe and container URL together in one noscript block. The gtag loader alone remains ambiguous. Escaped or oversized fallback text may be invisible.

At 22:08 UTC on `46320a7`, froze 6/6 positives and 0/3 control hits. One iteration retained the fixed decisions and matched 1/1 added cases. See the [closing replay](../../../../docs/research/independent-validation.md#closing-regression-results).
