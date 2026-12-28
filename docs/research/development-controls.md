# Development controls for 16 detectors

Started 28 December 2026 at 05:53 UTC on `981d491`. The development audit found 16 IDs with positives and no controls. Per-ID freezes agreed with the earlier full snapshot on all 34 inputs, labels and decisions. The [21 controls](../../tools/evaluation/fixtures/development/controls.json) are original synthetic examples with individual sources. Each negative label applies only to its target.

## One comparison

All 31 technology positives retained their Probable or Confirmed decisions. Cart Functionality, Open Graph and Priority Hints each retained one reported implementation observation. The technology scorer leaves those three positives unresolved because it requires a technology confidence level. Coverage counts the implementation decisions directly. No fixed decision regressed. None of the 21 controls produced a target decision at any level.

| Target | Fixed positives | Attribution check |
| --- | ---: | --- |
| Affirm, PayPal | 1, 4 | Klarna installment messaging, direct Apple Pay and a Stripe buy button |
| Caddy | 3 | An nginx proxy and Express serve a guide about Caddy |
| Cart Functionality | 1 | WooCommerce posts to `/cart/`. A Shopify contact form tests the opposite direction |
| cdnjs, Google Font API | 1, 4 | Cloudflare Turnstile shares the publisher. Bunny Fonts serves Inter |
| Docusaurus, VitePress | 1, 1 | Each generator publishes a guide naming the other |
| Intercom, Microsoft Clarity | 5, 4 | Crisp chat beside an Intercom link, Hotjar timing and the unrelated Clarity Design System |
| Judge.me, Klaviyo, Smile | 1, 1, 1 | Klaviyo Reviews, Mailchimp signup and LoyaltyLion points |
| Open Graph, Priority Hints | 1, 1 | Twitter Cards, Dublin Core RDFa and image preload with eager loading |
| Qwik | 4 | An Astro island and a Quasar button with q-prefixed classes |

The [cart observation](../../catalog/technologies/c/cart-functionality/detection.json) requires Shopify. WooCommerce activated `shopifyCart` without that prerequisite. The Shopify contact page supplied only the prerequisite. Neither page qualified. No other control activated a target check.

All 18 secondary findings on 14 controls were supported. The alternatives above account for the declared products, the Clarity stylesheet references jsDelivr, and VitePress and Docusaurus imply Vue and React respectively. Fixed cases retained those implications, the Shopify prerequisite and the Express and Vercel response fields.

Focused runs used `vp run catalog evaluate ID` with `--freeze` then `--compare` and the direct CLI with `--json`. All 28 existing fixtures passed `vp run catalog inspect ID`. A Chromium 161 replay intercepted requests locally, served empty scripts and stylesheets, and removed the three timing-only scripts after loading. Control decisions and secondary names agreed with JSDOM. These correlated tests provide no evidence of vendor initialization or independent accuracy.

## Separate Judge.me observation

The [platform-independent badge](https://judge.me/help/en/articles/8394958-platform-independent-widgets) and [Shopify Liquid example](https://judge.me/help/en/articles/12058208-liquid-code-for-judge-me-widgets) both pair two widget classes with a product ID. This synthetic example isolates the declaration before a loader appears.

```html
<article><h2>Tea</h2><div data-id="8123" class="jdgm-widget jdgm-preview-badge"></div></article>
```

Both collectors observed only `judgeWidget`. This supporting signal yielded no finding. The declaration is a disclosed positive with a missing rule for that combination, outside the fixed and control counts above.

## Disposition of the Judge.me observation

The revised [declaration rule](../../catalog/technologies/j/judge-me/notes.md) now requires both widget classes and a concrete product identifier. It recovered the disclosed badge and a legacy review declaration. Focused development reached 3/3 with 0/2 control hits. The [separate replay](judge-me-validation.md) recovered two variations of one template after excluding a near-duplicate. Both hosted examples remain unresolved.
