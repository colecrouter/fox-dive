# MapLibre GL JS

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/maplibre-gl@5.1.0/dist/maplibre-gl.css) identifies the class or element vocabulary. Only the MapLibre-prefixed layout qualifies. Early releases that retain Mapbox classes can be missed.

This check inspects main-document markup. It cannot establish a JS bundle import, active execution or a version.

[Icon candidate](https://maplibre.org/favicon.ico) from the project site. Review rights before redistribution.

Follow-up from [local Chromium cases](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/pilot/cases.mjs) using maplibre-gl 6.23.0, checked against maplibre-gl 1.15.3 which emits both prefixes. Anchored maplibregl marker with its default SVG. This pattern contributes probable evidence only.

## Development trial

Checked the [5.0.0 script](https://unpkg.com/maplibre-gl@5.0.0/dist/maplibre-gl.js) and local maplibre-gl 6.23.0 module layout against the [map example](https://maplibre.org/maplibre-gl-js/docs/examples/display-a-map/). Test both distribution paths alongside rendered maps and markers. Require the versioned package prefix on jsDelivr or unpkg and a distribution script suffix. CSS alone may be unused. Mapbox GL shares the constructor shape, so require the MapLibre namespace and both container and style tokens in one inline script.

Both additions are probable. Inline comments and strings can match. Script references may be inert. Query suffixes, aliases, private bundles and global-only installs can escape these checks.

2026-12-20 16:38:23–16:39:46 CST, development only. Initial 3/5 positives and 0/6 false positives. Both misses were missing rules for CDN and inline setup. After a shared selector compile error was resolved, one scored iteration reached 7/7 and 0/10 including new fixtures. No secondary hits. Focused fixtures passed. Stopped at development coverage.

## CDN migration, 2026-12-20 22:48 UTC

Started with 7/7 and 0/10 target positives and false positives respectively. One iteration preserved the original matches. Reviewed distribution examples and sources in [evaluation.json](evaluation.json) from the isolated draft. Constrain jsDelivr and unpkg to named distribution files. Reject package prefixes alone because a demo script or malformed release could match. Simulated timing includes removed loaders, sibling packages, query-only mentions and unrelated hosts. Missing timing entries, custom builds and aliases can escape. Require a JS or module distribution file. CSS alone remains insufficient.

## Rendered development trial, 2026-12-20 23:01:59 UTC

Initial positives and false positives were 10/10 and 0/18. One [browser pass](browser.json) added 2/3 and 0/1 respectively. The repeat preserved all outcomes. Missing rule. The custom button keeps both marker and anchor classes without the default SVG. Check custom elements against Mapbox and copied styles before relaxing the SVG requirement. Both default releases matched. Mapbox registered on its control. Stopped after measurement with rules frozen. See [channel gaps](research.json).
