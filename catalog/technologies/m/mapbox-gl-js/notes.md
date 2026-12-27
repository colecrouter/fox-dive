# Mapbox GL JS

Checked 2026-12-20. [Upstream release artifact](https://cdn.jsdelivr.net/npm/mapbox-gl@3.10.0/dist/mapbox-gl.css) identifies the class or element vocabulary. Older MapLibre forks can retain Mapbox classes. Treat this as a probable attribution.

This check inspects main-document markup. It cannot establish a JS bundle import, active execution or a version.

Popup icon fallback. The guidelines pair the symbol with the wordmark and specify a 30 px minimum height. The popup provides 20 px. [Source](https://www.mapbox.com/brand-guidelines).

Follow-up from [local Chromium cases](https://github.com/colecrouter/fox-dive/blob/95b135d2c3d8fe41080fbb323b7e5ab4eece9ce3/labs/pilot/cases.mjs) using mapbox-gl 3.37.1, checked against maplibre-gl 1.15.3 which emits both prefixes. Anchored mapboxgl marker with its default SVG. This pattern contributes probable evidence only.

## Phase 4.6, 2026-12-21

Started 20:09 UTC. Fixed 3/5 positives and 0/8 control matches. Compare v2 and v3 official distribution paths with MapLibre forks. Reject generic new Map calls, CSS alone and renamed local scripts. https://docs.mapbox.com/mapbox-gl-js/guides/install/ Existing component structures support rendered installations.

One iteration. On fixed inputs, 4/5 positives and 0/8 controls matched. On added inputs, 5/5 positives and 0/6 controls matched. Related or control detections included MapLibre GL JS. The remaining fixed miss has ambiguous attribution. A constructor call can refer to a compatible implementation. After initialization in browser.json, runtime changes by case were colored marker (1), early MapLibre (0). One marker difference needs replication across versions before use. An intercepted browser load still matched after element removal. Timing buffer eviction can hide this evidence.

## Publisher and stylesheet declarations, 27 December 2026

Started 17:35 UTC at `e0252b9`. One iteration retained 9/10 fixed positives and 0/5 control matches. With added examples the result was 13/14 and 0/5. The disclosed [CDN examples](../../../../tests/validation/fresh/cdn.json) served as regressions.

Exact Mapbox GL script and stylesheet filenames on the publisher and package CDNs identify distribution assets. A generic map canvas or a local stylesheet filename is insufficient. Chromium retained the package stylesheet request after removal. Synthetic script and link timings also matched versioned api.mapbox.com paths. The 2.15.0 and 3.10.0 publisher paths use the same version token as 3.37.0. Replaced the raw script selector. The existing inline constructor miss remains ambiguous with compatible implementations and supplies no URL. A URL alone yields Likely and cannot establish a successful load or initialization.

## Inline constructor, 27 December 2026

Started 17:51 UTC at `9cee45d`. The rendered development freeze matched 13/14 positives and 0/5 controls. The [simple map](https://docs.mapbox.com/mapbox-gl-js/example/simple-map/) declaration in legacy-positive-2 was a missing rule. The explicit namespace identifies the intended integration even before the library loads. A bare Map constructor and generic option names do not distinguish implementations. Passing options by variable also removes the literal keys.

In isolated Chromium pages, loading the 3.37.1 Mapbox GL JS distribution exposed mapboxgl.Map before map creation. MapLibre 1.15.3 exposed maplibregl.Map and left mapboxgl.Map undefined despite its shared marker classes. The inline probe needs no runtime binding. It compares literal source text in executable inline scripts. Comments, quoted examples or a deliberate namespace alias can match. Alternate spacing, renamed bindings and external script bodies can escape this probe. Report Likely without inferring successful initialization.

One iteration recovered the fixed example at Likely, reaching 14/14 and 0/5. A module script passing an options variable also matched at Likely. The competing MapLibre constructor activated only MapLibre. Totals reached 15/15 and 0/6. The rendered marker and removed stylesheet kept their previous signals.
