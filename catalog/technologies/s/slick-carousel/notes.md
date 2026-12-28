# Slick Carousel

Development started at 06:56 UTC on 2026-12-26 at `fc173a1`. The checkout had no entry. The frozen jsDelivr rule matched 2/4 positives and 0/7 controls. One iteration recovered both fixed misses from missing distribution rules. The added case matched 1/1 positive and 0/4 controls. The final static and timing replay matched 5/5 positives and 0/11 controls.

Only the two browser script filenames inside the exact jsDelivr and unpkg npm distribution and the minified Slick Carousel script in the versioned cdnjs namespace qualify. The tested CDN files matched the corresponding npm tarballs byte for byte. A distribution script reference or request indicates the path convention. No carousel needs to be mounted for that observation. A CSS-only inclusion, package lookalikes and a generic `slick.min.js` filename carry insufficient evidence.

- [Slick installation and usage](https://kenwheeler.github.io/slick/)
- [Slick 1.8.1 implementation](https://github.com/kenwheeler/slick/blob/1.8.1/slick/slick.js)
- [Slick 1.6.0 implementation](https://github.com/kenwheeler/slick/blob/1.6.0/slick/slick.js)
- [cdnjs 1.6.0 script](https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.js)
- [React Slick 0.31.0 package](https://www.npmjs.com/package/react-slick/v/0.31.0)

Offline Chromium 161 replay matched 6/7 positives and 0/6 controls. Removing the original jsDelivr 1.8.1 and cdnjs 1.6.0 script elements preserved `script` Resource Timing entries. The data fetch of the jsDelivr file stayed clear. Initializing 1.6.0 and 1.8.1 from a renamed script with `jQuery(slider).slick()` added an own `slick` property to the mount and the list, track and slide structure. Script load alone registered `jQuery.fn.slick`. React Slick 0.31.0 rendered the same structure alongside jQuery 3.7.1 without either runtime marker. Swiper 12.0.3 and Splide 4.1.4 remained clear. A copied structure with an arbitrary own element property and a jQuery plugin-name shim without a mounted slider also remained clear. These controls motivate requiring all three signals for a mounted implementation.

The one live miss is Slick 1.8.1 under a renamed path after `jQuery.noConflict(true)`. The rendered tree and element property survive, but runtime evidence then has ambiguous attribution. An element property check samples a bounded set of elements and cannot require that the property and matching selector belong to the same node. A page imitating all three markers may still match, and a large page can hide the sampled binding. Privately imported, renamed and unmounted copies lack sufficient page evidence.

The entry keeps original reduced markup, scoring fixtures, and synthetic timing cases. To reproduce the real replay, load the pinned versions and jQuery 3.7.1 on a local page with three slides, call `.slick()` on their container, and compare the own descriptors and generated structure with the React Slick mount. Inspect timing after removing the script tag. Run `vp run evaluate slick-carousel --draft PATH` and `vp run catalog PATH` from the repository root.

## Confidence review, 27 December 2026

At 03:25 UTC the `4990e1b` development freeze matched 5/5 positives and 0/11 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 0. Identifying evidence now includes `slickCarouselMarkup + slickCarouselJQueryPlugin + slickCarouselElementBinding`. Chromium initialized Slick 1.8.1 over jQuery 3.7.1. Its markup and both bindings appeared together. jQuery alone stayed clear.

## Chromium development comparison, 28 December 2026

At 05:37 UTC on `981d491`, the freeze matched 5/5 positives and 0/3 controls. All fixed outcomes held. The added cases matched 1/1 positives and 0/1 controls.

The installed Slick 1.8.1 plugin registers on jQuery 3.7.1. The browser clicks Next and waits for the second slide to become current. Only this page combined the generated track, plugin function and sampled element binding for a Confirmed finding. A jQuery-only gallery shows the same slide, and both cases independently identified jQuery. The existing shared-markup control still activates one supporting DOM check. A hidden jQuery namespace can break the combination.
