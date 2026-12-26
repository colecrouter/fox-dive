# Font Awesome

Reviewed [publisher site](https://fontawesome.com/) and [reference](https://docs.fontawesome.com/web/add-icons/how-to/) on 2026-12-20. Fixtures are original examples of the relevant markup.

The reference uses style and icon classes. SVG metadata and kit scripts supply stronger evidence than class conventions.

Icon candidate from the publisher's HTML is [here](https://fontawesome.com/favicon.ico). No asset copied or rights assumed.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/font-awesome.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Package deliveries

Started 2026-12-26 06:06:57 UTC from `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. Frozen development results were 8/8 positives and 0/6 false positives. The entry had no browser recipes to freeze.

- The [Web Fonts guide](https://docs.fontawesome.com/web/setup/host-yourself/webfonts/) shows core and per-style CSS. The [SVG + JS guide](https://docs.fontawesome.com/web/setup/host-yourself/svg-js/) shows scripts for the loader and icon styles. The installed [7.3.1 npm package](https://www.npmjs.com/package/@fortawesome/fontawesome-free/v/7.3.1) lists both regular and minified distribution files. Checked [jsDelivr CSS](https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.3.1/css/all.min.css), [jsDelivr loader JS](https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.3.1/js/fontawesome.min.js), [unpkg CSS](https://unpkg.com/@fortawesome/fontawesome-free@7.3.1/css/regular.css) and [unpkg bundle JS](https://unpkg.com/@fortawesome/fontawesome-free@7.3.1/js/all.min.js) with HTTP HEAD. Also checked [7.1.0 regular JS](https://unpkg.com/@fortawesome/fontawesome-free@7.1.0/js/regular.js) and a [major-only CDN URL](https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7/css/all.min.css).
- The [v4 guide](https://fontawesome.com/v4/get-started/) describes an earlier Web Fonts distribution. Checked the unscoped npm package assets at [jsDelivr v4.6.3](https://cdn.jsdelivr.net/npm/font-awesome@4.6.3/css/font-awesome.min.css), [jsDelivr v4.7.0](https://cdn.jsdelivr.net/npm/font-awesome@4.7.0/css/font-awesome.min.css) and [unpkg v4.7.0](https://unpkg.com/font-awesome@4.7.0/css/font-awesome.css).
- Resource evidence requires the CDN host, npm package, distribution file and asset kind together. `all.min.css` is a generic filename. Host-only matching would detect Bootstrap Icons and unrelated assets on the same CDN. The conflict-detection utility is available from the official package and checks for conflicts, so it is excluded as weak evidence of the icon toolkit. A CSS link or script request establishes a distribution reference. Rendering and release authenticity require separate evidence.
- All added fixtures are original markup or simulated timing observations. Browser recipes use pinned bytes from the existing optional renderer installation. The contribution consists of original rules and synthetic examples.

The pre-change comparison detected 2/13 added positives with 0/13 added false positives. All 11 misses needed a new resource rule. Six markup references, three simulated observations and two rendered stylesheet deliveries lacked a package check. The retained CDN stylesheet also reported partial CSS collection. Chromium recorded its link request, so CSSOM access was unnecessary.

One rule iteration added a single distinctive key for current Free stylesheet and script files and another for legacy CSS. Exact package and file matching handles the controlled lookalikes. A declared stylesheet and its request share a key. Existing evidence reaches the same level on all 14 fixed cases. The added cohort finished at 13/13 positives and 0/13 false positives, including 4/4 rendered positives and 0/1 rendered false positives. No Font Awesome key fired on a control. JSON secondary findings were jsDelivr on its asset or timing URLs and Bootstrap on the corresponding stylesheet control.

The Chromium CSS recipes use the installed 7.3.1 package and a locally fulfilled jsDelivr URL. The removed stylesheet supplied only timing evidence with initiator `link`. The retained stylesheet supplied the same key through both channels. The stacked SVG recipe imports `js/all.js` and waits for the flag SVG to replace the original icon element. It matched on DOM evidence alone. The runtime diff showed `FontAwesome` and `___FONT_AWESOME___` after import in both the stack and the core-only loader, while the stack recipe also registered styles and produced SVG. The Bootstrap CSS and native SVG control exposed neither global. The stack runtime inventory reached the traversal limit, so only the observed paths were compared.

The focused catalog passed all 11 positive and 13 negative markup fixtures. The timed v4 and unpkg cases are simulated. npm version tokens are parsed for URL boundaries, and hits report the package asset without a version claim. Further assessment can cover self-hosted assets with renamed paths, cross-origin CSS contents, third-party mirrors, extensionless package URLs and bundles that expose no recognizable icon markup.

## Independent checks

Four separately prepared package examples matched and five controls stayed clear. All four also carried recognizable icon classes. To isolate the gain, the coordinator removed only the icon elements and froze the resulting cases against the original rules. The package checks recovered all four misses, covering unpkg legacy CSS, jsDelivr brand CSS, unpkg JavaScript and a removed jsDelivr legacy stylesheet. The last case used a Chromium timing record from replaying the verified asset locally. The five controls stayed clear. These are paired diagnostics with some overlap in development URLs. They do not estimate deployment accuracy.
