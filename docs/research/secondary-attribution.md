# Attribution of 28 historical secondary findings

This follow-up starts at signed revision `90643e41ad660927efe2eb122edb72d3cd6a8366`. It reviews disclosed JavaScript findings in the [secondary inventory](secondary-inventory.md). The signed historical count remains 212 findings, 180 supported, 28 unresolved at the original review and four separately reproduced helper collisions. The [fullstack application audit](fullstack-validation.md) and [seven-product trial](seven-product-trial.md) retain their original denominators, scores and labels. The new evidence concerns the sampled secondary code. The work does not adjudicate any application's primary technology or determine which retained code ran.

## Findings

All 22 findings visible in production have retained implementation evidence. That establishes bundled or transitive presence to the scope shown below. The two Lodash findings are family findings with debounce witnesses. The six development-only Formik observations are misattributed votes. Their full qualification can be produced by helpers in other modules. Possible Formik use elsewhere remains unknown. The six rows represent five assets and sit outside the four original helper collisions.

| Case | Finding | Disposition and evidence |
| --- | --- | --- |
| TS1 | @floating-ui/core | Bundled dependency. The core placement calculation and middleware loop agree with the published core implementation. The publisher lock resolves Base UI through Floating UI React DOM to core 1.8.0. |
| TS1 | @floating-ui/dom | Bundled dependency. Several retained DOM platform functions match DOM 1.8.0 from the same lock path. |
| TS3 | @floating-ui/dom | Bundled dependency. Distinctive DOM platform functions match the reference. The separate publisher lock also resolves DOM 1.8.0 through Base UI. |
| TS3 | d3-color | Bundled module. Retained source matches the D3 ESM implementation. |
| TS3 | d3-format | Bundled module. Retained source matches the D3 ESM implementation. |
| TS3 | d3-interpolate | Bundled module. Retained source matches the D3 ESM implementation. |
| TS3 | d3-path | Bundled module. Retained source matches the D3 ESM implementation. |
| TS3 | d3-scale | Bundled module. Retained source matches the D3 ESM implementation. |
| TS3 | d3-shape | Bundled module. Retained source matches the D3 ESM implementation. |
| TS3 | d3-time | Bundled module. Retained source matches the D3 ESM implementation. |
| TS3 | Lodash family | Bundled debounce. The retained parent-sizing code consumes it and the publisher lock connects Visx Responsive to Lodash. |
| RW1 | Query | Bundled TanStack Query core. The retained defaults, key serializer and notification batching agree with the implementation. The Novu publisher lock resolves Query 4.35.3 via notification-center 0.19.0. |
| EX1 | d3-array | Vendored D3 module. The original Metro asset matches Victory Vendor's CommonJS array distribution. |
| EX1 | d3-color | Vendored D3 module. The original Metro asset matches Victory Vendor's CommonJS color distribution. |
| EX1 | d3-ease | Vendored D3 module. The original Metro asset matches Victory Vendor's CommonJS easing distribution. |
| EX1 | d3-format | Vendored D3 module. The original Metro asset matches Victory Vendor's CommonJS format distribution. |
| EX1 | d3-interpolate | Vendored D3 module. The original Metro asset matches Victory Vendor's CommonJS interpolation distribution. |
| EX1 | d3-scale | Vendored D3 module. The original Metro asset matches Victory Vendor's CommonJS scale distribution. |
| EX1 | d3-shape | Vendored D3 module. The original Metro asset matches Victory Vendor's CommonJS shape distribution. |
| EX1 | d3-time | Vendored D3 module. The original Metro asset matches Victory Vendor's CommonJS time distribution. |
| EX2 | Lodash family | Bundled debounce. Metro module 2395 calls module 2396, matching the usehooks-ts wrapper and lodash.debounce implementation. This establishes a family component. |
| EX2 | Zustand | Bundled Zustand v4 implementation. The Metro chain 813 → 814 → 816 → 817 ties Tamagui Group's reforest path to the React and vanilla modules. The original scanner confidence is probable. |
| RW2 | Formik | Misattributed helper votes 17 and 18. Both occur inside module 30223 with Reach Skip Nav data attributes. The pinned blog lock resolves @reach/skip-nav 0.16.0. |
| BZ1 | Formik | Misattributed helper votes 17 and 18. Module 7462 is a standalone copy helper and module 7926 implements the Next script loader. The publisher lock resolves the Blitz Next fork 11.1.0-0.45.3 and Babel runtime 7.12.5. |
| BZ2 | Formik | Same script and module witnesses as BZ1. This is one underlying bundle observation across two routes. |
| BZ4 | Formik | Misattributed helper votes 17 and 18. Modules 91516 and 50284 contain Next page lifecycle and script loader code. The exact deployed Next release is unavailable. |
| EX1 | Formik | Misattributed helper votes 17 and 18. Metro 3114 includes the Naver egjs Hammer release banner and 2384 exports VictoryAccessibleGroup. The app lock resolves @egjs/hammerjs 2.0.17 and victory-core 36.9.2. |
| EXD | Formik | Misattributed helper votes 17 and 18. Both are in Webpack factory 7767, which includes the docs theme's DocSearch components. The byte-identical publisher artifact is linked to a source commit that locks DocSearch 3.2.1. |

TS3's lock has two viable D3 delivery paths, through Recharts and Victory Vendor or through Visx and Visx Vendor. The source correspondence does not disambiguate those paths or establish direct imports. EX1's pinned lock resolves Victory Native and Victory Vendor 36.9.2. For EX2, the original asset preserves the consumer chain, but the deploy lock was unavailable. Matching published release candidates adds provenance without proving the exact deployed version.

The detailed [D3 report](attribution-d3.md) names the retained source files, token spans, Metro IDs and the eight original static import paths from VictoryChart. The [Floating UI report](attribution-floating.md) gives the original function spans and dependency paths. The [Query, Zustand and Lodash report](attribution-stores.md) details exact normalized matches and competing builds. For EX2, both complete Zustand factories normalize to the published 4.5.2 React and vanilla sources. A zero-dependency compatible store also produces the same structure reason. The historical source match establishes ownership independently of that reason.

## Independent and correlated evidence

The seal and original module boundaries decide ownership in the historical cases. Exact public release references and locally built controls test alternative explanations. The latter cannot supply historical labels by themselves. The publisher locks below are source provenance records. Their absence of Formik is corroboration for the specific captured helper pairs, with site-wide inventory still out of scope.

| Lock | SHA-256 |
| --- | --- |
| [Redwood example-blog at 5194ff7](https://raw.githubusercontent.com/redwoodjs/example-blog/5194ff7652e5c97ffc4438d4bfc2d9c9b367300e/yarn.lock) | `75725301c26a8d3188edd84c294ddbbdeccd48d38d627a1bee00c8da9e7d3cac` |
| [Blitz docs at 109e772](https://raw.githubusercontent.com/blitz-js/blitzjs.com/109e77261e0ea88cc7bb0ee014a8a53a452a9023/yarn.lock) | `852fffbc5ea511c2229da1c26de96cb469800dda5cc2a990f621d59d02edd769` |
| [Upashamana at 244364f](https://raw.githubusercontent.com/medhabalaji/upashamana1/244364f347e2115105996f1cf73a4014d2489d08/package-lock.json) | `4637cbc658ca1916cc9ab4f0fcde05733472e36c7e96a29a674c0145a9035a6a` |
| [Expo Router docs at e27ac9e](https://raw.githubusercontent.com/expo/router/e27ac9e0d730f3d3bbc3d6bac0d975780118a4c2/docs/yarn.lock) | `6a1e327f01b90480efec00e39f7448bb210ec43368162aba4346ba4e3dfaefca` |

The archived Expo docs [deploy commit](https://github.com/expo/router/commit/9a2a1af600099449fcef80a9cf50460c2ee364fd) names source commit `e27ac9e0d730f3d3bbc3d6bac0d975780118a4c2`. Its published asset matches sealed EXD SHA-256 `1702e5841e308f2baea99d12ec24d110075d4359e8e66ccf198ac735b8941d66`. The lock resolves Docusaurus 2.1.0 and DocSearch React 3.2.1. The release ships both helper implementations beside the DocSearch button and modal code. [Published asset](https://raw.githubusercontent.com/expo/router/9a2a1af600099449fcef80a9cf50460c2ee364fd/assets/js/main.94dd6e6a.js)

The [Formik lineage replay](../../tests/validation/attribution-formik-lineage.mts) validates the manifest and body digests, locates each helper with Acorn and records its enclosing module, offsets, markers and hashes. The existing [sealed scanner replay](../../tests/validation/secondary-replay.mts) tests the same helper slices for their vote sufficiency and keeps the four earlier collisions separate. It never executes historical scripts.

The corresponding publisher archives contain the same owner markers and helper implementations. These are pinned reference distributions. Only EXD had a byte-identical artifact linked to a verified source deployment commit in these Formik cases.

| npm reference | Archive SHA-256 | Source path inside the package |
| --- | --- | --- |
| @reach/skip-nav 0.16.0 | `7d841eb353e7359ec804a5c10d0d1532c9d8a00054e5642d94fe879727503109` | `dist/reach-skip-nav.esm.js` |
| @blitzjs/next 11.1.0-0.45.3 | `89d356547c65ce32a74af95eb3d9f4434d1b84c894341e69d5591369ba495fa9` | `dist/client/script.js` |
| @egjs/hammerjs 2.0.17 | `d931dbb173f8028d1fe3167cd8049f4064bf268d55e9f6d374d8cea289b84cfd` | `dist/hammer.js` |
| victory-core 36.9.2 | `86aaf9ca9b28f4f89808a72004664a2e4bced85279bc6b8ac46a27e36e928e77` | `lib/victory-accessible-group/victory-accessible-group.js` |
| @docsearch/react 3.2.1 | `f79a9e21a6119ae86627c7a3c940a84aab2478da23708af6e439b5eda4f4a34e` | `dist/esm/DocSearchButton.js`, `dist/esm/DocSearchModal.js` |

The [Formik differential](../../tests/validation/attribution-formik.mts) builds three original React form implementations. Formik 2.4.9, Babel runtime 7.12.5 alone and native React state each build with and without minification. The esbuild metafile checks retained owners, and Chromium verifies the field before and after editing. Each production case uses the packaged extension's toolbar action and records the popup reasons, analyzed scripts and acquisitions. Development uses the same generated sources as inputs to the experimental scanner.

Development confirmed Formik and Babel in both build variants. Formik contributed 37 and 34 distinct base fingerprints, respectively, while Babel contributed exactly votes 17 and 18 in both variants. React alone stayed clear. The packaged scanner completed all six rendered cases with one analyzed script each. Formik is excluded from this production catalog, and no case displayed it. The [existing local benchmark](local-benchmark.md) also supplies disclosed controls for the separately recorded DOMPurify collisions.

## Packaged extension replay

The [extension replay](../../tests/validation/attribution-extension.mts) used Chromium and the freshly built package with tree digest `ba03b184e2d4460400cbc0e9ce75fd918a3bc52ed699d04a2ef8eb183328f4f5`. The historical files are parser inputs on neutral loopback pages. The runner verifies each body and inserts its script declaration inertly, verifies the scripts were acquired by the scanner, and checks completion before comparing popup findings. It asserts the popup displayed all 22 production findings and omitted Formik in all six development-only rows. All 22 cite the first script in their respective historical sample.

Floating UI and D3 reasons cite base fingerprints. EX1's array and shape additionally cite bisector and symbol-generator structure. The two Lodash findings explicitly report shared distribution code, with seven and two votes for TS3 and EX2. RW1 Query cites the reference package and four base fingerprints. EX2 Zustand shows Likely from lexical linkage of state reads, writes and notifications. That structural reason does not itself identify a package. The independent original module comparison distinguishes this case from the compatible store.

Across the ten historical case pages and 14 differential pages, every intended script was acquired and all scans completed. The packaged extension confirmed the assigned D3 findings in both package builds, both Floating UI packages in the Base UI Tooltip build, Query in the Query-plus-Apollo bundle and Lodash in both the standalone and subpath builds. Chart.js, Base UI Button, Popper, Apollo alone, es-toolkit compatibility and Redux stayed clear for the respective targets. Both reforest and the zero-dependency compatible store displayed the same Likely Zustand reason. These static replays test shipped detection and reasons.

The sealed in-process replay agreed with all 32 historical decisions in each mode, using production plan `f72f87d786d3dbac` and development plan `d7b8a83607ed348d`. The regenerated ledger matched the sealed copy byte for byte. Formik on RR0 and BZ3 and DOMPurify on EX1 and EX2 remain the four original helper collisions. All four isolated helper pairs confirmed only in development.

## Corrections to review independently

- Downweight shared compiler helpers as Formik evidence. Require a recognizably Formik-specific implementation or independently attributable behavior to qualify the experimental rule. Keep Babel-only and framework-loader controls alongside positive Formik releases. Production exclusion makes a clean packaged result uninformative about the development rule's precision.
- Preserve family scope for debounce and exercise a standalone debounce distribution and a larger Lodash distribution. A related nested callback can add multiple votes from one implementation, so qualification reasons should make that relationship visible.
- Keep dependency and vendored package evidence visible while separating it from active use, direct dependency status and app classification. Validate D3 and Floating UI alternatives with the same bundler and entry behavior. A wrapper that removes a library during tree shaking is a useful acquisition check when the emitted-input inventory confirms the removal.
- Distinguish state-store API shape from Zustand implementation ownership. Keep a lookalike vanilla store control and check the paired React/vanilla implementation before promoting a structural decision. For Query, generic key hashing or notification batching alone needs a competing query implementation.
- Keep scanner confidence, evidence ownership and attribution review as separate fields. Preserve the scope and evidence channel when moving a resolved row into a future evaluation, and freeze fresh independent controls before any rule change.

## Reproduce the audit

Run from the signed source checkout with Node 26.15.0. Set `root` to the original `fullstack-981d491` directory and use a temporary destination. The [historical inventory](secondary-inventory.md#provenance-and-recount) describes the independent byte-for-byte ledger recount.

```sh
export PATH="$HOME/.nvm/versions/node/v26.15.0/bin:$PATH"
vp install --frozen-lockfile
vp run build
vp exec playwright install chromium
npm ci --prefix tests/validation/benchmark --ignore-scripts --legacy-peer-deps --no-audit --no-fund
scratch=$(mktemp -d)
node tests/validation/attribution-formik-lineage.mts "$root" > "$scratch/formik-lineage.jsonl"
for mode in production development; do
  node tests/validation/secondary-replay.mts "$root" "$mode" > "$scratch/historical-$mode.json"
  NODE_ENV=production node tests/validation/attribution-formik.mts "$mode" > "$scratch/formik-$mode.json"
done
NODE_ENV=production node tests/validation/attribution-extension.mts "$root" > "$scratch/extension.json"
```

To repeat the release inspection with npm archives and compare the publisher EXD asset:

```sh
npm pack --ignore-scripts --pack-destination "$scratch" \
  @reach/skip-nav@0.16.0 @blitzjs/next@11.1.0-0.45.3 \
  @egjs/hammerjs@2.0.17 victory-core@36.9.2 @docsearch/react@3.2.1
sha256sum "$scratch"/*.tgz
curl -fsSL https://raw.githubusercontent.com/expo/router/9a2a1af600099449fcef80a9cf50460c2ee364fd/assets/js/main.94dd6e6a.js -o "$scratch/exd.js"
sha256sum "$scratch/exd.js"
```

The packaged replay asserts historical decisions and acquisition completeness. For the optional comparisons, inspect the emitted findings against the observations above. The D3 and Floating UI research scripts and optional popup comparisons can exit successfully even if a detector result changes.

Provide optional `NAME=FILE` arguments to include differential bundles in the production popup replay. The [D3 instructions](attribution-d3.md#replay) generate `TS3.js`, `EX1.js` and `chartjs.js` in the lab's `builds` directory. For the [stores replay](attribution-stores.md), give `dist` as the fourth argument and the export directory as the fifth. The [Floating UI replay](../../tests/validation/attribution-floating/replay.mjs) accepts the export directory as a fourth argument. The following bundles ran in the combined replay.

| Suite | Bundle basenames |
| --- | --- |
| D3 | `TS3`, `EX1`, `chartjs` |
| Floating UI | `base19`, `baseButton`, `popper` |
| Query | `query-apollo`, `apollo-only` |
| Zustand | `reforest`, `compatible-local-store`, `redux` |
| Lodash | `lodash-subpath`, `standalone-debounce`, `es-toolkit-compat` |

## Work and validation record

On 28 December 2026 the attribution team used Node 26.15.0 and GPT-6.2-sol in four agent contexts. Times are UTC wall-clock windows with overlapping work. The attribution coordinator handled the baseline verification, Formik, combined packaged replay and this report from about 16:40 to 16:54. Three bounded analysts independently handled D3 (about 16:38–16:49), Floating UI (16:40–16:46) and the Query, Zustand and Lodash group (16:40–16:51). Each analyst returned a report and replay under this checkout. This was evidence collection with separate assignments. Independent combined review remains with the parent.

Initial diagnostics used retained scanner assets while the local WASM compiled. The fresh build reproduced the integrated scanner digests. During Formik boundary extraction the EXD factory was first missed because Webpack emitted an arrow, so the search was corrected and the full five-asset replay rerun. A popup callback initially failed typechecking and was changed to use the toolbar's serialized evaluation API. Running the Node fixtures through `vp test` incorrectly invoked Vitest, which reported three missing suites. The repository's Node test runner subsequently passed all 15 selected engine, benchmark and validation tests.

The fresh extension build, focused lint and formatting checks, and final TypeScript check passed. A repeated 24-page packaged replay produced identical evidence and decisions after removing scan timings.
