# Source migration replay

The migration started on 2026-12-25 at 18:26 UTC from 2403c76. It changed how reviewed data is stored and compiled. The detection thresholds, labelled cases and ownership observations stayed fixed.

## Inputs and decisions

The [authoring guide](../fingerprints.md#existing-build-variants) describes the two input forms. Ten earlier entries already used attributed functions with isolated transforms. Another 88 now carry explicit build bodies in the same file format. Each body came from a readable, esbuild-minified or SWC-minified bundle. The header identifies the upstream release and file. Line comments refer to the upstream input. Anonymous methods, constructors and private-field references use syntax wrappers. Formatting retained the original expression wherever reformatting would change its key.

The original review inventory included rejected candidates. Replaying only active keys removed 6,768 inactive candidates from the review lists. Their compressed observations remain available for ownership checks and investigation. Bugsnag, localForage and Sentry now positively select reviewed function names. No manual exclusion list remains. The [collision trials](comparison-trial.md) explain why blindly accepting every helper would be unsafe.

Notices live beside each reference file. The migration used the MIT option for JSZip and Apache-2.0 for DOMPurify. Formik's npm archive omitted its license file, so the notice comes from the repository commit identified by the release metadata. Pako's additional zlib notice comes from the corresponding upstream source. GSAP retains its historical inventory because redistribution of its implementation under the custom terms has not been approved. Lit has an empty primary scaffold and contributed no keys.

## Checks

Decode the production and development catalogues before and after migration. For each record and tier, compare the set of keys and the partition of keys sharing each vote. Ignore the numeric labels of the groups. This catches a split or merged vote even when the key count stays constant.

| Check | Result |
| --- | --- |
| Production | 45,991 keys, identical membership and vote partitions |
| Development | 47,995 keys, identical membership and vote partitions |
| Compact | 198 ordered keys, identical bytes |
| Solid signals | 36 ordered keys, identical bytes |
| Scoring replay | 17,483 identical result rows, including zeros |

Only the Lodash and core-js family tables changed key order. The source compiler uses the sibling observations to establish order. The compact and signals tiers preserve their own order in source. The full catalogue is 631,056 bytes in production. Neither extension archive includes the reference files.

Freeze the available development cases, then compare the same cases after rebuilding. These are regression checks on disclosed data. The original core-js evaluation had no cases. Entries without development cases rely on the catalogue comparison for this storage change.

| Technology | Positive matches before and after | False positives before and after |
| --- | ---: | ---: |
| angular | 1/1 | 0/1 |
| bugsnag-js | 14/14 | 0/19 |
| effect | 3/3 | 0/3 |
| jquery | 3/3 | 0/6 |
| jszip | 3/3 | 0/4 |
| localforage | 4/4 | 0/5 |
| react | 3/3 | 0/6 |
| rxjs | 3/3 | 0/3 |
| sentry-browser | 20/20 | 0/27 |
| solid | 2/2 | 0/3 |
| svelte | 0/1 | 0/1 |
| vue | 4/4 | 0/6 |
| zustand | 3/3 | 0/3 |

The unresolved Svelte markup case supplied only weak scoped-style evidence. That case has no bundle evidence. No new failures occurred.
