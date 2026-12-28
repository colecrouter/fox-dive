# Elementor evidence

Investigation started 2026-12-26 at 06:23 UTC, revision `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The untouched checkout returned `Unknown id elementor`. The detector covers the free Elementor plugin’s generated output, declared frontend code and browser initialization. Saved templates can carry Elementor markup independently of their current CMS.

## Observations

- WordPress 7.1 with Elementor 4.4.4 and 3.27.0 from WordPress.org rendered a heading and button in a saved container. Both releases emitted an Elementor document type and ID, an element wrapper with its own identity and widget type, and the namespaced frontend asset. Elementor 4.4.4 also rendered a saved atomic heading. Its standalone classes and interaction ID lacked the classic widget shape, but the surrounding document used the same Elementor attributes. A copied atomic heading and incomplete wrapper remained negative. [Document wrapper in 4.4.4](https://github.com/elementor/elementor/blob/4.4.4/core/base/document.php) [Frontend in 3.27.0](https://github.com/elementor/elementor/blob/3.27.0/includes/frontend.php) [Atomic heading in 4.4.4](https://github.com/elementor/elementor/blob/4.4.4/modules/atomic-widgets/elements/atomic-heading/atomic-heading.php)
- The generator in both tested releases includes a feature list. An enabled site’s ordinary WordPress page emitted that tag without mounting an Elementor widget or loading its frontend. A synthetic exporter tag lacking the feature list activated the first rule and motivated the narrower match. Generic Elementor class names and jQuery could come from copied styles or shared dependencies. The Elementor add-on URL, query lookalike and WordPress-only controls stayed clear. [4.4.4 generator](https://github.com/elementor/elementor/blob/4.4.4/modules/generator-tag/module.php)
- Chromium 161 loaded the heading and button, found the own function `elementorFrontend.initElements` in both releases and exercised the link on the saved button. The probe stayed clear at document creation, on the enabled site’s ordinary page and on core-only and WooCommerce-only controls. An active frontend binding and a declared plugin asset each support Elementor evidence. A static widget structure supports builder provenance.

The local PHP 8.1 and MariaDB application served only the pinned plugin packages and original test pages, with external requests blocked. The author-written fixtures reduce individual observations to minimal HTML and simulate an alternate path and a removed loader. The browser schema cannot provision WordPress, its database and versioned PHP plugin directories. Browser observations were run separately against the actual application.

## Development results

The initial evaluation froze 1 matched positive and 3 clear controls. With expanded cases and the generator-only rule, the detector found 1/5 positives and matched one of eight controls. The revised rule found 4/5 positives with all eight controls clear. Adding the independently rendered atomic release variant confirmed the document-wrapper rule, bringing the first comparison to 5/6 positives and nine clear controls. All four frozen cases were retained. Added cases had four hits of five labeled positives and six clear controls. The JSON report gives independent Probable reasons for metadata, wrapper, widget and frontend resource. Only the core generator control had a secondary WordPress finding. The focused catalog check passed four positive and seven negative HTML fixtures.

At that stage, a loader on an arbitrary first-party origin that survived only in Resource Timing was unmatched. The path rule requires a document reference. Rewritten asset paths and flattened standalone atomic markup can also evade the detector when runtime and metadata disappear. Elementor Pro, hosted exports and caching plugins were outside this local comparison.

## Disclosed markup follow-up

Started 2026-12-26 at 06:39 UTC. The bundled classic image widget on Elementor 4.4.4 and 3.27.0 rendered an image in an Elementor widget inside a body with an Elementor kit class. The current release omitted the inner widget container. The legacy release rendered it with the markup optimization disabled. Both unmodified pages retained the document and widget identity attributes, so the original detector already found them. In Chromium, a replay that removed metadata, assets and data attributes preserved the kit and the rendered image. The new DOM alternative matched both variants and cleared when the kit class was removed. It requires an image within the two widget classes in the kit-scoped body. An isolated class, a string embedded in another class name, and a generic image inside a kit body are controls. [4.4.4 image widget](https://github.com/elementor/elementor/blob/4.4.4/includes/widgets/image.php) [4.4.4 kit manager](https://github.com/elementor/elementor/blob/4.4.4/core/kits/manager.php) [Widget DOM optimization](https://developers.elementor.com/docs/widgets/widget-inner-wrapper/)

The follow-up snapshot froze 5/6 positives and nine clear controls. With the added cases, the unchanged rules found 5/8 positives and cleared all 13 controls. The tuned rules found 7/8 positives and cleared all 13 controls. Both added positives matched, all four added controls stayed clear, and the frozen cases had 14 retained outcomes and one unresolved timing miss. The focused catalog check passed six positive and eleven negative HTML fixtures.


## Exact script paths

Started 2026-12-26 06:48:16 UTC. The saved Elementor 3.27.0 and 4.4.4 WordPress packages both ship `frontend.js` and `frontend.min.js` inside the Elementor plugin directory. The routed Chromium replay matched the legacy unminified and current minified scripts on a custom origin after removing their script elements. It reused the upstream files from the original investigation. [3.27.0 frontend registration](https://github.com/elementor/elementor/blob/3.27.0/includes/frontend.php) [4.4.4 frontend registration](https://github.com/elementor/elementor/blob/4.4.4/includes/frontend.php)

One rule iteration replaced the substring with exact, product-scoped JavaScript path endings. Declarations and passive script timing share one key. The earlier timing miss was caused by an unsupported acquisition mechanism in the former path check. The added controls cover the prior substring's trailing-extension false-match risk, preload-only links, HTML comments and path text in a timing URL query. Paths remain case sensitive and independent of origin. A copied script path is still evidence of a convention.

The frozen development set moved from 7/8 to 8/8 positives with all 13 controls clear. Separately, 1/1 added positives and all 4 added controls had the expected outcomes. The original author snapshot also retained all of its fixed cases. Focused catalog fixtures passed. The JSON report gives both timing positives Probable findings from the Elementor frontend asset key and shows the expected WordPress finding on the core-only control.

Optimized assets with rewritten paths and standalone atomic markup stripped of metadata, runtime and Elementor document attributes still need other evidence.

## Confidence review, 27 December 2026

At 03:25 UTC the `4990e1b` development freeze matched 9/9 positives and 0/17 controls. One iteration retained every outcome. Confirmed targets changed from 0 to 0. Identifying evidence now includes `elementorInitializedFrontend`. The two release replays above exposed the exact initialization API. The ordinary WordPress and WooCommerce controls did not.

## Isolated browser comparison, 28 December 2026

At 05:39 UTC on `981d491`, the freeze matched 9/9 positives and 0/2 controls. All fixed outcomes held. An isolated Chromium replay added 1/1 matches and 0/1 control matches. The [WordPress.org 4.4.4 release](https://downloads.wordpress.org/plugin/elementor.4.4.4.zip) supplied `assets/js/frontend-modules.js` and `assets/js/frontend.js`. Both passed the [publisher’s SHA-256 checks](https://downloads.wordpress.org/plugin-checksums/elementor/4.4.4.json). With jQuery 3.7.1 and minimal local frontend settings, the scripts fired `components:init` and exposed the own initialization method. It gave a Confirmed finding without a widget declaration or recognizable asset URL. jQuery alone stayed clear. The application also identified jQuery and the core-js code embedded in the frontend.

The synthetic settings supplied configuration only. No WordPress server or saved Elementor page ran in this replay. The official npm frontend-handlers package registers handlers separately from the plugin runtime. The WordPress ZIP is outside the regular npm renderer install.
