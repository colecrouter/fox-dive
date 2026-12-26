# Fingerprint scoring and attribution audit

On 2026-12-25 the full production catalogue contained **46,009 keys in 17,060 source groups** across 89 nonempty records for 86 technologies. The starting pack on e8762cd with the ten pending source migrations was byte-identical to the previously validated production pack, SHA-256 `e35d217c72c5c3a5825ef674d4bae86acc8d02433b434c9919c18e102a2bb956`.

**Recommendation.** Keep two distinct source groups as the default. Prioritize the [11 independently validated removals](comparison-trial.md#independent-validation-of-the-11-removals). Investigate the PouchDB collision next. Keep comparisons as review evidence. Frequency across bundles alone gave poor results as a scoring rule.

## Decision trade-offs

This replay measures full-index fingerprint evidence only. Structural rules, compact records, Solid signals, page evidence and product confidence did not participate. The scanner can still identify a technology through other channels.

There were 251 labeled target judgments on 246 distinct scripts. No script and target pair repeated. The seven evaluated records were RxJS, Effect, Zustand, JSZip, Sentry Browser, localForage and Bugsnag Browser. All cases were previously disclosed. The comparison is paired on these inputs. The proportions do not estimate real-world accuracy.

| Policy | Positives found / 113 | Controls triggered / 138 |
| --- | ---: | ---: |
| Current, two distinct groups | 107 | 15 |
| Three groups | 103 | 5 |
| Four groups | 98 | 2 |
| Five groups | 93 | 2 |
| Two distinct source modules | 31 | 0 |
| Discount anonymous functions | 107 | 14 |
| Discount cross-technology overlap | 107 | 15 |
| Remove 11 keys, keep two groups | 107 | 4 |
| Remove 11 keys, require three groups | 103 | 2 |
| Remove 11 keys, require four groups | 98 | 2 |

Four of the current 107 positive hits depended on exactly two groups. Three groups would lose Sentry makeFetchTransport, Zustand createStore and createWithEqualityFn, and the JSZip 2.5.0 writer. Another five hits depended on exactly three groups, two Zustand and three JSZip. Requiring five brought no additional control benefit over four.

After targeted removal, three groups would suppress PouchDB Browser 9.0.0 and a direct localForage IndexedDB helper import. Two serializer-only cases retain five votes each. The original labels require a storage product. Under a package-presence definition, the three helper cases actually contain localForage source. Keep the frozen judgments intact while deciding how future contributions should label partial imports. PouchDB is a separate, verified attribution error. Its blob creation and IndexedDB support callback belong to one browser compatibility feature.

### Results by source

Each cell is positive detections / control activations. Keep the small, targeted challenge batches separate when interpreting the pooled counts above.

| Source | Available positives / controls | Current | Three | Four | Remove 11 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Catalogue development bundles | 23 / 24 | 23 / 0 | 21 / 0 | 20 / 0 | 23 / 0 |
| Baseline recipes | 9 / 9 | 8 / 0 | 7 / 0 | 7 / 0 | 8 / 0 |
| Disclosed holdout recipes | 9 / 9 | 8 / 0 | 8 / 0 | 7 / 0 | 8 / 0 |
| Earlier independent scripts | 45 / 50 | 42 / 0 | 41 / 0 | 38 / 0 | 42 / 0 |
| Initial removal validation | 20 / 17 | 19 / 3 | 19 / 1 | 19 / 1 | 19 / 3 |
| Alternate builds | 4 / 20 | 4 / 6 | 4 / 4 | 4 / 1 | 4 / 1 |
| Browserify challenge | 3 / 9 | 3 / 6 | 3 / 0 | 3 / 0 | 3 / 0 |

The earlier independent scripts include both JSZip batches, Sentry, localForage and Bugsnag. They exclude Bugsnag's disclosed duplicate 17 and network-only cases. All 15 current control hits came from the recent two-technology challenge. The six misses were two Zustand recipes, Sentry 4.6.6 and 5.30.0, localForage 0.9.3 and bugsnag-js 3.2.1. Raising a minimum cannot recover them.

## Catalogue coverage and attribution

The production census includes family and runtime records. The build replay below uses the 83 nonempty primary package records with package-level labels. Shared family and runtime labels cannot be inferred from dependency membership. Training inputs informed the selection process and provide coverage checks only.

| Policy | Primary builds / 249 | Retained package judgments / 224 |
| --- | ---: | ---: |
| Two groups | 246 | 210 |
| Three groups | 246 | 206 |
| Four groups | 242 | 200 |
| Five groups | 240 | 198 |
| Two modules | 104 | 65 |
| Discount anonymous functions | 246 | 210 |
| Discount overlap | 243 | 187 |
| Remove 11 keys | 246 | 210 |

The 202 stored export builds supplied 224 retained package judgments and 16,542 absent-package checks. None of those absent-package checks triggered. They share scripts and contributed to ownership filtering, so they cannot establish a false-positive rate. Four of 210 export hits used exactly two groups and six used three. LitElement has just one accepted group in the entire pack and accounts for all three primary misses. Check its alternate evidence before expanding that record.

- **Module diversity** counts canonical paths before the function separator. 46 of 89 records have a single module. Bundling can collapse unrelated functions into one file. Both recent targets lost every fingerprint detection under this requirement.
- **Anonymous discount** gives half a vote to groups ending in `<anonymous>` and one to others. This cheap proxy for specificity suppressed one false positive. Minification and attribution affect names, so the experiment says little about richer measures of specificity.
- **Overlap discount** gives each group the strongest matching key's reciprocal technology count. Count a technology once if its observed builds contain the key, including rejected matches and experimental entries. Exclude extractor-only keys. Both weighted thresholds are two. There were 1,530 production keys observed across multiple technologies. Shared dependencies legitimately appear in many packages. Of the 23 lost export detections, 18 were React, two Vue, two Floating UI Core and one Redux.
- **Targeted removal** drops only the 11 specified keys, preserving any other matching variant of each group. The challenge batches were independently prepared for that candidate. Subsequent scoring experiments on them are retrospective.

## Reproduce

After the regular build, install the optional fingerprint dependencies and run from the repository root.

```sh
vp run optional install fingerprints
node tools/fingerprints/index.mts scoring > dist/scoring.json
```

The default run includes the census, primary builds, export checks and versioned development, baseline and holdout bundle recipes. For local research, pass a manifest path after `scoring`. Its optional `current` field points to a directory containing the locked current package installation. Its optional `remove` array lists full 24-character keys. Each optional `samples` entry supplies `split`, `record` (the packed name), `pattern`, boolean `expected`, `file` and `sha256`. Paths resolve from the workspace root. These external research scripts and the removal manifest are outside Git. They are necessary for the last four rows of the split table and the removal comparison.

The command checks the production bytes against the current selection, verifies sample digests and parses scripts without running them. The JSON contains per-record coverage, individual judgments, and split summaries. Each summary counts activations for the given label. The four `afterRemoval` entries use thresholds two through five in order. An empty removal list reproduces the original threshold sweep.

## Single-export replay

Using the development assets at `45816bc`, replay the 71 catalogue evaluation bundle recipes with the [existing bundler](../../tools/evaluation/bundles.mts). For each recipe also bundle each export in isolation, deduplicating the isolated runs by target package, entry point and export. The bundler verifies retained input bytes for both target and control labels. Count distinct target base groups before qualification. Compare serialized findings and product summaries on the same script bytes before and after enabling diagnostics.

| Sample | Zero groups | One group | At least two groups |
| --- | ---: | ---: | ---: |
| Original positive recipes | 2 | 0 | 38 |
| Original controls | 31 | 0 | 0 |
| Isolated positive exports | 4 | 2 | 51 |
| Isolated controls | 48 | 0 | 0 |

All 176 serialized finding and product results were byte-identical across the refactor. The isolated runs overlap the original recipes and are development evidence. Their controls were chosen for the original detectors. They cannot establish the safety of accepting a single vote across the index.

Reducing the base threshold to one in this sample would add two isolated gl-matrix exports, `mat3.normalFromMat4` and `mat3.invert`, with no gains on the full recipes. Neither disputed shared-helper case retained a vote. Keep the existing policy pending independent lookalike testing. Group numbers depend on the index build.
