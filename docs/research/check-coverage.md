# What an exercised channel can hide

28 December 2026 · Development plan `770f75fcf7307e8b`

Riot scored **10/10 positives and 0/4 control hits**. The browser example mounted a component. Neither legacy runtime key ran. We found the same problem across the catalog when we asked which *individual checks* fired on *which sources* for their assigned target.

## Reading the counts

The [complete regular replay](../evaluation.md#catalog-wide-development-check) covers 281 entries. A page check belongs to an entry and a key. The same key may be acquired from both a document URL and request timing, or from both inline code and a window property. The [taxonomy](../../tools/catalog/taxonomy.mts) determines the available sources. Standalone bundle matches use the [JavaScript comparison](javascript-coverage.md) instead.

| Unit | Observed on a positive | Missing | Explanation |
| --- | ---: | ---: | --- |
| Named page check | 806/824 | 18 across 12 entries | No assigned positive supplied the key through any source. |
| Check and source | 966/1,050 | 84 across 39 entries | The 18 silent checks account for 24 combinations. Another 60 checks fired through only one of their two sources. |

Of the 84 combinations, **80 were on channels where another key had fired**. Four belonged to the three entirely inactive runtime channels. The remaining four entirely inactive channels in the catalog were JavaScript. A control activation, a secondary finding for a different target and a boolean handed directly to a scoring test do not count as positive acquisition.

For example, other targets’ examples activated `angularScope`, `shopifyCart`, `shopifyCDN`, `solidBootstrap` at runtime and `vueSSR`. An AngularJS negative can carry real Angular markup. Its label concerns AngularJS. Counting that example as independent proof for Angular would change the question. We also checked 87 focused fixtures for the 12 entries with silent checks. Of these, 85 were markup already in development. The other two supplied three Matomo and SproutCore booleans directly.

## Distinguish an absent test from a broken check

We traced all 84 combinations outside the regular replay. Each row in this table counts **key and source pairs**, regardless of the number of pages, releases or diagnostic repetitions. No accuracy score or release approval comes from this exercise.

| Diagnostic | Pairs | What we established |
| --- | ---: | --- |
| Keep the existing URL and exercise another source | 58 | 44 timing paths and 14 declarations activated with standard script or stylesheet elements. |
| Exercise an unused distribution path | 13 | Six script paths each activated in markup and timing. One stylesheet had a separate timing key. The responses were local placeholders. |
| Supply a supporting marker and a near neighbor | 5 | The exact marker fired each time. No marker alone established the product. |
| Execute the existing Solid and Waku inline fixtures | 2 | The runtime path activated and survived removal of the script. Both fixtures supply the state directly. |
| Load legacy Riot releases | 2 | The global distributions exposed both legacy methods. A working scoped copy exposed neither. |
| Check the prior [isolated browser records](runtime-coverage.md#reproduction-and-acquisition) | 4 | Elementor and Matomo supplied one key each. SproutCore supplied two. These are prior observations outside routine CI. |

This accounts for the missing combinations under specific conditions. It does not verify the prevalence, specificity or availability of each check on a deployed site. Reuse the source distinction when assigning the next independent trial.

### One URL, different browser evidence

We paired 58 original case signatures with the URL that had activated the key. The source was either the declared resource or the recorded request. We then used the other route in a local Chromium 161 document. For the seven additional paths, we followed the existing release patterns in [DataTables](../../catalog/technologies/d/datatables/resources.json), [Popper](../../catalog/technologies/p/popper/resources.json), [Ripple](../../catalog/technologies/r/ripple/resources.json) and [Swiper](../../catalog/technologies/s/swiper/resources.json). The inputs included the two DataTables core filenames and default bundle, Popper UMD, the Ripple unpkg index and jsDelivr client, and the Swiper cdnjs stylesheet.

1. Intercept requests in a fresh local page. Serve inert JavaScript or a placeholder stylesheet at only the selected URL. Abort everything else. The URL is evidence of a declaration or request. We made no assertion about the actual bytes available on that CDN.
2. Load a script or stylesheet. Wait for the browser’s resource entry. Run the [collector](../../packages/browser/discover.mts) on the document alone, with timing alone, and on both. Remove the declaring node and repeat. Open a new page and repeat using `fetch` as a control.
3. Check the precise key and named finding in both catalogs. Compare both with the originally observed delivery mode. Matching the product via a different key can conceal a failed source.

With 59 script and six link loads, **all 65 target timing keys fired after removal**. None fired through `fetch`. All 64 applicable document keys fired. The 65th key was Swiper’s timing-only check. Its document used another key for the same URL. Both catalogs also reported secondary findings. With the 65 standard elements attached, cdnjs appeared 18 times and jsDelivr four times. [One Tiendanube fixture](../../catalog/technologies/t/tiendanube/fixtures.json) declared a Lightspeed URL containing `/_next/static/`. That triggered [Next.js asset evidence](../../catalog/technologies/n/next-js/resources.json) and its [React implication](../../catalog/technologies/n/next-js/detection.json) once each. Only the four jsDelivr findings remained after removal. These findings describe the declarations and requests. The placeholder responses did not run any of those frameworks.

**The original delivery mode matters.** The two Ace cases used script preloads. The KaTeX and Quill Snow cases used CSS imports. All four original declarations matched while attached. After removal all four missed. Chromium recorded the preloads with initiator `link` and the imports with `css`. Their rules require `script` and `link` respectively. Three of the four also reported cdnjs while attached. No secondary findings remained after removal. Those initiator constraints exclude weaker signals. Test preloads never used, competing stylesheets, redirects and unrelated fetches on fresh deployments before broadening them.

### Supporting markup and simulated state

We compared Angular’s scoped attribute with a different spelling, a cart form with a different path, a Shopify script host with a lookalike, a SvelteKit preload attribute with a generic one, and Vue’s server-rendered marker with a false value. Each positive activated the intended key. No control activated it. All five positives remained below the product threshold on their own.

We separately executed the existing [Solid](../../catalog/technologies/s/solid/fixtures.json) hydration and [Waku](../../catalog/technologies/w/waku/fixtures.json) initial response examples in isolated pages. Setting the script type to plain text kept both runtime checks clear. Removing the executed script retained both runtime keys. Solid still needed the hydration markup. These cases test the collector and the combined rule. They cannot establish how a release populates those objects.

### Riot before registration and after interaction

A fresh evaluator selected and froze Riot 3.13.2 classic, minified and compiler-minified builds and Riot 2.6.9 minified before reading predictions. A working counter exercised registration, mount and a click. All four exposed `riotMount`, `riotTag2Legacy` and `riotObservableLegacy` immediately after script load and retained them through the interaction. Removing any one of the keys from the recorded combination erased the finding in all 72 comparisons across builds, stages and modes.

The unmodified globals reached Confirmed. The same minified 3.13.2 code wrapped to select the private CommonJS export still mounted and incremented the counter. It missed on page evidence in every phase. A separate standalone observable and a native custom element stayed clear. This experiment does not measure script fingerprinting. The [regular recipe](../../catalog/technologies/r/riot/browser.json) explicitly exposes a current package and exercises register, component and mount.

The first restrictive content policy blocked legacy event handling. The evaluator retained that failed preflight separately and adjusted the policy on the offline local harness. The browser’s optional OS sandbox was unavailable on this host. The completed run used unprivileged contexts, local responses and no browser network access. A repeat reproduced all 21 successful responses and the same evidence. Existing notes mention one of the releases. Treat the evidence as correlated.

## Recheck an assignment

Run the [catalog-wide check](../evaluation.md#catalog-wide-development-check) and inspect the per-entry table in the CI summary. For a single entry, use `vp run catalog evaluate riot --render`. The CLI names key and source pairs with no positive activation. Read the JSON to distinguish an entirely silent key from an active key with a missing alternative.

```sh
node --input-type=module <<'JS'
import {readFileSync} from "node:fs"
const {coverage} = JSON.parse(readFileSync("dist/development-coverage.json"))
for (const {id, checks} of coverage.groups) {
  for (const {key, sources} of checks) {
    const missing = sources.filter(s => !s.positive).map(s => s.channel)
    if (missing.length) console.log(id, key, missing.join(", "), sources.length === missing.length)
  }
}
JS
```

Only the assigned product and source determine those counts. In particular, four Bootstrap and Sentry runtime keys occurred only without a bundled application even though their entries had a different bundled runtime activation. Verify the actual package and interaction behind a key. A channel count cannot do this for the reviewer.

The private diagnostic receipts retain the original identifiers and controls. SHA-256 prefixes were `9071bd4dc37860e6` for the resource manifest, `6b91ec5fd2977ad0` for both browser runs, `0c7dcb73cd5ab4ad` for both sets of page reductions, `0671a00e9646fd91` for the Riot manifest and `16fdaa51874b9f1d` for its result. The reconciled list of 84 pairs had prefix `8b7cb36b7abc0309`.
