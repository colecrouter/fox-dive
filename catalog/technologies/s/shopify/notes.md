# Shopify storefront

Started 2026-12-21 14:56 UTC. Fixed development baseline 1/1 strong positives, 0/1 controls. Existing sources include checkout metadata, theme sections, cart form paths, Shopify CDN and storefront asset paths. A custom theme may omit metadata. Headless storefronts can omit all of these. Copied sections, hosted buy buttons or standalone CDN images can belong to another platform.

[Shopify CLI index response](https://github.com/Shopify/cli/issues/6384) and [password-page response](https://github.com/Shopify/cli/issues/6316) show pageType, servedBy, _y, _s and _cmp together, with theme absent in the second variant. These are historical reports, not a stable API contract. Use only names. Descriptions can contain identifiers. Generic db or edge metrics, an isolated metric and third-party asset responses are insufficient. Test stripped headers, copied markup, proxy timing and another page type. Treat the entire group as one supporting point. No client initialization required.

## Development result

Iteration 1 preserved the fixed cases. Three adapted navigation scenarios matched with section markup. The added image-path example missed because the URL collector skips images. Iteration 2 kept that miss in evaluation.json and added a separate script-path fixture plus three local Chromium navigations. A mounted section with document timing matched. Stripped timing and unrelated markup did not. The existing Shopify global is a weak signal, and these cases deliberately avoid it.

Final fixed 1/1, 0/1 false positives. Added 6/7, 0/8 false positives. All four timing positives matched. Three controls activated the timing group below threshold, with no secondary findings. The single remaining miss requires image acquisition. Stop here to avoid broadening collection incidentally. Browser responses are synthetic. The adapted metric sets do not establish prevalence or independent precision.

## Same-origin image acquisition

Started 14:59 UTC after the page regression suite rejected the disclosed image miss. Froze the full rendered set at 7/8 positives and 0/9 false positives. Reuse the storefront path vote. Require a same-origin root prefix on img.src to avoid external embeds, path fragments and query strings. Do not follow URLs or treat a declared image as a request. Responsive srcset and lazy data attributes remain gaps.

One acquisition iteration recovered the known image case, raising fixed positives to 8/8 with 0/9 false positives. The three added controls (external host, misleading query and nested path) stayed negative. No secondary hits or regressions. This is a regression check, not independent evidence. A custom application could copy both the theme markup and the directory layout.

## Explicit scoring

The 22 December 2026 scoring pass retained 7/7 development positives and 0/10 controls, plus 1/1 rendered positive and 0/2 rendered controls. A single URL can supply both the CDN and asset path keys. Never combine these keys to qualify a cart or timing hint. Cart plus timing plus either asset clue yields Possible. This deliberately abstains from attributing cart functionality to a platform until stronger evidence qualifies.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/shopify.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Section confidence, 27 December 2026

At 03:25 UTC the `4990e1b` rendered development freeze matched 8/8 positives and 0/12 controls. The [Dawn demo](https://theme-dawn-demo.myshopify.com/) supplied nine section IDs, a Shopify namespace and Dawn 15.0.0 theme metadata. Reduced the section and namespace to a local example without other delivery evidence. A separate local Chromium replay of @shopify/buy-button-js 3.0.7 with outbound requests blocked exposed ShopifyBuy and core-js. It did not activate either storefront check. This exercise covers SDK loading only.

One iteration retained all fixed outcomes and confirmed the added example, reaching 9/9 and 0/12. A section plus the namespace identifies Shopify presence. The namespace alone is untyped and the four other pairs with it remain distinctive. No claim about who hosts the site follows from the match.
