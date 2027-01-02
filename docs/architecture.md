# Architecture

One [catalog entry](../catalog/README.md) owns each technology's identity and detection knowledge. Acquisition depends on the application. A missing input is an unknown. The same technology can have page evidence, a structural detector, reference fingerprints or a combination.

## Source to release

1. [Catalog discovery](../tools/catalog/source.mts) resolves entries and checks their JSON Schemas. The [compiler](../tools/catalog/compile.mts) checks selectors, signal keys and relationships. It builds an acquisition plan, scoring rules and technology metadata. [Build](../tools/catalog/build.mts) emits the generated module in packages/technologies/dist. The adjacent package exposes that data to consumers.
2. [Cargo discovery](../crates/fingerprint/build.rs) registers catalog Rust modules. Oxc parsing and common binding helpers live in [the Rust crate](../crates/fingerprint/src/). The [parser adapter](../packages/parser/index.mts) owns the WASM interface.
3. [Fingerprint tooling](../tools/fingerprints/) reproduces the packed indexes from the catalog. Training is a separate, optional operation. [Fingerprint lookup](../packages/fingerprints/index.mts) maps function keys back to reference groups.
4. [Vite+ tasks](../vite.config.ts) validate sources and reference checksums before the [build script](../tools/build.mts) builds WASM and bundles the CLI and playground with Vite+. [WXT](../apps/extension/wxt.config.ts) compiles the popup and dedicated worker, generates the manifest and packages the extension. The catalog version covers the compiled page rules, metadata and tag vocabularies. Separate [inventory](../tools/catalog/provenance.mts) hashes identify the WASM and fingerprint assets. A catalog version alone cannot identify a complete release.

### Which assets am I looking at?

| Directory | Purpose |
| --- | --- |
| `dist/reference` | Ungrouped reference data reproduced during fingerprint verification. Compare these files against the [reviewed digests](../tools/fingerprints/review.json). |
| `dist/development` | Evaluation assets for the full catalogue, including experimental detectors. |
| `dist/assets` | Production assets for the CLI and extension. WXT copies `catalog.bin` into the extension as `db.bin`. |

The [build script](../tools/build.mts) saves the full WASM binary before building a filtered one when needed. Both Cargo invocations write to the same path. For a reproducible scan, use the WASM, signals and index from the same output directory.

## Following a check through the compiler

Take [React’s legacy mount check](../catalog/technologies/r/react/dom.json). The author keeps the selector, signal key, strength and explanation together. The [compiler](../tools/catalog/compile.mts) separates them because different parts of a scan need different information.

1. The [acquisition plan](../tools/catalog/plan.mts) stores `plan.selectors.reactLegacy = "[data-reactroot]"`. The [collector](../packages/browser/discover.mts) queries the document and sets `page.reactLegacy = true` on a match. Ten matching elements produce the same boolean as one.
2. The React rule maps `reactLegacy` to `supporting` and stores the explanation under that key. The [page scorer](../packages/engine/rules.mts) decides what the evidence supports. This marker alone cannot confirm React.
3. The [engine](../packages/engine/index.mts) looks up `technologies.React` to attach the catalogue ID, tags and evidence channels to a finding.

A declaration can appear in both the full and production catalogues. The [build](../tools/catalog/build.mts) compiles each separately so an inactive technology cannot leave behind a live probe or an unresolved dependency.

## Evaluation tooling

The development [evaluation command](../tools/evaluation/cli.mts) uses Effect 4 for argument handling and error reporting. The [browser service](../tools/evaluation/browser.mts) scopes Chromium and individual pages to each run, accepts a replacement launcher for tests, and limits parallel work. [Report generation](../tools/evaluation/report.mts) uses Effect FileSystem, Path, Config and Console services. The [catalogue reader](../tools/catalog/reader.mts) shares [validation and assembly](../tools/catalog/entry.mts) with the synchronous build tools.

The CLI and [historical replay adapter](../tools/evaluation/render.node.mts) provide Node services at the entry points. Lint guards against direct filesystem, path, process and console access in the migrated modules. Node assertions, synchronous snapshot hashing and the isolated esbuild module loader remain in use. The evaluator, [offline CLI](../apps/cli/index.mts) and [optional dependency installer](../tools/optional.mts) use Effect CLI. The shared detection engine and browser extension run without Effect.

## From evidence to a finding

The [extension](../apps/extension/README.md) requests a main-frame scan on demand. The [collector](../packages/browser/discover.mts) gathers scripts and boolean signals from the document, readable CSS rules and resource timing entries. A separate [runtime probe](../packages/browser/runtime.mts) returns declared boolean signals. Page code can influence both. No continuous network monitoring runs.

The [popup scan](../apps/extension/scan.mts) sends script candidates and boolean evidence to a [worker](../apps/extension/worker.mts). The worker fetches eligible external scripts while loading the WASM parser and fingerprint index. It keeps failed entries in place so a finding’s file indexes still point to the right scripts. [The engine](../packages/engine/index.mts) deduplicates function votes across files, records structural matches and preserves contributing file indexes. [Page scoring](../packages/engine/rules.mts) merges evidence and resolves relationships. The generated metadata supplies names, layers, functions, outgoing relationships and per-signal observability. The [popup](../apps/extension/results.mts) displays individual packages, including components. The CLI also provides a [product summary](../packages/engine/products.mts) that groups related findings after scoring. Grouping cannot raise a component’s confidence or satisfy another detector’s prerequisites.

The [CLI](../apps/cli/index.mts) uses Effect CLI for arguments and Effect platform services for local files and paths. It accepts local HTML, JavaScript, source maps and selected response headers. The package executable loads the built command from `dist/cli`. Its scan report goes to stdout and invocation errors go to stderr. The [playground](../apps/playground/) previews markup. Neither acquires live global bindings. [Testing](../packages/testing/) adapts simulated documents to the same collector.

### Finding decisions

The engine returns [findings](../packages/engine/types.mts) with a [decision](../packages/engine/decision.mts) and [observations](../packages/engine/observations.mts). Catalogue authors continue to declare specificity and reference ownership as before.

| Scope | Confidence | Disposition | Example |
| --- | --- | --- | --- |
| technology | confirmed, probable or possible | reported | An identified package or a qualifying set of page checks |
| technology | null | review | A source map declaration without qualifying evidence |
| runtime or family | confirmed or probable | reported | Shared implementation with unresolved package ownership |
| implementation | null | reported | Cart behavior on a recognized storefront |

Only confirmed or probable technology decisions satisfy prerequisites and trigger implications. Page evidence can strengthen a comparable decision. A named combination records its keys and specificity alongside the matched checks. Implications name their source. Explanations are generated from these observations, so the scorer never reads prose.

A product retains each component decision in `evidence`. Explicit runtime mappings may infer a probable technology from a confirmed runtime. Grouping never adds votes. Report order is separate from decision priority. The popup displays the underlying confidence of a runtime or family and keeps review hints hidden.

The CLI serializes the same decisions and observations used by the engine. Read a product’s own decision for product confidence and its component decisions for attribution. Per-group votes and file provenance are [optional diagnostics](evaluation.md#explaining-a-bundle-result) and stay out of ordinary worker results.

## Ownership

| Location | Responsibility |
| --- | --- |
| catalog/ | Authored data, executable structural detectors, examples and research notes |
| packages/ and crates/ | Shared browser, analysis, scoring and lookup capabilities |
| apps/ | Acquisition environment, permissions, interaction and output |
| tools/build.mts | Release orchestration |
| tools/catalog/ | Compilation, validation, scaffolding and draft inspection |
| tools/evaluation/ | Offline replay, browser recipes, case comparisons and reporting |
| tools/fingerprints/ | Reference training, inspection, comparison and packing |
| tests/ | Integration, browser and analyzer behavior |
| [Research archive](research/archive.md) | Prior experiments and their findings. Active evaluation inputs live under tools/evaluation and regression cases under tests. |

## Dependency boundaries

Run `vp run test:architecture` to check both ArchRules suites without building the scanner. CI runs them through the existing fast and native test jobs.

The [Vitest rules](../tools/architecture.test.mts) check runtime import cycles across the workspace, including Svelte scripts and the JavaScript playground. They also check for cycles between shared packages, including type imports and dependencies declared in package manifests.

- Apps stay independent. Shared packages cannot depend on apps, tools or tests. Each app and package must declare the packages it imports in its own `package.json`.
- Import shared code through the entry points in each package’s `exports`. The engine and technologies packages export their shared types at the root. Use `@fox-dive/technologies/production` for the supported catalog.
- Runtime imports in apps and shared packages require regular dependencies. Type-only imports can use development dependencies. Tests and WXT configuration can use development tools.
- Browser code cannot pull in Node modules, Effect, tooling or test adapters. The scan worker stays independent of browser management and the UI. Browser permission and lifecycle code stays independent of presentation.
- Scoring takes its inputs from callers. The engine cannot reach host globals such as `fetch`, `document` or `localStorage`. It can use parser types without loading the parser, fingerprint lookup or browser collectors.
- The extension serializes `discover` and `runtime` for injection. Keep helpers inside each function and imports type-only.

The [Rust tests](../crates/fingerprint/tests/architecture.rs) check for cycles between top-level parser modules, keep `oxc_semantic` in `native` and block filesystem, network and process imports in the WASM parser. They inspect the crate source. The generated detector registry and individual catalog detectors remain covered by native behavior tests.

Run `vp run lint` for type-aware Oxlint and Svelte checks. Oxlint reports unhandled promises, promises used where a synchronous result is expected, and attempts to await non-thenables. Node’s test runner handles promises from `node:test` registrations.

The native CI job, `vp run verify:build` and `vp run verify` run `cargo clippy --locked --workspace --all-targets --all-features -- -D warnings` before the Rust tests.

## Current limits

The cart route probe remains a specialized collector operation. Historical parser compatibility flags for Solid and Svelte still have dedicated interpretation. Solid signals have reviewable seeds. Their original selection process remains outside the full trainer. CSS checks count distinct custom property names or match selector and declaration patterns in readable stylesheets. Cross-origin restrictions and pruning can hide those patterns. [Selected document response fields](network-evidence.md) are opt-in. Storage, request bodies and ongoing monitoring have no acquisition channel. Adding tags alone never enables those sources.
