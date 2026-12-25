# Comparison reference trial

Local trial on e8762cd with the first ten source migrations applied. The reference, development and production packs matched the original bytes before this trial. All controls were selected using prior research. These results measure reproducibility on disclosed cases and cannot estimate false-positive rates.

## Can positive selection replace explicit exclusions?

For Bugsnag, localForage and Sentry, run the existing planner on the historical groups. Record each accepted key and its resolved function. In isolated copies of the recipes, replace exclusions with the unique accepted function names as the include list. Map @bugsnag/browser ownership to @bugsnag/js using ownerPackages, move the runtime keys to its primary group and omit the runtime group. Replan and compare the ordered key/function pairs with the originals, accounting for the Bugsnag record rename.

All pairs matched. Bugsnag retained 406 keys in 141 groups, localForage 438 in 164 and Sentry 512 in 229. The include lists were derived from known results. This demonstrates that the current selection model can encode the decision. It does not establish how to discover it independently, verify every pasted source, or test the extension's confidence mapping after renaming the record.

For a check on both entry points, bundle default imports of @bugsnag/js and @bugsnag/browser 9.1.0 separately. The wrapper yielded 137, 130 and 117 distinct accepted groups in readable, esbuild-minified and SWC-minified builds. Direct browser imports yielded 137, 130 and 115. Both are evidence for Bugsnag. The matches alone do not establish which entry point the application imported or whether it sent events.

## Can comparisons rediscover the decisions?

Remove only the explicit exclusions in a second isolated run. Compare the 157 readmitted keys with runtime-visible keys from namespace imports using the same three transforms as observation collection. Count each key once per technology. The following rows include the readable JSZip distribution.

| Target | Direct key matches | Groups with any match | Groups with every key matched | Accepted keys lost by excluding every overlapping group |
| --- | ---: | ---: | ---: | ---: |
| Bugsnag | 73/106 | 26/26 | 24/26 | 12 |
| localForage | 32/47 | 19/19 | 17/19 | 2 |
| Sentry | 4/4 | 2/2 | 2/2 | 0 |

- Bugsnag controls were error-stack-parser 2.1.4, stackframe 1.3.4, stack-generator 2.0.10, @bugsnag/safe-json-stringify 6.1.0 and raven-js 3.27.2.
- localForage controls were lie 3.3.0 and immediate 3.0.6. They matched 26 keys in 17 groups. Adding jszip/dist/jszip.js 3.10.2 supplied the two missing groups. Neither the default JSZip import nor dist/jszip.min.js matched any of the 47 keys.
- Sentry used idb-keyval 6.2.2.

An overlap is a research lead. Anonymous group names can combine unrelated bodies. The scoped comparisons also touched five accepted Bugsnag keys and two accepted localForage keys. Expanding those matches to entire groups would remove 14 accepted keys in five groups. A global veto would also affect unrelated entries. Raven alone matched three accepted uuid keys and one react-hook-form key. These additional matches need adjudication.

## Cost and recommendation

The first eight imports produced 569 distinct keys and 17,592 gzip bytes of build observations. Adding the readable JSZip entry raised that to 1,309 keys and 43,712 bytes. A gzip map of sorted keys by entry took 19,114 bytes for the nine inputs. Timings on this machine were about one second for the eight imports plus 1.2–1.3 seconds for readable JSZip. These are sequential warm extraction measurements excluding installation, initial catalogue loading and process startup. All comparison data stayed outside the extension.

Use a single Bugsnag identity and keep package-level provenance. Select positive sources deliberately. Surface comparison overlaps in contributor review, scoped to the technology, with the exact variant and affected group. Retain regression cases for known shared helpers. Before retiring the historical exclusions, replay the accepted and disputed groups against independent controls and verify the product confidence mapping.

## Follow-up on the 14 accepted keys

The seven exact overlaps and the seven other keys grouped with them have different explanations. Prefixes below identify keys in the reviewed catalogue. The reconstruction used @bugsnag/browser 9.1.0 and localforage 1.10.0.

| Key prefixes | Source finding | Recommendation |
| --- | --- | --- |
| `cb0e28`, `aa5018` | Browserify module loader and its inner resolver, present in both JSZip and lie builds | Omit both from localForage |
| `95aad6`, `ebc710`, `bdfbf2`, `e7b6e0` | Search, filtering and serialization in @bugsnag/safe-json-stringify | Omit from Bugsnag notifier evidence |
| `090024` | StackFrame numeric setter, also bundled by two stack utilities | Omit from Bugsnag |
| `e4725a` | ID generator factory, independently reproduced with @bugsnag/cuid 3.2.2 | Omit along with the three additional CUID keys below |
| `60f49a`, `b2c38d` | UMD wrappers assigning the Bugsnag property, which normalization retains | Keep pending contrary evidence |
| `a62c54`, `3923f3`, `4c5196` | Whole SDK factory variants | Keep during migration. Assess their marginal value separately |
| `3eba4e` | DOM selector builder for click breadcrumbs | No independent collision identified. Keep under review |

The last four rows share a top-level anonymous source label with three serializer functions. The source map points to line 1 for distinct bodies. Treating that label as proof of a single implementation would discard unrelated evidence.

### Replay

Used the production WASM parser and full catalogue. In memory, masked the seven direct keys, all 14 grouped keys, or the seven plus four standalone CUID matches. Verified distinct group counts against the ungrouped parser output mapped through the original vote assignments. The two-group threshold applies to both targets. No shipped files changed.

The 11-key proposal removes eight of the original 14 and three newly observed keys (`8bc66c`, `360d9d`, `0a0a8c`). Distinct votes per challenge case were as follows.

| Input | Current | Seven direct | All 14 | Proposed 11 |
| --- | ---: | ---: | ---: | ---: |
| JSZip 3.10.2 readable browser distribution bundled with esbuild | 2 | 0 | 0 | 0 |
| lie 3.3.0 browser file transformed with esbuild, readable | 2 | 0 | 0 | 0 |
| SWC serializer and StackFrame on one page | 2 | 0 | 0 | 0 |
| SWC serializer and standalone cuid 2.1.8 on one page | 2 | 1 | 1 | 0 |
| Standalone @bugsnag/cuid 3.2.2 readable | 2 | 2 | 2 | 0 |
| Standalone @bugsnag/cuid 3.2.2 SWC | 2 | 2 | 1 | 0 |

Standalone utilities were labeled negative for the notifier and storage technologies. A vendor-scoped ID helper alone does not establish that the notifier shipped. These challenges were constructed after inspecting the collisions.

All four configurations gave identical classifications on 53 previously disclosed scripts. Bugsnag retained 9/9 positives and 0/12 false positives from the first trial, excluding the previously disclosed duplicate, plus 6/6 and 0/6 from the follow-up cases with script bodies. The other 20 follow-up cases had no script bodies. localForage retained 9/10 positives and 0/10 false positives. The existing miss remained. These are regression results only. Validate against fresh controls before promotion.

## Independent validation of the 11 removals

I recommend removing the nine Bugsnag and two localForage keys above. The production catalogue remains unchanged in this trial.

An independent author prepared 72 distinct scripts with 73 target labels. One script contained both products. The author had no detector implementation or proposed keys. I froze the candidate before scoring and saved predictions for both targets before reading each batch's labels. I joined on script and target to accommodate the dual-positive case. The second and third batches deliberately targeted distribution gaps after the preceding batch. All three used the same candidate. These correlated challenge cases measure regressions and specific collisions, not population accuracy.

The script-only replay used the production WASM parser, full grouped index, two-vote threshold and product mapping. The in-memory candidate dropped exactly 11 keys and their parallel group IDs, leaving surviving IDs intact. I verified all batch checksums. The earlier regression set of 54 scripts, including a previously disclosed duplicate, had no classification changes and is excluded here.

| Batch | Target | Detected positives, current → candidate | False positives, current → candidate |
| --- | --- | --- | --- |
| Initial blind | Bugsnag notifier | 9/10 → 9/10 | 0/9 → 0/9 |
| Initial blind | localForage | 10/10 → 10/10 | 3/8 → 3/8 |
| Alternate builds and mixed utilities | Bugsnag notifier | 2/2 → 2/2 | 5/10 → 0/10 |
| Alternate builds and mixed utilities | localForage | 2/2 → 2/2 | 1/10 → 1/10 |
| Readable Browserify distributions | localForage | 3/3 → 3/3 | 6/9 → 0/9 |

All 11 removed keys occurred in controls. Only three appeared in the first batch, exclusively in positives. The second exposed the nine Bugsnag keys across helper combinations and browser performance monitoring. The third exposed both loader keys in lie, JSZip and Bluebird. No existing positive detection disappeared. The weakest retained Bugsnag positive went from eight votes to six.

### Unchanged errors and interpretation

- The minified bugsnag-js 3.2.1 distribution gave zero votes in both runs.
- PouchDB Browser 9.0.0 supplied two localForage votes through createBlob and an IndexedDB blob support completion callback. Rebuilding with an esbuild metafile produced byte-identical output and confirmed no localForage module contributed.
- Three negative judgments actually contained localForage helper modules. Two contained the serializer and one contained the IndexedDB capability check. The labels required the storage product. Keep these scored as supplied, and decide separately whether the intended claim is package presence or the availability of a storage API.

The candidate removed eleven false positives across 46 controls. Four persisted. Both versions found 26 of 27 positives. These cases are now disclosed. Any tuning for the remaining errors requires separate validation.

### Replay identifiers

- Production catalogue SHA-256 `e35d217c72c5c3a5825ef674d4bae86acc8d02433b434c9919c18e102a2bb956`
- In-memory candidate SHA-256 `c2a4b2746ef6cdc4b8273b06c54ed4f7699433e394c8c75ed36b87038a4aac1b`
- First predictions SHA-256 `1f8235b086a3113ea3210444e662798ec8244c99878642b04dd1104b38d3e829`
- Alternate build predictions SHA-256 `55049aca0396a276d26cf3e4f4998aa75b4f13d787fb70ac3a47f9af4a6da0ad`
- Loader predictions SHA-256 `d399e07e9ea093a480577dab198a0d32c23c0c87142371b67d19675ef7e8b1e1`

## Production promotion

On 2026-12-25 the full catalogue incorporated the eleven validated removals. The original experiment kept gaps in numeric group IDs. Production packing renumbered groups. Comparing every record and tier against the pre-change bytes confirmed exactly eleven keys disappeared, no keys were added and every pair of surviving keys retained the same grouping. The rebuilt catalogue SHA-256 is `853063444c79f2bf94cc568a366db13d029d567e8356ea8a3c07e2a06b6ec7c2`.

All 17,266 scoring rows reproduced the [prior simulation](scoring-audit.md), including 107/113 labeled positives and four activations in 138 controls. Compact, signals and provenance digests stayed unchanged. Existing observations still record the collisions.

## PouchDB Browser

The earlier 9.0.0 false positive reproduced byte for byte in the minified esbuild case. In a separate locked install, bundle a CommonJS import of pouchdb-browser with window.features retaining the export, browser platform, IIFE output and legal comments disabled. Compare readable output, esbuild minification and SWC minification of the readable bundle with compression, mangling and ECMAScript 2022. Include events 3.3.0 for the older browser builds. Verify esbuild input metadata contains no localForage modules. No package scripts or generated bundles were executed.

Versions 6.4.3, 7.3.1, 8.0.1 and 9.0.0 all produced the same pattern.

| localForage source group | Readable key prefix | esbuild | SWC |
| --- | --- | --- | --- |
| createBlob | 4fee87 | 3f6bcd | 3a27a8 |
| _binStringToArrayBuffer | ec0499 | — | — |
| _checkBlobSupportWithoutCaching completion callback | 03546b | a8cc2f | 31aea9 |

These seven keys exhaust the three groups. Four individual removals or two whole groups suffice to get below threshold on these inputs. That leaves shared code eligible to combine with another unrelated vote. Prefer testing all seven removals. In a simulation all 12 PouchDB builds went from two or three votes to zero. The earlier 9.0.0 control also appears in the historical scoring replay, so do not count it twice. Across the 251 prior labeled judgments, detections remained at 107/113 positives and control activations dropped from four to three. The three remaining cases import localForage utilities directly. Primary and export detection counts stayed unchanged.

The 12 builds are related development controls selected after disclosure. The independent trial below used separately selected scripts.

## Independent PouchDB validation

On 2026-12-25 an independent author selected 40 scripts without seeing the detector, candidate keys or predictions. Labels required the localForage core implementation. I froze the seven-key removal against the promoted production bytes, preserved other group IDs, and saved paired predictions before opening labels. All 40 file digests were distinct within the batch. An exact repeat of a previously disclosed Cordova driver control was negative in both runs and excluded from the totals. A rebuild reproduced the checksums and predictions byte for byte.

| Fresh cases | Current | Seven removed |
| --- | ---: | ---: |
| Core implementations detected | 15/20 | 15/20 |
| PouchDB controls triggered | 3/6 | 0/6 |
| Other controls triggered | 0/13 | 0/13 |

All seven keys occurred in both classes. PouchDB 5.4.5 readable, 7.3.1 esbuild and 9.0.0 SWC dropped from three, two and two votes to zero. Each distributed minified build went from one vote to zero. Thirteen positive scripts lost votes, but the weakest retained detection stayed at four. Secondary findings for uuid, Dexie and idb were unchanged.

The five pre-existing coverage misses were localForage 0.4.3 original and SWC, 0.9.2 original minified and esbuild no-Promise, and 1.0.3 distributed minified no-Promise. Only the last produced a vote. Keep legacy-release coverage separate from the removal. These challenge cases are now disclosed, and related variants are correlated.

The independent trial used a simulated index. The 12 earlier PouchDB development cases replayed separately at 12 activations before and zero after.

- Frozen candidate SHA-256 `6a7fef3fdc373ca4aa6a363fd8ddfb19c887546be5eb7275195c9dae6e060e75`
- Paired predictions SHA-256 `3e359b46b6bd6a650acf12adfd80259e99154b5cabe6e1a0358b51e6040575df`

## PouchDB production replay

On 2026-12-25 the rebuilt catalogue removed exactly the seven localForage keys above. All surviving keys retained their vote groupings after renumbering. Collision observations and the two-vote threshold stayed intact. The production catalogue SHA-256 is `a92dfcea1bb2c707ea821b320ede8df95dbd550dfea64bd33b2384adc6cd5ca4`.

All 17,278 scoring rows matched the simulated vote counts, including zero votes on each of the 12 PouchDB development builds. The 251 prior judgments retained 107/113 positives and three activations in 138 controls, all direct imports of localForage helpers. Replaying all 40 independently prepared scripts reproduced the saved votes, confidence and secondary findings exactly. The previously disclosed duplicate remains excluded from the 39-case totals above.

## Production comparisons and Bugsnag consolidation

Starting from 9b0114d, [scoped comparisons](../fingerprints.md#compare-shared-code) found 93 distinct observed keys for Bugsnag, 69 for localForage and four for Sentry. No overlap cast a production vote. These counts include historical observations beyond the trial's 157 deliberately excluded keys. The Bugsnag controls now include @bugsnag/cuid and the Sentry comparison resolved idb-keyval 6.3.0. Keep the original trial measurements separate.

The catalogue moved all 508 reviewed browser keys to the previously empty @bugsnag/js record. The production pack kept the same 397 eligible keys in 138 groups. Comparing every record and tier after accounting for the removed empty record and the rename found identical key membership and vote IDs. The compact, signals and provenance digests stayed unchanged.

The three archived validation batches reproduced the prior Bugsnag vote counts and product levels on all 72 scripts, including the previously disclosed repeats. This is regression evidence. The browser SDK and wrapper now share one Bugsnag finding at Probable confidence. Module paths still identify the browser distribution. No inference about the imported entry point or event delivery follows.

The scoring replay retained all 17,278 previous rows after the record rename. Primary records also receive whole-build and export checks that the runtime record skipped. The five added Bugsnag positives matched and all 200 unrelated export controls had zero votes. These are existing training inputs. Applying the popup row formatter to the archived scripts returned one Bugsnag row labeled Likely on each of the 11 hits and no Bugsnag row on the other 61 scripts.
