# Independent LitElement bundle replay

On 28 December 2026 the reviewed parser detected `lit-element` in **4 of 5 original applications**. It missed **2.4.0**. All seven original controls stayed clear. Only Probable or Confirmed findings for the exact technology counted. Each recovery was Probable. A script match establishes implementation presence. It cannot establish the import path, tag registration, active use or coverage on live sites.

| Frozen cohort                | Baseline hits | Candidate hits | Baseline control hits | Candidate control hits |
| ---------------------------- | ------------: | -------------: | --------------------: | ---------------------: |
| Original applications        |           0/5 |            4/5 |                   0/7 |                    0/7 |
| Related distribution changes |           0/2 |            2/2 |                   0/1 |                    0/1 |

There were no regressions or new misses. The [structural rule](../../catalog/technologies/l/lit-element/javascript/structural.rs) supplied all six recoveries. Three had one base fingerprint group and three had none. No control produced even a partial target vote.

## Attribution and limits

- The original hits retained 3.2.1, 4.0.4, 4.1.0 and 4.2.2. These included direct and subpath imports, a `lit` import and a downstream Material Web component. The two correlated positives selected development exports for 3.2.1 and 4.1.0, covering minified and unminified output.
- **Missing rule for the older class.** The [2.4.0 module](https://unpkg.com/lit-element@2.4.0/lit-element.js) contributed 1,723 bytes to the working application. Its class lacks the `_$litElement$` marker and the support call passing the class. Both scanners parsed the script and returned zero direct votes. A separate control retained 5,399 bytes from the same package’s `UpdatingElement` superclass alone. Keep that distinction in any future legacy work.
- Other original controls covered two standalone `lit-html` releases, `ReactiveElement` alone, two combinations of that superclass with the renderer and Microsoft FAST Element. The derived control changed the distribution of one combination. These variations share code and provide no independent estimate of field accuracy.
- Both production builds reported **lit-html Confirmed** on four original positives and three original controls. Each retained renderer code. These seven grouped to **Lit Confirmed**. The candidate also reported **Lit Probable** through LitElement alone on the two derived positives. No direct `lit` finding or other secondary name appeared. Neither scanner reported the renderer on the two legacy or three development bundles that retained it.

## Replay record

The evaluator sealed sources, labels, release locks, emitted module ownership, parent and derived hashes, and the baseline scanner at 06:00:59 UTC before seeing rules, author examples or predictions. Node 26.15.0 and esbuild 0.28.2 produced 15 distinct scripts. Local Chromium 161.0.8219.4 verified delivery and rendering. The production CLI received only the script bytes. Every input signature agreed across runs. Candidate development findings and grouped decisions agreed with production on all 15 scripts.

All 15 scripts passed the exact duplicate check against the [disclosed applications and supplement](javascript-scope-review.md), 380 development bundle cases including the 295 [JavaScript recipes](../../tools/evaluation/fixtures/development/javascript.json), 151 browser recipes with scripts, and the author’s 14 published modules and four transformed builds. Versions, integration patterns and dependency code overlap. These results are now disclosed and should serve as regression evidence after tuning.

The baseline was the existing production build at `981d491` in a worktree with other changes. Production plans were `fb933f457193507a` and `cf9da5763e802024`. The production index and signals were unchanged. The development parity check used plan `fb68042033cde595`.

| Artifact                         | SHA-256                                                            |
| -------------------------------- | ------------------------------------------------------------------ |
| Private corpus and baseline seal | `d7d590c17dfeac550d4f0c91ffe5dfdf2190da862d78c6baa30ff6debc0db1c6` |
| Baseline production scanner      | `1fc2934883140f5740f2a79c8bebc67b49b73a32d9851a3ba3fee0fecefeec49` |
| Candidate production scanner     | `037a15d292fb8114f345fd5331a146d45e7149b8b175495b96b6002b1af21bab` |
| Candidate development scanner    | `fc497609d63dd476b0b6ae549ba63db4f760051d3b47a42477140a97628f6f85` |
| Candidate WASM in both builds    | `6d440763ddb82f6e06ed03e90d6b86ba76ca2c8be6f589671f2845580996320e` |

## Integrated replay

After [remapping local build paths](detector-audit-resolution.md#reproducing-a-javascript-handoff), we checked the original seal and rescored the same 15 scripts using production `d9152efcf3889b96` and development `770f75fcf7307e8b`. All input hashes, target and secondary findings, grouped products and partial votes agreed with the recorded candidate after omitting the changed catalog version field. The 2.4.0 miss remains. These are disclosed regression cases.

| Final artifact | SHA-256 |
| --- | --- |
| Production scanner | `893e521fcbe205d1b7c40d567f647a9e3605c8b9f886e1865699c1b29972cf75` |
| Development scanner | `1a03b510affebacb1f8bad5df50bf2c500f9f9e6ef843c11966d7d3d294496e8` |
| WASM in both scanners | `3407118bccb34974011e9cb91d68b3086795cad74dfefb1cd148332e69a7a950` |
