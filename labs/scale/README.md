# Cross-version detection and catalog growth

## Reproduce

Run from the sandbox root with Node 24. If starting fresh, prepare the original fixtures and the WASM engine first.

```sh
npm ci
npm run all
node lab/timing.mjs
sh pipeline/build.sh
node pipeline/database.mjs
npm ci --prefix scale --legacy-peer-deps --ignore-scripts --no-audit --no-fund
npm run scale
```

The final two commands suffice in the prepared sandbox. Old npm packages in this isolated test dependency tree are research inputs. Only run the supplied trusted build fixtures. The build writes an intermediate entry in scale/fixture.mjs and generated artifacts under generated/scale/. No changes to the default detector or production thresholds are required.

## Test design

- Each array in versions.json lists the package and five releases. Positions 1, 3 and 5 (counting releases from one) are evaluation inputs. Positions 2 and 4 augment the reference database. Each fresh.json release is an additional test input. None of the 44 evaluation releases is a direct reference for the target being measured. The existing Solid baseline already includes 1.x and 2.x. The test asks whether a library is recognizable across releases. It does not infer exact versions.
- A fixed API example per library is built with esbuild, esbuild plus SWC, and Vite. Each build has to produce 10 in JSDOM. An esbuild metadata check requires emitted bytes from the selected package. Svelte uses the matching compiler. Angular uses signals, Solid uses reactive primitives, Zustand uses the vanilla store, Effect uses its runtime and RxJS uses a stream. These are correlated builds of small examples. Angular can include RxJS, so that pair is excluded from negative scoring in validation.json. Other unexpected labels are counted against direct imports.
- The first 99 builds informed the threshold sweep in results.json. The two-tier rule was chosen before testing 33 more builds. The selective subset was chosen afterwards, so its agreement with that rule is exploratory. The prior corpus has 128 split builds, with 132 expected labels. Additional controls cover 53 npm namespace imports (minified and unminified evidence merged by package) and 44 earlier negative builds. These do not measure web-wide precision.
- The baseline uses the original Acorn database. Reconstructing the original references from WASM showed two outer-wrapper hash differences for full namespace Effect builds. We retained the original Acorn function references for the original releases and assert exact baseline set equality. This difference was outside the previously verified 128-app corpus. New references and observations use Oxc. Shared features are removed across target libraries and background packages. Version variants are unioned within a library before scoring. Svelte and Solid cover the specified subpackages in the original lab. Each capped model ranks by release frequency with deterministic tie-breaking and limits each feature type separately.
- The wide catalog adds 50 full npm packages to the expanded 11. Redux, Immer and Reselect remain background helpers. Its target accuracy is only checked for the original 11. The extra packages participate in removing ambiguous evidence, so they are not independent negative controls for this particular variant.
- The original policy accepts two unique function matches. The expanded policy applies that threshold to all version and minifier variants. The two-tier policy accepts two original matches OR eight expanded matches. The selective version stores expanded evidence only for RxJS, Svelte and Redux Toolkit. The expanded count includes any original matches still in that set. The scores are not summed.

## Storage and timing

The binary files hold 12-byte function hashes only. selective.bin has a null-terminated UTF-8 library name followed by three groups for shared, original-only and expanded-only hashes. Each group starts with a little-endian 32-bit count. The validator decodes this candidate in JavaScript, builds a reverse index and checks both vote counts against the full two-tier model. This candidate omits string and property evidence and cannot replace the full hybrid database without a loader and additional data. Its scan time was not benchmarked.

timing.json measures the existing full JSON loader in Node/WASM. Each database gets a precompiled WASM module. The load timer covers copying and deserialization, with seven measured trials after one warmup. Growth is linear memory expansion during load, including input storage and allocator slack. It is not peak memory. The harness checks target counts on all 99 initial builds, then rotates database order over three passes on 16 size-stratified prior builds. Each scan includes copying, parsing, extraction, matching and decoding. Timing uses the middle pass value per case after sorting, then the upper middle case. The matching column includes returning evidence. The figures exclude network, browser startup and offline database generation.

## Findings

The selective candidate recognized 118 of 132 release builds, versus 101 for the original. Eleven misses were Zustand, three Solid. No false positives appeared in 3,651 negative decisions. Expanding everything at threshold two returned one more cross-version detection but produced seven unexpected labels across all groups. The two-tier approach sacrifices four detections on the previous app set compared with indiscriminate expansion. The next independent test should vary applications and API choices as well as versions.
