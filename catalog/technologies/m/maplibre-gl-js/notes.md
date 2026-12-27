# MapLibre GL JS

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/maplibre-gl@5.1.0/dist/maplibre-gl.css) identifies the class or element vocabulary. Only the MapLibre-prefixed layout qualifies. Early releases that retain Mapbox classes can be missed.

This check inspects main-document markup. It cannot establish a JS bundle import, active execution or a version.

Follow-up from [local Chromium cases](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/pilot/cases.mjs) using maplibre-gl 6.23.0, checked against maplibre-gl 1.15.3 which emits both prefixes. Anchored maplibregl marker with its default SVG. This pattern contributes probable evidence only.

## Development trial

Checked the [5.0.0 script](https://unpkg.com/maplibre-gl@5.0.0/dist/maplibre-gl.js) and local maplibre-gl 6.23.0 module layout against the [map example](https://maplibre.org/maplibre-gl-js/docs/examples/display-a-map/). Test both distribution paths alongside rendered maps and markers. Require the versioned package prefix on jsDelivr or unpkg and a distribution script suffix. CSS alone may be unused. Mapbox GL shares the constructor shape, so require the MapLibre namespace and both container and style tokens in one inline script.

Both additions are probable. Inline comments and strings can match. Script references may be inert. Query suffixes, aliases, private bundles and global-only installs can escape these checks.

2026-12-20 16:38:23–16:39:46 CST, development only. Initial 3/5 positives and 0/6 false positives. Both misses were missing rules for CDN and inline setup. After a shared selector compile error was resolved, one scored iteration reached 7/7 and 0/10 including new fixtures. No secondary hits. Focused fixtures passed. Stopped at development coverage.

## CDN migration, 2026-12-20 22:48 UTC

Started with 7/7 and 0/10 target positives and false positives respectively. One iteration preserved the original matches. Reviewed distribution examples and sources in [evaluation.json](evaluation.json) from the isolated draft. Constrain jsDelivr and unpkg to named distribution files. Reject package prefixes alone because a demo script or malformed release could match. Simulated timing includes removed loaders, sibling packages, query-only mentions and unrelated hosts. Missing timing entries, custom builds and aliases can escape. Require a JS or module distribution file. CSS alone remains insufficient.

## Rendered development trial, 2026-12-20 23:01:59 UTC

Initial positives and false positives were 10/10 and 0/18. One [browser pass](browser.json) added 2/3 and 0/1 respectively. The repeat preserved all outcomes. Missing rule. The custom button keeps both marker and anchor classes without the default SVG. Check custom elements against Mapbox and copied styles before relaxing the SVG requirement. Both default releases matched. Mapbox registered on its control. Stopped after measurement with rules frozen. See [channel gaps](research.json).

## Custom markers, 27 December 2026

The rendered freeze at 00:56 UTC on `5f9f724` found 12/13 positives and 0/19 false positives. The missing rule required a default SVG even for a custom button. The [marker constructor](https://github.com/maplibre/maplibre-gl-js/blob/v6.23.0/src/ui/marker.ts) applies a base class and [one of nine anchor classes](https://github.com/maplibre/maplibre-gl-js/blob/v6.23.0/src/ui/anchor.ts). Require exact class tokens on the same marker, with a direct SVG or a button, linked anchor or image. Separate edge and corner groups keep each selector under the catalogue length limit.

In local Chromium, append each marker's getElement() without creating a map. For each anchor, use a default marker and three custom elements (button, image, link). The selectors matched 36/36 combinations each on MapLibre 1.15.3 and 6.23.0, and 0/36 on Mapbox GL 3.37.1. Early MapLibre also sets Mapbox classes, so excluding them would discard true positives. Neither selector matched any of 1,114 distinct inert development control documents. A bare container with copied classes stays ambiguous. An exact copy of qualifying markup can match, so the result remains Probable.

One iteration recovered the custom button with 13/13 fixed positives and 0/19 false positives. Added examples scored 4/4 and 0/5. The application bundles exposed dependencies including gl-matrix and three without direct MapLibre votes. The default Mapbox control still identified Mapbox. No fingerprint or runtime rule was needed.

## Collision controls, 27 December 2026

At 04:15 UTC the rendered development freeze at `02ce9f2` matched 17/17 positives and 0/24 negatives. One fixture cleanup kept the Mapbox constructor and the default and custom Mapbox markers as competing implementations. An altered MapLibre anchor tests a selector detail. It supplies no competing source. Shared evidence tests cover generic CDN parsing. The matching rules and positive cases are unchanged.

The resulting evaluation matched 17/17 positives and 0/5 negatives. Three controls belong to this entry. Two earlier [pilot inputs](../../../../tools/evaluation/fixtures/development/libraries.json) remain in the evaluator, a Mapbox canvas and a documentation link. Preserve the original pilot labels separately from the catalogue cleanup. The smaller denominator is not an accuracy gain.

## Publisher and stylesheet declarations, 27 December 2026

Started 17:35 UTC at `e0252b9`. One iteration retained 17/17 fixed positives and 0/5 control matches. With added examples the result was 19/19 and 0/5. The disclosed [CDN examples](../../../../tests/validation/fresh/cdn.json) served as regressions.

Exact maplibre-gl package files identify scripts and the distribution stylesheet. The unpkg example uses a caret range. A generic CSS name is insufficient. Chromium retained a jsDelivr stylesheet request after the link disappeared. No script or map instance was present. The 5.0.0 caret declaration and 6.23.0 stylesheet timing exercise different delivery paths. Mapbox and MapLibre can coexist, including via each other’s styles. A URL alone yields Likely and cannot establish a successful load or initialization.

## Popup icon

Use the [official square mark](https://maplibre.org/brand-assets/) for the MapLibre GL JS entry. The [source SVG](https://github.com/maplibre/maplibre.github.io/blob/3bbc9e7c6abcc1be774740efd2a33124b263aade/public/img/maplibre-logos/maplibre-logo-square-for-light-bg.svg) is in the website repository under [CC0 1.0](https://github.com/maplibre/maplibre.github.io/blob/3bbc9e7c6abcc1be774740efd2a33124b263aade/LICENSE). Removed the XML declaration and redundant clipping rectangles and inlined the dark blue fill. [Packaged credit](../../../../apps/extension/public/ICON-CREDITS.txt).

## Inline presence, 27 December 2026

The same namespace distinction used for Mapbox holds when the constructor receives an options variable. Requiring the literal container and style keys excluded that form. Both map constructors remain controls for each other.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 19/19 to 19/19 with 0/5 control hits. Added cases matched 1/1.
