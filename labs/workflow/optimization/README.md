# Phase 4.6 catalogue optimization

The [inventory](inventory.md) covers all 156 supported entries. We replayed the 79 with development cases, reviewed existing bundle evidence for the rest and changed rules or fixtures for 22. This pass adds no permissions, new collection mechanisms or scoring changes. Header and cookie experiments remain deferred until hosting research supplies concrete attribution cases.

## Development replay

We froze inputs before edits at 3807197 (development 9ec927aa5aea9675). We ran the [development evaluator](../../../docs/evaluation.md) with a separate snapshot per ID, including rendered recipes where available. We compared the same inputs against 44b8d7c6eff3f1bc and recorded new cases separately. Entry notes linked in the inventory describe individual runs.

| Cases | Strong positives | Strong control matches |
| --- | ---: | ---: |
| Original | 332/371 | 0/453 |
| Same cases after edits | 343/371 | 0/453 |
| Added during development | 60/60 | 0/92 |

Eleven recoveries and no regressions. Ant Design and Gatsby each recovered two. MUI, Vuetify, UIkit, Webflow, Wix, Mapbox GL JS and MathJax each recovered one. The only changed secondary findings were React on the two recovered Gatsby inputs. Single features still fired below threshold on controls, including Gatsby loader text, individual Webflow asset names, Nuxt roots and assets, Astro scope, SvelteKit preload and Solid hydration fragments. Mounted dependencies also produced their own findings. Entries with a fixture file and fewer than two positive fixtures fell from 32 to 17. Fixture counts include simulated signals.

Of the 28 unresolved positives, three implementation labels report Observed and Svelte reports Review. Two Meta Pixel loaders lack delivery evidence. Five browser cases need further initialization, bundle evidence or distinctive rules (Bootstrap, Element Plus twice, MapLibre and Sentry). The other 17 have ambiguous attribution, including local filenames, inline calls, copied credits and compatible CSS. See the [earlier triage](../../../docs/lifecycle.md). We left labels and thresholds intact.

Chromium recovered all 12 tested resources after tag removal. The [replay](timing.mjs) intercepts requests and returns inert bodies. This tests browser acquisition and matching, without establishing successful SDK initialization. Rendered fixtures separately exercise trusted local applications. Shared Vue runtime changes under Vuetify do not identify Vuetify.

## Independent validation

A separate agent with no catalogue, fixture or prediction access authored [48 labelled inputs](blind.json) adapted from public examples. We froze production 59f49a00d102cc8c (module SHA-256 b4bd118eeb8a301c942aa55ef94a6f7aec1a2474b44f4c5577c541ca12f807b7) before scoring. The [report](validation.json) records the input digest, four exact overlaps excluded against development and pilot cases, and each result. Similar patterns can remain. The scope is static HTML and simulated requests for selected entries, with no live prevalence estimate.

17/22 positives matched, five at Confirmed match. No target matched on 22 controls. These disclosed inputs are now regression material. No rule was retuned on the results.

| Miss | Interpretation |
| --- | --- |
| Ant Design legacy stylesheet | Missing distribution rule. Styles alone need a clear claim about package presence. |
| Vuetify 2 dark shell | Missing older wrapper variation. |
| UIkit CDN script | Missing timing rule for the core distribution. |
| Gatsby route data | Missing combination of metadata requests. Individual paths are ambiguous. |
| Self-hosted Umami | Ambiguous attribution on arbitrary hosts. Test configuration lookalikes. |

## Experimental attribution

We replayed four disclosed archives against development and traced function starts for matching votes through bundled maps. The [trace](trace.json) includes archive member and map digests. A mapped location can reflect a dependency, shared helper or flattened build. It cannot by itself prove ownership.

- Both Joi votes in Swagger UI point to use-sync-external-store. Both Formik votes in Redoc point to styled-components.
- Three markdown-it votes in Swagger Editor point to remarkable. The fourth maps to Babel runtime and Swagger UI. Generic rendered Markdown also cannot identify the renderer reliably.
- Neither fflate vote in rrweb Player resolves to a nested package.
- Redoc has three DOMPurify locations. Swagger Editor mixes direct and unrelated locations. Swagger UI lacks clear direct attribution. The earlier slash-admin archive was unavailable for a fresh trace.

Keep all five experimental pending discriminating references and independent controls. These checks use local archives only. They do not change the extension's source-map behavior.

## Reproduction

From the repository root with the project, lab dependencies and Chromium installed, run the following. The trace requires tar and the four named npm archives. Repeat validation on this revision to preserve the overlap exclusions.

```sh
npm run build
node labs/workflow/optimization/validate.mjs
node labs/workflow/optimization/timing.mjs
archives=$(mktemp -d)
npm pack --ignore-scripts --pack-destination "$archives" swagger-ui-dist@5.36.0 swagger-editor-dist@4.14.8 redoc@2.1.5 rrweb-player@2.4.0
node labs/workflow/optimization/trace.mjs "$archives"
```
