# Script acquisition limits

**Keep both limits.** No script exceeded either budget in 431 local Chromium cases or in the saved popup scans of 14 public deployments. The busiest public route had 18 candidates. Many local tests use a single bundle or just a declaration. Large storefronts, pages with many third-party loaders and long sessions that accumulate chunks after navigation remain underrepresented.

## Previously captured deployments

The [public pilot](../deployments.md) matched 14 of 24 sampled GitHub Pages routes to pinned HTML. This review uses all 14, including two without labels. The sample favors popular JavaScript projects with static exports.

On the first cold pass in the [saved popup measurements](../../tools/evaluation/deployments/benchmark/pages.json), the median was six candidates per route and the maximum was 18. The extension analyzed 88 of 95 candidates. Six pages accounted for all seven unavailable scripts. The [cache review](../scan-performance.md#public-page-replay) found those host and path combinations absent from the replay.

| Mode, two passes | Completed | Analyzed / candidates | Blocked or unavailable | HTTP 404 | Overflow | Inline size errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Cold | 28/28 | 176/190 | 12 | 2 | 0 | 0 |
| Rescan | 28/28 | 176/190 | 12 | 2 | 0 | 0 |
| Reload | 26/28 | 174/188 | 12 | 2 | 0 | 0 |

Both interrupted reloads occurred on the same route. The 82 completed scans repeat 14 routes. The [collector at `83bad8d`](https://github.com/colecrouter/fox-dive/blob/83bad8db7bc0abd0e155f071327ab1f50a1fd23a/packages/browser/discover.mts) reported `Inline size limit` per file. The saved popup results preserve those errors and overflow counts. They omit inline lengths and the current `coverage.scripts` object. The original public HTML was unavailable for a fresh replay.

The [publisher review](catalog-validation.md#public-homepages) acquired 15 of 16 attempted homepages, with one HTTP 404. Its [receipts](../../tests/validation/publishers.json) omit page bodies and script counts. No budget assessment was possible for those sites.

## Direct collector measurements

On 28 December 2026 the [diagnostic](../../tests/comparison/script-budgets.mts) ran [discover](../../packages/browser/discover.mts) on each live main document and its Resource Timing entries together. All cases reached their ready state. Only supplied assets could load. The diagnostic skipped the extension's refetch and parser.

| Inputs | Pages | Candidates | Max per page | Max inline units per page | Pages with overflow | Pages with oversized inline |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Libraries](../../tests/validation/libraries.mts) | 16 | 19 | 3 | 0 | 0 | 0 |
| [UI](../../tests/validation/ui.mts) | 16 | 16 | 1 | 0 | 0 | 0 |
| [Service loaders](../../tests/validation/services.mts) | 16 | 16 | 3 | 334 | 0 | 0 |
| [Disclosed application trials](independent-validation.md) | 29 | 29 | 1 | 0 | 0 | 0 |
| [Catalog browser recipes](../../catalog/technologies) | 354 | 255 | 2 | 557 | 0 | 0 |

The first 48 cases include controls and eight service responses with inert bodies. All 29 later applications served a single local bundle. Across all 111 catalog `browser.json` files, 151 recipes built an entry. Five catalog pages each had one candidate URL without supplied bytes. The other groups had none. These examples share code.

### Larger static examples

A separate pass parsed every `*.html` file under the [locked renderer install](../../tools/evaluation/rendered/package-lock.json). JSDOM loaded no external resources and executed no scripts. We supplied an empty timing buffer. Of the 278 files, 171 were under Intercooler and 86 under UIkit, including many closely related test pages. The sample broadens the range of inline content while remaining a poor proxy for production traffic.

The collector queued 6,136 inline blocks and 477 external URLs. All 477 external bodies across 178 pages were outside this replay. No page hit either limit. The maxima per document were **125 candidates** and **66,009 inline code units**. The only two other nonblank inline blocks contained shader source and were ineligible as JavaScript.

## Why the padding test lost matches

An earlier development experiment selected every positive string fixture containing a script tag in entries with an inline text probe. All 155 examples across 38 products initially matched. We repeated the paired check using inert JSDOM documents and the current page rules. For each input we moved the same padding from the end to the start of the document. We tried 300 `<script>0</script>` elements, then separately one script containing a 2,097,152-unit block comment.

With either kind of padding at the start, the same 74 examples across 37 products lost their target page match. Trailing padding preserved the matches. This deliberate exhaustion of each budget isolates page evidence. It leaves open whether runtime or bundle evidence could recover the product.

## What a counter means

The queue admits 300 candidates, including nonblank eligible inline scripts and distinct external URLs from markup or timing. The collector increments `coverage.scripts.overflow` for every further candidate. A block that does not fit the remaining text allowance increments `coverage.scripts.oversizedInline` and leaves that allowance for later scripts. A single block can increment both counters. A missing `coverage.scripts` means both counters were zero.

The text budget is 2,097,152 UTF-16 code units across eligible inline scripts. External response sizes have [separate limits](../../apps/extension/README.md). The diagnostic checks this boundary with two-unit characters in a script comment. A larger JSON data block leaves the following script available. A [URL rule](../../packages/browser/evidence.test.mts) can also match an asset beyond the acquisition cap.

Revisit the limits if a representative capture shows repeated losses. Compare the same page with only the affected block's position changed, check whether other evidence already identifies the product and measure acquisition and parsing cost before changing either cap.

## Reproduction

This run used the working tree based on `981d491` (collector SHA-256 prefix `42d7073bffd54fd8`), Node 26.15.0 and Chromium 161.0.8219.4. After [project setup](../../CONTRIBUTING.md), run the reviewed local recipes from the repository root.

```sh
vp run optional install validation
vp run optional install rendered
vp exec playwright install chromium
node tests/comparison/script-budgets.mts
```

The diagnostic runs offline after setup, emits aggregate JSON records and fails on application readiness errors. It checks the budget boundaries separately. The paired fixture experiment above was a separate replay.
