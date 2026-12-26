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
