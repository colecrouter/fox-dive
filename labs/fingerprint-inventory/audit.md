# Catalogue-wide module feasibility

**Original recommendation (superseded by the attribution review below).** Pilot migration one package at a time. Keep the existing React Redux, D3 Shape, clsx and fast-deep-equal records pending attribution review. This preserved every Confirmed match and Probable finding in the development replay. The exception list was chosen after inspecting this replay and needs independent testing.

[Package results](audit.csv) use the shipping run for supported packages and the full development run for experimental packages. Each row includes family and runtime records associated with that package. The maximum group count applies to one record.

## Measurements

| Measure | Shipping | Including experimental |
| --- | ---: | ---: |
| Packages | 87 | 100 |
| Existing keys | 52,736 | 54,782 |
| Keys attributable to one function group | 46,666 | 48,665 |
| Function groups | 17,249 | 17,819 |
| Records exceeding 256 groups | 18 | 18 |
| Existing database bytes | 634,862 | 659,687 |
| Sum of grouped record bytes | 639,868 | 666,128 |
| With four package exceptions where applicable | 639,754 | 666,066 |
| Builds targeting these packages | 906 | 1,014 |
| Baseline target detections | 758 | 834 |
| Grouped target detections | 756 | 824 |
| With exceptions | 758 | 834 |

The offline inventory covered 396 reference builds, 202 export controls and 86,645 function observations. Gzipped per-package JSON plus the shared background inventory totalled 2,895,579 bytes. This excludes locks, source archives and Git history. Only summary data and the two existing pilot inventories are committed.

The lab packed and decoded every record, using one byte per group ID through 256 groups and two bytes above that. Effect had the largest record with 2,714 groups. The table sums individually framed records. A production container would also need record boundaries or width metadata. The later production replay below measures the actual database and local reader timings.

## Where coverage changes

Of the 6,070 excluded shipping keys, 4,141 lacked an enclosing source function, 1,320 mapped outside a single eligible module, 595 had conflicting attributions and 14 came only from the Acorn extractor. The only unreadable source inputs were two AJV JSON schemas passed to the JS parser. Core-js alone accounted for 2,047 excluded keys. Review these high-loss packages even when the chosen sample still meets the detection threshold.

| Package | Cases losing the target | Builds |
| --- | ---: | --- |
| React Redux | 1 | Current useSelector, Rolldown |
| D3 Shape | 1 | Older line, Rolldown |
| clsx (experimental) | 4 | Both exports and releases, SWC |
| fast-deep-equal (experimental) | 4 | Both releases, esbuild and SWC |

Four AJV builds also lost a secondary fast-deep-equal result. Filtering untraceable keys caused all the observed losses. Grouping the remaining variants caused no additional losses or confidence demotions. No new strong results appeared. Keeping all untraceable keys as individual votes also recovered the baseline, but leaves their provenance unresolved.

## Scope and reproduction

This is a migration simulation restricted to previously accepted keys. It collects background, sibling and control evidence but relies on existing catalogue decisions for filtering. It does not establish that newly generated candidates are safe. Source paths are qualified by package and function ancestry. Anonymous functions can share a name and equivalent functions can move between files. The evaluated threshold is unchanged. Structural evidence, separate signals and the engine's normal confidence rules remain active during replay.

The [quality corpus](../workflow/quality/README.md) spans current and older releases and three build tools. This run reused the existing generated scripts after checking the build recipe, API list and release locks against the checkout. The ordered script digest was `f3a726339ed164b80e5b6bef2efef4a4be140e4c5bb156478e0a28d7a6508bd7`. Some exports overlap training. Of 1,014 builds, 988 retained the target according to bundler metadata. Counts are regression comparisons across all builds, not accuracy estimates. The replay compares per-technology results on one script at a time. It does not measure page signals, multi-chunk interactions or unseen sites.

From the root, use the workspace Node version and build assets. Install the [training dependencies](../../docs/fingerprints.md#retrain-the-full-index) and [quality corpus dependencies](../workflow/quality/README.md#reproduction-and-limits) from their locks. Use a fresh output directory to avoid reusing stale observations.

```sh
vp run build
node labs/workflow/quality/build.mjs
lab=labs/fingerprint-inventory
out=$(mktemp -d)
node "$lab/audit-collect.mts" "$out"
node "$lab/audit.mts" "$out" > "$out/production.json"
node "$lab/audit.mts" "$out" --development > "$out/development.json"
node "$lab/audit-table.mts" "$out/production.json" "$out/development.json" > "$out/audit.csv"
diff -u "$lab/audit.csv" "$out/audit.csv"
```

For parallel extraction, pass a zero-based shard number and total shard count after the output path. Wait for all shards before scoring. The two JSON reports include per-record reasons, changed cases, release breakdowns and input digests.

## Production follow-up

The initial grouped build kept the four exceptions above. The Redux selection also aliases two equivalent ESM paths after source attribution. This prevents the same function in Redux 4 and 5 from counting twice. The package table records the original feasibility simulation before that alias.

Run these checks against built assets and a materialized quality corpus.

```sh
node labs/fingerprint-inventory/production.mts labs/generated/quality
node labs/fingerprint-inventory/production.mts labs/generated/quality --development
node labs/fingerprint-inventory/verify.mts --require-parity
```

The production and development readers returned the same finding IDs, levels and runtime match levels as the corresponding ungrouped snapshots on all 1,014 inputs. The actual extension database grew from 634,862 to 639,754 bytes. The development database grew from 659,687 to 666,066 bytes. Neither ZIP includes research inventories.

One local Node 26 run compared both layouts with the same reader, alternating order per input. Median production scan time was 2.83 ms for the old layout and 2.85 ms grouped. The 95th percentiles were 26.01 and 24.76 ms. Median initialization over 20 timed runs was 6.15 and 5.43 ms. These timings exclude disk reads and browser acquisition. They are a local regression check, insufficient to claim a performance improvement.

## Attribution review

The four raw-vote exceptions have been removed. React Redux and clsx recover an exact key from another build of the same file. The clsx helper and public function also share their respective groups across releases. D3 Shape counts its equivalent line, area and link context accessors once. Experimental fast-deep-equal requires its sole function and the traced CommonJS export shape. Repeated builds of either role alone cannot satisfy the threshold.

Production (639,907 bytes) and development (666,232 bytes) each preserved all finding IDs, levels and runtime match levels on the same 1,014 inputs, including the four secondary AJV findings. This adds 153 and 166 bytes respectively to the first grouped build. These are regression inputs used to design the policies.

Run `node labs/fingerprint-inventory/four/replay.mts` after building for the [independent sample](four/README.md). Both layouts detected 10 of 16 positives and zero of 16 controls. No package changed status. These cases are now disclosed regression data.
