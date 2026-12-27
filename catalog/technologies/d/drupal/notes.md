# Drupal

The generator meta tag names Drupal. Observed on the public page. Stripped metadata can hide the generator. Exported pages can retain these markers after moving hosts.

Evidence checked 2026-12-20 against [source 1](https://www.drupal.org). Fixtures are original minimal examples.

[Candidate favicon](https://www.drupal.org/core/misc/favicon.ico) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Phase 4.5 development, 2026-12-21

Started at 17:13 UTC. Fixed 2/3 positives, 0/4 control matches. Compare Drupal settings data across deployments without generator metadata. Reject a generic JSON script or unrelated settings marker. https://www.drupal.org/docs

One iteration. Fixed 3/3 positives, 0/4 false positives. Added 2/2 positives, 0/2 false positives. No regressions. The new pattern is covered. Stripping or copying the marker can still cause misses or false attribution. Development cases only.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/drupal.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Legacy behavior runtime, 2026-12-26

Started at 06:55 UTC on `fc173a1`. The frozen 5 positives and 6 controls kept their original results. With the original rules, the expanded set matched 7/9 positives and 0/10 controls. One rule iteration recovered both Drupal 7 runtime cases for 9/9 positives and 0/10 control matches. The four added positives include the two renderer regressions for Drupal 10/11 settings JSON.

Drupal 7.103 emits `Drupal.settings.ajaxPageState.js` from the original asset inventory, including `misc/drupal.js` when the legacy library is loaded. This survives aggregation. Require that own numeric inventory entry and Drupal's own `attachBehaviors` function. Backdrop 1.30.0 can alias `Backdrop` to `Drupal` with both settings and behaviors, but records `core/misc/backdrop.js` in its inventory. A lone script basename, generic behavior namespace, and a script comment are too weak. The Drupal 10.4.0 and 11.2.0 release scripts retain the settings JSON path.

- [Drupal 7.103 release](https://www.drupal.org/project/drupal/releases/7.103)
- [Drupal 10.4.0 release](https://www.drupal.org/project/drupal/releases/10.4.0)
- [Drupal 11.2.0 release](https://www.drupal.org/project/drupal/releases/11.2.0)
- [Backdrop 1.30.0 compatibility alias](https://github.com/backdrop/backdrop/blob/1.30.0/core/misc/backdrop.js)
- [Backdrop 1.30.0 asset inventory](https://github.com/backdrop/backdrop/blob/1.30.0/core/includes/common.inc)

The catalog browser recipes use safe descriptor-shape reproductions. Offline Chromium replay uses the pinned core JavaScript and a minimal source-derived settings payload. The aggregate-shaped replay concatenates published core files locally. It exercises script loading and runtime ownership with the generator absent. This is partial replay of core behavior. It does not run Drupal's PHP installer or actual server-side aggregation.

Runtime is unavailable to offline scans. Without generator metadata or modern settings JSON those scans miss Drupal 7. Optimizers that remove or rewrite the asset inventory can also hide Drupal 7. Runtime bindings are page-controlled. A compatibility layer reproducing both own Drupal markers could match. From the repository root, run `vp run evaluate drupal --draft PATH --render` and `vp run catalog PATH`.

## Modern core script path recheck, 2026-12-26

Started at 07:04 UTC on `fc173a1` with 9/9 positives and 0/10 false positives. The [8.9.20](https://github.com/drupal/drupal/blob/8.9.20/core/core.libraries.yml), [10.4.0](https://github.com/drupal/drupal/blob/10.4.0/core/core.libraries.yml) and [11.2.0](https://github.com/drupal/drupal/blob/11.2.0/core/core.libraries.yml) library definitions all ship `core/misc/drupal.js`. Drupal 7 uses `misc/drupal.js`. Backdrop 1.30.0 ships `core/misc/backdrop.js`.

A scratch-only exact suffix rule recovered the subdirectory installation case and missed Backdrop, a different directory with the same basename, a query-only reference and a fetch request. It also matched the upstream asset served alone at its original path on a synthetic non-CMS page. Offline Chromium replay recorded both Drupal paths with a script initiator. Both exposed `Drupal.attachBehaviors` after supplying an empty settings object. The separately replayed Backdrop script with its own jQuery exposed `Backdrop.attachBehaviors`. The replay served pinned assets locally and made no external requests. [Lupus Decoupled](https://lupus-decoupled.org/advanced-topics/drupal-javascript) also documents loading Drupal libraries into a separate frontend.

The candidate was rejected because the path and core binding can identify reuse of a client asset without identifying the CMS serving the page. A modern deployment with only the direct asset and no retained Drupal markers remains an attribution gap. No detector changes were made for this recheck.

## Combined catalog check

A copied generator in an article and an empty Drupal settings script both abstain. The metadata belongs in the head. The JSON settings selector requires a child node and does not parse the payload.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 9/9 positives with no matches on 10 fixed controls. Both added controls stayed clear.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 9/9 positives and 0/12 controls. One iteration retained every outcome. Confirmed targets changed from 3 to 5. Identifying evidence now includes `drupalLegacyCoreInventory + drupalLegacyBehaviorAPI`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.
