# JavaScript package attribution and product coverage

**28 December 2026, before detector changes.** The four supported packages reviewed here had zero direct JavaScript hits in the [development replay](javascript-coverage.md). The reasons differ. LitElement has a concrete script detection gap. Several Lit and Motion distributions are indistinguishable from sibling packages on the available evidence. Lodash deliberately reports a family. None of those results earns a passing grade for exact package detection.

A [subsequent independent LitElement replay](lit-element-validation.md) tested a structural check for the class itself. It recovered four of five original applications and neither the seven original controls nor the related control matched. The comparison below preserves the pre-change results.

## What to require at review

Record the target, distribution, acquisition channel and scope before scoring. Report each separately. For an exact script claim, require a strong technology decision for the target from the bundle or the browser recipe's JavaScript view. A combined browser result can hide a script miss. For a product claim, apply [`strong`](../../packages/engine/decision.mts) to the matching [grouped decision](../../packages/engine/products.mts). Record family and runtime results under their own scopes. Use [popup rows](../../apps/extension/results.mts) to check what users see.

Keep a claim open when it has no positive, zero hits, a missing applicable control, a collision, or no exercise of the claimed channel. Preserve individual misses when other variants work. Record a justified abstention for indistinguishable packages, including the conflicting inputs. A product claim needs its own positive labels and near-neighbor controls. A successful regression command alone cannot close either claim.

## Frozen applications

The review began at 05:47:25 UTC on `981d49168cfd392aee06ce2955f6a11f692b8cff`. Selection used installed packages, public entry points, catalogue identity and grouping metadata. The evaluator froze application sources, expected imports, emitted ownership, product labels, controls and script digests at 05:49:30 UTC before reading the new recipes, report or detector rules. The 26 local runs represent **22 distinct inputs**. Four pairs of Motion imports share identical delivered bytes. No script matched a byte signature in the 380 development bundle pairs, including all 295 additions. Versions, template and element use, Motion animation and some comparator packages overlap existing work. These examples measure the selected distributions only. They are now disclosed regression material.

Each case used a fresh Chromium page with requests restricted to the test assets. The harness waited for the rendered value, computation or animation to complete, collected runtime changes relative to the empty page and replayed the same supplied bytes with and without page evidence. The script URLs were neutral. The document and timing checks supplied no hits. This exercise bypassed extension script fetching. The two published Motion browser builds each used a separate identical initialization script.

| Frozen claim                    | Script hits | Window checks alone | Combined hits | Combined control hits |
| ------------------------------- | ----------: | ------------------: | ------------: | --------------------: |
| `lit` import source             |         0/2 |                 0/2 |           0/2 |                   0/5 |
| `lit-element` code present      |         0/4 |                 4/4 |           4/4 |                   0/3 |
| `lit-html` code present         |         5/5 |                 5/5 |           5/5 |                   0/2 |
| Lit product                     |         5/5 |                 5/5 |           5/5 |                   0/2 |
| `lodash-es` package             |         0/4 |                 0/4 |           0/4 |                   0/4 |
| Lodash family                   |         7/7 |                 0/7 |           7/7 |                   0/1 |
| `motion` import or asset source |         0/4 |                 0/4 |           0/4 |                   0/7 |
| Motion product, distinct inputs |         4/4 |                 0/4 |           4/4 |                   0/3 |

Rows overlap. Control hits were also zero in each separate view. Source counts describe provenance known to the evaluator. Of the two Lit imports neither retained umbrella bytes. Of the four Motion sources only the browser distribution retained its own file, and that file also ships under another name. The remaining imports were re-exports. A retained-byte evaluation has **zero eligible Lit root positives** and one ambiguous Motion asset here.

### Lit and LitElement

Compared a custom element rendering a price through `lit` 3.3.3 and `lit-element` 4.2.2, and a data template through both packages and `lit-html` 3.3.3. The element and template imports through either of the first two packages all retained LitElement and populated both version registries. A direct template import populated only the HTML registry. Neither a native custom element nor `@lit/reactive-element` 2.1.2 alone matched. The popup showed **lit-html Confirmed** on five pages and **lit-element Likely** on four. The CLI grouped all five as **Lit Confirmed**. Loading the element implementation does not prove an application registered a tag.

Each of the four LitElement scripts earned one of two required base groups. A later syntax experiment found a subclass with `createRenderRoot`, `update`, `render`, `connectedCallback` and `disconnectedCallback`. The same local class name received a true `_$litElement$` marker and appeared as the `LitElement` property of a hook argument. A same-block Acorn probe found this pattern in 4/4 frozen positives and 0/18 other distinct inputs. It also found 6/6 supplemental LitElement 3.3.3 and 4.2.2 builds across development, minified and ES2018 output, with 0/10 other distinct inputs. Six synthetic controls including shadowed and split bindings stayed clear. This is a feasibility check after disclosure. A shipping rule should resolve symbol identity and test the actual parser. No votes or thresholds changed in this review.

**Compatibility support remains a separate gap.** Both Lit development positives use `polyfill-support.js`. Comparing the corresponding LitElement files after disclosure produced identical SHA-256 digests for each pair, both as shipped and after the development bundler. These prefixes identify the pairs.

| Versions, Lit and LitElement | Published file     | Minified replay    |
| ---------------------------- | ------------------ | ------------------ |
| 3.3.3 and 4.2.2              | `6b8237b1b71b6da2` | `9e40ebff0529b617` |
| 2.8.0 and 3.3.3              | `403c031a5e9addc1` | `b9f992f1e582a847` |

The two distinct combined support scripts produced no current finding. Each installs three functions, `reactiveElementPolyfillSupport`, `litHtmlPolyfillSupport` and `litElementPolyfillSupport`. The standalone reactive and HTML support files each installed only their own function. A future Lit product check can investigate the combined support hooks. Attributing the file to one package would misidentify the other.

### Lodash

Compared `sortedIndex`, `zipObjectDeep` and a grouped, sorted, deduplicated table through `lodash-es` and CommonJS `lodash`, both 4.18.1. Added an ESM namespace build and Ramda 0.32.0 as the other utility library. The [family-only configuration](../../catalog/technologies/l/lodash-es/javascript/references.json) produced **Lodash Confirmed** in the popup for all seven Lodash cases. The grouped decision retained family scope. In both distributions, `sortedIndex` scored four groups and `zipObjectDeep` scored 27. Ramda identified itself. No Lodash application exposed an identifying window binding. The three CommonJS cases are family positives and exact ESM controls.

### Motion

For 15.0.3, `motion` and `framer-motion/dom` produced identical animation bundles. The corresponding mini entries also matched byte for byte, as did `motionValue` through `motion` and `motion-dom`. Published `motion/dist/motion.js` and `framer-motion/dist/dom.js` shared SHA-256 prefix `c37ba99f27232bf8`. Both set `window.Motion`, as did a native animation control. The browser diff truncated the large export objects. No exact ownership follows from that global.

The popup reported **motion-dom Confirmed** on every Motion input and sometimes **framer-motion** or **motion-utils**, all at runtime scope. The [explicit mapping](../../catalog/technologies/m/motion/technology.json) yielded **Motion Probable** on all eight source cases. GSAP 3.15.1 identified itself and the native control stayed clear. **`motion-utils` 15.0.0 alone yielded grouped ID `motion`, confidence `confirmed`, scope `runtime`.** An ID and confidence check would count a false product hit.

The disclosed React adapter retained a 10-byte alias. The Three.js adapter retained 2,328 bytes from `motion/dist/es/three.mjs` and earned no direct votes. This second distribution warrants a separate reference review against Three.js and Motion DOM without the adapter. The alias result cannot settle it.

## Reproduction record

The four focused freezes started at 05:49:39 UTC. Lit, lodash-es and Motion each hit 0/2 positives with control hits of 0/2, 0/2 and 0/1. LitElement hit 1/3 with 0/3 controls, solely from its live registry. The first Lit freeze used development plan `0ee437e1fb9c1296` and the other three used `3769fd1c3494244c` as parallel work progressed. All four inspections succeeded. Comparing each freeze on plan `df0c0bdc4f81db3c` produced no regressions or additions. **All four commands exited successfully with eight unresolved misses in total.**

The application replay pinned production plans `fb933f457193507a` from the starting commit and `ffe02d2fb74abb4b` from the working tree, plus development plan `3769fd1c3494244c`. All 26 input signatures, findings, popup rows and grouped decisions agreed across the three. The harness used Node 26.15.0, esbuild 0.28.2, browser IIFEs targeting ES2022, Chromium 161.0.8219.4 and the [current package lock](../../tools/fingerprints/training/current/package-lock.json). The [separate development install](../../tools/fingerprints/training/development/package.json) provided the older Lit releases.

| SHA-256                        | Digest                                                             |
| ------------------------------ | ------------------------------------------------------------------ |
| Original application manifest  | `e1cb7ec5421fffbb7e6c4cf48a9d1af2ee3314ebaf6d0851fd713defb74eeeec` |
| Post-disclosure Lit supplement | `2dfb5c9df7150bac633b8573d4ddaabd731ab4d18e7c06d3a221c54416d2e89a` |
| Parser                         | `9c3843a40ce5a138d0dd40fd4eba465196c10011fdee0c1ad5b5a908ab582d90` |
| Production index               | `119f142296a5e121a91381a1e2685a1c76811084cf3bca995d250800a56e414e` |
| Development index              | `2b63468b4ea119eee5649a1a66df2e8aab4017e428c1889e8f92c56195dee552` |
| Signals                        | `f98a9cddd9f78c2de5f024dae488f93d0f634b85198608ba67d6f62aa85fdaff` |

The original evaluator workspace retains manifests, input scripts, results and replay helpers under `dist/research/scope-review/`. Those artifacts include third-party bundles and stay outside Git. To check the cross-package file collisions from the [optional installs](../evaluation.md#focused-evaluation), run from the repository root.

```sh
for cohort in current development; do
  modules=tools/fingerprints/training/$cohort/node_modules
  cmp "$modules/lit/polyfill-support.js" "$modules/lit-element/polyfill-support.js"
done
modules=tools/fingerprints/training/current/node_modules
cmp "$modules/motion/dist/motion.js" "$modules/framer-motion/dist/dom.js"
```
