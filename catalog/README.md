# Technology catalog

Use a lowercase ID under `technologies/<initial>/<id>/`. See [SvelteKit](technologies/s/sveltekit/) and [schemas](schemas/). Each page source accepts a flat file or a directory with `rules.json`, never both.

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

| fixtures.json | Page checks |
| evaluation.json | Regression cases |
| browser.json | Trusted rendered recipes |
| research.json | Channel coverage and gaps |
| notes.md | Sources and limitations |

## Layers, functions and evidence

Choose [tags](schemas/technology.schema.json) for where the product operates and what it does.

### Relationship graph

In detection.json a strong match adds probable `implies` targets. All `requires` targets need strong evidence. Strong `excludes` targets suppress the finding. Optional `integratesWith` links in technology.json leave scores unchanged.

## Page scoring

Give each check a reason and alphanumeric key starting lowercase. Set `specificity` except for network checks, where headers are distinctive and Server-Timing supporting.

| Specificity | Single check | Explicit combination |
| --- | --- | --- |
| supporting | No standalone match | Possible |
| distinctive | Probable | Probable |
| identifying | Confirmed match | Confirmed match |

Combine local keys in [detection.json](schemas/detection.schema.json) using `allOf` and explicit `specificity`.

## Development evidence

See [evaluation](../docs/evaluation.md) for regression cases and channel gaps.

## Product names and component evidence

In technology.json use `label` for display and `componentOf` for one-hop grouping after scoring. [Motion](technologies/m/motion/technology.json) shows how `productRuntimes` maps runtime packages to confidence.

## Lifecycle

Only supported entries ship. Keep scoring targets and product roots supported. Other [statuses](../docs/lifecycle.md) require `statusReason`. Rebuild after changes.

## Popup icons

Review terms and record source and credit in notes. Set `icon` to a local PNG or self-contained static SVG. Check both ZIPs and credits. See [fallback decisions](../docs/research/artwork.md).

After building, `node tools/catalog/favicon.mts bootstrap vue` queries official sites. For reviewed single-path logos unpack Font Awesome Free 7.3.1 outside the repository.

```sh
node tools/catalog/brand.mts /path/to/package
node tools/catalog/brand.mts /path/to/package sveltekit svelte ff3e00
```

For Simple Icons, unpack `simple-icons@16.41.0` and use the same importer without a color argument, for example `node tools/catalog/brand.mts /path/to/package preact preact`. Check the brand guidelines before importing.

## Editor validation

Run `vp run validate`. Keep schemas, editor mappings and readers synchronized.
