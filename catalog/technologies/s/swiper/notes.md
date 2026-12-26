# Swiper

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/swiper@11.2.5/swiper-bundle.css) identifies the class or element vocabulary. The [initializer](https://cdn.jsdelivr.net/npm/swiper@11.2.5/shared/swiper-core.mjs) joins the default swiper- prefix and initialized suffix. Custom classes and shadow DOM can hide the signal.

Markup and resource checks cannot establish a JS bundle import, active execution or a version.

[Icon candidate](https://swiperjs.com/images/favicon.png) from the project site. Review rights before redistribution.

## Development trial

Started 2026-12-20 23:10 UTC with 2/4 positives and 0/4 false positives. Inspected [version 14.5.0](https://cdn.jsdelivr.net/npm/swiper@14.5.0/) in tools/evaluation/rendered. Compared local bundled rendering, exact jsDelivr and unpkg distribution paths, and passive requests after link removal. A CDN reference establishes asset evidence only. Timing entries can be evicted. Tested lookalike packages, unrelated hosts and query-only paths.

Both disclosed misses indicate missing rules for [Swiper Element](https://swiperjs.com/element) and the CDN bundle. Paired custom tags expose the component despite shadow DOM. Inert templates can reproduce this, so keep it probable. A plain swiper class can precede initialization or belong to a different slider.

The first pass reached 4/4 fixed positives and 5/5 added positives. One pass covered both the vertical carousel and the registered custom element. Final false positives were 0/4 fixed and 0/6 added, with no control activations. Completely custom class names without public tags or a known URL can still escape detection. No fixed regressions, added failures or secondary findings. The browser tests used local Chromium with intercepted CDN paths. These development cases require independent evaluation.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/swiper.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.

## Legacy distributions, 2026-12-26

Started at 06:24:06 UTC from revision `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. Checked `npm pack` for 3.4.2, 4.5.1 and 5.4.5. Versions 3 and 4 publish the full and minified browser files in `dist/js` and `dist/css`. Version 5 uses `js` and `css` at the package root. Added those exact paths to the existing CDN allowlist. The path check stays confined to Swiper on the same two package CDNs and uses the existing script and stylesheet kinds. [Swiper 3.4.2 distribution](https://unpkg.com/swiper@3.4.2/dist/) · [Swiper 4.5.1 distribution](https://cdn.jsdelivr.net/npm/swiper@4.5.1/dist/) · [Swiper 5.4.5 distribution](https://cdn.jsdelivr.net/npm/swiper@5.4.5/)

A local harness with Node 26.15.0. Local Chromium served the tarball bytes at intercepted URLs, blocked other requests and advanced each legacy UMD instance to slide B. The v4 script and a v5 stylesheet retained script and link timing entries after removal. All three initialized apps put `swiper` and `dom7ElementDataStorage` on the mount. Slick 1.8.1 with jQuery 1.12.4 initialized a similar carousel with an own `slick` property and a jQuery data property. A generic property or Dom7 storage could also appear through a site wrapper or shared dependency. The v3 root only gained a direction class, and v4 and v5 use `swiper-container-initialized`. Resource-free legacy rendering and opaque bundles remain uncovered by this distribution change.

The frozen evaluation began at 9/9 positives and 0/10 false positives, including rendered fixtures. The original rules missed all 5 new positives with 0/6 new false positives. The misses were missing exact distribution paths. One iteration matched 5/5 new positives with 0/6 new false positives and retained all 19 frozen cases. The first reason is the existing Swiper distribution asset reason at Confirmed match. Some CDN cases also returned jsDelivr. Slick, a Swiper-like package, nested and suffixed files, fetch and a link pointing to a script stayed below threshold without target signal activations. Timing buffers can lose past loads, and private, aliased or repackaged assets and other legacy entry points remain outside these checks.

Focused `vp run catalog` passed 5 positive and 6 negative fixtures. The `--compare --json` report confirmed the original levels for all 19 frozen cases.

## Release review, 2026-12-26

Frozen at 06:34:58 UTC from `fc173a1` with 14/14 positives and 0/16 control matches, including the existing rendered cases. The disclosed cdnjs v5 script and v4 stylesheet were missing rules. cdnjs publishes the same `js/` and `css/` layout in Swiper 3.4.2, 4.5.1 and 5.4.5. The exact host, case-sensitive package segment, full filenames and asset kinds cover the default scripts and stylesheets, including minified variants. [cdnjs 3.4.2](https://cdnjs.com/libraries/Swiper/3.4.2) · [cdnjs 4.5.1](https://cdnjs.com/libraries/Swiper/4.5.1) · [cdnjs 5.4.5](https://cdnjs.com/libraries/Swiper/5.4.5)

Local Chromium replayed the v5 script and v4 stylesheet with pinned cdnjs bytes. The isolated script and link timing entries survived element removal. Fetching the stylesheet alone stayed clear. A link timing entry can also be a preload. Either timing initiator records an attempt, and the collector cannot verify the response status or execution.

Resource-free local v4 and v5 mounts each moved to slide B and exposed the legacy initialization class with a direct active slide. The same markup before mounting stayed clear. An initialization class without the active slide also stayed clear. Version 3.4.2 moved to slide B without the initialization class and still needs attributable resource evidence or another signal. Copied initialized markup can match. The older Slick control uses its own classes and bindings.

One review iteration took the seven new positives from 0/7 to 7/7 at Probable, with 0/6 added control matches. All 30 cases frozen at review start retained their levels. The new target reasons identify a script path, stylesheet link, link-initiated request or legacy initialization markup. Same-host markup can also identify cdnjs, including on wrong-path controls. The removed CDN assets and the resource-free mounts had no secondary matches.

These cases are disclosed development diagnostics. Independent coverage remains unknown.


## Request wording review

Validation began December 26, 2026 at 16:01:58 UTC. One wording iteration preserved 21/21 fixed positives and 0/22 control matches, including rendered cases. All 21 focused fixtures passed. Secondary findings named jsDelivr, cdnjs and the Slick Carousel control.

A package path identifies a reference. An initialization class can survive in copied markup. Neither establishes a working carousel. See the [delivery check](../../../../docs/research/catalog-validation.md).
