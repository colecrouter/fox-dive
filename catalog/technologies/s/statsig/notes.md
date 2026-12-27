# Statsig

The client package is recognized on jsDelivr and unpkg. A bundled client may leave no script URL.

Evidence checked 2026-12-20 against [source 1](https://docs.statsig.com/sdks/quickstart). Fixtures are original minimal examples.

[Candidate favicon](https://statsig.com/images/favicons/favicon96.png) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Package CDN review, 27 December 2026

Started at 06:35 UTC from `4276ca5`. The frozen development cases retained 2/3 positives and 0/2 control activations. Final coverage including additional cases was 4/5 with the same controls.

Checked the four published @statsig/js-client 3.33.9 build scripts including plus-separated plugin names. The old prefix admitted unrelated package files. The inline bare import still lacks a CDN URL. The standalone unpkg client declaration and a synthetic analytics bundle request matched. First-party bundled SDKs can hide the original package URL.
