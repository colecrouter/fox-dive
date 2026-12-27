# Technology catalog

An ID is a lowercase directory name under technologies/&lt;first letter&gt;/, for example [sveltekit](technologies/s/sveltekit/). The [schemas](schemas/) define the accepted data. Source discovery happens in [source.mts](../tools/catalog/source.mts). Start with the [isolated detector walkthrough](../CONTRIBUTING.md#try-a-page-detector).

| Entry file | Meaning |
| --- | --- |
| technology.json | Required name, status, layers and functions. Optional description, HTTPS website, local icon filename, display label, npm package and structural reason |
| dom.json | Array of CSS selector and document probe checks |
| resources.json | Declared asset URLs or passive timing entries |
| network.json | [Navigation timing and selected document response fields](../docs/network-evidence.md) |
| runtime.json | Live window and element binding checks |
| css.json | [Stylesheet fingerprints and custom property checks](../docs/evidence.md#stylesheets) |
| detection.json | Explicit combinations, diagnostic review flag, kind and relationships by ID |
| javascript/ | [Structural modules](../docs/structural.md), [reference configuration, generated locks and reviewed fingerprints](../docs/fingerprints.md) |
| fixtures.json | HTML or boolean page checks. Include a positive example and use `"negative": []` when no meaningful control is known |
| evaluation.json | Regression cases that must match their labels, including simulated requests and response headers |
| browser.json | Trusted local browser recipes for rendered evaluation |
| research.json | Coverage decisions and remaining gaps by evidence channel |
| notes.md | Research sources, caveats and examples |

See [resource references and requests](../docs/evidence.md#resource-references-and-requests) for numbered hosts, path tokens and script or stylesheet timing.

Each page source accepts either a flat file or a directory with rules.json. Having both is invalid. [Plausible](technologies/p/plausible/resources.json) shows a hostname with a path prefix. [SvelteKit](technologies/s/sveltekit/) combines resources, DOM and an implication. [RxJS](technologies/r/rxjs/javascript/) combines structural and reference detection.

## Layers, functions and evidence

Each entry declares one or more layers and one or more functions in [technology.json](schemas/technology.schema.json). Order carries no priority. Layers and functions help people find a technology. Neither establishes how a page uses it.

| Layer | Scope |
| --- | --- |
| client | Code or styles used in the browser |
| server | Server applications and rendering |
| network | Edge services and asset delivery |
| infrastructure | Hosting and deployment platforms |
| integration | Embedded services and external products |
| build | Compilation, generation and other build steps |
| content | Content management and commerce backends |
| document | Document conventions, metadata and browser hints |

Choose layers and function tags from the [schema enums](schemas/technology.schema.json). Use the terms someone would look up. Multiple tags are allowed. Add a new literal to the schema only when existing terms cannot express a distinct lookup. The compiler validates against the same lists and inventories the functions used by the compiled entries. The [lookup audit](../docs/catalog-lookup-audit.md) records the assignments. The popup sorts entries marked `"library": true` after other technologies. Omit this marker for main results. It has no effect on detection or confidence.

For example, [Open Graph](technologies/o/open-graph/technology.json) has the metadata tag. Its implementation kind controls separate presentation. A future accessibility tag on a document feature would not establish compliance.

Run `vp run catalog inspect astro` for an entry's tags, relationships, checks and available evidence channels. [markdown-it](technologies/m/markdown-it/technology.json) can render Markdown at build time, on the server or in the browser. Its current detector observes JavaScript fingerprints. Attribution from server-rendered HTML is still an open research question. A rendering tag alone contributes no evidence.

### Relationship graph

The compiler exposes outgoing edges on each technology as `relationships` keyed by type, with arrays of target IDs. Targets must exist. Inference and prerequisites cannot form cycles. Optional compatibility can be reciprocal.

| Declaration | File | Effect |
| --- | --- | --- |
| implies | detection.json | A strong page match adds a probable finding for the target |
| requires | detection.json | A page finding depends on strong evidence for every target |
| excludes | detection.json | A strong target suppresses the conflicting page rule |
| componentOf | technology.json | One parent groups related findings after scoring |
| integratesWith | technology.json | Lists optional integrations without changing scores |

[Astro](technologies/a/astro/technology.json) can integrate with several renderers. Each needs its own evidence. [SvelteKit](technologies/s/sveltekit/detection.json) implies Svelte. Only the existing scoring relationships influence detection.

## Page scoring

Each check has an alphanumeric key beginning with a lowercase letter and a reason. Identical shared probes may reuse a key across entries. For DOM, CSS, runtime and resource checks, set `specificity` to one of the three literals below. For network checks omit it. The compiler assigns distinctive to selected response headers and supporting to navigation Server-Timing.

| Specificity | Single check | Explicit combination |
| --- | --- | --- |
| supporting | No standalone match | Possible |
| distinctive | Probable | Probable |
| identifying | Confirmed match | Confirmed match |

Declare complementary keys in the entry's [detection.json](schemas/detection.schema.json). For example, [Alpine.js](technologies/a/alpinejs/detection.json) pairs scope and directive checks.

```json
{
  "combinations": [
    {
      "allOf": ["alpinejsPage0", "alpinejsPage1"],
      "specificity": "distinctive"
    }
  ]
}
```

Every key must belong to this entry. Use supporting checks for combinations. An identifying combination can also include distinctive checks. For example, a retained editor binding alone suggests presence, and the corresponding editor surface raises confidence to Confirmed. Use at least two distinct keys. Duplicate sets in any order are invalid. Encode a self-contained pattern as a single check when a more specific predicate already includes the weaker one. Never combine two views of the same resource to increase confidence. Only the strongest qualifying match applies. No repetition bonus applies to a key or pattern.

The CLI and evaluator return a [structured decision](../docs/architecture.md#finding-decisions). Implementation entries have scope `implementation` and the popup displays Observed. An optional `"review": true` retains unmatched supporting hints for diagnostics. The popup hides review hints and displays probable as Likely. Only probable and confirmed technology decisions can satisfy prerequisites or trigger implications.

Requires waits for strong findings, excludes suppresses conflicting candidates, and implies adds probable evidence for related entries. Existing bundle findings retain their file evidence. See the [scorer](../packages/engine/rules.mts) and [evidence reference](../docs/evidence.md).

For checks, review and commands see [Contributing](../CONTRIBUTING.md).

[Evaluation examples](schemas/evaluation.schema.json) live in evaluation.json. They support HTML with optional timing entries and selected response fields, or a minified bundle recipe. See [focused evaluation](../docs/evaluation.md). Production checks run page examples and validate recipe syntax. Bundle execution requires the optional training dependencies.

## Development evidence

Optional [research.json](schemas/research.schema.json) records per-channel decisions and reasons. Optional [browser.json](schemas/browser.schema.json) describes trusted local application scenarios, including controls. Both live beside the technology's notes.md. Catalog loading validates their shape. Neither file ships in the detection plan. See [evaluation](../docs/evaluation.md#running-local-applications) for setup and the [Bootstrap scenarios](technologies/b/bootstrap/browser.json) for interaction and stylesheet examples.

## Product names and component evidence

The [product view](../packages/engine/products.mts) groups findings after detection. Each entry defaults to its own product. A display label can expand an internal name such as Query to TanStack Query. The CLI retains raw findings for package-level analysis. The extension lists the individual findings directly, so a component alone never creates a parent row. Product evidence lists the original IDs, levels, reasons and script indexes.

| Field in technology.json | Meaning | Example |
| --- | --- | --- |
| label | Public name for an existing detector | [VueUse](technologies/v/vueuse-core/technology.json) |
| componentOf | ID of another entry that owns the shared display name and tags | [Floating UI DOM](technologies/f/floating-ui-dom/technology.json) |
| productRuntimes | Explicit runtime package to product confidence mapping | [Motion](technologies/m/motion/technology.json) |

A product reference resolves in one hop. A root ID identifies the group even if only an adapter matched. No root package is inferred. A runtime must already belong to the entry's reference configuration. Its strongest permitted product level is Probable. Shared utility evidence can stay Runtime only. Grouping keeps the strongest applicable level without adding votes. Package naming conventions and publisher scopes do not imply a product relationship.

## Lifecycle

Every technology.json requires a [status](../docs/lifecycle.md). Scaffolds start in research. Supply a nonblank statusReason for research, experimental or retired entries. Review usefulness, ownership, alternatives and controls before promotion. Record unexplored channels in research.json and regenerate the [backlog](../docs/backlog.md) with `vp exec node tools/catalog/backlog.mts > docs/backlog.md`.

Only supported entries ship. A supported entry must retain supported scoring targets and its product root. Optional integrations to unavailable targets drop out of the production graph. The build filters the page plan, structural registry, reference groups, runtime records and family records. Evaluation and catalog inspection keep the full development catalog. Rebuild after changing status.

## Popup icons

See the [fallback review](../docs/research/artwork.md) for product-specific decisions and outstanding publisher checks. Both browser ZIPs must contain the exact local artwork, deduplicated by content, and the complete credits file.

After building the production catalogue, run `node tools/catalog/favicon.mts bootstrap vue` to list candidate favicons from the specified official sites. Only this optional development command contacts those sites. It reads HTML without running scripts. Review the artwork and usage terms before copying an asset. Record its source and attribution in the entry's notes. Set `icon` to the local PNG or self-contained SVG filename. Use a reviewed static asset without scripts or external references. Prefer a compact vector or a roughly 40 px square raster for the 20 px display.

For Font Awesome Free, unpack `@fortawesome/fontawesome-free@7.3.1` outside the checkout. Pass the directory containing its package.json to the [offline importer](../tools/catalog/brand.mts). The first command lists exact name matches among production entries without artwork. Check the identity, license and color before importing a specific icon. The second command shows the argument order using SvelteKit as an example. Existing icons are protected from replacement.

```sh
node tools/catalog/brand.mts /path/to/package
node tools/catalog/brand.mts /path/to/package sveltekit svelte ff3e00
```

For Simple Icons, unpack `simple-icons@16.41.0` and use the same importer without a color argument, for example `node tools/catalog/brand.mts /path/to/package preact preact`. Check the brand guidelines before importing.

The importer accepts reviewed single-path SVGs. It uses SVGO to optimize the path once during import, retaining the original markup, including the exact Font Awesome attribution comment. Font Awesome also receives the requested fill. Path precision defaults to three decimals and drops to two for sources over 5 KiB. Check the result at 20 and 40 px against the original, especially for thin strokes and small gaps.

The importer records the local SVG, catalogue metadata, source note and packaged credit. Review those files together. Run `vp run verify`, inspect the icon sizes and regenerate the [store screenshots](../docs/store.md) if a featured technology changed. The extension never downloads icons at scan time.

The extension packages identical icon files once. The build reports ZIP and icon sizes and warns above 1.5 KiB on average or 5 KiB individually. Entries without artwork use shared outlines based on the first layer, with a package outline for libraries. The popup also falls back to these outlines when an image fails to load.

## Editor validation

Open the repository root in VS Code with the built-in JSON language features enabled. [Workspace associations](../.vscode/settings.json) select the [local draft-07 schemas](schemas/) for each file under `catalog/technologies`. Both flat page rules and nested `rules.json` files are covered. Use completion inside an object to see allowed keys and hover over a property for its purpose, expected values and constraints. Check the Problems panel for errors. Leave `$schema` out of the data itself, including arrays.

Run `vp run validate` for schema and compilation checks. The catalogue suite in `vp run test` also verifies every data file matches exactly one editor association. The compiler also checks constraints that span files, including relationship targets, duplicate signals and fingerprint ownership. Give each schema and each property a plain-text `description`. In draft-07, put a shared `$ref` inside `allOf` so the field’s own description remains visible. Run `vp run format` to format the schemas with Oxfmt.

When adding a file format, update the schema, workspace mapping and both readers together.
