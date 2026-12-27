# Select2

On 2026-12-26 the sources included [Select2 documentation](https://select2.org/) and published npm packages [`select2@4.1.0-rc.0`](https://www.npmjs.com/package/select2) and `select2@4.0.13`. Installed with npm `--ignore-scripts` outside the checkout. Both packages declare MIT. No upstream source or page capture is included. Fixtures are original markup. Browser cases render the package with local jQuery.

The distinctive DOM evidence is a `.select2-container > .selection > .select2-selection > .select2-selection__rendered` chain. It matched single and multiple selection markup and two live local renders. A native select, `.select2-container` alone and generic `.selection` were rejected as weak signals. CDN evidence accepts only exact `select2` npm distribution script and stylesheet paths including `dist/js/select2.min.js`, `dist/js/select2.js`, `dist/js/select2.full.min.js`, `dist/js/select2.full.js`, `dist/css/select2.min.css` and `dist/css/select2.css`, from jsDelivr or unpkg. Offline cases include jsDelivr 4.2.0, unpkg 4.1.0-rc.0, a language file and a separate Bootstrap theme package. A passive stylesheet request matches with link initiator. An image initiator is a control. A rendered case removes its CDN CSS link after loading to isolate timing.

## Development trial

Started 2026-12-26 06:24 UTC at baseline revision `fc173a1`. New ID had no existing directory or cases. The first rule produced 3/3 positives, 0/3 false positives. Adding CDN asset cases before tuning exposed 0/2 positive matches. `jsdelivrAsset` appeared only as secondary CDN evidence. Two iterations followed. Final comparison retained all 3/3 fixed positives and 0/3 fixed false positives. All 5/5 added positives matched and 0/5 added controls activated. Total: 8/8 positives and 0/8 false positives. Controls include package language assets, a sibling theme, wrong request initiator, a native select and jQuery-only rendering. The CDN rows also had only the generic jsDelivr infrastructure finding as a secondary result.

Actual local rendered runs used 4.1.0-rc.0 and alternate 4.0.13. Both versions matched single and multiple Select2 output. Native select and jQuery-only controls stayed negative. Runtime difference checks found no changed global while watching `jQuery`. Initialized markup supplied the match. CSS class names alone were not used because themes may copy them. Quiet custom-class builds without an exact package CDN path remain uncovered. Custom bundles without the public DOM structure need JavaScript evidence, which was not added. Resource timing is passive and may be unavailable after eviction. These development cases need independent evaluation.

The local Select2 harness uses the package's CommonJS installer with the same bundled jQuery instance before initialization. The first harness attempt did not install the plugin and was corrected before scoring.

The integrated detector treats both the component structure and the public asset paths as Probable. Copied markup and a requested asset alone cannot establish an initialized widget.

## SelectWoo compatibility

[SelectWoo](https://github.com/woocommerce/selectWoo) is a fork of [Select2](https://github.com/select2/select2). A second reviewer mounted single and multiple selects in fresh Chromium pages with jQuery 3.7.1. All eight mounts across the four SelectWoo 1.0.10 builds and both Select2 4.1.0-rc.0 mounts produced the same selector chain. All four native or jQuery-only controls stayed clear. No outbound browser requests were needed.

SelectWoo exposed the same function under both jQuery plugin names. The window descriptor comparison skipped those nested properties on the jQuery function. Direct inspection showed the alias. Accessible elements and ID attributes varied by version and options. The markup finding therefore identifies the family. Only the package paths indicate the upstream distribution. Coexisting plugins and load order remain untested.

## Popup icon

[Project artwork](https://github.com/select2/select2/blob/89ce9cc1cef8f51fbc6db93f290cfb4058bf8738/docs/images/logo.png) from the upstream repository under its [MIT license](https://github.com/select2/select2/blob/89ce9cc1cef8f51fbc6db93f290cfb4058bf8738/LICENSE.md). Copyright (c) 2012-2017 Kevin Brown, Igor Vaynberg, and Select2 contributors. Original PNG unchanged. The [packaged credits](../../../../apps/extension/public/ICON-CREDITS.txt) include the full notice.
