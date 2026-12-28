# Independent page evidence replay

On 28 December 2026 the reviewed collector **cleared 16 false positives and recovered two missed positives** after excluding development overlap. Both recoveries came from same-origin CSS imports. No previously correct decision regressed. One malformed Fresh island annotation still produced a finding. The subsequent Fresh fix cleared it on a disclosed replay.

## Frozen comparison

Each fraction counts assigned technology decisions at Probable or Confirmed. One input can test several technologies. The independent comparison excludes 36 inputs from both sides. The complete replay retains them for accountability.

| Comparison              |  Inputs | Baseline positives | Reviewed positives | Baseline control hits | Reviewed control hits |
| ----------------------- | ------: | -----------------: | -----------------: | --------------------: | --------------------: |
| Independent originals   |      83 |              31/58 |              31/58 |                  1/60 |                  1/60 |
| Independent derivatives |     170 |              25/64 |              27/64 |                16/139 |                 0/139 |
| **Independent total**   | **253** |         **56/122** |         **58/122** |            **17/199** |             **1/199** |
| All frozen originals    |     103 |              47/76 |              49/76 |                  1/66 |                  1/66 |
| All frozen derivatives  |     186 |              38/79 |              42/79 |                17/142 |                 0/142 |
| **Complete replay**     | **289** |         **85/155** |         **91/155** |            **18/208** |             **1/208** |

The evaluator checked 1,204 catalog markup fixtures, 688 page evaluations, 353 browser recipes and 281 [development rows](../../tools/evaluation/fixtures/development/) including 38 observations and 21 controls. Ten shared test files also underwent a literal check. The overlap review followed the freeze. It set aside six repeated markup examples, six equivalent timing inputs including cache variations, four equivalent stylesheet deliveries, nine resource declarations or requests differing only in attributes or identifiers, six equivalent single declarations or controls, three named asset variants and two previously documented publisher routes. The 36 exclusions include both Riot recoveries, both removed-script recoveries and a quoted Next.js control. Shared APIs and package versions remain. Related variations cannot establish field accuracy.

## What the pages showed

The following counts use the complete replay. The evaluator ran `discover` on 223 inert JSDOM documents and 66 Chromium pages. Public HTML stayed inert. Browser routes served pinned package files, local builds or no-op responses for request isolation. Timing alone cannot prove execution. Only the 11 mounted application cases supplied `runtime` flags. The evaluator called `inspect` with page signals and no bundle votes.

- **Inline code.** Hits stayed at 12/50. Control hits fell from 17/126 to 0/126. Quoted examples, comments, template text and a regular expression had implicated Mixpanel, Quill, Monaco, Google Tag Manager and Next.js. Many executable calls still lack a matching rule, including Vue, React, Google Analytics, Matomo and TinyMCE.
- **Deployments and builds.** Both collectors matched 14/16 publisher pages. The [Vue 2 site](https://v2.vuejs.org/) with a local loader and [Matomo's own queue](https://developer.matomo.org/guides/tracking-javascript-guide) remained misses. Both router exports built with Next.js 16.5.3 matched. Both fresh [Ripple 0.6.1 server renders](https://unpkg.com/ripple@0.6.1/types/server.d.ts) and both isolated declarations missed. Scoped CSS and asynchronous hydration JSON have no matching rule here. The sample did not exercise Ripple's import map.
- **External scripts.** Retained declarations matched 19/21. Timing alone rose from 12/21 to 14/21 after removal. A named Next.js App Router entry and a [Mochi support](https://support.mochi.fast/) island loader recovered. Anonymous immutable chunks from [Next.js](https://nextjs.org/showcase) and [Vercel](https://vercel.com/templates/next.js) still missed on timing alone. A [Mochi demo](https://demos.mochi.fast/admin/) debug module and CodeMirror missed both ways. Google Analytics, Plausible and Cloudflare Web Analytics also missed after removal.
- **Stylesheets.** Hits rose from 14/20 to 16/20 with 0/32 control hits. Chromium exposed child rules under `@import` for Bootstrap 5.3.9 and Element Plus 2.14.10. Linked, inline, adopted and named CDN variants already matched. Neutral cross-origin sheets were unreadable for both libraries. Two readable Element Plus component or base sheets were insufficient. Alternatives included Bootstrap 4.6.2 and 5.2.3, Element Plus 2.6.3, Element UI and Bulma.
- **Mounted elements.** Both collectors matched 7/12 positives with 0/21 control hits. Eleven applications completed a click. Emitted bytes established React DOM ownership in four React 18/19 cases where only React qualified. Vue 2 and Vue 3 app mounts matched. A direct Vue 3 render left only a generic host property. Preact and native controls stayed clear.
- **Declarations.** Hits rose from 2/7 to 4/7 through two external Riot component forms. A `data-src` declaration fell from Confirmed to Probable. One modern inline Riot positive needs adjudication. In a separate Chromium check the [9.4.11 compiler](https://unpkg.com/riot@9.4.11/esm/compiler/compile.js) attempted to fetch a null URL for that form. Both modern external forms mounted. The original label remains a miss on both revisions. Excluding only that disputed label would give 58/121 reviewed independent positives.
- **Fresh comments.** Three isolated pairs from [Fresh](https://usefresh.dev/), its [documentation](https://usefresh.dev/docs/introduction) and [Deno](https://deno.com/) matched. A reconstructed [1.7.3 boundary](https://github.com/freshframework/fresh/blob/1.7.3/src/server/rendering/preact_hooks.ts) missed. Both collectors accepted one malformed pair among ten controls.

**Secondary review.** Each complete replay returned 58 additional findings. The baseline incorrectly implied React from quoted Next.js code. The reviewed collector dropped that implication and added a supported React implication for the removed App Router script. All 58 reviewed findings agreed with package ownership, framework dependencies, metadata or resource URLs. These included 19 Open Graph and Priority Hints implementation observations and four Svelte review observations. Secondary names stayed outside assigned control totals.

## Disclosed Fresh replay

After disclosure the collector required an island name, decimal index and key separator. **Only the failed control changed** across 363 decisions. Positives stayed at 91/155 and controls fell to 0/208. No control activated a target key below threshold. The filtered counts were 58/122 and 0/199. All 58 secondary findings remained supported. This is regression evidence. Further tuning requires fresh independent examples.

## Reproduction record

The evaluator sealed 100 related groups for 27 technology IDs at 05:41:46 UTC before seeing predictions or author material. The private manifest preserves sources, labels, exact transformations and parent and input digests. All 471 file checks passed. Three runs on `981d49168cfd392aee06ce2955f6a11f692b8cff` produced byte-identical results. Each revision reconciled all 289 inputs and 363 decisions. Node 26.15.0, JSDOM 31.3.0 and Chromium 161.0.8219.4 used the full 281-entry catalog compiled privately from each source snapshot. Hashes below are SHA-256 of `JSON.stringify(plan)` and the collector source files.

| Snapshot         | Catalog            | Plan                                                               | `discover.mts`                                                     |
| ---------------- | ------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Baseline         | `d5350ee552b99cd6` | `198c2e7e3bdf28a69e79476b4171f5bda39f14af2f87f73e9dc75bba7462cf57` | `4f7cce079351c471bd7a388ac1084d13e977b39a09af55063bc30861fac7e51a` |
| Reviewed         | `fb68042033cde595` | `c8b377911c2e24ca93731f4272137d1801d9b8fb1101d0ab314055613fc52b23` | `3526a58081624564257a92becd148a4e567259ebc79ee83f44d0c2b514d897c7` |
| Disclosed replay | `6a14110047f11acf` | `0edf411db7bc1af585f0f8c4e6779b6303da5f4ebc382eb11e39d5be0092f9af` | `2ddf368000a852d9013da43411e0f3f62b1bb14331b830fb33e064809c00d969` |

| Artifact                       | SHA-256                                                            |
| ------------------------------ | ------------------------------------------------------------------ |
| Manifest                       | `d1b270b0ff7061bd68b599fe75caaa83efcdcf9dfa7d92dc18d0e28e08393faf` |
| Freeze                         | `2f1f8f6026b7eaa446759648d5b261b9674b2a5edf9bad0004b410f8315d4768` |
| Exclusion list                 | `dd498387f038727bb35137a0162aaff97126b050136a597131c61645797570ac` |
| Baseline `runtime.mts`         | `dfec03431c41a37f5a9b776b716b19fc63046090eb44962545815fb97d60372e` |
| Both later `runtime.mts` files | `87b6cee0d57645875edd085401709ea3f82ecacb50e2336d7c119e9ad0a39009` |

## Post-integration replay

At 07:26 UTC on 28 December 2026, development catalog `770f75fcf7307e8b` reproduced all 363 decisions from the disclosed Fresh replay on the same 289 inputs. Positive hits stayed at 91/155 and controls at 0/208, with no partial control activations. All 58 secondary findings, evidence and confidence levels were unchanged. The filtered counts remained 58/122 and 0/199. This regression check adds no independent examples.

| Integrated artifact | SHA-256                                                            |
| ------------------- | ------------------------------------------------------------------ |
| Plan                | `07684cf262581e993f43e56f37bf927d5aeef614c39ec81cc7a2cc111cffb64f` |
| `discover.mts`      | `42d7073bffd54fd8268f39fd55d8501132de75e4e5a69c3dd89b47b69842f5d5` |
| `runtime.mts`       | `fa777935d13040f276e9e9cb1326b2e38daa691ebb74eec59f024c9f00850433` |
