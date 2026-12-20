# Page evidence in Fox Dive

Both builds use [the same rules](../packages/engine/rules.mjs). The 100-package benchmark measures the JavaScript layer separately. Adding a page rule does not change the benchmark denominator.

## Authoring a check

See the [detector guide](../packages/detectors/README.md). Runtime discovery checks common mount points, the first 400 nodes and up to 100 later elements. Main-world evidence can be spoofed. Isolated DOM checks and static analysis still run if that probe is unavailable.

## Verification

After [catalog setup](../catalog/README.md), run from the project root with Node 24.

```sh
npm ci --prefix frameworks/apps --ignore-scripts --legacy-peer-deps --no-audit --no-fund
npm run frameworks
npm run test:extension
```

[Tests](test.mjs) check production HTML from Next.js Pages Router, Nuxt and Astro, server-rendered Solid, locally bundled React, Angular, jQuery and Vue, and controlled storefront and negative examples. The catalog suite adds SvelteKit markup and Svelte diagnostics. Chromium checks the toolbar on a built SvelteKit app and an isolated synthetic React container marker. These fixtures do not establish precision on arbitrary sites. Astro without generator metadata or islands and Solid without hydration clues can miss page detection.

## STM Tuned export

The supplied domain CSV is a checklist. Both product URL requests returned HTTP 429. No live hit rate was measured.

- Page rules address Shopify, Cart Functionality, Open Graph, Priority Hints, Google Font API, cdnjs, Klaviyo, Judge.me, Smile, Affirm, PayPal, Microsoft Clarity, jQuery and Vue.js.
- The expanded index has related evidence for core-js, Sentry and BugSnag. Shared code can limit attribution to a family or runtime.
- HTTP/3, Statsig, Font Awesome, Cloudflare, MailChimp, Klaviyo Reviews, Venmo and Apple Pay lack dedicated checks. Loading the PayPal SDK does not establish which payment methods are available. A cdnjs reference says nothing about who serves the main document.

A useful next evaluation would pair independently labelled storefront snapshots with controls that have inactive tags, third-party widgets and deferred loading. Record whether evidence was absent, unreadable or present but rejected by a rule. Keep these outcomes separate from JavaScript package benchmarks.

## Source-linked checks

[Six public deployment excerpts](oss.json) pair minimal resource or generator tags with pinned GitHub manifests. They exercise the offline discovery and merge path. The manifest records the declared dependency at the sampled revision. Deployment revisions are unknown. VitePress was added after seeing its generator tag, so this is a regression set, not a blind evaluation.

SvelteKit's default appDir is _app and its build emits immutable assets beneath that directory. A resource pathname containing /_app/immutable/ followed by a filename or subpath now suffices. An ordinary hyperlink, a query parameter or a body preload attribute alone does not. A widget can contribute assets from a different framework than the top-level site. A match means the technology is represented on the page.

## Expanded OSS sample

Run `node frameworks/sample.mjs` from the project root after catalog setup. [Sample](sample.json) lists 32 additional GitHub repositories with public About links and a matching declared dependency in a relevant package manifest. Source URLs point at branches. Versions are manifest declarations, including workspace references, and may differ from deployed versions. We retained one Angular Material deployment, excluded the Svelte tutorial redirect to the previous sample, followed the Astro docs HTML redirect and excluded mismatched project links. This convenience sample favors documentation sites.

[Results](sample-results.json) record the final URL, HTML digest, detected page signals, script coverage and labels. The runner caches successful requests under generated/site-sample. Use a fresh cache to resample. No downloaded scripts run. The first pass uses discovery on initial HTML, including inline bootstrap markers. The combined pass adds Oxc analysis of inline and readable same-origin script tags. The browser extension also sees rendered markup, page-world bindings and additional resource timing entries. No browser runtime was simulated.

We scored the one expected framework per site. An underlying React match does not count for Docusaurus. Extra package hits were not independently labelled. The [pre-promotion baseline](pre-promotion.json) is preserved. The 21 HTML matches and 24 combined matches were all confirmed. Angular Material, Excalidraw and Preact contributed the three additional bundle hits. The two SvelteKit sites alone triggered kitAsset.

After reviewing misses we tested Docusaurus generator metadata, Qwik container plus version on one element, and Solid's _hk alongside its bootstrap. These trial checks recovered six sites on the same sample with no additional trial hits elsewhere. All three now ship in both builds. Both Vue sites remained unresolved in static analysis. Hoppscotch's main entry was unavailable and Vuetify's readable entry yielded no Vue match. On rendered pages both exposed data-v-app and a Vue mount binding. This brings expected framework coverage to 32/32 on this development set.

## Application holdout

[Sixteen new sites](applications.json) span eight expected technologies. Fourteen are apps, interactive demos or playgrounds. Jest and Prettier exercise Docusaurus. Two Qwik demos were added specifically for coverage. The convenience sample is small and deliberately targeted. Each expected label comes from a linked repository dependency. It may describe only part of a deployment.

Run `node frameworks/sample.mjs --apps` to repeat [static analysis](applications-results.json). Run `node frameworks/replay.mjs` to combine stored static results with [rendered evidence](rendered.json). The latter captures discover() and runtime() in an incognito browser on all 16 pages and the two previously missed Vue pages. It replays flags without fetching new pages. When resampling, refresh browser captures too. The combined score accepts either a static match or a rendered match. It does not include a fresh fingerprint scan of dynamically loaded chunks.

Initial HTML matched 7/16. Adding inline and same-origin script analysis brought this to 12/16. Rendered evidence corroborated the four Vue hits. Git History and TakeNote exposed legacy React internal instance names. After adding that prefix we reran the probe on both pages and recorded retestedRuntime separately. This recovered two more sites for 14/16 on the adjusted rules. Both Solid clients lacked the server hydration pair. Solid Playground yielded only shared signals runtime evidence. Monkeytype had one unscanned script. The score measures expected-label coverage, without grading unrelated hits or estimating general precision.

A subsequent [client probe](../tools/benchmark/solid.json) detected the paired DOM Expressions delegation markers on Monkeytype. The current replay reports 15/16 after adjustments. Solid Playground remains unresolved.
