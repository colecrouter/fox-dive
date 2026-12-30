# Apple Pay

Apple Pay script on applepay.cdn-apple.com at /jsapi/*. SDK presence does not establish merchant activation or device eligibility.

Evidence checked 2026-12-20 against [source 1](https://developer.apple.com/documentation/applepayontheweb/loading-the-latest-version-of-apple-pay-js). Fixtures are original minimal examples.

[Candidate favicon](https://developer.apple.com/favicon.ico) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/apple-pay.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Shopify configuration

A disclosed Shopify document included a nonempty, named JSON script declaring merchant capabilities and payment networks. The selector identifies the specific declaration without reading merchant identifiers. The marker can survive even if the contents are invalid or payment is disabled. This is distinct from a browser eligibility probe, a logo or proof of merchant activation. See [Apple Pay on Shopify](https://help.shopify.com/en/manual/payments/accelerated-checkouts/apple-pay).
