# Independent Judge.me declaration replay

**Verdict — accept the [product ID check](../../catalog/technologies/j/judge-me/dom.json) at Probable.** Both gains came from one archived integration with its normal loader removed or replaced. Neither revision identified the two complete hosted pages. The evidence supports a narrow declaration claim. Activation and general storefront coverage remain unverified.

| Frozen inputs after overlap review         | Baseline hits | Candidate hits | Control hits on each |
| ------------------------------------------ | ------------: | -------------: | -------------------: |
| Original storefront captures               |           0/2 |            0/2 |                  0/1 |
| Original local template output             |           3/3 |            3/3 |                  0/1 |
| Publisher declarations and ordinary markup |           0/5 |            0/5 |                  0/2 |
| Related variations                         |           0/8 |            2/8 |                  0/3 |
| Total                                      |          3/18 |           5/18 |                  0/7 |

All 26 raw inputs ran on both revisions. Raw originals went from 3/11 to 4/11 and variations from 0/8 to 2/8, giving **3/19 to 6/19**. All hits were Probable. No control activated any Judge.me check. No finding regressed.

None of the 26 inputs matched a development example by exact bytes, trimmed HTML or scorer signature. The comparison covered 2,526 HTML inputs, including browser setup markup, all five Judge.me examples and all 21 [shared controls](../../tools/evaluation/fixtures/development/controls.json). One recovered publisher declaration differed from an author fixture only in product values and class order. The table excludes it. The two remaining recoveries are correlated.

## What the detector saw

- Both revisions recognized the three original [WooCommerce template](https://plugins.svn.wordpress.org/judgeme-product-reviews-woocommerce/trunk/templates/judgeme/) outputs through the CDN script. The candidate also recognized the product declaration when that signal disappeared. The archived plugin version was 1.3.29. PHP rendered its display templates locally with sample data.
- All 13 remaining misses lacked a matching rule. The two hosted pages from one store used Shopify extension assets and markup without the required product ID pairing. Five [platform-independent declarations](https://judge.me/help/en/articles/8394958-platform-independent-widgets) and six isolated variations exposed other widget forms. Eight of the misses lost a supporting class hint that never established a finding alone. Requests for product pages returned HTTP 429 and supplied no cases.
- The controls covered Loox, Yotpo, native WooCommerce ratings, ordinary review markup and the separate Judge.me Email product. Both revisions returned the same 11 secondary findings. Checkout metadata supported Shopify Confirmed on all three storefronts. Each also contained Open Graph metadata and explicit Priority Hints. Two had matching cart forms with the Shopify prerequisite. These eight implementation observations and the three Shopify findings account for every additional name.

## Replay record

The evaluator froze the private inputs, provenance, labels and parent hashes on 28 December 2026 at 06:05:30 UTC before seeing detector rules, development cases or predictions. Manifest SHA-256 was `8d2897438880d84f19e52dc72676afca46656683226a80587b59a78ac7712f34`.

Node 26.15.0 compiled isolated copies of `981d491` and the integrated source. Production plans were `fb933f457193507a` and `13c41d0afac0a6df`. Development plans were `d5350ee552b99cd6` and `6a14110047f11acf`. All input signatures agreed. JSDOM 31.3.0 and offline Chromium 161.0.8219.4 agreed on every signal and decision. Both parsed inert HTML without running storefront scripts. Future tuning should treat these results as disclosed regression evidence.
