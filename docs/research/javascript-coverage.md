# JavaScript development coverage

On 28 December 2026 at 05:30 UTC, revision `981d491` had 108 entries with JavaScript checks. Only 23 had a positive script replay in focused evaluation. **All 108 now have a positive and a control with JavaScript analysis.** The first replay had 103 entries with a strong script hit. The [LitElement change](lit-element-validation.md) raised that count to **104**. Lit, lodash-es, Motion and Redux Thunk still have none. A missing evaluation and an analyzed bundle with no finding require different follow-up.

These results describe selected development cases. The [new recipes](../../tools/evaluation/fixtures/development/javascript.json) add no detector rules, votes, thresholds or independent labels. Scripts are bundled and parsed locally. They give no evidence of execution, installation on a live site or successful acquisition by the extension.

## Integrated script results

With the new LitElement parser, **158/179** of the 295 new script cases were positive hits, with **0/116** control hits. Across all 108 entries, standalone bundles reached 209/232 positives and 0/148 controls. Script-only views of rendered cases reached 37/39 and 0/18. The new LitElement application and its control account for one extra positive and one extra control in the latter sample. No page-only result gets credit as a script hit.

The [independent review](javascript-scope-review.md) separates exact packages, shared code and product families. A missing standalone match can be correct when the emitted code cannot distinguish the target from a sibling. Keep that limitation visible in the [gap register](../../tools/evaluation/fixtures/development/gaps.json).

## First replay before the LitElement change

The initial development plan was `d5350ee552b99cd6`, with scanner digest `adcd4698b712291c225cd9acf9f2395d925ba5a2302dba3fa4b91ee360b1d646`. The run used Node 26.15.0 and esbuild 0.28.2. The 76 IDs with no focused cases returned `No cases` and could not produce snapshots before the addition. None was counted as a miss. The other 16 IDs receiving cases had 143 fixed examples, including trusted rendered cases. The comparison retained 97/99 positive hits and 0/44 target control hits with no regressions. The unresolved cases were Ripple’s import map and Svelte’s scoped class. A separate jQuery browser addition contributed one positive and one control outside this bundle comparison.

| New bundle cases by prior coverage                          | IDs | Positive hits | Control hits |
| ----------------------------------------------------------- | --: | ------------: | -----------: |
| No cases, supported                                         |  63 |       115/127 |         0/78 |
| No cases, experimental                                      |   5 |         10/10 |          0/6 |
| No cases, research                                          |   8 |          9/17 |         0/12 |
| Page or browser cases without script analysis               |   9 |         17/18 |         0/13 |
| Existing script analysis, additional variations or controls |   7 |           5/7 |          0/7 |
| Total                                                       |  92 |       156/179 |        0/116 |

The last row of additions before that detector change covers Bootstrap, decimal.js, LitElement, lit-html, Solid, Svelte and Three.js. Decimal.js and Three.js already had bundle positives and received controls only. Of the 63 previously untested supported entries, 60 now have at least one direct match. The remaining three are Lit, lodash-es and Motion. Svelte now has a standalone match. LitElement had a rendered page match only.

The 295 target and script pairs represent 246 distinct scripts. A Formik build, for example, is a positive for Formik and a control for React Hook Form. Eight scripts also appeared among the 85 earlier bundle recipes, covering 12 of the new cases under different targets. The Bugsnag and Zod positives previously served as controls for Sentry and Effect. No target and script pair was counted twice. All 92 focused runs completed. Added misses are reported below even when the CLI comparison exited successfully.

The first integrated replay reproduced all 295 signatures, labels, outcomes and secondary name lists. Across the 108 JavaScript entries it found 207/232 positives in standalone minified bundles and 35/38 in the script-only view of rendered applications. Control hits were 0/148 and 0/17 respectively. The five other script misses came from two [shared gl-matrix helper builds](../../catalog/technologies/g/gl-matrix/notes.md) and the LitElement, Svelte version-disclosure and Vue 2 browser cases. Page evidence covered all three browser cases. A rendered recipe can retain a different package from the labeled product, so check its entry before assigning a cause.

## Evidence and controls

The [trainer](../../tools/fingerprints/training/audit-collect.mts) already measures reference builds, transformations and selected single exports. The [scoring audit](scoring-audit.md#catalogue-coverage-and-attribution) examined 249 primary builds and 224 retained package judgments. The [single-export replay](scoring-audit.md#single-export-replay) split existing recipes. Those checks overlap the package inventory here. In this pass 153 positives used the trainer's current install, including 28 that selected the exact public export listed as a training probe. Changing the entry wrapper does not make them independent. These focused cases exercise the scanner, structural checks, attribution, diagnostics and snapshot comparison together.

The [bundler](../../tools/evaluation/bundles.mts) re-exports selected APIs in a minified browser ESM bundle. A side-effect import supports distributions without an export, including Elm and polyfills. Both the entry package and the positive owner must contribute emitted bytes. A control must contain its alternative and exclude the target owner. The [additional install](../../tools/fingerprints/training/development/package.json) isolates older releases, structural packages and near neighbors from the training locks. A clean install reproduced the bytes of all 36 recipes using that lock. Four controls use the existing inputs install. Bootstrap’s dropdown uses the rendered install.

- **Control ownership.** Compare Floating UI DOM with its platform-neutral core, React Redux with Redux, Preact Signals with signals-core, Lightning Web Components with its separate feature flags and core-js with core-js-pure. The plain Effect control has bytes from the same package but none under `effect/dist/ui/`. Generic helpers, SDK scope names, page markup and a dependency's own match cannot establish the adapter.
- **Alternative builds.** Examples include jQuery full and slim, Jotai store and persistence helpers, D3's modular and bundled releases, GSAP core and ScrollTrigger, and VueUse with Vue core only as a control. Preflight rejected two Vue facade controls with no emitted facade bytes, an unresolved Ramda subpath, an unavailable Solid web entry and a Moment distribution with an unresolved locale glob. Replacements use actual Vue subpackages, the exported Ramda path, Preact rendering and Moment's ES module. Those build failures were resolved before scoring.
- **Structural evidence.** [Elm Codegen 0.6.3](https://www.npmjs.com/package/elm-codegen/v/0.6.3) publishes `dist/gen-package.js`, compiled from `Generate.elm` as recorded in its package build script. The worker establishes compiler output without showing a UI. [Stencil 4.45.8](https://www.npmjs.com/package/@stencil/core/v/4.45.8) retains its client runtime in both builds. Esbuild warns that the standalone runtime has no application-specific lazy entry chunks. Neither test establishes a completed mount. The optional Elm package's compiler dependencies also emit npm deprecation warnings for rimraf, glob and inflight. Install scripts stay disabled. No compiler, CLI or generated app runs in this replay.

## Why 23 added positives missed

The first six rows concern supported entries. The last two concern research entries. Experimental examples all passed. Each count reflects the unchanged target scorer. Product grouping is separate.

| Cases                                                                                           | Count | Diagnosis                                                                                                                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------- | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lit 2 and 3 polyfill support                                                                    |     2 | Ambiguous attribution. The corresponding lit-element packages publish byte-identical compatibility code. Only a product-level signal is missing. The [root record](../../catalog/technologies/l/lit/javascript/fingerprints.txt) is empty.                                                        |
| LitElement 3 and 4, Jotai persistence, Ky 1 HTTP errors and TanStack React Query mutation       |     5 | Insufficient attribution. Each has one direct base group. LitElement has only one reviewed group. lit-html, the query core and React also occur without their adapters.                                                                                                                           |
| lodash-es merge and debounce, Motion Three.js and React adapters                                |     4 | Attribution scope. [Lodash is family-only](../../catalog/technologies/l/lodash-es/javascript/references.json). The same family also matches standalone lodash.debounce. [Motion declares runtime mappings](../../catalog/technologies/m/motion/technology.json). No exact wrapper was identified. |
| D3 modular linear easing and fast-xml-parser builder                                            |     2 | Ambiguous attribution. Linear easing retains 12 bytes of numeric coercion. The XMLBuilder re-export retains 8 bytes from the parser and 13,887 from fast-xml-builder. Neither warrants identifying a larger implementation from the shared behavior.                                              |
| Effect UI component declaration                                                                 |     1 | Removed renderer code. Unlike mount and hydration, the emitted declaration lacks both the HTML host key and the browser or server service key. Plain Effect still matches.                                                                                                                        |
| GSAP ScrollTrigger                                                                              |     1 | Missing variant. The plugin and Observer survive without the reference match seen on GSAP core. The plugin alone gives zero direct votes.                                                                                                                                                         |
| Classnames bind and dedupe, clsx lite, fast-deep-equal ES6 React, mitt 2 and Nano ID non-secure |     6 | Missing variants. These retained implementations have zero direct votes. Compare helpers and copied utility code before attributing a product to them.                                                                                                                                            |
| Redux Thunk 2 and 3                                                                             |     2 | Insufficient attribution. Neither build produces a direct vote. Even the [single reviewed middleware source](../../catalog/technologies/r/redux-thunk/javascript/references.js) cannot reach the required two base groups alone. Research entries do not ship.                                    |

No added control had even a partial direct target qualification. This does not bound false positives on other applications. Keep missing variants for independent review and use unrelated implementations as controls before considering new references. A strong dependency or sibling result cannot repair an exact package miss.

## Secondary findings

There were 166 additional names across 142 cases, including 111 occurrences on controls. They span 74 names and 146 unique name and script pairs. Each was checked against the output metafile and the published package or ownership mapping.

| Attribution                 | Occurrences | Evidence                                                                                                                                                                                                                                                                                             |
| --------------------------- | ----------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Retained package or runtime |         147 | The reported package contributed bytes. The only extra Formik result was the explicit Formik hook control for React Hook Form, retaining 17,612 Formik bytes. Both Formik positives also contained React and lodash-es. The four Day.js findings on sanitize-html builds came through launder 1.7.3. |
| Family                      |          13 | Nine Lodash findings came from lodash-es or lodash.debounce. Four core-js family findings came from the global and pure builds. Two pure controls remained clear for the exact global target.                                                                                                        |
| Declared owner              |           5 | Pinia, VueUse and a Vue-only control retained [Vue runtime-core](../../catalog/technologies/v/vue/javascript/references.json). The top-level Vue facade was absent.                                                                                                                                  |
| Embedded distribution       |           1 | [HTM 3.1.1](https://www.npmjs.com/package/htm/v/3.1.1) documents Preact bundled into its standalone entry. Esbuild assigns the file to HTM.                                                                                                                                                          |

This accounts for package presence in these examples. It cannot prove that each matching function belongs exclusively to that package or resolve earlier concerns about other applications such as Formik in Redoc.

## What the popup actually reports

A separate replay used the packaged engine, database and signals, then [popupRows](../../apps/extension/results.mts) and the CLI's [products](../../packages/engine/products.mts) on the same script findings. The production database SHA-256 was `119f142296a5e121a91381a1e2685a1c76811084cf3bca995d250800a56e414e`. These are presentation checks on supplied bytes. They bypass script acquisition.

- Lit compatibility support alone yields no row. A custom element, a static template and a custom element with compatibility support all show **lit-html Confirmed**. The grouped CLI result is **Lit Confirmed**. Only the compatibility variant retains bytes from the umbrella package. LitElement builds and lit-html alone also group to Lit. None establishes which facade the app imported.
- lodash-es and standalone lodash.debounce both show **Lodash Confirmed** at family scope. Sorting and averaging records produces the same family. The exact distribution remains unresolved.
- Motion's two adapters report **motion-dom Confirmed** at runtime scope. The React case also reports React. An animation using only `animate` and a scene also using `threeEffect` both show framer-motion, motion-dom and motion-utils. Only the scene retains Motion wrapper bytes. The grouped CLI result is **Motion Probable** in all four builds.
- Redux Thunk alone produces no production finding. Applying it to a Redux store reports Redux.

A follow-up compared the polyfill files from Lit 3.3.3 and LitElement 4.2.2, then Lit 2.8.0 and LitElement 3.3.3. Within each pair the raw files were identical (SHA-256 prefixes `6b8237b1b71b6da2` and `403c031a5e9addc1`). The two side-effect bundles also matched their respective LitElement alternatives byte for byte (`9e40ebff0529b617` and `b9f992f1e582a847`). The build path establishes the labeled source. The scanner sees only the shared code. Giving those identical scripts opposite labels under the same target would create a contradiction.

The extra application variations stay outside the scored totals. A different claim, such as identifying a library family or a component, requires controls labeled for that scope.

## Reproduction

Run from the workspace root after the [regular build](../../README.md#build). The full development replay also needs trusted Chromium fixtures. The example shows how to separate additions from pre-existing cases, including when other contributors add browser recipes.

```sh
vp run optional install fingerprints
vp run optional install rendered
vp exec playwright install chromium
mkdir -p dist/research
vp exec node tools/catalog/cli.mts evaluate all --render --bundles --json > dist/research/development.json
node --input-type=module <<'JS'
import { readFileSync } from "node:fs"
import { summary } from "./tools/evaluation/score.mts"
const read = path => JSON.parse(readFileSync(path, "utf8"))
const cases = read("tools/evaluation/fixtures/development/javascript.json")
const keys = new Set(cases.map(r => JSON.stringify([r.id, r.pattern, r.source])))
const rows = read("dist/research/development.json").rows.filter(r =>
  r.environment === "bundle" && keys.has(JSON.stringify([r.id, r.pattern, r.source])))
if (rows.length !== cases.length) throw Error("Reconcile input signatures and duplicate recipes")
console.log(summary(rows))
for (const r of rows.filter(r => r.issue)) {
  const q = r.qualifications.find(q => q.name === r.targetName)
  console.log(r.id, r.pattern, q?.base, q?.expanded, r.other)
}
JS
```

To replay one ID, use `vp run catalog evaluate effect-ui --bundles` or `vp exec node tools/catalog/cli.mts evaluate lit-element --render --bundles --json`. Preserve `--render` and `--bundles` with the [freeze and compare workflow](../evaluation.md#comparing-development-cases) on later changes. The standalone diagnosis below requires the built extension. It sends publisher code only to esbuild and the parser.

```sh
node --input-type=module <<'JS'
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { createRequire } from "node:module"
import { engine } from "@fox-dive/parser"
import { inspect, products } from "@fox-dive/engine"
import { popupRows } from "./apps/extension/results.mts"
const dir = resolve("tools/fingerprints/training/current")
const { build } = createRequire(resolve("tools/fingerprints/training/package.json"))("esbuild")
const asset = file => readFileSync("dist/extension/" + file)
const scan = await engine(asset("engine.wasm"), asset("db.bin"), JSON.parse(asset("signals.json")))
const element = 'import {LitElement,html} from "lit"; class Badge extends LitElement {render(){return html`<button>Read</button>`}} customElements.define("read-badge",Badge)'
for (const contents of [
  element,
  'import "lit/polyfill-support.js"; ' + element,
  'import {render,html} from "lit"; render(html`<span>Updated</span>`, document.body)',
  'import {animate} from "motion"; animate("main",{opacity:1})',
  'import {animate} from "motion"; import {threeEffect} from "motion/three"; animate.addEffect(threeEffect); animate(window.shape,{x:4})',
  'import {sortBy,meanBy} from "lodash-es";window.summarize=items=>[sortBy(items,"size"),meanBy(items,"size")]',
  'import {createStore,applyMiddleware} from "redux";import {thunk} from "redux-thunk";window.store=createStore(x=>x,applyMiddleware(thunk))',
]) {
  const built = await build({ stdin: { contents, resolveDir: dir }, absWorkingDir: dir,
    bundle: true, format: "esm", minify: true, legalComments: "none", write: false, metafile: true })
  const inputs = Object.entries(Object.values(built.metafile.outputs)[0].inputs)
  const files = [{ code: built.outputFiles[0].text }]
  const findings = inspect(scan, files, {})
  if (files[0].error) throw Error(files[0].error)
  console.log(contents, inputs.filter(([path, info]) =>
    /node_modules\/(lit|motion)\//.test(path) && info.bytesInOutput > 0))
  console.log(popupRows(findings).map(r => [r.name, r.confidence, r.finding.decision.scope]))
  console.log(products(findings).map(r => [r.name, r.decision]))
}
JS
```
