# PrestaShop

Started 2026-12-26 06:32 UTC at catalog revision fc173a1. New ID, so there were no earlier cases. Sources are tagged checkouts of [PrestaShop](https://github.com/PrestaShop/PrestaShop) 1.6.1.24, 1.7.0.0, 1.7.8.11, 8.2.9 and 9.2.2, [Classic](https://github.com/PrestaShop/classic-theme) 3.1.2, [Hummingbird](https://github.com/PrestaShop/hummingbird) 2.1.3 and the [thirty bees](https://github.com/thirtybees/thirtybees) 1.7.1 fork. All fixtures are original.

## Observations

- The 1.6 default theme writes `<meta name="generator" content="PrestaShop">`. The read 1.7+ themes write no generator.
- Core 1.7 through 9 declares `var prestashop = {...}` including `static_token`.
- Classic and Hummingbird cart previews are `.blockcart.cart-preview` with a `ps_shoppingcart` refresh URL.
- Core 1.7+ body classes include `lang-`, `country-`, `currency-` and `tax-display-*`.

## Rejected evidence

thirty bees forks 1.6 and keeps `static_token`, `baseDir`, `ajax_cart_*`, `blockcart`, jQuery plugins and much of the theme markup, so none of those count. It sends its own `Powered-By` and rewrites theme generators to "thirty bees". `/themes/`, `/modules/`, `/img/` and `controller=` URLs are too generic. Footer credit text is editable.

## Results

Baseline (generator only): 1/8 positives, 0/7 controls. Iteration 1: 8/8 with one control activation, where `var prestashopLink` met an unrelated `"static_token":` in one script. Iteration 2 anchored the inline probe to the object opening and added cases: 9/10 with `--render`, 0/11 controls. New: 1/2 positives, 0/4 controls. Catalog fixtures: 8 positive and 8 negative pass. No secondary hits. At this stage the module script left only in Resource Timing was missed.

Local Chromium recipes initialize synthetic globals. Theme output was inspected in PHP templates.

## Gaps

- thirty bees skips its generator rewrite when a theme header is not writable. Such a shop would keep the PrestaShop generator and be misreported.
- A 1.6 shop with the generator removed is missed. Its remaining markup is shared with the fork.
- On 1.7+, custom themes with inline JavaScript moved to a file, replaced body classes and combined assets can be missed offline.
- Headless and admin pages are out of scope.

## Precision review

Frozen at 2026-12-26 06:48 UTC at revision `fc173a1`, with Chromium enabled. The [shopping cart module](https://github.com/PrestaShop/ps_shoppingcart/blob/dev/ps_shoppingcart.php) and [search bar module](https://github.com/PrestaShop/ps_searchbar/blob/dev/ps_searchbar.php) register their exact JavaScript paths. These paths now match script declarations and script timing. The cart selector checks the refresh route or a bounded module parameter alongside the original classes. Locale classes and commented JavaScript examples are controls. The rendered probe reads the descriptive `prestashop.urls` property used in core 1.7 through 9.

The fixed development cases fell from 9/10 to 6/10 positives with 0/11 false positives. The original script timing miss recovered. Four old positives regressed. Two are inline-only objects, a mechanism the narrowed rules do not parse. Locale-only classes and the synthetic token-only global are ambiguous attribution. The new runtime fixture and search script timing case both passed, and 0/5 new controls activated.

All 5 positive and 12 negative catalog fixtures passed. The evaluation had no secondary hits.

## Copied-fragment review

The final iteration began at 07:07 UTC on 2026-12-26 at revision `fc173a1`. Both evaluation runs included the Chromium cases.

Independent storefront evaluation found that a copied cart preview still matched after scripts, theme links and configuration were removed. The Classic and Hummingbird cart routes now require a single executable inline script containing the core declaration, a cart object and base URL configuration. The generator, live URL configuration and exact cart and search module scripts retain their existing checks. The inline rule uses descriptive field names. [Core controller](https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/controller/FrontController.php) · [Core script template](https://github.com/PrestaShop/PrestaShop/blob/8.2.9/themes/javascript.tpl)

The frozen positives went from 8/12 to 6/12, with 0/16 fixed false positives on both runs. The two earlier cart-only positives now abstain because attribution is ambiguous. The [development observations](../../../../tools/evaluation/fixtures/development/observations.json) retain the original HTML and labels. The two inline-only examples still lack corroborating markup. The locale-only and synthetic global examples remain ambiguous. The script timing cases and the Chromium URL configuration case still match.

Both new source-derived positives matched with storefront configuration and cart markup. None of the five new controls matched. They cover copied markup alone, configuration alone, and copied markup with inert, incomplete or split script text. The full evaluation found 8/14 positives and 0/21 false positives. Focused catalog fixtures passed 5 positives and 17 negatives. Snapshot comparison exited with two regressions, and the JSON report had no secondary findings.

The static probe depends on stock assignment spacing and the compact JSON cart opening. Reordered properties, minification or a moved declaration can lose this fallback. The collector scans script text including comments and cannot establish that the fragments belong to the same object. Markup copied with matching script text can still match. The added fixtures are original, source-derived examples. The earlier independent evaluation used actual storefront output.

## Combined catalog check

A generator copied into an article no longer qualifies. The rule inspects metadata directly under the document head.

The December 26, 2026 comparison against the 07:28 UTC freeze retained 8/14 positives with no matches on 21 fixed controls. The added control stayed clear.

## Storefront URL and slider module, 27 December 2026

The 02:12 UTC rendered freeze at `5923cc2` matched 8/14 positives and 0/22 controls. An empty URL registry met the old object check. Require a string at the own base_url property, as defined by getTemplateVarUrls in the [core front controller](https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/controller/FrontController.php). Filtered front-end objects may omit the field. A token alone remains insufficient. No token contents are inspected.

The [image slider module](https://github.com/PrestaShop/ps_imageslider/blob/dev/ps_imageslider.php) registers its own homeslider.js and a shared ResponsiveSlides dependency. Match the exact module suffix in script declarations or script timing. Ignore generic filenames, file extensions added after the script and data fetches.

One iteration retained the fixed results. Added cases matched 4/4 with 0/7 control matches. Late initialization qualified. Empty, inherited and accessor URL examples stayed clear. No secondary names appeared on the new click-driven positive. The earlier six misses remain ambiguous or unavailable from static markup.

## Product presence, 27 December 2026

The 02:58 UTC rendered development freeze at `8e4c103` matched 12/18 and 0/29 (positives and controls). One rule iteration preserved all previous positive matches. Recovered the storefront token after script removal. Keep the prestashop namespace because thirty bees can also use an unqualified static_token. The runtime check observes the field type without collecting its value. Static markup alone can still miss this declaration. With current labels and examples the development result is 13/18 and 0/29. This measures presence only.

## Confidence review, 27 December 2026

At 03:24 UTC the `4990e1b` development freeze matched 13/18 positives and 0/29 controls. One iteration retained every outcome. Confirmed targets changed from 1 to 4. Identifying evidence now includes `prestashopObject`, `prestashopStaticToken`. The [browser audit](../../../../docs/research/confidence-calibration.md#first-review-batch) exercised this evidence. Preserve the existing minimum requirements.

## Inline presence, 27 December 2026

The named storefront declaration and static_token survive different property orders and compact formatting. A global token alone also appears in thirty bees. The older cart and URL combination remains available without a token.

[Development audit](../../../../docs/research/detection-effectiveness.md#inline-declaration-audit-27-december-2026), 18:40 UTC. One iteration took fixed matches from 13/18 to 15/18 with 0/8 control hits. Added cases matched 1/1.

## Declaration replay, 27 December 2026

A named prestashop declaration with cart and page_name can stand alone even if URLs and static_token are omitted. A generic cart widget or a token shared with thirty bees cannot. Rewritten keys can hide this signal.

At 19:19 UTC on `b183301`, froze 16/19 positive matches and 0/8 control hits. One iteration retained those results, matched the added fixture and recovered the [disclosed declaration](../../../../docs/research/independent-validation.md#declaration-regression-results).

## Closing regression review, 27 December 2026

The [front-office event bus](https://devdocs.prestashop-project.org/9/themes/reference/javascript-events/) exposes prestashop.on and prestashop.emit. Generic event names such as updatedCart cannot establish attribution alone. Literal calls may miss aliases or alternate spacing. Theme and cart markup alone remain ambiguous.

At 22:08 UTC on `46320a7`, froze 17/20 positives and 0/8 control hits. One iteration retained the fixed decisions and matched 2/2 added cases. See the [closing replay](../../../../docs/research/independent-validation.md#closing-regression-results).
