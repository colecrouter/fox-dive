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

## cdnjs delivery trial, 2026-12-26

Started 06:24:34 UTC at `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f`. The frozen development set included the existing browser cases. It matched 10/10 positives and 0/16 controls. With the new cases and the old rules, it matched 0/4 added positives and 0/6 added controls. All four misses were missing rules for exact cdnjs distribution paths.

Downloaded the published `leaflet.js`, `leaflet-src.js` and `leaflet.css` files from both releases with `curl -fsSL`. A Chromium 161.0.8219.4 harness served the pinned bytes through local interception and blocked other requests. In the 0.7.7 wrapper case, loading the script created `L.map` and mounting a circle marker added the existing map and tile panes without fetching tiles. A 1.9.4 source script and standalone stylesheet exposed their CDN references. The removed 0.7.7 script left a `script` timing entry. Fetching the same URL left only a `fetch` entry. An unrelated `L` global and a lone container class also stayed clear. The existing 1.9.4 module and removed npm-CDN stylesheet recipes ran in both development runs. [cdnjs 0.7.7](https://cdnjs.com/libraries/leaflet/0.7.7), [cdnjs 1.9.4](https://cdnjs.com/libraries/leaflet/1.9.4)

One iteration added exact host, versioned directory and filename checks. Declared and observed forms of each script share a signal. The stylesheet check uses its link. A Leaflet Draw script, lookalike host, source map, misleading query and unrelated preload stayed clear. The author's fixtures are original. The timing examples replay the two observed initiators. The full live cases went from 1/4 to 4/4 positives and stayed at 0/2 controls. The 0.7.7 wrapper retained its Confirmed pane reason. Each new case gave its matching cdnjs asset reason at Probable. The generic cdnjs finding also appeared on same-host references, including controls with the wrong path or tag. Existing jsDelivr secondary hits corresponded to npm-CDN references and timing. The timing-only case had no secondary hit.

The final development comparison retained all 10 fixed positives and 16 fixed controls. It matched 4/4 added positives with 0/6 added control activations, zero regressions and zero added failures. The focused catalogue inspection passed. A local stylesheet alone, a removed cdnjs stylesheet, an evicted script timing entry or an opaque bundle before mounting may still go unseen.

Independent coverage remains unknown.

## Release review, 2026-12-26

Frozen at 06:34:58 UTC from `fc173a1` with 14/14 positives and 0/22 control matches, including existing rendered cases. The review clarified the cdnjs reasons to identify the script reference, script-initiated request or stylesheet link. All 36 cases frozen at review start retained their levels. No case labels changed.

The disclosed 1.9.9 script control represents a failed request. The exact cdnjs URL returned HTTP 404. Local Chromium reproduced a script timing entry after the caller removed the failed loader. The existing path rule gave Probable from timing alone. The collected URL and initiator cannot establish asset delivery, and Chromium exposed a response status of zero in this cross-origin replay. Independent review classified this as a request for the named asset. Keep the original control result when measuring delivery. No version exception was added. [Leaflet releases](https://github.com/Leaflet/Leaflet/releases) · [Failed cdnjs URL](https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.9/leaflet.js)

With pinned cdnjs CSS bytes for 0.7.7 and 1.9.4, Chromium retained a `link` timing entry after each stylesheet element was removed. Both rows stayed clear. This is a missing timing rule for successful stylesheet delivery. The follow-up below treats those paths as request evidence with the same response-status limitation.

The failed script attempt and two removed stylesheets are disclosed development diagnostics.

## Leaflet cdnjs stylesheet timing

Started 2026-12-26 07:17:20 UTC at `fc173a1`. Added a request check for `link` timing on `cdnjs.cloudflare.com/ajax/libs/leaflet/{version}/leaflet.css`. The existing stylesheet reference and the new request each report Probable in isolation. The compiler accepts link timing on a request check, as in Swiper. [cdnjs 0.7.7](https://cdnjs.com/libraries/leaflet/0.7.7), [cdnjs 1.9.4](https://cdnjs.com/libraries/leaflet/1.9.4)

Chromium 161.0.8219.4 replayed both published stylesheets offline and retained the timing after link removal. A replayed 404 and a stylesheet preload both had the same URL and initiator as a successful stylesheet load. The finding describes the requested asset. Fetch, a marker image path and a filename with a backup suffix stayed clear in the browser or development cases. Timing eviction can hide a removed link.

Rendered baseline and comparison retained 14/14 positives and 0/22 false positives. Added cases scored 2/2 positives and 0/3 false positives, with no new Confirmed matches. Focused fixtures passed 7 positive and 14 negative. The pre-existing npm-CDN browser recipes ran in both evaluations.

## Combined catalog check

An inert declaration under a Leaflet asset directory stays clear. A timing entry can still show an attempted request even when delivery fails.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 16/16 positives with no matches on 25 fixed controls. The added control stayed clear.


## Request wording review

Validation began December 26, 2026 at 16:01:58 UTC. One wording iteration preserved 16/16 fixed positives and 0/26 control matches, including rendered cases. All 22 focused fixtures passed. Secondary findings named jsDelivr and cdnjs.

A package path identifies a Leaflet reference even when delivery fails. See the [delivery check](../../../../docs/research/catalog-validation.md).
