# Mapbox GL JS

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/mapbox-gl@3.10.0/dist/mapbox-gl.css) identifies the class or element vocabulary. Older MapLibre forks can retain Mapbox classes. Treat this as a probable attribution.

This check inspects main-document markup. It cannot establish a JS bundle import, active execution or a version.

[Icon candidate](https://static-assets.mapbox.com/branding/favicon/v2/favicon-32x32.png?v=gAd4JjrGWl) from the project site. Review rights before redistribution.

Follow-up from [local Chromium cases](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/pilot/cases.mjs) using mapbox-gl 3.37.1, checked against maplibre-gl 1.15.3 which emits both prefixes. Anchored mapboxgl marker with its default SVG. This pattern contributes probable evidence only.

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 3/5 positives and 0/8 control matches. Compare v2 and v3 official distribution paths with MapLibre forks. Reject generic new Map calls, CSS alone and renamed local scripts. https://docs.mapbox.com/mapbox-gl-js/guides/install/ Existing component structures support rendered installations.

One iteration. On fixed inputs, 4/5 positives and 0/8 controls matched. On added inputs, 5/5 positives and 0/6 controls matched. Related or control detections included MapLibre GL JS. The remaining fixed miss has ambiguous attribution. A constructor call can refer to a compatible implementation. After initialization in browser.json, runtime changes by case were colored marker (1), early MapLibre (0). One marker difference needs replication across versions before use. An intercepted browser load still matched after element removal. Timing buffer eviction can hide this evidence.
