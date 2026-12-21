# MapLibre GL JS

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/maplibre-gl@5.1.0/dist/maplibre-gl.css) identifies the class or element vocabulary. Only the MapLibre-prefixed layout qualifies. Early releases that retain Mapbox classes can be missed.

This check inspects main-document markup. It cannot establish a JS bundle import, active execution or a version.

[Icon candidate](https://maplibre.org/favicon.ico) from the project site. Review rights before redistribution.

Follow-up from [local Chromium cases](../../../../labs/pilot/cases.mjs) using maplibre-gl 6.23.0, checked against maplibre-gl 1.15.3 which emits both prefixes. Anchored maplibregl marker with its default SVG. This pattern contributes probable evidence only.

## Development trial

Checked the [5.0.0 script](https://unpkg.com/maplibre-gl@5.0.0/dist/maplibre-gl.js) and local maplibre-gl 6.23.0 module layout against the [map example](https://maplibre.org/maplibre-gl-js/docs/examples/display-a-map/). Test both distribution paths alongside rendered maps and markers. Require the versioned package prefix on jsDelivr or unpkg and a distribution script suffix. CSS alone may be unused. Mapbox GL shares the constructor shape, so require the MapLibre namespace and both container and style tokens in one inline script.

Both additions are probable. Inline comments and strings can match. Script references may be inert. Query suffixes, aliases, private bundles and global-only installs can escape these checks.

2026-12-20 16:38:23–16:39:46 CST, development only. Initial 3/5 positives and 0/6 false positives. Both misses were missing rules for CDN and inline setup. After a shared selector compile error was resolved, one scored iteration reached 7/7 and 0/10 including new fixtures. No secondary hits. Focused fixtures passed. Stopped at development coverage.

## Repeat development trial, 2026-12-20 22:41:15–22:42:30 UTC

Checked the [5.0.0 script](https://unpkg.com/maplibre-gl@5.0.0/dist/maplibre-gl.js) against local 6.23.0 navigation control source. Require a MapLibre control group, navigation button and icon because Mapbox shares the layout. CSS and link timing alone remain ambiguous for this JS claim. Replaced the suffix selector with parsed script URL checks to allow cache queries. A script tag pointing to a non-script package file could now match.

Check versioned package prefixes on exact unpkg and jsDelivr hosts in markup and passive timing. Added sibling, host and query controls. New checks yield Probable. Timing and markup for one asset are correlated and cannot establish execution. Version syntax and file type are unchecked. Unversioned URLs, private mirrors and evicted timing entries can escape.

Started at 7/7 and 0/10 false positives. Expanded development results were 7/10 and 0/17. All misses were missing rules for the rendered control, CDN markup and timing. One iteration reached 10/10 and 0/17. Stopped with coverage. Focused fixtures passed. No secondary hits.
