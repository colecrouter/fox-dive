# Stripe

Stripe script on js.stripe.com at /v3/*. The Dahlia release of Stripe.js is referenced. Hosted checkout links alone are insufficient. The SDK does not establish active payment methods.

Evidence checked 2026-12-20 against [source 1](https://docs.stripe.com/payments/checkout/pricing-table), [source 2](https://registry.npmjs.org/@stripe/stripe-js/-/stripe-js-10.5.1.tgz). Fixtures are original minimal examples.

[Candidate favicon](https://images.stripeassets.com/fzn2n1nzq965/1hgcBNd12BfT9VLgbId7By/01d91920114b124fb4cf6d448f9f06eb/favicon.svg) from the publisher or parent brand. No artwork included. Review usage rights before distribution.

## Popup icon

[Font Awesome Free 7.3.1](https://github.com/FortAwesome/Font-Awesome/blob/7.3.1/svgs/brands/stripe-s.svg), © 2026 Fonticons, Inc. Recolored for the light popup. Path optimized with SVGO. [CC BY 4.0 attribution](../../../../apps/extension/public/ICON-CREDITS.txt) ships with the extension.

## Release trains and embedded commerce, 2026-12-26

Stripe's pinned npm wrapper sources give the hosted loader paths for v3 and the Acacia, Basil, Clover, Dahlia and Endive release trains. The Acacia wrapper also recognizes both v3 root spellings and the explicit `/v3/stripe.js` filename. Stripe's commerce documentation gives distinct pricing table and buy button scripts. Each exact path on `js.stripe.com` counts via a script declaration or script-initiated Resource Timing under one key per path. The previous `/v3/` wildcard also accepted unverified sibling scripts. Exact rules now cover the known SDK and embed paths. A generic CDN host match and hosted checkout links were rejected as too broad for this page integration signal. [v3 wrapper](https://github.com/stripe/stripe-js/blob/v5.0.0/src/shared.ts) · [Acacia](https://github.com/stripe/stripe-js/blob/v6.0.0/src/shared.ts) · [Basil](https://github.com/stripe/stripe-js/blob/v7.0.0/src/shared.ts) · [Clover](https://github.com/stripe/stripe-js/blob/v8.0.0/src/shared.ts) · [Dahlia](https://github.com/stripe/stripe-js/blob/v9.0.0/src/shared.ts) · [Endive](https://github.com/stripe/stripe-js/blob/v10.0.0/src/shared.ts) · [Pricing table](https://docs.stripe.com/payments/checkout/pricing-table) · [Buy button](https://docs.stripe.com/payment-links/buy-button)

Chromium 161 recorded all ten supported paths after dynamically inserted elements were removed. It received inert local responses with external requests blocked. The evaluation adds unique browser observations and retains equivalent earlier synthetic Acacia, Basil and Clover inputs. The browser recipe checks buy button markup with a declared SDK and a preload-only control. Other controls cover an image initiator, a lookalike host, a nearby path and an unrelated v3 sibling with a supported path in the query. These cases verify declarations and retained timing. They do not establish SDK initialization, active payment methods, pricing table rendering or completed transactions. Other first-party subresources, future trains and server-side integrations may bypass these checks.

The frozen negative `js.stripe.com/v3/?next=/basil/stripe.js` loads the real v3 root pathname as a script. The official loader recognizes a query on that pathname. The comparison now reports this case as a regression via the v3 key, with no Basil activation. Independent review confirmed an invalid product label in the new development cases. The original experiment remains scored as labeled. The retained cases separately test a v3 query and an unrelated pathname with a release path in its query. The new unrelated-path query control stays clear.

At revision `fc173a1dfd0428b7bd09b0d9ad0cc2575983982f` on 2026-12-26 UTC, the 06:54 freeze recorded 8/8 positives and 0/8 false positives. After one rule iteration, all eight frozen positives held and the v3 label disagreement was the only frozen regression. With the added browser cases, positives were 23/23 and false positives 1/13. Original rules replayed on that expanded set scored 11/23 and 1/13. They missed five declarations and seven timing cases and incorrectly matched the new unrelated v3 sibling declaration. Fixtures and browser markup are original.

The merged comparison retained all five original positives and five controls. Nineteen added positives matched and seven added controls stayed clear. A query parameter on the v3 loader still activates only the v3 path.
