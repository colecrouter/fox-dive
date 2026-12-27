# Splide

Sources checked 2026-12-26: [Splide documentation](https://splidejs.com/) and the published npm packages [`@splidejs/splide@4.1.4`](https://www.npmjs.com/package/@splidejs/splide) and `@splidejs/splide@4.1.3`. Installed with npm `--ignore-scripts` outside the checkout. Both packages declare MIT. No upstream source or page capture is included. Fixtures are original markup. Browser cases render the installed package locally.

The distinctive DOM evidence is the direct root, track, list and slide chain. It matched basic, fade-class and multi-slide markup, plus two initialized local renderings. Plain `.splide` alone was rejected because it can be an uninitialized shell or copied class. CDN evidence is limited to exact package names and allowlisted distribution files including `dist/js/splide.min.js`, `dist/js/splide.js`, `dist/js/splide.esm.js`, `dist/css/splide.min.css` and `dist/css/splide-core.min.css`, from jsDelivr or unpkg. The offline cases cover jsDelivr 4.1.4 and unpkg 4.1.3, plus unrelated files and a sibling extension. A passive script request matches only with script initiator. An image initiator is a control. A removed CDN stylesheet retains an observed link request in the rendered case.

## Development trial

Started 2026-12-26 06:24 UTC at baseline revision `fc173a1`. New ID had no existing directory or cases. Initial minimal anchored rule: 3/3 positives, 0/3 false positives. Adding CDN asset cases before tuning exposed 0/2 positive matches. `jsdelivrAsset` appeared as secondary CDN evidence, not a Splide match. Two iterations followed. Final comparison retained all 3/3 fixed positives and 0/3 fixed false positives. All 5/5 added positives matched, with 0/4 added controls activated. Total: 8/8 positives and 0/7 false positives. Controls include unrelated package files, a sibling extension, a wrong request initiator and locally rendered Swiper. The only secondary finding on CDN rows was the generic jsDelivr infrastructure result.

Actual local render runs used 4.1.4 and an alternate 4.1.3 package copy. Both gave 2/2 rendered positive hits and the Swiper render stayed negative. Runtime difference checks found no changed global while watching `Splide`. The generated DOM supplied the match. The local CSS is not independently fingerprinted because its class names can be copied. A quiet custom-class build with no package CDN path remains uncovered. Custom bundles without the package CDN and without the public DOM structure need JavaScript evidence, which was not added. Resource timing is passive and may be unavailable after eviction. These development cases need independent evaluation.

The integrated detector treats both the component structure and the public asset paths as Probable. Copied markup and a requested asset alone cannot establish an initialized widget.

## Popup icon

[Project artwork](https://github.com/Splidejs/splide/blob/d7e1f08e6b4f4b02a7c6ccbfbeb2d569d85715e6/images/logo.svg) from the upstream repository under its [MIT license](https://github.com/Splidejs/splide/blob/d7e1f08e6b4f4b02a7c6ccbfbeb2d569d85715e6/LICENSE). Copyright (c) 2022 Naotoshi Fujita. Rendered the original gradient SVG to a 40 px PNG. The [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt) include the full notice.
