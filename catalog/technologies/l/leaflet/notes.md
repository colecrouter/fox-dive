# Leaflet

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css) identifies the class or element vocabulary. Leaflet builds nested map and tile panes even before loading tiles. See [pane creation](https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet-src.js).

Markup and resource checks cannot establish a JS bundle import, active execution or a version.

[Icon candidate](https://leafletjs.com/docs/images/favicon.svg) from the project site. Review rights before redistribution.

## Development trial

Started 2026-12-20 23:10 UTC with 2/4 positives and 0/4 false positives. Inspected [version 1.9.4](https://cdn.jsdelivr.net/npm/leaflet@1.9.4/) in tools/evaluation/rendered. Compared local bundled rendering, exact jsDelivr and unpkg distribution paths, and passive requests after link removal. A CDN reference establishes asset evidence only. Timing entries can be evicted. Tested lookalike packages, unrelated hosts and query-only paths.

The disclosed vendor script suggests a missing rule. A directory and matching filename support probable attribution. A lone leaflet.js could describe print workflows. Import maps are an unsupported mechanism because inline probes skip nonexecutable scripts. A subsequent module request could expose the CDN URL.

The first pass reached 3/4 fixed positives and 5/5 added positives. The second pass restricted the path heuristic to root-relative scripts to avoid CDN overlap and added a misleading host control. Final false positives were 0/4 fixed and 0/9 added, with no control activations. The remaining miss needs import map parsing. The rendered map uses a vector marker without tile requests. No fixed regressions, added failures or secondary findings. The browser tests used local Chromium with intercepted CDN paths. These development cases require independent evaluation.

## Phase 4.5 development, 2026-12-21

Started at 17:13 UTC. Fixed 8/9 positives, 0/13 control matches. Compare an import map declaration on jsDelivr and unpkg with ordinary script delivery, remapped bare specifiers and forks. A valid declaration alone says nothing about execution. https://leafletjs.com/

One iteration. Fixed 9/9 positives, 0/13 false positives. Added 1/1 positives, 0/3 false positives. No regressions. The map references a package. A remapped specifier alone is insufficient. No module load is inferred. Development cases only.

## Popup icon

[Simple Icons 16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/leaflet.svg), CC0 1.0. Brand trademarks belong to their respective owners. Path optimized with SVGO.
